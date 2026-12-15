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

const snowfall=document.createElement('div');
snowfall.className='snowfall';
snowfall.setAttribute('aria-hidden','true');
for(let i=0;i<24;i++){
  const flake=document.createElement('span');
  flake.style.setProperty('--snow-x',(Math.random()*100).toFixed(2)+'vw');
  flake.style.setProperty('--snow-size',(2+Math.random()*2.5).toFixed(1)+'px');
  flake.style.setProperty('--snow-duration',(14+Math.random()*12).toFixed(1)+'s');
  flake.style.setProperty('--snow-delay',(-Math.random()*26).toFixed(1)+'s');
  flake.style.setProperty('--snow-drift',(-25+Math.random()*50).toFixed(1)+'px');
  snowfall.append(flake);
}
document.body.append(snowfall);
document.addEventListener('visibilitychange',()=>snowfall.classList.toggle('is-paused',document.hidden));
