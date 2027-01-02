'use strict';
(()=>{
const $=id=>document.getElementById(id),q=s=>document.querySelector(s),D=recerca.data,R=recerca.routes;
const make=(tag,cls,txt)=>{let a=document.createElement(tag);if(cls)a.className=cls;if(txt!=null)a.textContent=txt;return a};
function btn(host,label,fn){let e=make('button','acc',label);e.type='button';e.onclick=fn;host.append(e);return e}
function link(host,label,path){let e=make('a','acc',label);e.href=path;host.append(e);return e}
const code=n=>n.atles_id, url=n=>'/exemplar/'+code(n)+'/', building=()=>$('edifici').value,refs=n=>edificisAtles.records[n.id]||[],region=n=>refs(n).find(r=>r.landmark===building())?.region;
const titles={year:'Publicació',event:'Esdeveniment',drawing:'Dibuix',plate:'Gravat',impression:'Impressió',digitised:'Digitalització'};
function select(h,name,items){let s=make('select','acc');s.setAttribute('aria-label',name);for(let [k,v] of Object.entries(items))s.add(new Option(v,k));h.append(s);return s}
const panel=$('filterPanel'),tools=q('.index-tools');
tools.insertBefore($('typePicker').closest('label'),$('indexSort').closest('label'));
for(let id of ['corpus','lecturaFiltre','quality','indexGrouped','indexGroup','indexPageSize'])panel.append($(id).closest('label'));
$('collectionTools').hidden=true;
const lens=select(panel,'Data de referència',titles);
lens.onchange=()=>{indexState.page=0;show()};
 const datesLabel=make('label','facet','Data de referència');panel.append(datesLabel);datesLabel.append(lens);panel.append($('reset'));
document.addEventListener('click',e=>{if(e.target.closest('#activeFilters')?.lastElementChild?.contains(e.target)){lens.value='year';window.entitat=null;queueMicrotask(show)}});
$('reset').addEventListener('click',()=>{window.entitat=null;lens.value='year';show()});
const date=n=>!n?null:lens.value==='year'?n.year:Number(String(D[n.id][lens.value]||'').match(/\d{4}/)?.[0]||0);
window.datesFitxa=(n,f,t)=>{const y=date(n);return (lens.value==='year'||!!y)&&(!f||(lens.value==='year'&&n.endYear||y)>=+f)&&(!t||y&&y<=+t)};
for(const n of allCopies){const v=D[n.id];searchIndex.set(n.id,searchIndex.get(n.id)+' '+normalize([v.author,v.event,v.drawing,v.plate,v.impression,v.digitised,v.holdingCity,code(n)].join(' ')))}
const slider=make('input','mida');slider.type='range';slider.min=155;slider.max=430;slider.value=localStorage.getItem('atles-mida')||220;slider.setAttribute('aria-label','Mida de les miniatures');slider.title='Mida de les miniatures';tools.append(slider);
slider.oninput=()=>{$('indexGrid').style.setProperty('--mida',slider.value+'px');localStorage.setItem('atles-mida',slider.value)};slider.oninput();
const bio=make('section','monument');$('browse').before(bio);
edificisAtles.landmarks['santa-maria-mar'].phases=[{date:'1329',label:'Primera pedra · Patrimoni Cultural',source:'https://patrimoni.gencat.cat/ca/coleccio/santa-maria-del-mar'}];
let entity=R[rutaInicial],path=rutaInicial,active='';
if(entity&&!path.startsWith('exemplar/')){document.title=entity.name+' · Atles';
 if(path.startsWith('edifici/'))$('edifici').value=path.split('/')[1];
 else{window.entitat=new Set(entity.codes);$('quality').value=''}
 history.replaceState(null,'','/'+path+'/');
}
function navigate(href,replace=false){if(location.pathname+location.search+location.hash!==href)history[replace?'replaceState':'pushState']({},'',href)}
window.resum=rows=>{
 const k=building(),l=edificisAtles.landmarks[k];bio.replaceChildren();bio.hidden=!l&&!window.entitat&&lens.value==='year';
 if(!bio.hidden){
 const all=l?allCopies.filter(n=>refs(n).some(x=>x.landmark===k)):allCopies.filter(n=>!window.entitat||window.entitat.has(code(n)));
 const dated=all.filter(n=>n.year).sort((a,b)=>a.year-b.year), heading=make('div','bioMain');bio.append(heading);
 heading.append(make('h2','',l?.name||(window.entitat?entity.name:titles[lens.value])));
 const mapped=rows.filter(n=>sceneIndex.get(n.id)?.locations?.length).length;
 heading.append(make('div','muted',all.length+' fitxes en total · '+rows.length+' amb els filtres actuals · '+mapped+' amb ubicació de l’escena'));
 if(l){
 const detail=make('details'),aliases=l.aliases.filter(a=>normalize(a)!==normalize(l.name));
 detail.append(make('summary','',l.category+' · '+(dated.length?'Primera representació datada del catàleg, '+dated[0].year:'Sense data')+' · Més informació'));
 detail.append(make('p','',aliases.join(' · ')||'Sense variants registrades'));
 if(l.coordinates)link(detail,'Situació · '+l.coordinates.slice().reverse().join(', '),'https://www.openstreetmap.org/?mlat='+l.coordinates[1]+'&mlon='+l.coordinates[0]);
 for(const phase of l.phases||[])link(detail,phase.date+' · '+phase.label,phase.source);
 heading.append(detail);
 const rail=make('div','anys');bio.append(rail);
 for(let n of dated.filter(n=>rows.includes(n)))btn(rail,n.year,()=>openRecordDetail(n.id)).title=mapTitle(n);
 if(!$('recordDetail').hidden)bio.hidden=true;
 }
 if(window.entitat)link(heading,'Torna al catàleg','/');
 if(lens.value!=='year')btn(heading,titles[lens.value]+' ×',()=>{lens.value='year';show()});
 }
 if(!active&&$('recordDetail').hidden&&(!window.entitat)&&!location.hash)navigate(k?'/edifici/'+k+'/':'/',true);
};
window.tancaFitxa=()=>{if(active){document.title='Atles de Catalunya · Catàleg';const was=byId.get(active);active='';if(was&&$('q').value===atlesCode(was)){$('q').value='';$('quality').value='With images';queueMicrotask(show)}navigate(building()?'/edifici/'+building()+'/':window.entitat?'/'+path+'/':'/',true);setTimeout(()=>window.resum(filterMatches()),0)}};
window.addEventListener('popstate',()=>location.reload());
async function copy(b,text){try{await navigator.clipboard.writeText(text);let old=b.textContent;b.textContent='Copiat';setTimeout(()=>b.textContent=old,1300)}catch{prompt('Copia el text',text)}}
// Guided visits use the coordinates of a single, verified scan.
function visitaAtles({title,credit,images,stops}){
 const dialog=document.createElement('dialog');
 dialog.className='visitaAtles';dialog.setAttribute('aria-label','Visita guiada');
 dialog.innerHTML=`<style>
 dialog.visitaAtles[open]{position:fixed;inset:0;margin:0;padding:0;max-width:none;max-height:none;width:100vw;height:100vh;height:100dvh;box-sizing:border-box;border:0;border-radius:0;display:flex;flex-direction:column;color:#f6f1e9;background:#191a19;font:14px/1.3 system-ui,sans-serif;overflow:hidden;color-scheme:dark}
 .visitaAtles *{box-sizing:border-box}
 .visitaAtles .va-row{display:flex;align-items:center;gap:12px;padding:12px 22px;flex:none;background:#20211f}
 .visitaAtles .va-title{flex:1;min-width:0;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;font-size:15px;font-weight:550}
 .visitaAtles .va-mark{display:flex;gap:3px;align-items:center;padding-right:5px}
 .visitaAtles .va-mark i{display:block;height:21px;width:4px;background:#eb5650}.visitaAtles .va-mark i:last-child{transform:skew(17deg);margin-left:3px}
 .visitaAtles .va-stage{position:relative;flex:1;min-height:0;overflow:hidden;background:radial-gradient(#383733,#121312)}
 .visitaAtles canvas{display:block;width:100%;height:100%}
 .visitaAtles button,.visitaAtles select{border:1px solid #ffffff35;color:#faf7ef;background:#ffffff08;display:inline-flex;align-items:center;justify-content:center;min-width:38px;min-height:38px;border-radius:7px;padding:6px 11px;font:500 14px system-ui;cursor:pointer}
 .visitaAtles button:hover,.visitaAtles select:hover{background:#ffffff20}.visitaAtles button:focus-visible,.visitaAtles select:focus-visible{outline:2px solid #ffbca0}
 .visitaAtles select{max-width:25vw;text-overflow:ellipsis}.visitaAtles option{background:#252523;color:white}
 .visitaAtles .va-play{color:#242420;background:#fff7e9;min-width:100px}.visitaAtles .va-play:hover{background:white}
 .visitaAtles .va-label,.visitaAtles .va-status{position:absolute;background:#181916f5;border:1px solid #ffffff40;box-shadow:0 5px 25px #0004;color:#fff9eb;padding:10px 16px;border-radius:6px;text-align:center;max-width:90%;z-index:1}
 .visitaAtles .va-label{top:0;left:0;font:normal clamp(20px,2vw,32px)/1.1 Georgia,serif;pointer-events:none;width:max-content}
 .visitaAtles .va-label small{display:block;font:500 11px system-ui;letter-spacing:.1em;text-transform:uppercase;margin-bottom:5px;color:#ffbea4}
 .visitaAtles .va-status{top:50%;left:50%;transform:translate(-50%,-50%)}
 .visitaAtles [hidden]{display:none!important}
 .visitaAtles .va-track{display:flex;gap:4px;background:#20211f;padding:0 20px}
 .visitaAtles .va-track button{flex:1;min-width:0;position:relative;min-height:18px;height:18px;background:none;border:none;padding:0}
 .visitaAtles .va-track button:before{content:'';width:100%;height:3px;background:linear-gradient(to right,#ef6157 var(--fill,0%),#ffffff38 var(--fill,0%))}
 .visitaAtles .va-track button:hover:before{height:6px}
 .visitaAtles .va-credit{flex:1;text-align:right;color:#cbc6bd;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
 .visitaAtles .va-bottom{padding-top:2px;padding-bottom:max(12px,env(safe-area-inset-bottom))}
 .visitaAtles .va-count{font-variant-numeric:tabular-nums}
 @media(max-width:730px){.visitaAtles .va-row{gap:6px;padding:8px}.visitaAtles .va-bottom{flex-wrap:wrap;justify-content:center;padding-bottom:max(8px,env(safe-area-inset-bottom))}.visitaAtles .va-credit{flex-basis:100%;text-align:center}.visitaAtles .va-track{padding:0 8px}.visitaAtles .va-play{min-width:82px}.visitaAtles button,.visitaAtles select{font-size:13px;padding:5px 8px}.visitaAtles .va-title{font-size:13px}}
 </style>
 <div class="va-row"><span class="va-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="va-title"></span><span class="va-count"></span><button class="va-exit" aria-label="Tanca la visita">Tanca ×</button></div>
 <div class="va-stage"><canvas></canvas><div class="va-label" role="status" hidden><small></small><span></span></div><div class="va-status" role="status">Carregant la làmina…</div></div>
 <div class="va-track" aria-label="Parades"></div>
 <div class="va-row va-bottom"><button class="va-back" aria-label="Parada anterior">←</button><button class="va-play">Pausa</button><button class="va-next" aria-label="Parada següent">→</button><select aria-label="Ves a una parada" class="va-go"></select><select aria-label="Velocitat" class="va-speed"><option value=".65">0,65×</option><option selected value="1">1×</option><option value="1.5">1,5×</option><option value="2">2×</option></select><span class="va-credit"></span></div>`;
 const get=k=>dialog.querySelector('.va-'+k),stage=get('stage'),label=get('label'),status=get('status'),canvas=stage.querySelector('canvas'),ctx=canvas.getContext('2d');
 get('title').textContent=title;get('credit').textContent=credit;canvas.setAttribute('aria-label',title);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const slides=[null,...stops,null],last=slides.length-1,tracks=[];
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=t=>t*t*(3-2*t);
 let im,idx=0,t=0,raf=0,prev=0,playing=!motion.matches,loaded=false,finished=false,W,H,from,cam,travel,hold;
 const name=i=>slides[i]?.name||(i?'Final de la visita':'Vista general');
 slides.forEach((s,i)=>{
  get('go').add(new Option((s?i+' · ':'')+name(i),i));
  const b=document.createElement('button');b.title=name(i);b.setAttribute('aria-label',name(i));b.onclick=()=>jump(i);tracks.push(b);get('track').append(b)
 });
 function frame(s){
  const fit=Math.min(W/im.naturalWidth,H/im.naturalHeight);
  if(!s)return {x:.5,y:.5,k:fit};
  const k=Math.max(fit,Math.min(fit*13,W*.46/(s.w*im.naturalWidth),H*.37/(s.h*im.naturalHeight),Math.max(2.3,fit*2)));
  const center=(x,r)=>r>=.5?.5:clamp(x,r,1-r);
  return {x:center(s.x,W/(2*k*im.naturalWidth)),y:center(s.y-.065*H/(k*im.naturalHeight),H/(2*k*im.naturalHeight)),k}
 }
 function render(){
  if(!loaded||!W||!H)return;
  let s=slides[idx],dest=frame(s),u=travel?ease(Math.min(1,t/travel)):1;
  const base=frame(null),distance=Math.hypot((from.x-dest.x)*im.naturalWidth,(from.y-dest.y)*im.naturalHeight);
  const arc=Math.min(.7,distance*Math.min(from.k,dest.k)/W*.38);
  cam={x:from.x+(dest.x-from.x)*u,y:from.y+(dest.y-from.y)*u,k:Math.max(base.k,Math.exp(Math.log(from.k)*(1-u)+Math.log(dest.k)*u-arc*Math.sin(Math.PI*u)**2))};
  const w=cam.k*im.naturalWidth,h=cam.k*im.naturalHeight,left=W/2-cam.x*w,top=H/2-cam.y*h;
  ctx.clearRect(0,0,W,H);ctx.drawImage(im,left,top,w,h);
  tracks[idx].style.setProperty('--fill',Math.min(100,100*t/(travel+hold))+'%');
  label.hidden=!s||t<travel*.77;
  if(label.hidden)return;
  const y=top+(s.y-s.h/2)*h,alpha=motion.matches?1:clamp((t-travel*.77)/380,0,1)*clamp((travel+hold-t)/320,0,1);
  const lw=label.offsetWidth,lh=label.offsetHeight,above=y>lh+47;
  const x=left+(above?s.pin:s.x)*w,anchor=above?y:Math.min(H-10,y+s.h*h),bx=clamp(x-lw/2,8,W-lw-8),by=clamp(above?anchor-lh-42:anchor+42,6,H-lh-6);
  label.style.opacity=alpha;label.style.transform='translate('+bx+'px,'+by+'px)';
  ctx.save();ctx.globalAlpha=alpha;ctx.beginPath();ctx.moveTo(clamp(x,bx+8,bx+lw-8),above?by+lh:by);ctx.lineTo(x,anchor);ctx.strokeStyle='#29241e';ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle='#fff8dc';ctx.lineWidth=1.5;ctx.stroke();
  ctx.beginPath();ctx.arc(x,anchor,5,0,Math.PI*2);ctx.fillStyle='#ba3027';ctx.fill();ctx.lineWidth=2;ctx.stroke();ctx.restore()
 }
 function resize(){
  W=stage.clientWidth;H=stage.clientHeight;
  const d=Math.min(2,devicePixelRatio||1);canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);
  if(loaded){from=frame(slides[idx]);travel=0;t=0;render()}
 }
 function enter(i){
  from=cam||frame(null);idx=i;t=0;const s=slides[i];
  travel=motion.matches||!i?0:i===1||i===last?2600:2050;hold=i===0?1600:i===last?400:4000;
  get('go').value=i;get('count').textContent=i?(i===last?last-1:i)+' / '+stops.length:'Visita guiada';
  label.querySelector('span').textContent=name(i);
  label.querySelector('small').textContent=s?('Parada '+String(i).padStart(2,'0')+(s.uncertain?' · Identificació provisional':'')):'';
  tracks.forEach((b,j)=>{b.style.setProperty('--fill',j<i?'100%':'0%');b.setAttribute('aria-current',String(i===j))});render()
 }
 function control(){
  cancelAnimationFrame(raf);prev=0;
  get('play').textContent=finished?'Repeteix':playing?'Pausa':'Reprèn';
  if(playing&&loaded)raf=requestAnimationFrame(tick)
 }
 function tick(now){
  t+=prev?Math.min(100,now-prev)*Number(get('speed').value):0;prev=now;
  if(t>=travel+hold){if(idx===last){render();finished=true;playing=false;control();return}enter(idx+1)}
  render();raf=requestAnimationFrame(tick)
 }
 function jump(i){
  if(!loaded)return;finished=false;enter(clamp(i,0,last));if(!playing){t=travel+400;render()}control()
 }
 function toggle(){if(finished){finished=false;enter(0)}playing=!playing;control()}
 get('exit').onclick=()=>dialog.close();get('play').onclick=toggle;get('go').onchange=e=>jump(+e.target.value);
 get('back').onclick=()=>jump(idx-1);get('next').onclick=()=>jump(idx+1);
 dialog.onkeydown=e=>{if(e.target.tagName==='SELECT')return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(idx+(e.key==='ArrowRight'?1:-1))}else if(e.code==='Space'&&loaded){e.preventDefault();toggle()}};
 const observer=new ResizeObserver(()=>{if(W!==stage.clientWidth||H!==stage.clientHeight){resize();if(loaded&&!playing){t=480;render()}}});
 function hide(){if(document.hidden&&playing){playing=false;control()}}
 document.addEventListener('visibilitychange',hide);
 dialog.onclose=()=>{cancelAnimationFrame(raf);observer.disconnect();document.removeEventListener('visibilitychange',hide);dialog.remove()};
 document.body.append(dialog);dialog.showModal();resize();observer.observe(stage);
 const buttons=dialog.querySelectorAll('button:not(.va-exit),select');buttons.forEach(b=>b.disabled=true);
 function load(){
  if(!dialog.open)return;
  if(!images.length){status.textContent='No s’ha pogut carregar la làmina correcta. ';const retry=document.createElement('button');retry.textContent='Torna-ho a provar';retry.onclick=()=>{images=urls.slice();status.textContent='Carregant…';load()};status.append(retry);return}
  const next=new Image();let timer=setTimeout(fail,16000);
  function fail(){clearTimeout(timer);next.onload=next.onerror=null;load()}
  next.onerror=fail;next.onload=()=>{
   clearTimeout(timer);if(!dialog.open)return;
   if(Math.abs(next.naturalWidth/next.naturalHeight/stops[0].ratio-1)>.012)return fail();
   im=next;status.hidden=true;buttons.forEach(b=>b.disabled=false);resize();loaded=true;enter(0);control();get('play').focus()
  };next.src=images.shift()
 }
 const urls=images.slice();load()
}
function tourStops(list,landmarks,source){
 return list.flatMap(ref=>{
  const r=ref.region,l=landmarks[ref.landmark];
  if(!r?.xywh||!l||!source(r.image)||!(r.width>0&&r.height>0))return [];
  const [x,y,w,h]=r.xywh;
  if(!(w>0&&h>0&&x>=0&&y>=0&&x+w<=r.width+1&&y+h<=r.height+1))return [];
  const poly=r.polygon||[],peak=poly.reduce((a,b)=>b[1]<a[1]?b:a,[x+w/2,y+h]);
  const ridge=poly.filter(p=>p[1]<=peak[1]+h*.04&&Math.abs(p[0]-peak[0])<=w*.35);
  const pin=(ridge.length?ridge.reduce((a,p)=>a+p[0],0)/ridge.length:x+w/2)/r.width;
  return [{name:l.name,pin,x:(x+w/2)/r.width,y:(y+h/2)/r.height,w:w/r.width,h:h/r.height,ratio:r.width/r.height,uncertain:/possible|probable|provisional|dubt/i.test(ref.confidence||r.confidence||'')}]
 }).sort((a,b)=>a.x-b.x||a.y-b.y)
}
function addTour(n,bar){
 const m=media[n.id];if(!m||m.pdf)return;
 const list=refs(n),src=list.find(v=>v.region?.image&&m.files?.some(u=>mateixaImatge(u,v.region.image)))?.region.image;
 if(!src)return;
 const stops=tourStops(list,edificisAtles.landmarks,u=>mateixaImatge(src,u));if(!stops.length)return;
 const button=btn(bar,'▶  Visita guiada',()=>{
  const urls=[src.replace(/\/full\/[^/]+\/0\//,'/full/3200,/0/'),src,scanUrl(n.id,1200),$('recordDetailImage').currentSrc];
  visitaAtles({title:[mapTitle(n),n.dateLabel||n.year].filter(Boolean).join(' · '),credit:[m.provider,m.inv].filter(Boolean).join(' · '),images:[...new Set(urls.filter(u=>mateixaImatge(src,u)))],stops})
 });
 button.title=stops.length+(stops.length===1?' parada':' parades');button.style.cssText='background:#a6322c;color:white;border-color:#a6322c'
}

window.fitxaNova=n=>{
 if(active!==n.id){document.title=mapTitle(n)+' · Atles';navigate(url(n),!!active||!!location.hash);active=n.id}bio.hidden=true;
 const d=D[n.id],id=code(n),canon=location.origin+url(n),source=media[n.id]||institutions[n.id]||{};
 $('recActions')?.remove();let bar=make('section','recActions');bar.id='recActions';$('recordDetailInfo').prepend(bar);
 addTour(n,bar);
 if(media[n.id])btn(bar,'Compara',()=>compare(n));
 btn(bar,'Copia l’enllaç',e=>copy(e.currentTarget,canon));
 btn(bar,'Cita',e=>copy(e.currentTarget,[d.author,mapTitle(n),n.dateLabel||n.year||'s. d.',source.provider,source.inv,'Atles de Catalunya '+atlesCode(n),canon].filter(Boolean).join('. ')));
 link(bar,'Dades ↓','/iiif/'+id+'/record.json').download=id+'.json';
 const more=make('details');more.append(make('summary','','Obra, edició i fonts'));bar.append(more);
 for(let [k,t,len] of [['obra','Obra',15],['edicio','Edició',17]])link(more,t,'/'+k+'/'+id.slice(0,len)+'/');
 for(const p of d.people)link(more,R['persona/'+p].name,'/persona/'+p+'/');
 for(const [p,v] of Object.entries(R))if(p.startsWith('lloc/')&&v.codes.includes(id))link(more,v.name,'/'+p+'/');
 for(const [k,t] of Object.entries(titles))if(d[k])more.append(make('p','',t+' · '+d[k]));
 for(let ref of refs(n)){const l=edificisAtles.landmarks[ref.landmark];if(l){link(more,l.name,'/edifici/'+ref.landmark+'/');more.append(make('p','',[ref.confidence,ref.evidence].filter(Boolean).join(' · ')))}}
 if(d.regions)for(let v of JSON.parse(d.regions)){let line=make('p','',v.lang+' · '+v.text+' → '+v.ca);more.append(line);if(media[n.id]&&d.size)btn(line,'Mostra el fragment',()=>{const [dialog]=workspace('Fragment · '+v.lang);let area=make('div','fragment'),im=new Image(),[w,h]=d.size,x=Math.min(v.a[0],v.b[0]),y=Math.min(v.a[1],v.b[1]),fw=Math.abs(v.b[0]-v.a[0]),fh=Math.abs(v.a[1]-v.b[1]);im.src=scanUrl(n.id,2200);area.style.aspectRatio=fw+'/'+fh;im.style.cssText='position:absolute;max-width:none;width:'+100*w/fw+'%;left:'+(-100*x/fw)+'%;top:'+(-100*y/fh)+'%';area.append(im);dialog.append(area,make('p','',v.text),make('p','',v.ca))})}
 if(d.genealogy?.length)for(let v of d.genealogy){let o=allCopies.find(x=>code(x)===v.peer||x.id===v.id);if(o)link(more,mapTitle(o),url(o))}
};
const nav=$('view');
function workspace(title){
 const dlg=make('dialog','estudi'),head=make('header','barra');dlg.append(head);head.append(make('strong','',title));let exit=btn(head,'Tanca ×',()=>dlg.close());exit.classList.add('surt');
 document.body.append(dlg);dlg.onclose=()=>dlg.remove();dlg.showModal();return [dlg,head]
}
function compare(n){
 let [dlg,h]=workspace('Compara'),pool=allCopies.filter(x=>media[x.id]),modes=select(h,'Conjunt',{all:'Catàleg',work:'Edicions de l’obra',copy:'Exemplars de l’edició',building:'Mateix edifici'}),choose=select(h,'Segona làmina',{}),view=select(h,'Disposició',{pair:'Costat per costat',over:'Superposició'}),sync=btn(h,'Zoom vinculat',()=>{linked=!linked;sync.textContent=linked?'Zoom vinculat':'Zoom lliure'}),linked=true;
 function registered(x){const d=x&&D[x.id];return d?.size&&d.points.length>=4}
 if(registered(n)){modes.add(new Option('Plànols georeferenciats','geo'));view.add(new Option('Ajust geogràfic · aproximat','geo'))}
 let op=make('input');op.type='range';op.value=50;op.setAttribute('aria-label','Opacitat');h.append(op);
 let stage=make('div','dues');dlg.append(stage);
 let panes=[0,1].map(i=>{
 let box=make('div','marc'),im=make('img'),caption=make('div','peu');box.append(im,caption);stage.append(box);
 let p={box,im,caption,z:1,x:0,y:0};function change(fn){for(let a of linked?panes:[p]){fn(a);paint(a)}}
 box.onwheel=e=>{e.preventDefault();change(a=>a.z=Math.max(.5,Math.min(45,a.z*Math.exp(-e.deltaY/450))))};
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);let x=e.clientX,y=e.clientY;box.onpointermove=e=>{if(!box.hasPointerCapture(e.pointerId))return;change(a=>{a.x+=e.clientX-x;a.y+=e.clientY-y});x=e.clientX;y=e.clientY}};
 im.draggable=false;return p});
 function paint(p){
 if(view.value==='geo'&&panes.every(a=>registered(a.n))){
 const points=panes.map(a=>D[a.n.id].points.slice(0,4).map(([pixel,[lon,lat]])=>[pixel,[lon,-Math.asinh(Math.tan(lat*Math.PI/180))*180/Math.PI]]));
 let all=points.flat().map(v=>v[1]),xs=all.map(v=>v[0]),ys=all.map(v=>v[1]),cx=(Math.max(...xs)+Math.min(...xs))/2,cy=(Math.max(...ys)+Math.min(...ys))/2,W=p.box.clientWidth,H=p.box.clientHeight;
 const sc=.65*p.z*Math.min(W/(Math.max(...xs)-Math.min(...xs)),H/(Math.max(...ys)-Math.min(...ys)));
 const mat=project4(points[panes.indexOf(p)].map(([v,[x,y]])=>[v,[(x-cx)*sc+W/2+p.x,(y-cy)*sc+H/2+p.y]]));
 if(mat){let [w,h]=D[p.n.id].size;Object.assign(p.im.style,{width:w+'px',height:h+'px',transformOrigin:'0 0',transform:mat,objectFit:'fill'});return}
 }
 Object.assign(p.im.style,{width:'100%',height:'100%',transformOrigin:'center',objectFit:'contain'});
 p.im.style.transform='translate('+p.x+'px,'+p.y+'px) scale('+p.z+')'}
 function fill(p,x){p.im.src=scanUrl(x.id,2200);p.im.alt=mapTitle(x);p.caption.textContent=(x.dateLabel||x.year||'s. d.')+' · '+mapTitle(x)+' · '+atlesCode(x);p.n=x}
 function cmpRegion(n){return region(n)||(!building()&&refs(n).find(v=>v.landmark===common)?.region)}
 function reset(){for(const p of panes){p.z=1;p.x=p.y=0;let r=p.n&&cmpRegion(p.n);if(r&&modes.value==='building'){let [x,y,w,h]=r.xywh,s=Math.min(p.box.clientWidth/r.width,p.box.clientHeight/r.height);p.z=.68*Math.min(p.box.clientWidth/w,p.box.clientHeight/h)/s;p.x=(r.width/2-x-w/2)*s*p.z;p.y=(r.height/2-y-h/2)*s*p.z}paint(p)}}
 function update(){let geo=view.querySelector('[value=geo]');if(geo){geo.disabled=!registered(panes[1].n);if(geo.disabled&&view.value==='geo')view.value='pair'}stage.classList.toggle('sobre',view.value!=='pair');op.hidden=view.value==='pair';op.oninput=()=>panes[1].im.style.opacity=op.hidden?1:op.value/100;op.oninput();reset()}
 fill(panes[0],n);
 choose.onchange=()=>{if(choose.value)fill(panes[1],byId.get(choose.value));else{panes[1].im.alt='';panes[1].im.removeAttribute('src');panes[1].caption.textContent='No hi ha cap altre exemplar disponible.';panes[1].n=null}update()};
 modes.onchange=()=>{if(modes.value==='geo')view.value='geo';choose.replaceChildren();for(let x of pool)if(n!==x&&({all:true,work:x.work_id===n.work_id,copy:x.parent_id===n.parent_id,geo:registered(x),building:!!cmpRegion(x)})[modes.value])choose.add(new Option((x.year||'s. d.')+' · '+mapTitle(x)+' · '+atlesCode(x),x.id));choose.onchange()};
 const common=refs(n).find(r=>r.region)?.landmark;
 if(region(n))modes.value='building';else if(!common)modes.options[3].disabled=true;
 view.onchange=update;btn(h,'−',()=>panes.forEach(p=>{p.z=Math.max(.5,p.z/1.3);paint(p)}));btn(h,'+',()=>panes.forEach(p=>{p.z*=1.3;paint(p)}));btn(h,'Enquadra',reset);modes.onchange()
}
btn(nav,'Temps',()=>timeMap());
// Project the exact image plane through four documented correspondences.
function project4(rows){
 // An unconstrained projective fit can send a sheet edge through infinity.
 const affine=()=>{
  let avg=[0,0,0,0],xx=0,xy=0,yy=0,xu=0,yu=0,xv=0,yv=0;
  for(let pair of rows)pair.flat().forEach((v,i)=>avg[i]+=v/rows.length);
  for(let row of rows){
   const [x,y,u,v]=row.flat().map((n,i)=>n-avg[i]);
   xx+=x*x;xy+=x*y;yy+=y*y;xu+=x*u;yu+=y*u;xv+=x*v;yv+=y*v
  }
  let den=xx*yy-xy*xy;if(Math.abs(den)<1e-8)return;
  const a=(xu*yy-yu*xy)/den,b=(yu*xx-xu*xy)/den,d=(xv*yy-yv*xy)/den,e=(yv*xx-xv*xy)/den;
  return 'matrix('+[a,d,b,e,avg[2]-a*avg[0]-b*avg[1],avg[3]-d*avg[0]-e*avg[1]]+')'
 };
 if(!rows.some(([p])=>p[0]===0&&p[1]===0))return affine();

 let m=rows.flatMap(([[x,y],[u,v]])=>[[x,y,1,0,0,0,-x*u,-y*u,u],[0,0,0,x,y,1,-x*v,-y*v,v]]);
 for(let i=0;i<8;i++){
 let k=i;for(let j=i+1;j<8;j++)if(Math.abs(m[j][i])>Math.abs(m[k][i]))k=j;
 [m[i],m[k]]=[m[k],m[i]];let f=m[i][i];if(Math.abs(f)<1e-9)return affine();
 m[i]=m[i].map(x=>x/f);
 for(let j=0;j<8;j++)if(j!==i){let a=m[j][i];m[j]=m[j].map((x,l)=>x-a*m[i][l])}
 }
 const [a,b,c,d,e,f,g,h]=m.map(x=>x[8]);if(rows.some(([[x,y]])=>1+g*x+h*y<.01))return affine();return 'matrix3d('+[a,d,0,g,b,e,0,h,0,0,1,0,c,f,0,1]+')'
}
function timeMap(){
 let [dlg,h]=workspace('Temps i territori'),role=select(h,'Capa',{land:'Lloc representat',view:'Punt de vista',print:'Lloc d’impressió',hold:'Lloc de conservació'}),period=select(h,'Interval',{t:'Totes les dates',25:'± 25 anys',10:'± 10 anys',0:'Any exacte'}),frame=make('div','terreny'),canvas=make('div','geoCanvas'),side=make('aside','rail'),foot=make('footer','barra'),year=make('input'),label=make('strong'),opacity=make('input'),rows=filterMatches(),land=edificisAtles.landmarks[building()];
 dlg.append(frame,foot);frame.append(canvas,side);
 period.value='t';
 const m=L.map(canvas,{zoomControl:false}).setView(land?.coordinates?.slice().reverse()||[41.388,2.17],land?15:12);
 L.control.zoom({position:'topright'}).addTo(m);
 let historical,stamp='',tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);
 const base=select(h,'Base cartogràfica',{auto:'Barcelona històrica',osm:'Mapa actual'});
 base.value='osm';base.onchange=()=>{if(base.value==='auto')m.setView([41.383,2.177],15);draw()};
 tiles.once('tileerror',()=>{if(base.value==='osm'&&m.getBounds().contains([41.383,2.177])&&m.getZoom()>=12){base.value='auto';m.setView([41.382,2.175],14);draw()}});
 function historic(){
 const y=[1500,1550,1600,1650,1700,1750,1823,1840,1859,1890,1903].reduce((a,b)=>Math.abs(a-year.value)<=Math.abs(b-year.value)?a:b);
 const key=base.value==='auto'?String(y):'';if(key===stamp)return;
 if(historical)historical.remove();stamp=key;
 if(key){historical=L.imageOverlay('/carta/'+y+'.svg',[m.unproject([8289*256,6117*256],14),m.unproject([8293*256,6121*256],14)],{pane:'tilePane',zIndex:300,attribution:'Carta Històrica · MUHBA · '+y+' · CC BY-NC-SA 4.0'}).addTo(m)}
 }
 let marks=L.layerGroup().addTo(m),sheet=make('img','geoSheet'),selected=null;
 m.getPanes().overlayPane.append(sheet);sheet.hidden=true;
 function align(){
 if(!selected)return;let d=D[selected.id],[w,h]=d.size;
 const pts=d.corners?.length===4?[[0,0],[w,0],[w,h],[0,h]].map((v,i)=>[v,d.corners[i]]):d.points;
 const mat=project4(pts.slice(0,4).map(([p,g])=>{let a=m.latLngToLayerPoint([g[1],g[0]]);return [p,[a.x,a.y]]}));
 sheet.hidden=!mat;if(mat)Object.assign(sheet.style,{width:w+'px',height:h+'px',transform:mat,opacity:opacity.value/100})
 }
 function clear(){selected=null;sheet.hidden=true;opacity.hidden=true;remove.hidden=true}
 const remove=btn(foot,'Retira la làmina',clear);year.type=opacity.type='range';year.min=1400;year.max=1930;year.value=date(byId.get(active))||1750;opacity.value=58;opacity.setAttribute('aria-label','Opacitat del plànol');year.setAttribute('aria-label','Any');foot.prepend(label,year);foot.append(opacity);clear();opacity.oninput=align;
 function points(n){
 const d=D[n.id];
 if(role.value==='print'||role.value==='hold'){
 const c=({...cities,Rotterdam:[4.48,51.92]})[role.value==='print'?cityOf(n):d.holdingCity];return Array.isArray(c)?[c]:[]}
 if(role.value==='view')return d.loc.filter(x=>x[0]==='viewpoint').map(x=>x[1]);
 const a=refs(n).filter(r=>!building()||r.landmark===building()).map(r=>edificisAtles.landmarks[r.landmark]?.coordinates).filter(Boolean);
 return a.concat(d.loc.filter(x=>x[0]!=='viewpoint').map(x=>x[1]))
 }
 function draw(){
 historic();marks.clearLayers();side.replaceChildren();label.textContent=period.value==='t'?'Tots els anys':year.value;
 const z=m.getZoom(),bounds=m.getBounds(),groups=new Map(),visible=[];
 const score=n=>{let g=D[n.id].group;return (z<10?g==='Regional maps':z<15?/plan/i.test(g):z<17?/Street|Panorama|Building/.test(g):refs(n).length)?0:1};
 const dated=rows.filter(n=>period.value==='t'||date(n)&&Math.abs(date(n)-year.value)<=+period.value);
 for(const n of dated){let found=false;for(const p of points(n)){let v=[p[1],p[0]];if(!bounds.contains(v))continue;found=true;let k=v.join();if(!groups.has(k))groups.set(k,{v,set:new Set});groups.get(k).set.add(n)}if(found)visible.push(n)}
 if(selected&&!dated.includes(selected))clear();
 visible.sort((a,b)=>score(a)-score(b)||(period.value==='t'?((date(a)||9999)-(date(b)||9999)):Math.abs(date(a)-year.value)-Math.abs(date(b)-year.value)));
 for(let {v,set} of groups.values())L.circleMarker(v,{radius:5+Math.min(10,Math.log2(set.size)),weight:2,color:'#fff',fillColor:'#a52d26',fillOpacity:.92}).bindTooltip(String(set.size)).addTo(marks).on('click',()=>list([...set]));
 function list(items){
 side.replaceChildren();side.append(make('strong','',items.length+' de '+dated.length+' fitxes'),make('small','muted',z<10?'Prioritat als mapes territorials':z<15?'Prioritat als plànols':'Prioritat als detalls i les vistes'));
 if(items!==visible)btn(side,'Torna a la zona',()=>list(visible));
 if(!items.length)side.append(make('p','','Cap coordenada disponible en aquesta zona i període. Amplia l’àmbit o canvia la capa.'));
 for(let n of items){let d=D[n.id],row=make('article'),b=btn(row,(date(n)||'s. d.')+' · '+mapTitle(n),()=>{dlg.close();openRecordDetail(n.id)});
 if(media[n.id]){let im=make('img');im.loading='lazy';im.src=cards.get(n.id).querySelector('img').src;im.alt='';im.onerror=()=>{if(!im.src.includes('#atles-'))im.remove()};b.prepend(im)}
 if(role.value==='land'&&media[n.id]&&d.size&&(d.corners?.length===4||d.points.length>=4))btn(row,'Superposa · ajust aproximat',()=>{selected=n;opacity.hidden=remove.hidden=false;sheet.src=scanUrl(n.id,2200);m.fitBounds((d.corners?.length?d.corners:d.points.map(f=>f[1])).map(p=>[p[1],p[0]]),{padding:[45,45],maxZoom:16});align()});
 if(role.value==='view'&&d.view?.length>=3)btn(row,'Camp de visió',()=>L.polygon(d.view.map(p=>[p[1],p[0]]),{color:'#9a3e27'}).addTo(marks));
 side.append(row)}
 }list(visible);align()
 }
 role.onchange=()=>{clear();base.value='osm';m.setView([41.39,2.17],['print','hold'].includes(role.value)?4:12);draw()};
 period.onchange=draw;year.oninput=()=>{if(period.value==='t')period.value='25';draw()};
 btn(h,'A prop meu',e=>{let b=e.currentTarget;if(!navigator.geolocation){b.textContent='Ubicació no disponible';return}b.textContent='Localitzant…';navigator.geolocation.getCurrentPosition(p=>{b.textContent='A prop meu';m.setView([p.coords.latitude,p.coords.longitude],16)},()=>b.textContent='Ubicació no disponible')});
 m.on('moveend',draw);m.on('zoomend',align);dlg.addEventListener('close',()=>m.remove());requestAnimationFrame(()=>{m.invalidateSize();draw()})
}
if(!$('recordDetail').hidden)window.fitxaNova(byId.get(detailState.id));else show();
})();
