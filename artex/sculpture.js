'use strict';
// An original machined A, projected from three dimensions. Each plate
// has its own side walls, face, edge highlights and recessed crossbar.
function drawArtex(g, time, turn, tilt, split) {
  const {sin,cos,PI}=Math, tau=2*PI;
  const yaw=-.43+turn+sin(time*.52)*.19-split*.25;
  const pitch=-.16+tilt+cos(time*.45)*.075;
  const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch);
  const xz=cy*cp;
  function project([x,y],z){
    const zz=z*cy-x*sy;
    return [330+x*cy+z*sy,273+y*cp-zz*sp,zz*cp+y*sp];
  }
  function poly(points,fill,edge,width=1,closed=true){
    g.beginPath();
    for(const p of points)g.lineTo(p[0],p[1]);
    if(closed)g.closePath();
    if(fill){g.fillStyle=fill;g.fill()}
    if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke()}
  }
  function metal(x,y,x2,y2,colors){
    const grad=g.createLinearGradient(x,y,x2,y2);
    colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));
    return grad;
  }
  const flare=(x,y,r,from,to)=>{
    const grad=g.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,from);grad.addColorStop(1,to);
    g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r);
  };
  g.clearRect(0,0,660,554);
  g.save();
  g.lineJoin='round';
  flare(334,280,254,'#ad0e2b44','#8b0e2400');
  // Engraved dial behind the model.
  g.save();g.translate(330,275);
  for(const r of [203,244,259]){
    g.beginPath();g.arc(0,0,r,0,tau);
    g.strokeStyle=r===244?'#ef526742':'#bdd0fa1c';g.lineWidth=.85;g.stroke();
  }
  for(let i=0;i<180;i++){
    const t=i*tau/180,r=i%15===0?226:i%5===0?235:240;
    poly([[cos(t)*r,sin(t)*r],[cos(t)*244,sin(t)*244]],null,i%15?'#dda4ad62':'#ff5169',i%15?.8:2,false);
  }
  for(let k=0;k<2;k++){
    const a=3.63+time*.13+k*PI;
    g.beginPath();g.arc(0,0,259,a,a+.55);g.lineWidth=1.6;g.strokeStyle='#ff334eb3';g.stroke();
    flare(259*cos(a),259*sin(a),14,'#ff334d88','#ff334d00');
    g.fillStyle='#ff899a';g.fillRect(259*cos(a)-2,259*sin(a)-2,4,4);
  }
  g.restore();
  g.translate(0,6*sin(time*1.1));g.translate(330,273);
  g.scale(1-.12*split,1-.12*split);g.translate(-330,-273);
  const chevron=[[-197,153],[-36,-181],[36,-181],[197,153],[110,153],[0,-78],[-110,153]];
  const bar=[[-72,106],[-44,47],[44,47],[72,106]];
  const metalFace=['#272731','#9294a1','#f5f4f6','#8e8d95','#484956','#181921','#3c3a45','#acaeb5','#373740'];
  const redFace=['#67081c','#ff264c','#ffafae','#ff203d','#80031b','#ff324e'];
  const sideColor=metal(0,69,0,437,['#44424d','#16171c','#5a5965','#1b1924','#090a11','#37333b']);
  const light=metal(0,48,0,431,['#ff4767','#810017','#ff082e','#ae0011','#ff7480']);
  const layers=[-3,-2,-1,0,1,2,3].sort((a,b)=>(a-b)*xz);
  function plate(shape,z,d,lit,outer){
    const near=z+(xz>=0?d:-d),far=2*z-near;
    const a=shape.map(p=>project(p,near)),b=shape.map(p=>project(p,far));
    const walls=[];
    for(let i=0;i<a.length;i++){
      const n=(i+1)%a.length,q=[a[i],b[i],b[n],a[n]];
      walls.push({q,depth:q.reduce((s,p)=>s+p[2],0)});
    }
    walls.sort((u,v)=>u.depth-v.depth);
    poly(b,'#0c0c10');
    walls.forEach(({q})=>poly(q,lit?light:sideColor,lit?'#ff4669':'#837e8e',.6));
    const shine=cos(time*.52+yaw)*46;
    const finish=metal(130+shine,62,436+shine,440,lit?redFace:metalFace);
    poly(a,finish,lit?'#ffb0ac':outer?'#faf8ff':'#bcbdc9',outer?1.6:.8);
    if(!outer)return;
    g.save();g.clip();
    // Brush lines and recessed detailing follow the surface as it turns.
    const line=(from,to,c,w)=>poly([project(from,near),project(to,near)],null,c,w,false);
    for(let y=-180;y<154;y+=3)line([-203,y],[203,y],'#fff1f11a',.6);
    if(shape===chevron){
      const inlay=[[-183,144],[-30,-171],[30,-171],[183,144],[116,144],[0,-101],[-116,144]];
      poly(inlay.map(p=>project(p,near)),null,'#05061188',2);
      for(const s of [-1,1]){
        line([s*171,135],[s*31,-156],'#151118',5);
        line([s*171,135],[s*46,-125],'#ef0c34',2.4);
        line([s*67,-60],[s*38,-122],'#ffb2b5',1);
        for(let i=0;i<5;i++)line([s*(129+i*5),122],[s*(134+i*5),132],'#10111bd1',2);
      }
    }else{
      line([-53,96],[53,96],'#3e0512',5);
      line([-43,96],[43,96],'#ffb2aa',1.5);
    }
    g.restore();
  }
  for(const layer of layers){
    const lit=Math.abs(layer)%2===0;
    const z=layer*(18+split*44);
    if(lit){g.save();g.shadowColor='#ff082f';g.shadowBlur=14}
    plate(chevron,z,lit?3.5:9,lit,Math.abs(layer)===3);
    plate(bar,z*.92,lit?4:8,!lit,Math.abs(layer)===3);
    if(lit)g.restore();
  }
  g.restore();
}
