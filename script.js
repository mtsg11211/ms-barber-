document.addEventListener('play', event => {
 if(event.target.tagName === 'VIDEO') document.querySelectorAll('video').forEach(video=>{if(video!==event.target)video.pause()})
},true);
const logo = document.querySelector('#emblema');
if (logo) {
 const btn = document.querySelector('.motion');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 function update() {
  btn.hidden = !!logo.error;
  btn.textContent = logo.paused ? '▶' : 'Ⅱ';
  btn.setAttribute('aria-label',logo.paused?'Reproducir animación':'Pausar animación');
 }
 function start() { logo.muted=true; logo.play().catch(update); }
 btn.onclick = () => logo.paused ? start() : logo.pause();
 for (const type of ['play','pause','error']) logo.addEventListener(type,update);
 update();
 if(!reduced.matches) start();
 reduced.addEventListener('change',()=>{if(reduced.matches)logo.pause()});
}
