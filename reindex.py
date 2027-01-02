"""Rebuild public entity links after applying approved proposals."""
from pathlib import Path
import uuid,json,re,unicodedata,html,collections
root=Path(__file__).resolve().parent
def load(p):return json.loads((root/p).read_text())
def save(p,v):
 f=root/p; text=json.dumps(v,ensure_ascii=False,separators=(',',':'))
 if not f.exists() or f.read_text()!=text:f.write_text(text)
def js(p):return json.JSONDecoder().raw_decode((root/p).read_text().split('=',1)[1].strip())[0]
ids=load('data/identitats.json') if (root/'data/identitats.json').exists() else {}
def uid(kind,k):return ids.setdefault(kind+'/'+str(k),str(uuid.uuid4()))
def slug(s):return re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()).strip('-')
def route(kind,k,name,code):
 if not k or not re.fullmatch('[a-z0-9-]+',k):return
 path=kind+'/'+k
 info=routes.setdefault(path,{'name':name,'codes':[]})
 if code not in info['codes']:info['codes'].append(code)
routes={}; data={};audit=[]
nodes={n['id']:n for n in json.loads(re.search('id="map-database"[^>]*>(.*?)</script>',(root/'index.html').read_text(),re.S)[1])['nodes']}
ed=js('assets/edificis.js')
sources=json.JSONDecoder().raw_decode((root/'assets/sources.js').read_text().split('const institutions=',1)[1].strip())[0]
cat=load('iiif/catalogue.json')
for a in cat['records']:
 i=a['id'];code=a['code'];n=nodes[i];path='data/taller/'+code+'.json';p=load(path);r=p['record'];s=sources.get(i,{})
 if not r['author'] and s.get('credit') and not any(c['key']=='author' for h in r.get('history',[]) for c in h['changes']):
  r['author']=s['credit'];r['authorSource']=s.get('source','')
 if not r.get('holdingCity') and not any(c['key']=='holdingCity' for h in r.get('history',[]) for c in h['changes']):
  for name,city in [('Arxiu Històric de la Ciutat de Barcelona','Barcelona'),('. Barcelona','Barcelona'),('. Madrid','Madrid'),('. London','London'),('. Amsterdam','Amsterdam'),('. Rotterdam','Rotterdam'),('München','Munich')]:
   if name in n['title']:r.update(holdingCity=city,holdingSource=n['title']);break
 if 'october 20, 1705' in s.get('title','').lower() or 'october 20, 1705' in a['title'].lower():
  r.setdefault('event','1705');r.setdefault('eventSource','Títol de la làmina')
 for k in ['event','drawing','plate','impression','digitised','reviewState','regions','holdingCity']:r.setdefault(k,'')
 r['identity']={k:uid(k,v) for k,v in [('obra',n['work_id']),('edicio',n['parent_id']),('exemplar',i),('digitalitzacio',i+'/'+str(r['image']))]}
 save(path,p)
 rp='iiif/'+code+'/record.json';record=load(rp);record.update({k:r[k] for k in ('identity','holdingCity','author','event','drawing','plate','impression','digitised','regions','reviewState','authorSource','eventSource','holdingSource') if k in r});record['page']='https://atles.es/exemplar/'+code+'/';save(rp,record);a.update(record)
 if code.startswith('000000'):audit.append({'code':code,'title':a['title'],'reason':'Àmbit sense classificar. Cal verificar la font abans de reassignar-lo.'})
 x=data[i]={k:r.get(k) for k in ['author','event','drawing','plate','impression','digitised','reviewState','holdingCity','identity','corners','view','regions','genealogy']}
 x.update(loc=[[f['properties'].get('role'),f['geometry']['coordinates'],f['properties'].get('label')] for f in a['navPlace']['features'] if f['geometry']['type']=='Point'],points=[[f['pixel'],f['coordinates']] for f in a['points']],size=r['size'],kind=a['typeCa'],group=a['group'],status=a['statusCa'],people=[])
 for k,l in [('exemplar',20),('edicio',17),('obra',15)]:route(k,code[:l],a['title'],code)
 for ref in ed['records'].get(i,[]):
  k=ref['landmark'];uid('edifici',k);route('edifici',k,ed['landmarks'][k]['name'],code)
 for person in re.split(';',r['author'] or ''):
  person=re.sub(r'\s*\([^)]*\)','',person).strip()
  if not person or len(person)>100:continue
  key=slug(' '.join(reversed(person.split(', '))))
  if key:route('persona',key,person,code);x['people'].append(key);uid('persona',key)
 for place in [nodes.get(n['parent_id'],{}).get('city'),r['holdingCity']]+[f[2] for f in x['loc']]:
  if place:route('lloc',slug(place),place,code);uid('lloc',slug(place))
save('iiif/catalogue.json',cat);save('data/identitats.json',ids);save('data/revisio-codis.json',audit)
for path,o in routes.items():
 d=root/path;d.mkdir(parents=True,exist_ok=True)
 (d/'index.html').write_text('<!doctype html><html lang="ca"><meta charset="utf-8"><title>'+html.escape(o['name'])+' · Atles</title><a href="/?ruta='+path+'">'+html.escape(o['name'])+'</a><script>location.replace("/?ruta='+path+'")</script></html>')
(root/'assets/recerca.js').write_text('const recerca='+json.dumps({'data':data,'routes':routes},ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+';')
print(len(data),'fitxes',len(routes),'rutes',len(audit),'codis per revisar')
