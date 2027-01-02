"""Apply reviewed atles-1 proposals; no third-party dependencies."""
import copy, hashlib, html, json, re, sys, math
from pathlib import Path
from urllib.parse import urlsplit
from validar_proposta import apply
ROOT=Path(__file__).resolve().parent

def read(p): return json.loads((ROOT/p).read_text())
def dump(v): return json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def write(p,v): (ROOT/p).write_text(dump(v)+'\n')
def jsread(p,prefix):
 s=(ROOT/p).read_text(); start=s.index(prefix)+len(prefix); v,end=json.JSONDecoder().raw_decode(s[start:].lstrip()); start+=len(s[start:])-len(s[start:].lstrip()); return s,start,start+end,v
def jswrite(p,prefix,v):
 s,a,b,_=jsread(p,prefix);(ROOT/p).write_text(s[:a]+dump(v)+s[b:])
def embedded(s,id):
 m=re.search(r'(<script[^>]*id="'+id+r'"[^>]*>)(.*?)(</script>)',s,re.S);return m,json.loads(m[2])
def replace_emb(s,id,v):
 m,_=embedded(s,id);return s[:m.start(2)]+dump(v)+s[m.end(2):]
def url(v): return not v or (urlsplit(v).scheme in ('https','http') and bool(urlsplit(v).hostname))
def label(v):return {'ca':[str(v)]}
def feature(pt,props):return {'type':'Feature','properties':props,'geometry':{'type':'Point','coordinates':pt}}
def publish(p):
 code=p['code']; assert re.fullmatch(r'\d{20}',code),'Codi incorrecte'; path=f'data/taller/{code}.json'; payload=read(path); id=payload['id']; assert id==p['id']; r=payload['record']; keys={c['key'] for c in p['changes']}; old=copy.deepcopy(r)
 apply({'records':{id:r}},p)
 if 'genealogy' in keys:
  record_path=f'iiif/{code}/record.json'
  record=read(record_path);record['genealogy']=r['genealogy'];record['editorial']=r['history']
  write(record_path,record)
  if keys=={'genealogy'}:
   cat=read('iiif/catalogue.json')
   item=next(x for x in cat['records'] if x['code']==code)
   item.update(genealogy=r['genealogy'],editorial=r['history'])
   write('iiif/catalogue.json',cat);write(path,payload);return
 if 'url' in keys: assert url(r['url']),'URL no admesa'
 for c in p['changes']: assert isinstance(c['source'],str) and len(c['source'])<=20000
 if 'corners' in keys and r['corners']:
  pts=r['corners']; cross=[(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]) for a,b,c in zip(pts,pts[1:]+pts[:1],pts[2:]+pts[:2])];assert all(x>0 for x in cross) or all(x<0 for x in cross),'Quadrilàter no convex'
 src={c['key']:c['source'] for c in p['changes']}; base=f'iiif/{code}/'; rec=read(base+'record.json'); uri=rec['uri']; rec.update({k:r[k] for k in ('event','drawing','plate','impression','digitised','reviewState','regions','holdingCity','identity') if k in r}); rec['editorial']=r.get('history',[]); rec['qid']=r['qid']; rec['notes']=r['notes']; rec['author']=r['author']; rec['transcription']={'original':r['orig'],'ca':r['ca']}
 s=(ROOT/'index.html').read_text(); _,db=embedded(s,'map-database'); n=next(n for n in db['nodes'] if n['id']==id); _,sp=embedded(s,'spatial-database'); scene=next((x for x in sp['depictions'] if x['copy']==id),None)
 for k,target in [('title','title'),('provider','provider'),('url','source'),('rights','rights'),('kind','typeCa')]:
  if k in keys:rec[target]=r[k]
 if 'title' in keys:n['map_title']=r['title']
 if 'year' in keys:
  years=re.findall(r'(?<!\d)\d{4}(?!\d)',r['year']); y=int(years[0]) if years else None; n.update(year=y,endYear=int(years[-1]) if years else None,dateLabel=r['year']);rec['year']=y;rec['dateLabel']=r['year']
 if 'author' in keys:n['author']=r['author']
 if 'kind' in keys:n['editorialKind']=r['kind']
 if keys & {'point','place','role','view'}:
  if not scene:scene={'id':'scene-'+id,'copy':id,'locations':[],'type':n.get('medium','Print'),'setting':'','basis':'Revisió editorial','description':''};sp['depictions'].append(scene)
  scene.update(label=r['place'],locations=[{'lat':r['point'][1],'lng':r['point'][0],'role':r['role'],'source':src.get('point',src.get('place',src.get('role','')))}] if r['point'] else [],basis='Revisió editorial'); rec['navPlace']={'id':uri+'/navplace','type':'FeatureCollection','features':[feature(r['point'],{'label':r['place'],'role':r['role'],'certainty':'editorial','source':scene['locations'][0]['source']})] if r['point'] else []}
  rec['view']=scene['view']=r.get('view',[])
  if rec['view']:
   prop=rec['navPlace']['features'][0]['properties']
   prop['view']=rec['view']
   prop['viewSource']=src.get('view',next((c['source'] for p0 in reversed(r.get('history',[])) for c in p0['changes'] if c['key']=='view'),''))
   if not prop['source']:prop['source']=scene['locations'][0]['source']=prop['viewSource']
 if scene:
  if 'title' in keys:scene['title']=r['title']
  if 'year' in keys:scene['year']=rec['year']
  if 'url' in keys:scene['source']=r['url']
 # Preserve original institutional scan rights/release flags; edits never release a restricted scan.
 _,_,_,inst=jsread('assets/sources.js','const institutions=');
 if id in inst:
  for k,t in [('title','title'),('provider','provider'),('url','source'),('rights','rights')]:
   if k in keys:inst[id][t]=r[k]
 _,_,_,lect=jsread('assets/lectures.js','const lectures=');
 for k in ('orig','ca'):
  if k in keys:lect[id][k]=r[k].splitlines();lect[id]['state']='Llegenda · revisió editorial'
 _,_,_,ed=jsread('assets/edificis.js','const edificisAtles='); refs=ed['records'].get(id,[]); canvas=rec.get('canvas'); manifest=read(base+'manifest.json') if (ROOT/(base+'manifest.json')).exists() else None
 if 'zones' in keys:
  assert canvas and manifest and canvas['image']==r['image'] and [canvas['width'],canvas['height']]==r['size'],'Digitalització IIIF no coincident'
  refs=[x for x in refs if not x.get('region')]; items=[]
  for i,z in enumerate(r['zones']):
   name=z['name']; q=z['qid']; lid=next((k for k,v in ed['landmarks'].items() if v['name'].casefold()==name.casefold()),None) or (q or 'ed-'+hashlib.sha256(name.casefold().encode()).hexdigest()[:16]); ed['landmarks'].setdefault(lid,{'name':name,'aliases':[name],'category':'edifici','coordinates':None,'count':0}); pts=z['points']; xs,ys=zip(*pts); w,h=r['size']; region={'xywh':[min(xs),min(ys),max(xs)-min(xs),max(ys)-min(ys)],'polygon':pts,'canvas':uri+'/canvas.json','image':r['image'],'width':w,'height':h,'confidence':z.get('confidence','revisió editorial')};refs.append({'landmark':lid,'role':'representació','confidence':region['confidence'],'evidence':z.get('evidence') or src['zones'],'source':src['zones'] if url(src['zones']) else '', 'region':region}); svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"><polygon points="'+ ' '.join(f'{x},{y}' for x,y in pts)+'"/></svg>';items.append({'id':uri+f'/landmarks.json#{i}','type':'Annotation','motivation':'tagging','body':{'type':'TextualBody','value':name,'language':'ca'},'target':{'type':'SpecificResource','source':uri+'/canvas.json','selector':{'type':'SvgSelector','value':svg}}})
  page={'@context':'http://iiif.io/api/presentation/3/context.json','id':uri+'/landmarks.json','type':'AnnotationPage','items':items};write(base+'landmarks.json',page); manifest['items'][0]['annotations']=[x for x in manifest['items'][0].get('annotations',[]) if x['id']!=page['id']]+[page];ed['records'][id]=refs;rec['landmarks']=refs; r['legacy']=[]
 if 'corners' in keys:
  assert canvas and manifest and canvas['image']==r['image'] and [canvas['width'],canvas['height']]==r['size'],'Digitalització IIIF no coincident'; w,h=r['size'];rec['points']=[{'pixel':xy,'coordinates':pt,'source':src['corners'],'certainty':'editorial'} for xy,pt in zip([[0,0],[w,0],[w,h],[0,h]],r['corners'])];rec['annotation']=uri+'/georeference.json' if r['corners'] else None;rec['status']='georeferenced' if r['corners'] else 'located';rec['statusCa']='Ajust editorial de quatre punts' if r['corners'] else 'Sense ajust editorial';
  if r['corners']:
   target=copy.deepcopy(manifest['items'][0]);target.pop('annotations',None);target['partOf']=[{'id':manifest['id'],'type':'Manifest'}];ann={'@context':['http://iiif.io/api/extension/georef/1/context.json','http://iiif.io/api/presentation/3/context.json'],'id':rec['annotation'],'type':'Annotation','motivation':'georeferencing','target':target,'body':{'type':'FeatureCollection','transformation':{'type':'projective'},'features':[feature(x['coordinates'],{'resourceCoords':x['pixel']}) for x in rec['points']]}};write(base+'georeference.json',ann)
  else:(ROOT/(base+'georeference.json')).unlink(missing_ok=True)
  pages=manifest['items'][0].get('annotations',[]); pageid=uri+'/georeference-page.json'; pages=[x for x in pages if x['id']!=pageid]
  if r['corners']:
   gp={'id':pageid,'type':'AnnotationPage','items':[ann]};write(base+'georeference-page.json',gp);pages.append(gp)
  else:(ROOT/(base+'georeference-page.json')).unlink(missing_ok=True)
  manifest['items'][0]['annotations']=pages
 if manifest:
  if 'title' in keys:manifest['label']=label(r['title']);manifest['items'][0]['label']=label(r['title'])
  if keys & {'point','place','role','view'}:manifest['navPlace']=rec['navPlace']
  if 'rights' in keys:
   if r['rights'] and url(r['rights']):manifest['rights']=r['rights']
   else:manifest.pop('rights',None)
  updates={k:v for field,k,v in [('year','Data',r['year']),('provider','Font',r['provider']),('rights','Drets',r['rights']),('author','Autoria',r['author']),('notes','Observacions',r['notes']),('zones','Edificis i monuments',', '.join(ed['landmarks'][x['landmark']]['name'] for x in refs)),('corners','Estat geogràfic',rec['statusCa'])] if field in keys}
  manifest['metadata']=[x for x in manifest.get('metadata',[]) if x['label'].get('ca',[''])[0] not in updates]+[{'label':label(k),'value':label(v)} for k,v in updates.items() if v];write(base+'manifest.json',manifest);write(base+'canvas.json',manifest['items'][0]); col=read('iiif/collection.json');
  for x in col['items']:
   if x['id']==manifest['id']:x['label']=manifest['label']
  write('iiif/collection.json',col)
 for lid,v in ed['landmarks'].items():v['count']=sum(any(x['landmark']==lid for x in a) for a in ed['records'].values())
 write('data/edificis-referencies.json',{'records':ed['records']}); lm=read('edificis.json');lm['landmarks']=ed['landmarks'];write('edificis.json',lm)
 jswrite('assets/edificis.js','const edificisAtles=',ed);jswrite('assets/sources.js','const institutions=',inst);jswrite('assets/lectures.js','const lectures=',lect)
 # Public record overlay is loaded before search indexing and used for edited fields.
 overrides=read('data/editorial.json'); overrides[id]={'record':{k:v for k,v in r.items() if k not in ('history','legacy')},'keys':sorted(set(overrides.get(id,{}).get('keys',[]))|keys),'sources':{**overrides.get(id,{}).get('sources',{}),**src}};write('data/editorial.json',overrides);(ROOT/'assets/editorial.js').write_text('const editorialAtles='+dump(overrides)+';\n')
 s=replace_emb(s,'map-database',db);s=replace_emb(s,'spatial-database',sp);m=re.search(r'const iiifIndex=(\{.*?\});',s);idx=json.loads(m[1]);idx[id].update(status=rec['statusCa'],count=len(rec['points']),geo=bool(rec['annotation']),locations=len(rec['navPlace']['features']));s=s[:m.start(1)]+dump(idx)+s[m.end(1):];(ROOT/'index.html').write_text(s)
 write(path,payload);write(base+'record.json',rec);cat=read('iiif/catalogue.json');cat['records']=[rec if x['id']==id else x for x in cat['records']];write('iiif/catalogue.json',cat);loc=read('iiif/locations.geojson');loc['features']=[x for x in loc['features'] if x['properties'].get('copy')!=id]+[feature(x['geometry']['coordinates'],{**x['properties'],'copy':id,'code':code,'title':rec['title'],'year':rec['year'],'url':rec['page'],'manifest':rec['manifest'],'status':rec['status']}) for x in rec['navPlace']['features']];write('iiif/locations.geojson',loc)

import unicodedata

def require(ok,reason):
 if not ok:raise ValueError(reason)

def additions(before,current,proposed):
 # Only merge two append-only revisions. Never infer an edit or deletion.
 require(all(isinstance(a,list) for a in (before,current,proposed)), 'Format de zones incorrecte')
 require(current[:len(before)]==before and proposed[:len(before)]==before,'Conflicte de contorns: modificació o supressió')
 merged=current.copy()
 def identity(z):
  return ' '.join(unicodedata.normalize('NFC',z['name']).casefold().split())
 for z in proposed[len(before):]:
  if z in merged:continue
  for existing in merged:
   require(identity(z)!=identity(existing) and not (z.get('qid') and z['qid']==existing.get('qid')) and z['points']!=existing['points'],'Conflicte de contorns: mateix edifici o geometria')
  merged.append(z)
 return merged

def process(p):
 code=p['code']
 require(isinstance(code,str) and re.fullmatch('[0-9]{20}',code),'Codi incorrecte')
 path='data/taller/'+code+'.json'
 require((ROOT/path).is_file(),'Fitxa desconeguda')
 payload=read(path)
 r=payload['record']
 require(payload['id']==p['id'] and r['code']==code and r['image']==p['image'],'Identitat incorrecta')
 # Validate the original submission before attempting reconciliation.
 baseline=copy.deepcopy(r)
 for c in p['changes']:
  if c['key'] in baseline or c['key'] in ('genealogy','view'):baseline[c['key']]=c['before']
 apply({'records':{p['id']:baseline}},p)
 pending=[]
 for c in p['changes']:
  k=c['key'];now=r.get(k,[] if k in ('genealogy','view') else None)
  if c['after']==now:continue
  if now!=c['before']:
   require(k=='zones','Conflicte de camp: '+k)
   merged=additions(c['before'],now,c['after'])
   if merged==now:continue
   c=dict(c,before=now,after=merged)
  pending.append(c)
 if not pending:return 'ja incorporada'
 files=[ROOT/s for s in (path,'index.html','edificis.json','data/edificis-referencies.json','data/editorial.json','iiif/catalogue.json','iiif/collection.json','iiif/locations.geojson','assets/sources.js','assets/edificis.js','assets/lectures.js','assets/editorial.js')]
 files.extend(ROOT/'iiif'/code/s for s in ('record.json','georeference.json','georeference-page.json','canvas.json','manifest.json','landmarks.json'))
 snapshot={f:f.read_bytes() if f.exists() else None for f in files}
 try:publish(dict(p,changes=pending))
 except Exception:
  for f,b in snapshot.items():
   if b is None:f.unlink(missing_ok=True)
   elif not f.exists() or f.read_bytes()!=b:f.write_bytes(b)
  raise
 return 'incorporada'

def main():
 inbox=ROOT/'propostes'
 for f in sorted(inbox.glob('*.json')):
  safe=re.sub('[^a-zA-Z0-9_.-]','_',f.name)
  folder='publicades'
  try:
   result=process(json.loads(f.read_text(encoding='utf-8-sig')))
  except (ValueError,TypeError,KeyError,IndexError,AttributeError,AssertionError,OverflowError) as exc:
   folder='revisio'
   result=re.sub(r'[^\w .·:à-ÿ/-]',' ',str(exc))[:200] or type(exc).__name__
   print('::warning::Revisió pendent · '+safe+' · '+result)
  dest=inbox/folder/f.name
  dest.parent.mkdir(exist_ok=True)
  i=0
  while dest.exists():
   i+=1;dest=dest.parent/(f.stem+'-'+str(i)+'.json')
  f.rename(dest)
  if folder=='revisio':dest.with_suffix('.txt').write_text(result+'\n')
  print(safe,folder,result)
if __name__=='__main__':main()
