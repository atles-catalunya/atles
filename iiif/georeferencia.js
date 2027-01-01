'use strict';
const $=id=>document.getElementById(id),ctx='http://iiif.io/api/extension/georef/1/context.json',pres='http://iiif.io/api/presentation/3/context.json';
const copy=x=>JSON.parse(JSON.stringify(x));
const mk=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
let records=[],record=null,page=0,points=[],mask=[],nav=[],pending=null,history=[],maskMode=false,localUrl=null,serial=0,scanReady=false,workingCanvas=null,selectedUrl='',drafts={};
try{drafts=JSON.parse(localStorage.getItem('atles-georeference-drafts-v1')||'{}')}catch{}
const years=[-150,-100,-10,200,260,550,1000,1100,1200,1250,1300,1400,1500,1550,1600,1650,1700,1750,1823,1840,1859,1890,1903,1936,1956,1976,1992,2004,2010];
const key=y=>y===-10?'14ac':y<0?(-y)+'ac':String(y);
for(const y of years)$('epoch').add(new Option(y<0?(-y)+' aC':y===1700?'1700 · sense Ciutadella':y===1750?'1750 · amb Ciutadella':String(y),String(y)));
$('epoch').add(new Option('Actualitat · OpenStreetMap','actual'));
const map=L.map('groundMap',{zoomAnimation:false,scrollWheelZoom:true}).setView([41.383,2.176],14),markers=L.layerGroup().addTo(map);
let basemap=null,warpImg=null,basemapSerial=0;
function showBase(){
 const token=++basemapSerial;if(basemap)basemap.remove();const y=$('epoch').value;
 if(y==='actual'){
  basemap=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(map);
 }else{const n=Number(y),west=[1823,1840].includes(n)?8288:8289,corner=(x,y)=>map.unproject([256*x,256*y],14),bounds=L.latLngBounds(corner(west,6121),corner(8293,6117));
  const theme=document.documentElement.dataset.theme==='dark'?'fosc':'clar';
  basemap=L.imageOverlay('./carta/'+theme+'/'+key(n)+'.svg',bounds,{attribution:'<a href="https://www.barcelona.cat/museuhistoria/cartahistorica/">Carta Històrica · MUHBA</a> · CC BY-NC-SA 4.0'}).addTo(map);
  basemap.on('error',()=>{if(token===basemapSerial)$('quality').textContent='Mapa de referència no disponible. Es poden introduir les coordenades manualment.'});
 }
 basemap.bringToBack?.();drawMap();
}
$('epoch').onchange=showBase;
$('theme').onclick=()=>{const d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark';try{localStorage.setItem('barcelonaArchiveThemeWhite',d.theme)}catch{}showBase()};
const searchText=r=>[r.title,r.code,r.id,r.typeCa,r.year||'',...r.navPlace.features.map(f=>f.properties.label)].join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function list(){
 const q=$('search').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),f=$('filter').value;
 const filtered=records.filter(r=>(!f||r.status===f)&&(!q||searchText(r).includes(q)));
 const max=Math.max(1,Math.ceil(filtered.length/40));page=Math.max(0,Math.min(max-1,page));$('results').replaceChildren();$('count').textContent=filtered.length+' fitxes';
 for(const r of filtered.slice(page*40,page*40+40)){const b=mk('button',undefined,'record-option');b.setAttribute('aria-current',String(record?.id===r.id));b.append(mk('strong',r.title),mk('small',(r.year||'Sense data')+' · '+r.id+' · '+r.statusCa));b.onclick=()=>choose(r);$('results').append(b)}
 $('page').textContent=(page+1)+' / '+max;$('prev').disabled=page===0;$('next').disabled=page===max-1
}
$('search').oninput=$('filter').onchange=()=>{page=0;list()};$('prev').onclick=()=>{page--;list()};$('next').onclick=()=>{page++;list()};
const localPath=u=>u?.replace('https://atles.es/','./');
function link(label,href){const a=mk('a',label,'button');a.href=href;a.target='_blank';a.rel='noopener';return a}
function save(){if(!record)return;drafts[record.code]={points,mask,nav,workingCanvas};try{localStorage.setItem('atles-georeference-drafts-v1',JSON.stringify(drafts))}catch{}}
function push(){history.push(copy({points,mask,nav}));if(history.length>100)history.shift()}
function refresh(){save();drawImage();drawMap();drawPoints()}
function setImage(url){
 const token=++serial;scanReady=false;selectedUrl=url||'';$('sheetWrap').hidden=true;$('scanMessage').hidden=false;$('scanMessage').textContent=url?'Carregant la imatge…':'No hi ha digitalització publicada. Pots consultar la font o obrir una còpia local.';
 if(!url){drawPoints();return}
 const im=$('scan');im.onload=()=>{if(token!==serial)return;if(!workingCanvas){workingCanvas={width:im.naturalWidth,height:im.naturalHeight,image:null,local:true};}
  if(Math.abs(im.naturalWidth/im.naturalHeight-workingCanvas.width/workingCanvas.height)>0.006){$('scanMessage').textContent='La proporció de la imatge difereix del Canvas. No es poden assignar punts amb seguretat.';return}
  scanReady=true;$('scanMessage').hidden=true;$('sheetWrap').hidden=false;drawImage();drawPoints();drawMap()
 };im.onerror=()=>{if(token===serial){$('scanMessage').textContent='No s’ha pogut carregar la imatge. Obre la font o una còpia local del mateix full.';drawPoints()}};im.src=url
}
function choose(r){
 record=r;history=[];pending=null;maskMode=false;$('maskMode').classList.remove('active-mode');$('warp').checked=false;$('imageZoom').value=1;$('sheetWrap').style.width='100%';
 if(localUrl)URL.revokeObjectURL(localUrl);localUrl=null;$('localScan').value='';
 const d=drafts[r.code];points=copy(d?.points??r.points);mask=copy(d?.mask??[]);nav=copy(d?.nav??r.navPlace.features);workingCanvas=r.canvas?copy(r.canvas):copy(d?.workingCanvas??null);
 $('title').textContent=r.title;$('meta').textContent=r.code+' · '+(r.year||'Sense data')+' · '+r.typeCa;$('recordstate').textContent=r.statusCa+(r.pointNote?' · '+r.pointNote:'');$('links').replaceChildren(link('Fitxa',r.page),link('Dades JSON',localPath(r.uri+'/record.json')));
 if(r.manifest)$('links').append(link('Manifest IIIF',localPath(r.manifest)));if(r.annotation)$('links').append(link('Anotació publicada',localPath(r.annotation)));if(r.source)$('links').append(link('Institució',r.source));
 $('imageSource').textContent=workingCanvas?workingCanvas.width+' × '+workingCanvas.height+' px · '+(r.provider||''):(r.review?'Publicació pendent de drets':'Sense Canvas publicat');
 let y=r.orientation.epoch??(r.year>=1700&&r.year<1750?1700:years.reduce((a,b)=>Math.abs(a-(r.year||1903))<=Math.abs(b-(r.year||1903))?a:b));
 if(r.group==='Regional maps')y='actual';$('epoch').value=String(y);
 $('editTitle').textContent=r.mode==='cartografia'?'Punts de control i límit':'Localitzacions representades';
 setImage(workingCanvas?.preview||workingCanvas?.image);showBase();fit();list();drawPoints();const u=new URL(location.href);u.searchParams.set('fitxa',r.code);window.history.replaceState(null,'',u)
}
$('localScan').onchange=()=>{const file=$('localScan').files?.[0];if(!file||!record)return;if(localUrl)URL.revokeObjectURL(localUrl);localUrl=URL.createObjectURL(file);setImage(localUrl)};
$('imageZoom').oninput=()=>{$('sheetWrap').style.width=(100*Number($('imageZoom').value))+'%'};
function addSvg(el,tag,attrs,text){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text!==undefined)n.textContent=text;el.append(n);return n}
function drawImage(){const s=$('scanOverlay');s.replaceChildren();if(!scanReady||!workingCanvas)return;const {width:w,height:h}=workingCanvas;s.setAttribute('viewBox','0 0 '+w+' '+h);const radius=Math.max(w,h)*.008;
 if(mask.length){addSvg(s,mask.length>2?'polygon':'polyline',{points:mask.map(p=>p.join(',')).join(' '),fill:mask.length>2?'#773c4333':'none',stroke:'#a32d42','stroke-width':radius*.24});for(const [i,p] of mask.entries())addSvg(s,'circle',{cx:p[0],cy:p[1],r:radius*.5,fill:'#a32d42',stroke:'white','stroke-width':radius*.17})}
 for(const [i,p] of points.entries()){if(!p.pixel)continue;addSvg(s,'circle',{cx:p.pixel[0],cy:p.pixel[1],r:radius,fill:'#a32d42',stroke:'white','stroke-width':radius*.13});addSvg(s,'text',{x:p.pixel[0],y:p.pixel[1]+radius*.35,'text-anchor':'middle',style:'font-size:'+radius+'px'},i+1)}
 if(pending)addSvg(s,'circle',{cx:pending[0],cy:pending[1],r:radius,fill:'none',stroke:'#edc44a','stroke-width':radius*.26})
}
$('sheetWrap').onclick=e=>{if(!record||record.mode!=='cartografia'||!scanReady||!workingCanvas)return;const r=$('scan').getBoundingClientRect();if(!r.width||!r.height)return;
 const p=[Math.max(0,Math.min(workingCanvas.width-1,Math.round((e.clientX-r.left)/r.width*workingCanvas.width))),Math.max(0,Math.min(workingCanvas.height-1,Math.round((e.clientY-r.top)/r.height*workingCanvas.height)))];
 if(maskMode){push();mask.push(p);refresh();return}pending=p;drawImage();drawPoints()
};
$('maskMode').onclick=()=>{if(!record||record.mode!=='cartografia'||!scanReady)return;maskMode=!maskMode;$('maskMode').classList.toggle('active-mode',maskMode);pending=null;drawImage();drawPoints()};
function addGround(lng,lat){if(!record||!Number.isFinite(lng)||!Number.isFinite(lat)||Math.abs(lng)>180||Math.abs(lat)>90)return;
 if(record.mode==='cartografia'&&!pending){$('instruction').textContent='Primer selecciona el punt corresponent a la imatge.';return}
 push();const label=$('pointName').value.trim()||(record.mode==='cartografia'?'Punt '+(points.length+1):'Indret '+(nav.length+1));
 if(record.mode==='cartografia'){points.push({label,pixel:pending,coordinates:[lng,lat],certainty:'pendent de revisió',source:'Entrada manual'});pending=null}
 else nav.push({type:'Feature',properties:{label,role:'subject',certainty:'pendent de revisió'},geometry:{type:'Point',coordinates:[lng,lat]}});
 $('pointName').value='';$('lng').value='';$('lat').value='';refresh()
}
map.on('click',e=>{if(!record)return;$('lng').value=e.latlng.lng.toFixed(7);$('lat').value=e.latlng.lat.toFixed(7);if(record.mode==='cartografia'&&pending||record.mode!=='cartografia')addGround(e.latlng.lng,e.latlng.lat)});
$('addPoint').onclick=()=>{if($('lng').value===''||$('lat').value==='')return;addGround(Number($('lng').value),Number($('lat').value))};
function mapItems(){if(!record)return[];return record.mode==='cartografia'&&points.length?points.map(p=>({label:p.label,coordinates:p.coordinates})):nav.map(f=>({label:f.properties.label,coordinates:f.geometry.coordinates,radius:f.properties.area_m}))}
function fit(){const a=mapItems();if(a.length>1)map.fitBounds(a.map(p=>[p.coordinates[1],p.coordinates[0]]),{padding:[40,40],maxZoom:16,animate:false});else if(a.length)map.setView([a[0].coordinates[1],a[0].coordinates[0]],record?.group==='Regional maps'?8:15,{animate:false});else map.setView([41.383,2.176],record?.group==='Regional maps'?8:14,{animate:false})}
$('fit').onclick=fit;
function drawMap(){
 markers.clearLayers();for(const [i,p] of mapItems().entries()){const [lng,lat]=p.coordinates;
 if(p.radius)L.circle([lat,lng],{radius:p.radius,color:'#a32d42',dashArray:'5 5',fillOpacity:.18,interactive:false}).addTo(markers);
 L.marker([lat,lng],{icon:L.divIcon({className:'',iconSize:[24,24],iconAnchor:[12,12],html:'<div class="pin">'+(i+1)+'</div>'}),keyboard:false,interactive:false}).addTo(markers)}
 drawWarp()
}
// Least squares first-order transform. Normalize source pixels before solving to avoid poor conditioning.
function fitTransform(src,dst){
 if(src.length<3)return null;const mx=src.reduce((s,p)=>s+p[0],0)/src.length,my=src.reduce((s,p)=>s+p[1],0)/src.length;
 const scale=Math.max(...src.map(p=>Math.hypot(p[0]-mx,p[1]-my)));if(scale<1)return null;
 const m=Array.from({length:3},()=>[0,0,0,0,0]);
 src.forEach((p,i)=>{const r=[(p[0]-mx)/scale,(p[1]-my)/scale,1];for(let a=0;a<3;a++){for(let b=0;b<3;b++)m[a][b]+=r[a]*r[b];m[a][3]+=r[a]*dst[i][0];m[a][4]+=r[a]*dst[i][1]}});
 for(let a=0;a<3;a++){let j=a;for(let b=a+1;b<3;b++)if(Math.abs(m[b][a])>Math.abs(m[j][a]))j=b;if(Math.abs(m[j][a])<1e-8)return null;[m[a],m[j]]=[m[j],m[a]];let v=m[a][a];m[a]=m[a].map(x=>x/v);for(let b=0;b<3;b++)if(b!==a){v=m[b][a];m[b]=m[b].map((x,c)=>x-v*m[a][c])}}
 const ax=m[0][3]/scale,bx=m[1][3]/scale,ay=m[0][4]/scale,by=m[1][4]/scale;
 return [ax,ay,bx,by,m[2][3]-ax*mx-bx*my,m[2][4]-ay*mx-by*my]
}
function transform(){return fitTransform(points.map(p=>p.pixel),points.map(p=>{const q=map.project([p.coordinates[1],p.coordinates[0]],map.getZoom()).subtract(map.getPixelOrigin());return[q.x,q.y]}))}
function drawWarp(){
 if(warpImg){warpImg.remove();warpImg=null}if(!record||!$('warp').checked||!scanReady||!selectedUrl||record.mode!=='cartografia')return;
 const a=transform();if(!a)return;warpImg=mk('img',undefined,'warp-img');warpImg.src=selectedUrl;warpImg.alt='Superposició provisional';warpImg.style.width=workingCanvas.width+'px';warpImg.style.height=workingCanvas.height+'px';warpImg.style.opacity=Number($('opacity').value)/100;warpImg.style.transform='matrix('+a.join(',')+')';
 if(mask.length>2)warpImg.style.clipPath='polygon('+mask.map(p=>(100*p[0]/workingCanvas.width)+'% '+(100*p[1]/workingCanvas.height)+'%').join(',')+')';
 map.getPanes().overlayPane.append(warpImg)
}
map.on('zoomend moveend resize',drawWarp);$('warp').onchange=$('opacity').oninput=drawWarp;
function drawPoints(){
 if(!record)return;const cart=record.mode==='cartografia',a=cart?points:nav;
 $('instruction').textContent=cart?(maskMode?'Marca els vèrtexs de la zona cartogràfica. Torna a prémer «Límit del mapa» per acabar.':pending?'Punt a la imatge marcat. Selecciona el mateix indret al mapa o introdueix les coordenades.':'Selecciona un punt identificable a la imatge i després al mapa.'): 'Marca l’indret representat al mapa. Les localitzacions es desen com a navPlace.';
 $('maskMode').disabled=!cart||!scanReady;$('warp').disabled=!cart||!scanReady||!transform();if($('warp').disabled)$('warp').checked=false;
 $('points').replaceChildren();for(const [i,p] of a.entries()){
  const row=mk('div',undefined,'point-row'),name=mk('input');name.value=cart?p.label:p.properties.label;name.setAttribute('aria-label','Nom del punt '+(i+1));name.onchange=()=>{push();if(cart)p.label=name.value;else p.properties.label=name.value;save();drawMap()};
  const coords=cart?p.coordinates:p.geometry.coordinates;const rm=mk('button','Elimina');rm.onclick=()=>{push();a.splice(i,1);refresh()};
  row.append(mk('span',i+1,'num'),name,mk('span',cart?p.pixel.join(' · '):p.properties.role||'subject','pixels'),mk('span',coords.map(v=>Number(v).toFixed(6)).join(' · '),'coords'),rm);$('points').append(row)
 }
 const valid=cart&&!!transform(),canPublish=cart?!!record.canvas&&points.length>0:nav.length>0;
 $('quality').textContent=cart?(points.length+' punts de control · '+(valid?'Alineació afí provisional':points.length>=3?'Els punts són col·lineals; cal revisar-los.':'Calen almenys tres punts no col·lineals.')+(mask.length?' · '+mask.length+' vèrtexs del límit':'')):(nav.length+' localitzacions · GeoJSON / navPlace');
 $('exportAnnotation').textContent=cart?'Exporta anotació IIIF':'Exporta navPlace';$('exportAnnotation').disabled=!canPublish||cart&&mask.length>0&&mask.length<3;
 $('undo').disabled=history.length===0;
}
$('undo').onclick=()=>{if(!history.length)return;const v=history.pop();points=v.points;nav=v.nav;mask=v.mask;pending=null;refresh()};
$('reset').onclick=()=>{if(!record)return;push();points=copy(record.points);nav=copy(record.navPlace.features);mask=[];pending=null;refresh();fit()};
function download(filename,obj){const a=mk('a'),u=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)+'\n'],{type:'application/json'}));a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
$('exportDraft').onclick=()=>{if(!record)return;download(record.code+'-esborrany.json',{...record,workingCanvas,points,mask,navPlace:{...record.navPlace,features:nav},status:'pendent de revisió'})};
$('exportAnnotation').onclick=()=>{
 if(!record)return;const uri=record.uri;
 if(record.mode!=='cartografia'){download(record.code+'-navplace.json',{'@context':'http://iiif.io/api/extension/navplace/context.json',...record.navPlace,features:nav});return}
 if(!record.canvas||!points.length)return;
 const c=record.canvas,img={id:c.image,type:'Image',format:'image/jpeg',width:c.width,height:c.height};
 if(c.service&&c.profile){const service={type:'ImageService'+c.serviceVersion,profile:c.profile};service[c.serviceVersion===2?'@id':'id']=c.service;img.service=[service]}
 const canvas={id:uri+'/canvas.json',type:'Canvas',label:{ca:[record.title]},width:c.width,height:c.height,items:[{id:uri+'/page/painting',type:'AnnotationPage',items:[{id:uri+'/annotation/painting',type:'Annotation',motivation:'painting',body:img,target:uri+'/canvas.json'}]}],partOf:[{id:uri+'/manifest.json',type:'Manifest'}]};
 const target=mask.length>=3?{type:'SpecificResource',source:canvas,selector:{type:'SvgSelector',value:'<svg><polygon points="'+mask.map(p=>p.join(',')).join(' ')+'"/></svg>'}}:canvas;
 const body={type:'FeatureCollection',features:points.map(p=>({type:'Feature',properties:{resourceCoords:p.pixel},geometry:{type:'Point',coordinates:p.coordinates}}))};
 if(transform())body.transformation={type:'polynomial',options:{order:1}};
 download(record.code+'-georeference.json',{'@context':[ctx,pres],id:uri+'/georeference.json',type:'Annotation',motivation:'georeferencing',target,body})
};
fetch('./iiif/catalogue.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{
 records=d.records;const s=d.statistics;$('stats').textContent=records.length+' fitxes · '+s.manifests+' manifests IIIF · '+s.annotations+' anotacions de georeferenciació · '+s.navPlace+' fitxes amb localització';
 const id=new URL(location.href).searchParams.get('fitxa');choose(records.find(r=>r.code===id||r.id===id)||records.find(r=>r.status==='warp_draft')||records[0]);
}).catch(e=>{$('stats').textContent='No s’ha pogut carregar el catàleg. Comprova la publicació dels fitxers IIIF.';console.error(e)});
