window.ATLES_TALLER_URL = "https://taller.atles.es/";

// Frame only catalogue thumbnails. The full-sheet viewer retains its own source.
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('indexGrid');
  const filter = document.getElementById('edifici');
  if (!grid || !filter) return;

  function frame(card, landmark) {
    const img = card.querySelector('.index-image img');
    if (!img || img.dataset.framed) return;
    const id = card.dataset.copies.split(' ').find(key =>
      cards.get(key)?.querySelector('img')?.src === img.src);
    if (!id || !media[id]) return;
    const r = edificisAtles.records[id]?.find(ref =>
      ref.landmark === landmark && ref.region?.xywh &&
      (mateixaImatge(img.src, ref.region.image) || (media[id].direct && mateixaImatge(media[id].files?.[0],ref.region.image))))?.region;
    if (r) crop(img,r,landmark);
  }
  function crop(img,r,landmark,missing) {
    const [x,y,w,h] = r.xywh, W = r.width, H = r.height;
    if (![x,y,w,h,W,H].every(Number.isFinite) || Math.min(w,h,W,H)<=0 ||
        x<0 || y<0 || x+w>W || y+h>H) return;
    const ratio = 11/7;
    const width = Math.min(W,H*ratio,1.55*Math.max(w,h*ratio));
    const height = width/ratio;
    if (width<w || height<h) return;
    const left = Math.max(0,Math.min(W-width,x+w/2-width/2));
    const top = Math.max(0,Math.min(H-height,y+h/2-height/2));
    const original = img.src;
    img.dataset.framed = landmark;
    const fallback = () => {
      img.onload = img.onerror = null;
      img.removeAttribute('style');
      if(missing) missing(); else img.src = original;
    };
    const full = () => {
      img.onerror = fallback;
      img.onload = () => {
        if (Math.abs(img.naturalWidth/img.naturalHeight*H/W-1)>.012) return fallback();
        Object.assign(img.style,{position:'absolute',maxWidth:'none',maxHeight:'none',
          width:100*W/width+'%',height:100*H/height+'%',objectFit:'fill',
          left:-100*left/width+'%',top:-100*top/height+'%'});
      };
      img.src = r.image;
    };
    const url = new URL(r.image,location.href);
    if (/\/iiif\/(2|3)\/.+\/full\/(?:full|max)\/0\/default\.jpg$/.test(url.pathname)) {
      const area = [left,top,width,height].map(Math.floor).join(',');
      const size = Math.min(960,Math.floor(width));
      url.pathname = url.pathname.replace(/\/full\/[^/]+\/0\//,'/'+area+'/'+size+',/0/');
      img.onerror = full;
      img.onload = () => {
        if (Math.abs(img.naturalWidth/img.naturalHeight-ratio)>.06) return full();
        img.style.objectFit='cover';
      };
      img.src = url.href;
    } else full();
  }
  const categories=['Plànols i mapes','Plànols amb vistes','Vistes','Façanes i alçats','Interiors','Detalls arquitectònics','Altres representacions'];
  const simplify=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function classify(card){
    const ids=card.dataset.copies.split(' ');
    const id=ids.find(k=>byId.get(k)?.certainty!=='provisional')||ids[0];
    const n=byId.get(id),group=cards.get(id)?.dataset.group;
    const ref=edificisAtles.records[id]?.find(v=>v.landmark===filter.value);
    const kind=simplify([ref?.depiction,ref?.role,n?.editorialKind].join(' '));
    const title=simplify([card.querySelector('.index-title')?.textContent,n?.map_title].join(' '));
    const facet=text=>{
      if(/\b(interiors?|interieure?s?|interno|inside|claustre|claustro|cloister|nau central|nave central)\b/.test(text))return 4;
      if(/\b(detalls?|detalles?|details?|particolare|capitells?|capiteles?|chapiteaux|rosassa|roseton|portada|portalada)\b/.test(text))return 5;
      if(/\b(facana|facanes|facadas?|fachadas?|facades?|facciata|frontispici|alcats?|alzados?|elevations?|elevacio|elevacion|front elevation)\b/.test(text))return 3;
      return -1;
    };
    const specific=facet(kind);
    if(specific>=0)return specific;
    if(group==='Plans with views'||kind.includes('planols amb vistes'))return 1;
    if(['City plans','Regional maps','Harbour plans'].includes(group)||/\b(planols?|planta|mapes?)\b/.test(kind))return 0;
    const hint=facet(title);
    if(hint>=0)return hint;
    if(/\b(planta|ground plan|floor plan|planol|plano de)\b/.test(title))return 0;
    if(['Panoramas','Harbour views','Bird’s-eye views','Street scenes','Travel scenes','Buildings'].includes(group)||/\b(vistes?|panoramiques?|views?|vues?|vistas?)\b/.test(kind+' '+title))return 2;
    return 6;
  }
  const headingStyle=document.createElement('style');
  headingStyle.textContent=`
    #indexGrid .building-group{grid-column:1/-1;display:flex;align-items:baseline;gap:10px;margin:14px 0 -4px;color:var(--ink);font:inherit;font-size:19px;font-weight:650;line-height:1.3}
    #indexGrid .building-group:first-child{margin-top:2px}
    #indexGrid .building-group small{font-size:14px;font-weight:400;color:inherit;opacity:.72;font-variant-numeric:tabular-nums}
    #indexGrid .building-group:after{content:"";align-self:center;flex:1;height:1px;background:var(--line);margin-left:4px}
  `;
  document.head.append(headingStyle);
  function refresh(){
    if(!filter.value||grid.querySelector('.building-group'))return;
    const groups=categories.map(()=>[]);
    for(const card of grid.querySelectorAll('.index-card')){
      groups[classify(card)].push(card);
      frame(card,filter.value);
    }
    if(!groups.some(g=>g.length))return;
    const output=document.createDocumentFragment();
    groups.forEach((items,i)=>{
      if(!items.length)return;
      const h=document.createElement('h2'),count=document.createElement('small');
      h.className='building-group';h.textContent=categories[i];count.textContent=items.length;
      h.append(count);output.append(h,...items);
    });
    grid.replaceChildren(output);
  }
  new MutationObserver(refresh).observe(grid,{childList:true});
  refresh();
  const style=document.createElement('style');
  style.textContent=`
  #edificiToggle,#edificiOverlay{display:none!important}
  .atles-strip{display:flex;gap:6px;overflow-x:auto;align-items:stretch;padding:10px 0 3px}
  .atles-strip .related-copy{flex:0 0 96px;box-sizing:border-box;border:1px solid transparent;color:inherit;text-decoration:none;overflow-wrap:anywhere}
  .atles-strip .related-copy:is(:hover,:focus-visible,.hit){background:var(--brand-soft);border-color:var(--brand);outline-offset:-2px}
  .atles-strip .atles-cut{position:relative;width:100%;aspect-ratio:11/7;overflow:hidden;border-radius:2px;display:grid;place-items:center;background:var(--brand-soft)}
  .atles-cut img{display:block;width:100%;height:100%}
  .atles-cut:empty:after{content:'Sense detall';font-size:11px;opacity:.72}
  .atles-tip{position:fixed;pointer-events:none;z-index:2147483647;background:#232322;color:white;padding:5px 9px;border-radius:4px;font:500 14px/1.3 system-ui;max-width:min(260px,80vw)}
  `;
  document.head.append(style);
  const tip=create('div','atles-tip');
  tip.hidden=true;
  let active;
  function clear(){tip.hidden=true;active?.classList.remove('hit');active=null}
  const refs=id=>edificisAtles.records[id]||[];
  const name=ref=>edificisAtles.landmarks[ref.landmark].name;
  actualitzaPuntsEdifici=clear;
  mostraEdificis=n=>{
    clear();
    const info=el('recordDetailInfo');
    info.querySelector('.edifici-ref')?.remove();
    if(!refs(n.id).length)return;
    const section=create('section','edifici-ref'),head=create('strong',null,'Edificis i monuments');
    head.prepend(icona('building_bank'));
    const strip=create('div','atles-strip');
    for(const ref of refs(n.id)){
      const link=edificiLink(ref,'related-copy'),cut=create('span','atles-cut');
      link.replaceChildren(cut,create('span',null,name(ref)));
      link.title=[ref.role,ref.confidence,ref.evidence].filter(Boolean).join(' · ');
      const r=ref.region;
      if(r?.xywh && r.image && media[n.id] && (mateixaImatge(el('recordDetailImage').src,r.image) ||
        (media[n.id].direct && mateixaImatge(media[n.id].files?.[0],r.image)))){
        const img=new Image();img.alt='';img.decoding='async';cut.append(img);
        crop(img,r,ref.landmark,()=>img.remove());
      }
      strip.append(link);
    }
    section.append(head,strip);info.insertBefore(section,info.querySelector(':scope > .iiif-record'));
  };
  if(detailState.id && !el('recordDetail').hidden)mostraEdificis(byId.get(detailState.id));

  function inside(r,x,y){
    const [a,b,w,h]=r.xywh;
    if(x<a||x>a+w||y<b||y>b+h)return false;
    const p=r.polygon;
    if(!p||p.length<3)return true;
    let hit=false;
    for(let i=0,j=p.length-1;i<p.length;j=i++){
      const [u,v]=p[i],[s,t]=p[j];
      if((v>y)!=(t>y)&&x<(s-u)*(y-v)/(t-v)+u)hit=!hit;
    }
    return hit;
  }
  function track(img,host){
    host.addEventListener('pointermove',e=>{
      if(!img.naturalWidth || !img.complete)return clear();
      const b=img.getBoundingClientRect(),aspect=img.naturalWidth/img.naturalHeight;
      const w=Math.min(b.width,b.height*aspect),h=w/aspect;
      const x=(e.clientX-b.left-(b.width-w)/2)/w,y=(e.clientY-b.top-(b.height-h)/2)/h;
      const id=routes.get(img.getAttribute('src'))?.id||detailState.id;
      let best=-1,area=Infinity;
      refs(id).forEach(({region:r},i)=>{
        if(!r?.xywh||!mateixaImatge(img.currentSrc||img.src,r.image)||Math.abs(aspect*r.height/r.width-1)>.012)return;
        const size=r.xywh[2]*r.xywh[3]/(r.width*r.height);
        if(size<area&&inside(r,x*r.width,y*r.height)){area=size;best=i}
      });
      if(best<0)return clear();
      const target=img.closest('dialog')||document.body;
      if(tip.parentNode!==target)target.append(tip);
      const item=document.querySelector('.atles-strip')?.children[best];
      if(active!==item){active?.classList.remove('hit');active=item;active?.classList.add('hit')}
      tip.textContent=name(refs(id)[best]);tip.hidden=false;
      tip.style.left=Math.max(5,Math.min(innerWidth-tip.offsetWidth-6,e.clientX+12))+'px';
      tip.style.top=(e.clientY>tip.offsetHeight+16?e.clientY-tip.offsetHeight-10:e.clientY+14)+'px';
    });
    for(const event of ['pointerleave','pointercancel','click'])host.addEventListener(event,clear);
    img.addEventListener('load',clear);
  }
  track(el('recordDetailImage'),el('recordDetailZoom'));
  track(el('big'),el('big'));
  el('viewer').addEventListener('close',clear);
  window.addEventListener('scroll',clear,true);
  window.addEventListener('blur',clear);
});
