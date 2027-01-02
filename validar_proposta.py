"""Valida una proposta de Taller contra el registre de sortida actual. No publica ni altera el catàleg."""
import json,sys,math,re
from pathlib import Path
def check(v,msg):
 if not v:raise ValueError(msg)
def pair(p):
 return isinstance(p,list) and len(p)==2 and all(type(x) in (float,int) and math.isfinite(x) for x in p)
def geo(p):return pair(p) and abs(p[0])<=180 and abs(p[1])<=90
def apply(db,p):
 r=db['records'][p['id']]
 check(p['format']=='atles-1' and p['code']==r['code'] and p['image']==r['image'],'Identitat incorrecta')
 check(p['author'].strip() and p['date'].strip() and p['changes'],'Proposta incompleta')
 seen=set()
 for c in p['changes']:
  k=c['key'];v=c['after']
<<<<<<< HEAD
  check(k in 'title year author kind provider url rights qid notes orig ca place role point zones corners genealogy view event drawing plate impression digitised reviewState regions holdingCity'.split() and k not in seen,'Camp desconegut o repetit')
=======
  check(k in 'title year author kind provider url rights qid notes orig ca place role point zones corners genealogy view'.split() and k not in seen,'Camp desconegut o repetit')
>>>>>>> d08a484337169265034570670ed98f8c6cfe1beb
  seen.add(k)
  check(len(c['source'].strip())>=4,'Falta la font')
  if k in ('genealogy','view'):r.setdefault(k,[])
  check(r[k]==c['before'],f"Conflicte {p['id']} · {k}")
<<<<<<< HEAD
  if k in ('event','drawing','plate','impression','digitised'):
   check(isinstance(v,str) and (not v or re.fullmatch(r'(?:c\. ?)?[0-9]{4}(?:[-–][0-9]{4})?',v)), 'Any o interval incorrecte')
  elif k=='reviewState':
   obj=json.loads(v or '{}')
   check(isinstance(obj,dict) and set(obj)<=set('meta image geo buildings text ca family'.split()) and all(z in ['Pendent','En curs','Revisat','Cal investigar','No aplicable'] for z in obj.values()),k)
  elif k=='regions':
   items=json.loads(v or '[]')
   check(isinstance(items,list) and len(items)<=1000 and r['size'],k)
   for item in items:
    check(set(item)=={'a','b','lang','text','ca'} and all(isinstance(item[x],str) for x in ['lang','text','ca']) and item['lang'].strip() and item['text'].strip(),k)
    check(all(pair(item[x]) and all(0<=a<=b for a,b in zip(item[x],r['size'])) for x in ['a','b']) and all(i!=j for i,j in zip(item['a'],item['b'])),k)
  elif k=='genealogy':
=======
  if k=='genealogy':
>>>>>>> d08a484337169265034570670ed98f8c6cfe1beb
   check(isinstance(v,list),'Relacions incorrectes')
   ids=set()
   for e in v:
    check(isinstance(e,dict) and set(e)==set('id peer here other peerImage peerSize mode note level'.split()),'Node incorrecte')
    check(re.fullmatch('[a-f0-9-]{36}',e['id']) and e['id'] not in ids,'ID incorrecte')
    ids.add(e['id'])
    check(re.fullmatch('[0-9]{20}',e['peer']) and e['peer']!=r['code'],'Fitxa relacionada incorrecta')
    check(e['mode'] in ('from','to','similar','common') and e['level'] in ('Possible','Probable','Documentada') and 4<=len(e['note'].strip())<=10000,'Cal justificar la relació')
    other=json.loads((Path(__file__).parent/'data/taller'/(e['peer']+'.json')).read_text())['record']
    check(other['code']==e['peer'],'Identificador incorrecte')
    for rect,doc in [(e['here'],r),(e['other'],other)]:
     if rect is None:continue
     if doc is other:check(e['peerImage']==doc['image'] and e['peerSize']==doc['size'],'Ha canviat la imatge relacionada')
     if isinstance(rect,list) and rect and isinstance(rect[0],list):
      check(doc['size'] and 3<=len(rect)<=512 and all(isinstance(p,list) and len(p)==2 and all(type(x)==int and 0<=x<=limit for x,limit in zip(p,doc['size'])) for p in rect),'Polígon incorrecte')
      edges=list(zip(rect,rect[1:]+rect[:1]))
      check(len(set(map(tuple,rect)))==len(rect) and abs(sum(a*d-b*c for (a,b),(c,d) in edges))>=2,'Polígon degenerat')
      def cross(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
      for i,(a,b) in enumerate(edges):
       for c,d in edges[i+2:]:
        if d==a:continue
        if cross(a,b,c)*cross(a,b,d)<=0 and cross(c,d,a)*cross(c,d,b)<=0:
         check(any(max(a[k],b[k])<min(c[k],d[k]) or max(c[k],d[k])<min(a[k],b[k]) for k in (0,1)),'Polígon creuat')
      continue
     check(doc['size'] and isinstance(rect,list) and len(rect)==4 and all(type(n)==int for n in rect),'Fragment incorrecte')
     x,y,w,h=rect
     check(min(x,y)>=0 and min(w,h)>0 and x+w<=doc['size'][0] and y+h<=doc['size'][1],'Fragment fora de la imatge')
  elif k=='view':
   check(isinstance(v,list) and len(v) in (0,3) and all(geo(t) and abs(t[1])<=85 for t in v),'Camp de visió incorrecte')
   if v:
    o,l,h=v
    def direction(p):
     x=math.radians(p[0]-o[0]); y=math.asinh(math.tan(math.radians(p[1])))-math.asinh(math.tan(math.radians(o[1])))
     check(math.hypot(x,y)*6378137*math.cos(math.radians(o[1]))>=.99,'Límit massa proper')
     return math.degrees(math.atan2(x,y))
    check(.099<(direction(h)-direction(l))%360<359.901,'Límits coincidents')
  elif k=='point':check(v is None or geo(v),k)
  elif k=='corners':check(r['size'] and isinstance(v,list) and len(v) in (0,4) and all(map(geo,v)),k)
  elif k=='zones':
   check(r['size'] and isinstance(v,list),k)
   for z in v:
    pts=z['points']
    check(z['name'].strip() and re.fullmatch('(Q[1-9][0-9]*)?',z['qid']) and 3<=len(pts)<=5000 and all(pair(x) and all(0<=a<=b for a,b in zip(x,r['size'])) for x in pts),k)
    check(abs(sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(pts,pts[1:]+pts[:1])))>=2,k)
  else:
   check(isinstance(v,str),k)
   if k=='qid':check(re.fullmatch('(Q[1-9][0-9]*)?',v),k)
   if k=='title':check(v.strip(),k)
 for c in p['changes']:r[c['key']]=c['after']
 if r.get('view'):check(r['view'][0]==r['point'] and r['role']=='viewpoint','Conflicte entre el punt i el camp de visió')
 r.setdefault('history',[]).append(p)

if __name__=='__main__':
 patch=json.loads(Path(sys.argv[1]).read_text())
 if not re.fullmatch(r"\d{20}",str(patch.get("code",""))):raise ValueError("Codi de fitxa incorrecte")
 payload=json.loads((Path(__file__).parent/"data/taller"/(patch["code"]+".json")).read_text())
 assert payload["id"]==patch["id"],"Identitat incorrecta"
 db={"records":{payload["id"]:payload["record"]}}
 apply(db,patch)
 print("Proposta vàlida. Pendent de revisió i incorporació al catàleg públic.")
