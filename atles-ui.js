(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
class Llibres extends HTMLElement{
 connectedCallback(){
  if(!this.firstChild){
   this.setAttribute('role','status');this.setAttribute('aria-label','Carregant la imatge');
   this.innerHTML='<svg viewBox="0 0 140 140" aria-hidden="true">'+[0,1,2,3].map(()=>'<rect x="-6" y="-32.5" width="12" height="65" fill="currentColor"/>').join('')+'</svg>';
   this.bars=[...this.querySelectorAll('rect')];
  }
  this.draw(0);visible.observe(this)
 }
 disconnectedCallback(){visible.unobserve(this);active.delete(this)}
 draw(time){
  let t=reduce.matches?0:time%2350;
  this.bars.forEach((bar,i)=>{
    const x=41.5+19*i;
    const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*x*(10+x*(6*x-15))};
    const a=smooth((t-150-(3-i)*64)/610),b=smooth((t-960)/1050),c=smooth((t-1740-i*40)/440);
    const r=a*(1-c),l=1+.19*Math.sin(b*Math.PI);
    const angle=(i===3?19:0)*(1-a)+90*a+270*b+(i===3?19:0)*c;
    bar.setAttribute('transform','translate('+(x+(70-x)*r+5*Math.sin(a*Math.PI))+' '+(70+10*Math.sin(a*Math.PI)) +') rotate('+angle+') scale(1 '+l+')')
  })
 }
}
const active=new Set();let frame=0;
function animate(now){frame=0;for(const e of active)e.draw(now-e.start);if(active.size&&!reduce.matches)frame=requestAnimationFrame(animate)}
const visible=new IntersectionObserver(entries=>{for(const {target:e,isIntersecting:on} of entries){if(on&&e.isConnected){active.add(e);e.start=performance.now()}else active.delete(e)}if(!frame)frame=requestAnimationFrame(animate)});
customElements.define('atles-llibres',Llibres);
const pending=new WeakMap();
function stop(img){pending.get(img)?.remove();pending.delete(img);img.classList.remove('entrant')}
function start(img){
 stop(img);
 if(!img.isConnected||!img.src||img.src.startsWith('data:')||img.complete||img.closest('.leaflet-container'))return;
 const host=img.parentElement;
 if(getComputedStyle(host).position==='static')host.classList.add('espera-host');
 const loader=document.createElement('atles-llibres');pending.set(img,loader);img.classList.add('entrant');host.append(loader)
}
function imgs(n,fn){if(n.nodeType!==1)return;if(n.matches('img'))fn(n);else if(!n.matches('atles-llibres,svg,rect'))n.querySelectorAll('img').forEach(fn)}
new MutationObserver(list=>{for(const r of list){
 if(r.type==='attributes'){if(r.target.tagName==='IMG')start(r.target);continue}
 r.removedNodes.forEach(n=>imgs(n,stop));r.addedNodes.forEach(n=>imgs(n,start))
}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
for(const ev of ['load','error'])document.addEventListener(ev,e=>{if(e.target.tagName==='IMG'&&e.target.complete)stop(e.target)},true);
document.querySelectorAll('img').forEach(start);
})();
const seglesCarta=[1500,1550,1600,1650,1700,1750,1823,1840,1859,1890,1903];
const baseCarta='https://www.barcelona.cat/museuhistoria/cartahistorica/';
let miniCarta=null,observaCarta;
function netejaCarta(){observaCarta?.disconnect();miniCarta?.remove();miniCarta=null;document.getElementById('blocCarta')?.remove()}
function llocHistoric(n,scene){
 const txt=[n.map_title,n.title,scene?.title,lectures[n.id].orig.join(' '),scene?.label].join(' ');
 if(/santa mar[ií]a del pi\b/i.test(txt))return {lat:41.38188,lng:2.17388,label:'Santa Maria del Pi',role:'subject'};
 if(/santa mar[ií]a del mar\b/i.test(txt))return {lat:41.38396,lng:2.18192,label:'Santa Maria del Mar',role:'subject'};
 const point=scene?.locations[0];if(!point)return null;
 return {...point,label:llocsCa[scene.label]||scene.label.split(' · ')[0]}
}
function cartaPerFitxa(n){
 netejaCarta();
 const scene=sceneIndex.get(n.id),group=cards.get(n.id).dataset.group;
 if(!scene&&!['City plans','Harbour plans','Plans with views','Bird’s-eye views','Panoramas','Harbour views','Street scenes','Buildings','Historical scenes'].includes(group))return;
 const lloc=llocHistoric(n,scene);
 const any=Number(n.year)||null;
 const nearest=any?seglesCarta.reduce((a,b)=>Math.abs(a-any)<=Math.abs(b-any)?a:b):null;
 const box=create('div','bloc-carta'),head=create('div','cap-carta'),title=create('strong',null,'Barcelona històrica'),list=create('select');
 box.id='blocCarta';list.setAttribute('aria-label','Any de la Carta Històrica');if(!any)list.add(new Option('Tria un any',''));
 for(const y of seglesCarta)list.add(new Option(y,y));list.value=nearest||'';
 title.prepend(icona('map'));head.append(title,list);
 const status=create('div','carta-data'),area=create('div','carta-mapa'),legend=create('div','carta-lloc');
 area.setAttribute('aria-label','Carta Històrica de Barcelona');area.setAttribute('role','region');
 legend.textContent=lloc?({viewpoint:'Punt de vista aproximat',scene:'Zona de l’escena',subject:'Lloc representat'}[lloc.role]||'Ubicació aproximada')+' · '+lloc.label:(group==='City plans'?'Vista general de la ciutat':'Sense localització precisa');
 const credit=create('div','carta-font');credit.innerHTML='<a target="_blank" rel="noopener" href="'+baseCarta+'">Carta Històrica de Barcelona · MUHBA ↗</a> · Adaptació cartogràfica · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>';
 box.append(head,status,area,legend,credit);
 el('recordDetailInfo').after(box);
 let overlay,marker,wait;
 function loadYear(){
  const y=+list.value;
  area.hidden=!y;legend.hidden=!y;
  if(!y){status.textContent='Obra sense data. Tria una època per consultar el mapa.';return}
  status.textContent=(any?'Obra · '+String(n.dateLabel||any).replace(/^c\s*\.\s*/,'c. ')+'   /   ':'Sense data   /   ')+'Mapa · '+y+(nearest&&nearest!==any&&y===nearest?' (any disponible més proper)':'');
  const west=['1823','1840'].includes(String(y))?8288:8289;
  if(!miniCarta){
   miniCarta=L.map(area,{attributionControl:false,scrollWheelZoom:false,zoomSnap:0.25,minZoom:13,maxZoom:18,zoomControl:false,keyboard:true});
   L.control.zoom({zoomInTitle:'Amplia',zoomOutTitle:'Allunya'}).addTo(miniCarta);
   observaCarta=new ResizeObserver(()=>miniCarta?.invalidateSize({pan:false}));observaCarta.observe(area)
  }
  const m=miniCarta,corner=(x,y)=>m.unproject([256*x,256*y],14);
  const bounds=L.latLngBounds(corner(west,6121),corner(8293,6117));
  m.setMaxBounds(bounds);
  if(overlay)overlay.remove();if(marker)marker.remove();wait?.remove();
  const center=lloc?[lloc.lat,lloc.lng]:[41.383,2.176];
  const target=lloc&&bounds.contains(center);
  const city=[41.383,2.176];
  if(target&&m.distance(center,city)>900){
   m.fitBounds([center,city],{paddingTopLeft:[50,44],paddingBottomRight:[28,26],maxZoom:15,animate:false})
  }else m.setView(target?center:city,target?(lloc.role==='subject'?16:15):14,{animate:false});
  legend.hidden=!!lloc&&!target;
  wait=create('atles-llibres');area.append(wait);
  const img=L.imageOverlay('./carta/'+y+'.svg',bounds,{alt:'Barcelona l’any '+y,interactive:false});
  overlay=img;
  img.once('load',()=>{if(overlay!==img||miniCarta!==m)return;wait.remove();
   if(target){marker=L.marker(center,{title:lloc.label,alt:lloc.label,icon:L.divIcon({className:'agulla',iconSize:[28,36],iconAnchor:[14,34],html:'<svg viewBox="0 0 28 36"><path d="M14 34C11 30 2 21 2 14a12 12 0 0 1 24 0c0 7-9 16-12 20Z" fill="#a31722" stroke="white" stroke-width="2"/><circle cx="14" cy="14" r="4.5" fill="white"/></svg>'})}).addTo(m).bindTooltip(lloc.label,{direction:'top',offset:[0,-33]})}
  }).once('error',()=>{if(overlay===img){wait.remove();status.textContent='Mapa no disponible. Consulta la font del MUHBA.'}}).addTo(m)
 }
 list.onchange=loadYear;loadYear()
}
const llocsCa={
'Barcelona plain · inland approach':'Pla de Barcelona · accés des de l’interior',
'Lower Montjuïc · Miramar side':'Montjuïc · vessant de Miramar',
'Barcelona · historic centre':'Barcelona · centre històric',
'Port Vell · inner basin':'Port Vell · dàrsena interior',
'Cathedral · Porta de Sant Iu':'Catedral · porta de Sant Iu',
'Palau Reial Major · Inquisition site':'Palau Reial Major · seu de la Inquisició',
'La Barceloneta · harbour quay':'La Barceloneta · moll del port',
'Camí de Sarrià · Barcelona plain':'Camí de Sarrià · pla de Barcelona',
'Sarrià · Caputxins gardens':'Sarrià · jardins dels Caputxins',
'Cathedral · cloister':'Catedral · claustre',
'Pla de Palau · former customs house':'Pla de Palau · antiga duana',
'Ciutadella · former fortress grounds':'Ciutadella · antiga fortalesa',
'Above the coastal railway stations':'Estacions de la línia de la costa',
'Mediterranean · off the old harbour':'Mediterrània · davant del port antic',
'Old harbour mole · Torre del Rellotge area':'Moll del port antic · torre del Rellotge',
'Montjuïc · city-facing slopes':'Montjuïc · vessant de la ciutat',
'Eastern defences · La Ribera and Ciutadella':'Defenses orientals · la Ribera i la Ciutadella',
'Above the old port entrance':'Bocana del port antic'
};
function icona(name){
 const i=document.createElement('span');i.className='icona-fitxa';i.setAttribute('aria-hidden','true');i.innerHTML=fluent[name]||fluent.info;return i
}
function preparaFitxa(n){
 const info=el('recordDetailInfo');
 const codes={'Contributors':'people','Autoria i col·laboracions':'people','Autor':'person','Author':'person','Place':'location','Lloc':'location','Date':'calendar_ltr','Data':'calendar_ltr','Editor':'book_open','Publisher':'book_open','Printer':'print','Impressor':'print','Dimensions':'ruler','Language':'translate','Llengua':'translate','Collection':'building_bank','Col·lecció':'building_bank','Col·lecció catalogada':'building_bank','Catalogue collection':'building_bank','Reference':'archive','Referència':'archive','Atles ID':'number_symbol','Codi de l’Atles':'number_symbol','Technique':'draw_image','Tècnica':'draw_image','Scan source':'archive','Origen de la digitalització':'archive','Publicació':'library','Publication':'library'};
 for(const dt of info.querySelectorAll('dt')){
  const key=dt.textContent.trim();
  if(['Inscription','Inscripció'].includes(key)){dt.nextElementSibling?.remove();dt.remove();continue}
  dt.prepend(icona(codes[key]||'info'))
 }
 for(const det of info.querySelectorAll('details')){
 const summary=det.querySelector('summary');
 if(summary&&/inscripcions|transcription/i.test(summary.textContent)){
 summary.textContent='Fonts i classificació';
 for(const p of det.querySelectorAll('p'))if(!/^(Atles de Barcelona|Type|Tipus|Subject|Tema|Atlas index|Índex de l’atles|Credit|Crèdits|Imprint as listed|Peu d’impremta|Reference|Referència) ·/.test(p.textContent))p.remove()
 }
 if(summary&&/lineage|genealogia/i.test(summary.textContent))det.remove();
 }
 const panel=el('recordDetail').querySelector('.record-detail-layout');
 panel.querySelector('.lectura')?.remove();
 const section=create('details','lectura'),summary=create('summary'),label=create('strong',null,'Transcripció');
 label.prepend(icona('text_quote'));summary.append(label,create('span',null,lectures[n.id].orig.length?'Original i traducció':'Pendent'));
 section.append(summary);panel.append(section);presentText(n.id,section);
}
