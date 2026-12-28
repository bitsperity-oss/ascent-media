import { group,line,polygon,dot,box,label,arrow } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { mix,random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,TURN=Math.PI/2;
export const board=ground(W,H);
// The floor is uneven but has no steps. Heights are drawn larger than on a real terrace.
export const floor=(x,y)=>.085*(x*x-y*y)*Math.exp(-.22*(x*x+y*y))*1.5+.05*x*y*Math.exp(-.2*(x*x+y*y))+.035*Math.sin(1.7*x+.6)*Math.cos(1.4*y-.3);
export const project=(v,[x,y,z=0])=>[v.x+x*v.s,v.y+y*v.s*.46-z*v.s*.88];
export const START=Math.PI/2+.12; // Foot 0 begins in front, where its gap can be seen.
const foot=(a,k,r=1)=>[r*Math.cos(START+a+k*TURN),r*Math.sin(START+a+k*TURN)];
// Positive: the blue pair stands and one golden foot floats. Negative: the other way round.
export const gap=a=>{const h=[0,1,2,3].map(k=>floor(...foot(a,k)));return h[1]+h[3]-h[0]-h[2];};
export const balance=(()=>{let a=0,b=TURN;for(let i=0;i<60;i++){const c=(a+b)/2;if(gap(a)*gap(c)<=0)b=c;else a=c;}return (a+b)/2;})();
// The table rocks on the higher pair. lean = 0 lifts the front foot of the lower pair, 1 the one behind.
export function pose(a,lean=0){
  const g=[0,1,2,3].map(k=>floor(...foot(a,k))),d=g[1]+g[3]-g[0]-g[2],z=[...g],front=d>0?0:3,e=Math.abs(d);
  z[front]+=e*(1-lean);z[(front+2)%4]+=e*lean;return {a,ground:g,z};
}
export function terrace(v,{stars=true}={}){return layer(W,H,g=>{
  if(stars){g.fillStyle=gradient(g.createLinearGradient(0,0,0,240),"#1a2350","#5a4a7c","#e59a6b");g.fillRect(0,0,W,240);const r=random(3);for(let i=0;i<60;i++)dot(g,r()*W,r()*110,.5+r()*1.1,"#fff6dcaa");
    polygon(g,[[0,240],...Array.from({length:45},(_,i)=>[i*20,196+13*Math.sin(i*.4)+8*Math.sin(i*.93+1)]),[W,240]],"#3a3558");}
  else g.drawImage(board,0,0,W,H);
  const n=v.n??40,m=v.m??22,at=(i,j)=>[mix(-v.rx,v.rx,i/n),mix(-v.ry,v.front??v.ry,j/m)],r=random(8);
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(q=>at(...q)),h=c.map(p=>floor(...p)),light=1+((h[1]-h[0])*-3.2+(h[3]-h[0])*2.6)/(2*v.rx/n)*.3,k=.86+r()*.12;
    const f=q=>Math.round(Math.max(0,Math.min(255,q*k*Math.max(.35,Math.min(1.35,light)))));
    const p=c.map((q,s)=>project(v,[...q,h[s]]));polygon(g,p,`rgb(${f(190)},${f(158)},${f(134)})`,"#6d514433",1.4);
  }
  grain(g,5,4);
},1.5);}
const wood=["#b97a45","#8e5730","#d79a5e"];
export function table(ctx,v,p,{pairs=0,cup=true,mark=true}={}){
  const F=[0,1,2,3].map(k=>[...foot(p.a,k),p.z[k]]),h=1.12,cx=F.reduce((s,q)=>s+q[2],0)/4;
  const top=F.map(([x,y,z])=>[x*1.2,y*1.2,cx+(z-cx)*1.2+h]),order=[0,1,2,3].sort((a,b)=>F[a][1]-F[b][1]);
  polygon(ctx,F.map(([x,y])=>project(v,[x*1.16,y*1.16,floor(x*1.16,y*1.16)])),"#2a1a1a3a");
  for(const k of order){
    const c=pairs?(k%2?"#5cc4d6":"#ffcf5c"):wood[0],a=project(v,F[k]),b=project(v,[F[k][0]*.98,F[k][1]*.98,F[k][2]+h]),g=project(v,[F[k][0],F[k][1],p.ground[k]]),air=F[k][2]-p.ground[k];
    if(mark&&air>.012){line(ctx,[a,g],"#ff5f4a",5);dot(ctx,...g,6,"#ff5f4a","#ffffff",2);}
    line(ctx,[a,b],"#4a2c1a",.1*v.s);line(ctx,[a,b],c,.066*v.s);dot(ctx,...a,.055*v.s,c,"#4a2c1a",2.5);
  }
  const T=top.map(q=>project(v,q)),B=top.map(([x,y,z])=>project(v,[x,y,z-.1]));
  for(let k=0;k<4;k++){const n=(k+1)%4;if((T[k][1]+T[n][1])/2>project(v,[0,0,cx+h])[1])polygon(ctx,[T[k],T[n],B[n],B[k]],wood[1]);}
  polygon(ctx,T,gradient(ctx.createLinearGradient(T[0][0],T[0][1],T[2][0],T[2][1]),wood[2],"#c98b50"),"#f0c48b",3);
  for(let i=1;i<5;i++){const u=i/5;line(ctx,[[mix(T[0][0],T[1][0],u),mix(T[0][1],T[1][1],u)],[mix(T[3][0],T[2][0],u),mix(T[3][1],T[2][1],u)]],"#8e573066",2);}
  if(cup){const [x,y]=project(v,[0,0,cx+h]),s=v.s/150;const slope=((p.z[0]-p.z[2])*Math.cos(START+p.a)-(p.z[1]-p.z[3])*Math.sin(START+p.a))/2;group(ctx,{x,y,sx:s,sy:s,angle:-slope*.9},()=>{
    ctx.fillStyle="#2a1a1a44";ctx.beginPath();ctx.ellipse(6,3,38,13,0,0,7);ctx.fill();ctx.fillStyle="#f4f7f8";ctx.beginPath();ctx.ellipse(0,0,36,12,0,0,7);ctx.fill();
    ctx.beginPath();ctx.moveTo(-21,-34);ctx.bezierCurveTo(-20,-6,-10,0,0,0);ctx.bezierCurveTo(10,0,20,-6,21,-34);ctx.fillStyle="#ffffff";ctx.fill();ctx.lineWidth=5;ctx.strokeStyle="#ffffff";ctx.beginPath();ctx.arc(24,-20,8,-1.4,1.7);ctx.stroke();
    ctx.fillStyle="#dfe7ea";ctx.beginPath();ctx.ellipse(0,-34,21,6.5,0,0,7);ctx.fill();ctx.fillStyle="#5a3418";ctx.beginPath();ctx.ellipse(0,-33.5,17.5,4.8,slope*.9,0,7);ctx.fill();});}
}
export { group,line,polygon,dot,box,label,arrow,glow };
