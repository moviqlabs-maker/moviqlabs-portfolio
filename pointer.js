const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const halo = document.createElement('span');
halo.className = 'pointer-halo';
halo.setAttribute('aria-hidden','true');
document.body.append(halo);
document.addEventListener('pointermove', event => {
  if (!finePointer.matches || event.pointerType === 'touch') return;
  const control = event.target.closest('a,button');
  if (control) {
    const box = control.getBoundingClientRect();
    control.style.setProperty('--glow-x', (event.clientX-box.left)+'px');
    control.style.setProperty('--glow-y', (event.clientY-box.top)+'px');
  }
  if (reduceMotion.matches) return;
  halo.style.left = event.clientX+'px';
  halo.style.top = event.clientY+'px';
  halo.classList.toggle('over-control', Boolean(control));
  halo.hidden = false;
  halo.classList.add('visible');
});
document.addEventListener('pointerout', event => {
  if (!event.relatedTarget || event.relatedTarget.tagName === 'IFRAME') halo.hidden = true;
});
window.addEventListener('blur', () => halo.hidden = true);
function updateReadingProgress(){
  const distance=document.documentElement.scrollHeight-innerHeight;
  document.documentElement.style.setProperty('--scroll-progress',distance>0?Math.min(1,Math.max(0,scrollY/distance)):0);
}
let progressPending=false;
window.addEventListener('scroll',()=>{
  if(progressPending)return;
  progressPending=true;
  requestAnimationFrame(()=>{updateReadingProgress();progressPending=false});
},{passive:true});
window.addEventListener('resize',updateReadingProgress);
window.addEventListener('load',updateReadingProgress);
new ResizeObserver(updateReadingProgress).observe(document.body);
updateReadingProgress();
const touchHalo=document.createElement('span');
touchHalo.className='touch-halo';
touchHalo.setAttribute('aria-hidden','true');
let touchPointer=null;
function positionTouch(event){
  touchHalo.style.left=event.clientX+'px';
  touchHalo.style.top=event.clientY+'px';
}
document.addEventListener('pointerdown',event=>{
  if(event.pointerType!=='touch'||touchPointer!==null)return;
  touchPointer=event.pointerId;
  (event.target.closest('dialog')||document.body).append(touchHalo);
  positionTouch(event);
  touchHalo.className='touch-halo touch-active';
},{passive:true});
document.addEventListener('pointermove',event=>{
  if(event.pointerId===touchPointer)positionTouch(event);
},{passive:true});
function releaseTouch(event){
  if(event.pointerId!==touchPointer)return;
  touchPointer=null;
  touchHalo.className=reduceMotion.matches?'touch-halo':'touch-halo touch-release';
}
document.addEventListener('pointerup',releaseTouch,{passive:true});
document.addEventListener('pointercancel',releaseTouch,{passive:true});
window.addEventListener('blur',()=>{touchPointer=null;touchHalo.className='touch-halo'});


// Seasonal decorations share the page's motion preferences.
const winterLayer = document.createElement('div');
winterLayer.className = 'winter-flurries';
winterLayer.setAttribute('aria-hidden', 'true');
for (let index = 0; index < 28; index++) {
  const flake = document.createElement('span');
  flake.className = index % 4 === 0 ? 'winter-crystal' : 'winter-dot';
  flake.textContent = index % 4 === 0 ? '❄' : '';
  flake.style.setProperty('--winter-left', Math.random() * 100 + 'vw');
  flake.style.setProperty('--winter-size', (index % 4 === 0 ? 12 + Math.random() * 7 : 3 + Math.random() * 3) + 'px');
  flake.style.setProperty('--winter-time', 16 + Math.random() * 18 + 's');
  flake.style.setProperty('--winter-delay', -Math.random() * 34 + 's');
  flake.style.setProperty('--winter-drift', -35 + Math.random() * 70 + 'px');
  winterLayer.append(flake);
}
document.body.append(winterLayer);
const holidayHeader = document.querySelector('header');
if (holidayHeader) {
  const lights = document.createElement('div');
  lights.className = 'winter-lights';
  lights.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 24; index++) {
    const bulb = document.createElement('i');
    bulb.style.setProperty('--bulb-delay', -(index % 5) + 's');
    lights.append(bulb);
  }
  holidayHeader.append(lights);
}
for (const logo of document.querySelectorAll('header .normal-brand, .logo-aura')) {
  const hat = document.createElement('span');
  hat.className = 'winter-hat';
  hat.setAttribute('aria-hidden', 'true');
  logo.append(hat);
}
document.addEventListener('visibilitychange', () => {
  document.documentElement.classList.toggle('winter-paused', document.hidden);
});
