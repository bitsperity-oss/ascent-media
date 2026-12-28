import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,COLS=20,TOSSES=200;
export const board=ground(W,H);
export function longest(list){let best=[0,0],from=0;for(let i=1;i<=list.length;i++)if(i===list.length||list[i]!==list[from]){if(i-from>best[1])best=[from,i-from];from=i;}return best;}
export const toss=r=>Array.from({length:TOSSES},()=>r()<.5?1:0);
const whole=([a,n])=>Math.floor(a/COLS)===Math.floor((a+n-1)/COLS);
const runs=(list,n)=>{let c=0,from=0;for(let i=1;i<=list.length;i++)if(i===list.length||list[i]!==list[from]){if(i-from>=n)c++;from=i;}return c;};
// A real list whose only longest run has eight and stays in one row, so that it can be seen.
export const real=(()=>{for(let s=1;;s++){const l=toss(random(s)),b=longest(l);if(b[1]===8&&runs(l,8)===1&&whole(b)&&b[0]>45&&b[0]<150)return l;}})();
// Somebody makes tosses up: after two or three equal ones a change feels due.
export const fake=(()=>{for(let s=1;;s++){const r=random(s),l=[1];let n=1;while(l.length<TOSSES){const change=r()<[.56,.66,.86,1][n-1];l.push(change?1-l.at(-1):l.at(-1));n=change?1:n+1;}const b=longest(l);if(b[1]===4&&whole(b)&&b[0]>70&&b[0]<170)return l;}})();
export const thousand=(()=>{const r=random(12),count=Array(20).fill(0);for(let i=0;i<1000;i++)count[Math.min(19,longest(toss(r))[1])]++;return count;})();
export const seat=(i,x,y,g)=>[x+(i%COLS)*g,y+Math.floor(i/COLS)*g];
export const face=["#5cc4d6","#ffcf5c"];
// Which tosses belong to a run of at least n?
export const clumps=(list,n)=>{const on=[];let from=0;for(let i=1;i<=list.length;i++)if(i===list.length||list[i]!==list[from]){for(let k=from;k<i;k++)on[k]=i-from>=n;from=i;}return on;};
export function sheet(ctx,list,x,y,g,shown,dim=0,lit=()=>false){
  for(let i=0;i<Math.min(TOSSES,shown);i++){const on=lit(i),u=Math.min(1,shown-i);group(ctx,{opacity:(on?1:1-.68*dim)*u},()=>dot(ctx,...seat(i,x,y,g),g*.41,face[list[i]]));}
}
export function ring(ctx,[a,n],x,y,g,color){const [u,v]=seat(a,x,y,g);ctx.beginPath();ctx.roundRect(u-g*.62,v-g*.62,(n-1)*g+g*1.24,g*1.24,g*.62);ctx.lineWidth=4.5;ctx.strokeStyle=color;ctx.stroke();}
export function coin(ctx,x,y,r,side,flip=1){
  group(ctx,{x,y,sx:Math.max(.05,Math.abs(flip)),sy:1},()=>{dot(ctx,3,5,r,"#00000055");dot(ctx,0,0,r,gradient(ctx.createRadialGradient(-r*.4,-r*.5,r*.1,0,0,r*1.1),side?"#ffe9a8":"#c5f0f5",side?"#ffcf5c":"#5cc4d6",side?"#c98f2a":"#2f8ea2"),"#ffffffaa",3);ctx.beginPath();ctx.arc(0,0,r*.8,0,7);ctx.lineWidth=2.5;ctx.strokeStyle="#ffffff66";ctx.stroke();label(ctx,side?"Z":"K",0,2,{size:r*.95,color:side?"#5b3c0a":"#0f3f4a",weight:600,face:"Fraunces"});});
}
export { group,line,polygon,dot,box,label,glow };
