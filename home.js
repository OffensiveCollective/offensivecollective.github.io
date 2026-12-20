'use strict';
function ribbon(){
  const ctx=byId('ribbon').getContext('2d');ctx.scale(2,2);
  for(let i=0;i<80;i++){
    ctx.beginPath();ctx.strokeStyle='rgba(239,33,66,'+(.78-i/119)+')';ctx.lineWidth=.85;
    for(let j=0;j<=650;j+=3){let v=j/650;ctx.lineTo(j,118+Math.sin(v*7+i*.023)*66+i*.84+Math.cos(v*9+i*.021)*26)}
    ctx.stroke();
  }
}
ribbon();
const earth=byId('earth'),ctx=earth.getContext('2d');
const scale=Math.min(2,Math.max(1,window.devicePixelRatio||1));
earth.width=Math.round(700*scale);earth.height=Math.round(600*scale);ctx.scale(scale,scale);
const draw=makeGlobe(ctx);
let lon=-17,lat=22,t=650,last=0,frame=0,seen=true,start=null;
const render=()=>draw(lon,lat,t);
function tick(now){
  frame=0;
  if(!running||document.hidden||!seen||start)return;
  if(now-last>48){
    const dt=Math.min(now-last,90);last=now;t+=dt;lon+=dt*.00165;render();
  }
  animate();
}
function animate(){if(!frame&&running&&seen&&!document.hidden&&!start)frame=requestAnimationFrame(tick)}
function setRunning(value){running=value;updateMotion();animate()}
motion.onclick=()=>setRunning(!running);
reduced.addEventListener('change',e=>setRunning(!e.matches));
document.addEventListener('visibilitychange',animate);
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;animate()}).observe(earth);
function clamp(n){return Math.max(-70,Math.min(70,n))}
earth.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  start=[e.clientX,e.clientY,lon,lat];earth.setPointerCapture(e.pointerId);
};
earth.onpointermove=e=>{
  if(!start||!e.isPrimary)return;
  const factor=150/earth.clientWidth;
  lon=start[2]-(e.clientX-start[0])*factor;
  lat=clamp(start[3]+(e.clientY-start[1])*factor);
  render();
};
earth.onlostpointercapture=earth.onpointercancel=earth.onpointerup=()=>{start=null;animate()};
earth.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key))return;
  e.preventDefault();
  if(e.key===' ')setRunning(!running);
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight')lon+=e.key==='ArrowLeft'?-8:8;
  else lat=clamp(lat+(e.key==='ArrowUp'?8:-8));
  render();
};
render();animate();
