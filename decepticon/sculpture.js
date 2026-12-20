'use strict';
// Interference patterns around a kinetic iris. All geometry is local.
function drawIris(g, time, u, v, focus) {
  const {sin,cos,PI}=Math,tau=2*PI;
  const phase=time*.54+u*.88;
  const x=720+u*50, y=252+v*34;
  let seed=728;
  const random=()=>((seed=seed*16807%2147483647)/2147483647);
  function halo(x,y,r,color) {
    const grad=g.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,color);grad.addColorStop(1,'#e0002600');
    g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r);
  }
  function ring(r,tint,width,angle=0,length=tau) {
    g.beginPath();g.arc(0,0,r,angle,angle+length);g.strokeStyle=tint;g.lineWidth=width;g.stroke();
  }
  g.clearRect(0,0,1440,520);
  g.save();g.translate(x,y);
  halo(0,0,280,'#ec002947');
  g.globalCompositeOperation='lighter';
  for(let i=0;i<630;i++){
    const a=150+random()*620,b=random()-.5;
    const px=a*(i%2?1:-1),py=b*(360+120*cos(a*.01+phase))+9*sin(phase+a);
    g.fillStyle=i%6?'#ff3e562b':'#ffc9ce80';
    const d=.65+random()*1.5;
    g.fillRect(px,py,d,d);
  }
  // Two moving sets of filaments. Cubic splines leave the viewport
  // tangentially and wrap around the rim at the centre.
  for(const s of [-1,1]){
    g.save();g.scale(s,1);
    const gradient=g.createLinearGradient(36,0,780,0);
    for(const [p,c] of [[0,'#ff7789'],[.19,'#ff1d3e'],[.5,'#ce0427'],[.78,'#f91c42'],[1,'#820518']])gradient.addColorStop(p,c);
    for(const side of [-1,1]){
      g.save();g.scale(1,side);
      for(let i=0;i<69;i++){
        const f=i/68,w=phase+side*.64+s*.37+f*2.7;
        const wave=sin(w)*60+v*52*side;
        g.beginPath();g.moveTo(0,103+f*93+8*sin(w-s*.37));
        g.bezierCurveTo(135,104+f*82,191+52*cos(w),16+wave+73*f,334,6+wave*.54+13*sin(w+2*f));
        g.bezierCurveTo(467+wave,6+wave*.38-128*f,555,240*cos(w*.87+phase*.13)+32,805,-95+215*f);
        g.globalAlpha=i%12===0?.8:.16+.12*cos(f*8+phase);
        g.strokeStyle=i%12===0?'#ec9aa7':gradient;
        g.lineWidth=i%12===0?.65:1.04;g.stroke();
      }
      g.restore();
    }
    g.restore();
  }
  g.globalAlpha=1;
  for(let i=0;i<90;i++){
    const a=i/90*tau+phase*.2,r=153+20*sin(5*a+phase*1.3)+15*cos(9*a-phase);
    const end=r+random()*45;
    g.beginPath();g.moveTo(r*cos(a),r*sin(a));g.lineTo(end*cos(a+.05),end*sin(a+.05));
    g.strokeStyle='#ff33503d';g.lineWidth=.85;g.stroke();
  }
  g.globalCompositeOperation='source-over';
  g.fillStyle='#08090c';g.beginPath();g.arc(0,0,142,0,tau);g.fill();
  ring(141,'#c4223a',1.8);ring(152,'#ff31494d',1);
  const lens=g.createRadialGradient(0,0,0,0,0,142);
  for(const [p,c] of [[0,'#030307'],[.26,'#230914'],[.47,'#991322'],[.56,'#460a16'],[.8,'#130810'],[1,'#07070b']])lens.addColorStop(p,c);
  g.fillStyle=lens;g.fill();
  for(let i=0;i<480;i++){
    const a=i/480*tau+phase*.26;
    const r=46+16*random(),end=91+37*random(),twist=.12+.05*sin(phase+9*a);
    g.beginPath();g.moveTo(r*cos(a),r*sin(a));
    g.quadraticCurveTo(87*cos(a+twist),87*sin(a+twist),end*cos(a+.14),end*sin(a+.14));
    g.lineWidth=random()*1.4+.3;g.strokeStyle=['#ff3455ac','#ffaca37c','#ff002b99','#22020ce3'][i%4];g.stroke();
  }
  for(let i=0;i<32;i++){
    const a=i*tau/32-phase*.2;
    ring(132,i%4?'#6c2b3b':'#ffc2c4',i%4?1:3,a,.135);
    ring(116,i%3?'#fb1737':'#6a222e',i%3?2:6,a,.156);
    ring(123,'#d03246',.8,a,.18);
  }
  g.translate(13*u,11*v);
  const pupil=48-18*focus+3*sin(time*.8);
  halo(0,0,98,'#ff052c94');
  ring(pupil+9,'#ff9286',1);ring(pupil,'#ff2239',9);
  g.beginPath();g.arc(0,0,pupil,0,tau);g.fillStyle='#07060b';g.fill();
  ring(pupil,'#ffe9df',2.2);ring(pupil-7,'#881631',1);
  halo(0,0,pupil,'#f7082d75');halo(0,0,16,'#ff193c');
  ring(3,'#ffebe8',4);ring(100,'#ffcfc9',2,3.8,.56);
  g.restore();
}
