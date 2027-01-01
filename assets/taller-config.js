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
    if (!r) return;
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
      img.src = original;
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
    if (/\/iiif\/(2|3)\/.+\/full\/[^/]+\/0\/default\.jpg$/.test(url.pathname)) {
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
  function refresh(){
    if (filter.value) grid.querySelectorAll('.index-card').forEach(c=>frame(c,filter.value));
  }
  new MutationObserver(refresh).observe(grid,{childList:true});
  refresh();
});
