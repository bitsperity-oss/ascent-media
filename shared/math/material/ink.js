import { random } from "../core/numbers.js";
import { layer,gradient } from "../view/surface.js";
import { line,polygon,group,dot } from "../view/draw.js";
import { grain } from "./fibre.js";
import { pine } from "./valley.js";

// The authored path stays on the mathematical centreline. Bristles
// run on measured normals and taper towards the lifted brush.
export function brush(ctx,points,{seed=76,width=15,ink="#132821",fibres=13}={}){
  if(points.length<2)return;
  const r=random(seed);
  const displaced=points.map(([x,y],i)=>{
    const a=points[Math.max(0,i-1)],b=points[Math.min(i+1,points.length-1)];
    const dx=b[0]-a[0],dy=b[1]-a[1],t=i/(points.length-1);
    const w=width*(.32+.31*Math.sin(t*5.1+.44)+.23*t+.065*r())/(Math.hypot(dx,dy)||1);
    return k=>[x-dy*w*k,y+dx*w*k];
  });
  const edge=k=>displaced.map(fn=>fn(k));
  polygon(ctx,[...edge(1),...edge(-1).reverse()],ink);
  for(let i=0;i<fibres;i++){
    const k=(i%2?1:-1)*(.91+.44*r());
    group(ctx,{opacity:.19+r()*.44},()=>line(ctx,edge(k),ink,.45+r()*1.45));
  }
  line(ctx,points,ink,1.9);
}

export function inkWash(seed=225){
  const r=random(seed);
  const image=layer(760,230,g=>{
    g.fillStyle=gradient(g.createLinearGradient(0,0,0,214),"#bcc9b4","#f6e1bb","#ffeabf","#e1cc93");
    g.fillRect(0,0,760,230);
    dot(g,581,85,40,"#d26a40");
    for(let i=0;i<5;i++){
      const knots=Array.from({length:191},(_,j)=>{
        const x=4*j,y=125+18*i+18*Math.sin(i*1.7+x*.012)+14*Math.cos(i*.87+x*.023)+6*Math.sin(x*.042)+r()*3;
        return [x,y];
      });
      const color=["#9a896d","#87765c","#586950","#3c5143","#1e392e"][i];
      polygon(g,[...knots,[760,230],[0,230]],gradient(g.createLinearGradient(70,98+i*18,70,200+14*i),
        color+"bf",color+"77","#f1dfb43b"));
      if(i>1)for(let j=0;j<120;j++){
        const [x,y]=knots[Math.floor(r()*knots.length)];
        pine(g,x,y+2,r()**1.7*(i+2)*3,color+"a6",j+17);
      }
    }
    for(const [x,y,h] of [[16,225,129],[49,226,76],[70,233,48],[731,239,82],[753,229,115]])pine(g,x,y,h,"#1b372d",x);
    for(let i=0;i<8;i++){
      const x=104+r()*223,y=38+r()*47,s=6+r()*7;
      line(g,[[x-s,y-s*.34],[x-s*.47,y-s*.29],[x,y],[x+s*.2,y-s*.35],[x+s*.8,y-s*.73]],"#384f4391",1.3);
    }
    grain(g,17,seed,2);
  },1.65);
  return (ctx,w=760,h=230)=>ctx.drawImage(image,0,0,w,h);
}
