// The opening is a choreographed preparation scene, built from original cutout assets.
(() => {
 const stage=document.querySelector('#assembly-stage');
 const hero=document.querySelector('.hero');
 const caption=document.querySelector('#assembly-caption');
 const replay=document.querySelector('#replay-assembly');
 const skip=document.querySelector('#skip-assembly');
 const pause=document.querySelector('#pause-assembly');
 const progress=document.querySelector('#assembly-progress');
 const ns='http://www.w3.org/2000/svg';
 const duration=14.6;
 let seed=2741;
 const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 // Each cheese curl travels from the grater to its own landing position.
 for(let i=0;i<290;i++){
  const angle=random()*Math.PI*2,radius=Math.sqrt(random())*192;
  const x=300+Math.cos(angle)*radius,y=300+Math.sin(angle)*radius;
  const wrapper=document.createElementNS(ns,'g');wrapper.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  const curl=document.createElementNS(ns,'path');
  const length=10+random()*17;
  curl.setAttribute('d',`M0 ${(-length/2).toFixed(1)} Q${(3+random()*5).toFixed(1)} 0 0 ${(length/2).toFixed(1)}`);
  curl.setAttribute('fill','none');curl.setAttribute('stroke',i%4===0?'#fff6ce':i%3===0?'#e2c777':'#f6e4ac');
  curl.setAttribute('stroke-width',(2.2+random()*2.6).toFixed(1));curl.setAttribute('stroke-linecap','round');
  curl.classList.add('cheese-shred');
  curl.style.setProperty('--fall-x',(360-x).toFixed(1)+'px');curl.style.setProperty('--fall-y',(207-y).toFixed(1)+'px');
  curl.style.setProperty('--land-angle',Math.round(random()*360)+'deg');
  curl.style.setProperty('--drop-delay',(5.3+i*.0096).toFixed(3)+'s');
  curl.style.setProperty('--flight-time',(.52+random()*.3).toFixed(2)+'s');
  wrapper.append(curl);document.querySelector('.cheese-layer').append(wrapper);
 }
 // A few larger curls make the build-up of grated cheese visible on smaller screens.
 for(let i=0;i<45;i++){
  const a=random()*Math.PI*2,r=Math.sqrt(random())*178,x=300+Math.cos(a)*r,y=300+Math.sin(a)*r;
  const wrapper=document.createElementNS(ns,'g');wrapper.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  const curl=document.createElementNS(ns,'path');curl.setAttribute('d','M-3-11Q7-1-2 12');curl.setAttribute('fill','none');curl.setAttribute('stroke','#fff0bd');curl.setAttribute('stroke-width','5.5');curl.setAttribute('stroke-linecap','round');curl.classList.add('cheese-shred');
  curl.style.setProperty('--fall-x',(360-x).toFixed(1)+'px');curl.style.setProperty('--fall-y',(207-y).toFixed(1)+'px');curl.style.setProperty('--land-angle',Math.round(random()*360)+'deg');curl.style.setProperty('--drop-delay',(5.5+i*.06).toFixed(3)+'s');curl.style.setProperty('--flight-time','.72s');wrapper.append(curl);document.querySelector('.cheese-layer').append(wrapper);
 }
 [[205,237,-35,.85],[350,190,25,.88],[416,337,60,.83],[280,393,-30,.86],[320,297,20,.8],[192,370,-55,.72],[393,430,35,.7]].forEach(([x,y,angle,scale],i)=>{
  const wrapper=document.createElementNS(ns,'g');wrapper.setAttribute('transform',`translate(${x} ${y})`);
  const leaf=document.createElementNS(ns,'g');leaf.classList.add('basil-piece');
  leaf.style.setProperty('--drop-delay',`${9.35+i*.24}s`);leaf.style.setProperty('--leaf-x',`${350-x}px`);leaf.style.setProperty('--leaf-y',`${245-y}px`);leaf.style.setProperty('--leaf-angle',angle+'deg');leaf.style.setProperty('--leaf-scale',scale);
  const photo=document.createElementNS(ns,'image');photo.setAttribute('href','assets/prep-basil-leaf.webp');photo.setAttribute('x','-46');photo.setAttribute('y','-49');photo.setAttribute('width','92');photo.setAttribute('height','98');leaf.append(photo);wrapper.append(leaf);document.querySelector('.basil-layer').append(wrapper);
 });
 const steps=[{at:0,text:'First, stretch the dough.'},{at:1.65,text:'Pour the tomato. Spread it to the edges.'},{at:5.1,text:'Freshly grated. Every little curl.'},{at:9.05,text:'A pinch of basil, by hand.'},{at:11.9,text:'Now let the fire do its thing.'},{at:13.6,text:'From the first pour to the final slice.'}];
 let raf=0,started=0,phase=-1,running=false,paused=false,pausedAt=0;
 function stop(){cancelAnimationFrame(raf);running=false;hero.classList.remove('assembly-running','assembly-loading','assembly-paused');paused=false;pause.hidden=true;pause.textContent='Pause';pause.setAttribute('aria-pressed','false');skip.hidden=true;replay.disabled=false;caption.textContent='MADE FROM SCRATCH. WORTH THE PULL.';progress.style.width='100%';}
 function tick(time){if(!running||paused)return;const elapsed=(time-started)/1000;const next=steps.reduce((found,s,i)=>elapsed>=s.at?i:found,0);if(next!==phase){phase=next;caption.textContent=steps[next].text;}progress.style.width=Math.min(100,elapsed/duration*100)+'%';if(elapsed>=duration){stop();return;}raf=requestAnimationFrame(tick);}
 function start(){if(document.body.classList.contains('no-motion')){caption.textContent='Motion is off. Enable it above to watch the making.';return;}cancelAnimationFrame(raf);hero.classList.remove('assembly-running','assembly-loading','assembly-paused');paused=false;pause.hidden=false;pause.textContent='Pause';pause.setAttribute('aria-pressed','false');void stage.offsetWidth;hero.classList.add('assembly-running');running=true;phase=-1;started=performance.now();skip.hidden=false;replay.disabled=true;raf=requestAnimationFrame(tick);}
 pause.addEventListener('click',()=>{if(!running)return;paused=!paused;hero.classList.toggle('assembly-paused',paused);pause.textContent=paused?'Resume':'Pause';pause.setAttribute('aria-pressed',paused);if(paused){pausedAt=performance.now();cancelAnimationFrame(raf);}else{started+=performance.now()-pausedAt;raf=requestAnimationFrame(tick);}});
 replay.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});start();});skip.addEventListener('click',stop);
 document.querySelector('#motion').addEventListener('click',()=>{if(document.body.classList.contains('no-motion'))stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stop();});
 const images=[...stage.querySelectorAll('img')];
 if(!document.body.classList.contains('no-motion')){hero.classList.add('assembly-loading');caption.textContent='Setting the kitchen scene…';}
 Promise.all(images.map(i=>i.decode().catch(()=>{}))).then(()=>{if(images.every(i=>i.naturalWidth>0)&&!document.body.classList.contains('no-motion'))start();else stop();});
})();
