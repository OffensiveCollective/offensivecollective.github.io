'use strict';
// This file runs after site.js. Its motion button shares the homepage labels.
(()=>{
  const canvas=byId('art'),ctx=canvas.getContext('2d');
  const artex=project==='artex';
  const draw=artex?drawArtex:drawIris;
  const w=canvas.width,h=canvas.height;
  const dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));
  canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
  const control=byId('mode');
  let visible=true,clock=0,previous=0,frame=0,drag=null;
  let x=0,y=0,amount=0,target=0;
  const limit=(v,min,max)=>Math.max(min,Math.min(v,max));
  function render(){draw(ctx,clock,x,y,amount)}
  function schedule(){
    if(!frame&&visible&&!document.hidden&&(running||amount!==target))frame=requestAnimationFrame(step);
  }
  function step(now){
    frame=0;
    if(document.hidden||!visible)return;
    const dt=Math.min(.09,(now-previous)/1000);
    if(dt>=1/25){
      previous=now;
      if(running&&!drag)clock+=dt;
      amount+=(target-amount)*(1-Math.exp(-7*dt));
      if(Math.abs(target-amount)<.004)amount=target;
      render();
    }
    schedule();
  }
  function setRunning(on){running=on;updateMotion();schedule()}
  control.onclick=()=>{
    target=1-target;
    control.setAttribute('aria-pressed',String(!!target));
    if(reduced.matches||!running){amount=target;render()}else schedule();
  };
  motion.onclick=()=>setRunning(!running);
  reduced.addEventListener('change',e=>setRunning(!e.matches));
  document.addEventListener('visibilitychange',schedule);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;schedule();
  }).observe(canvas);
  function point(e){
    const rect=canvas.getBoundingClientRect();
    x=limit(((e.clientX-rect.left)/rect.width-.5)*2.5,-1,1);
    y=limit(((e.clientY-rect.top)/rect.height-.5)*2.5,-1,1);
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    drag=[e.clientX,e.clientY,x,y];canvas.setPointerCapture(e.pointerId);
    if(!artex){point(e);render()}
  };
  canvas.onpointermove=e=>{
    if(!e.isPrimary)return;
    if(!artex){
      if(!drag&&(!running||e.pointerType!=='mouse'))return;
      point(e);
    }else{
      if(!drag)return;
      x=drag[2]+(e.clientX-drag[0])*5/canvas.clientWidth;
      y=limit(drag[3]-(e.clientY-drag[1])*3/canvas.clientWidth,-.7,.7);
    }
    if(!running||drag)render();
  };
  canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>{drag=null};
  canvas.onkeydown=e=>{
    const keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Home','Enter'];
    if(!keys.includes(e.key))return;
    e.preventDefault();
    if(e.key===' '){setRunning(!running);return}
    if(e.key==='Enter'){control.click();return}
    if(e.key==='Home')x=y=0;
    if(e.key==='ArrowLeft')x-=.15;
    if(e.key==='ArrowRight')x+=.15;
    if(e.key==='ArrowUp')y+=artex?.09:-.15;
    if(e.key==='ArrowDown')y+=artex?-.09:.15;
    if(!artex)x=limit(x,-1,1);
    y=limit(y,artex?-.7:-1,artex?.7:1);
    render();
  };
  render();schedule();
})();
