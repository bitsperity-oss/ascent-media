import { layer,gradient } from "../../shared/math/view/surface.js";
import { dot,line,polygon,group } from "../../shared/math/view/draw.js";
import { pine } from "../../shared/math/material/valley.js";
import { random } from "../../shared/math/core/numbers.js";
import { outline,flipper,jaw,folds,eye,stars } from "./whale.js";

const gold="#ffd080",mint="#94e7cf",ice="#dff6ff";
export const roles=[gold,mint];
export const at=([[a,b],[c,d]],[x,y])=>[a*x+b*y,c*x+d*y];

let air,land;
export function heaven(ctx){
  air??=layer(760,400,c=>{
    c.fillStyle=gradient(c.createLinearGradient(0,0,0,400),"#0a1830","#122a47","#24506a","#4f8489");
    c.fillRect(0,0,760,400);
    const rng=random(77);
    for(let i=0;i<210;i++){
      const y=330*rng()**1.25;
      dot(c,760*rng(),y,.35+.85*rng()**3,"rgba(236,246,255,"+(.16+.42*rng()*(1-y/420)).toFixed(3)+")");
    }
  },2);
  ctx.drawImage(air,0,0,760,400);
}
export function valley(ctx){
  land??=layer(760,400,c=>{
    const rng=random(41);
    for(const [k,[y,color]] of [[352,"#1d4350"],[369,"#12303d"],[388,"#0a1f2b"]].entries()){
      const ridge=x=>y-13*Math.sin(x/(97-14*k)+2.1*k)-7*Math.sin(x/(37+5*k)+k)-Math.abs(x-380)/(17+9*k);
      polygon(c,[[0,400],...Array.from({length:96},(_,i)=>[8*i,ridge(8*i)]),[760,400]],color);
      for(let i=0;i<34+26*k;i++){
        const x=760*rng();
        pine(c,x,ridge(x)+3,9+11*k*rng()+5*rng(),color,300+i+71*k);
      }
    }
  },2);
  ctx.drawImage(land,0,0,760,400);
}
const path=(ctx,points,f,close)=>{
  ctx.beginPath();
  for(const p of points)ctx.lineTo(...f(p));
  if(close)ctx.closePath();
};
// Linear maps keep these lines straight, so transforming their ends is exact.
export function lattice(ctx,M,{x,y,unit,opacity=1,reach=9}){
  if(opacity<=0)return;
  const put=p=>{const [u,v]=at(M,p);return [x+unit*u,y-unit*v];};
  group(ctx,{opacity},()=>{
    for(let i=-reach;i<=reach;i++){
      const alpha=(.34*(1-Math.abs(i)/(reach+1))).toFixed(3);
      line(ctx,[put([i,-reach]),put([i,reach])],"rgba(148,231,207,"+alpha+")",i?1:1.7);
      line(ctx,[put([-reach,i]),put([reach,i])],"rgba(255,221,158,"+alpha+")",i?1:1.7);
    }
  });
}
export function whale(ctx,M,{x,y,unit,t=0,born=1,flesh=1,still=false}){
  const put=p=>{const [u,v]=at(M,p);return [x+unit*u,y-unit*v];};
  const k=unit/44;
  if(flesh>0)group(ctx,{opacity:flesh},()=>{
    const fill=gradient(ctx.createLinearGradient(...put([0,1.1]),...put([0,-1.1])),"rgba(148,205,226,.42)","rgba(77,142,178,.30)","rgba(160,226,222,.16)");
    for(const shape of [flipper,outline]){
      path(ctx,shape,put,true);ctx.fillStyle=fill;ctx.fill();
      ctx.lineJoin="round";ctx.strokeStyle="rgba(214,243,255,.52)";ctx.lineWidth=1.15*k;ctx.stroke();
    }
    ctx.lineCap="round";
    for(const crease of [jaw,...folds]){
      path(ctx,crease,put);ctx.strokeStyle="rgba(222,246,255,"+(crease===jaw?.5:.2)+")";ctx.lineWidth=k;ctx.stroke();
    }
    dot(ctx,...put(eye),2.5*k,"#fff6d8");
  });
  for(const [i,[u,v,r]] of stars.entries()){
    const a=Math.min(1,Math.max(0,born*(stars.length+26)-i)/26);
    if(!a)continue;
    const blink=still?1:.8+.2*Math.sin(1.7*t+i*2.4);
    const [px,py]=put([u,v]);
    ctx.globalAlpha=a*blink;
    dot(ctx,px,py,r*3.1*k,"rgba(170,222,255,.13)");
    dot(ctx,px,py,r*k,ice);
  }
  ctx.globalAlpha=1;
}
export function pointer(ctx,M,j,{x,y,unit,shown=1}){
  if(shown<=0)return;
  const [u,v]=at(M,j?[0,1]:[1,0]).map(n=>n*unit*shown),len=Math.hypot(u,v);
  if(len<3)return;
  const a=[x,y],b=[x+u,y-v],head=Math.min(15,len*.5),dx=u/len,dy=-v/len;
  const neck=[b[0]-head*dx,b[1]-head*dy];
  line(ctx,[a,neck],"#06142699",11);line(ctx,[a,neck],roles[j]+"44",15);line(ctx,[a,neck],roles[j],5);
  polygon(ctx,[b,[neck[0]-dy*8,neck[1]+dx*8],[neck[0]+dy*8,neck[1]-dx*8]],roles[j]);
}
