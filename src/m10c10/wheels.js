import { group,line,polygon,dot,label } from "../../shared/math/view/draw.js";
import { board as ground,night,glow } from "../../shared/math/view/night.js";

export const W=880,H=463;
export const board=ground(W,H),sky=night(W,H,{seed:61,stars:120});
// A swallow in one closed stroke. A third entry marks a sharp corner.
const outline=[[104,6,1],[88,20],[70,24],[52,18],[42,24,1],[34,52],[12,82],[-30,112,1],[-20,80],[-16,52],[-14,20,1],[-40,14],[-72,16],[-118,30,1],[-92,8],[-78,-2,1],[-96,-14],[-124,-32,1],[-76,-22],[-40,-16],[-6,-22,1],[-20,-48],[-44,-74,1],[-6,-60],[22,-40],[38,-16,1],[62,-10],[84,-4]];
function smooth(points){
  const n=points.length,out=[];
  for(let i=0;i<n;i++){
    const b=points[i],c=points[(i+1)%n],a=b[2]?b:points[(i+n-1)%n],d=c[2]?c:points[(i+2)%n];
    for(let k=0;k<24;k++){const t=k/24;out.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t**3)));}
  }
  return out;
}
function even(points,n){
  const p=[...points,points[0]],s=[0];for(let i=1;i<p.length;i++)s.push(s[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
  let j=1;return Array.from({length:n},(_,i)=>{const at=s.at(-1)*i/n;while(s[j]<at)j++;const u=(at-s[j-1])/(s[j]-s[j-1]);return [0,1].map(q=>p[j-1][q]+(p[j][q]-p[j-1][q])*u);});
}
const N=720,shape=even(smooth(outline),N);
const part=k=>{let a=0,b=0;shape.forEach(([x,y],i)=>{const w=-2*Math.PI*k*i/N,c=Math.cos(w),s=Math.sin(w);a+=x*c-y*s;b+=x*s+y*c;});return {k,a:a/N,b:b/N,r:Math.hypot(a,b)/N};};
export const middle=part(0);
export const wheels=Array.from({length:180},(_,i)=>part(i%2?-(i+1)/2:i/2+1)).sort((p,q)=>q.r-p.r).slice(0,100);
export function chain(t,count,scale=1){
  let x=middle.a*scale,y=-middle.b*scale;const joints=[[x,y]];
  for(let i=0;i<count;i++){const {k,a,b}=wheels[i],w=2*Math.PI*k*t,c=Math.cos(w),s=Math.sin(w);x+=(a*c-b*s)*scale;y-=(a*s+b*c)*scale;joints.push([x,y]);}
  return joints;
}
const memo=new Map();
export function trace(count){if(!memo.has(count))memo.set(count,Array.from({length:N+1},(_,i)=>chain(i/N,count).at(-1)));return memo.get(count);}
export function bird(ctx,x,y,scale,count,{upTo=1,fill=0,color="#ffd36b",width=5,angle=0}={}){
  const p=trace(count).slice(0,Math.max(2,Math.ceil((N+1)*upTo)));
  group(ctx,{x,y,angle},()=>{const q=p.map(([a,b])=>[a*scale,b*scale]);if(fill>0)group(ctx,{opacity:fill},()=>polygon(ctx,q,"#ffd36b"));group(ctx,{opacity:.28},()=>line(ctx,q,color,width*3.2));line(ctx,q,color,width);});
}
export function circles(ctx,x,y,scale,t,count,opacity=1){
  const j=chain(t,Math.ceil(count),scale);
  group(ctx,{x,y,opacity},()=>{
    for(let i=0;i<j.length-1;i++){const r=wheels[i].r*scale,o=Math.min(1,count-i);if(r<.7)continue;ctx.beginPath();ctx.arc(...j[i],r,0,7);ctx.lineWidth=r>12?2.2:1.2;ctx.strokeStyle=`rgba(159,224,220,${.62*o})`;ctx.stroke();}
    line(ctx,j,"#fff3cf",2.4);
    glow(ctx,...j.at(-1),30);dot(ctx,...j.at(-1),5.5,"#ffffff");
  });
}
export { group,line,polygon,dot,label,glow };
