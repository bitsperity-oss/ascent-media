import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { random } from "../../shared/math/core/numbers.js";
import { board as ground,night,glow,planet } from "../../shared/math/view/night.js";

export const W=880,H=463;
export const board=ground(W,H),sky=night(W,H,{seed:41});
const hue=[146,36,204,344];
export const tone=c=>`hsl(${hue[c%4]} ${52+(c>>2)}% ${34+(c>>2)*3.4}%)`;
function sign(g,s,x,y,r,color){
  if(s===0){g.beginPath();g.moveTo(x,y+r);g.quadraticCurveTo(x-r*1.1,y,x,y-r);g.quadraticCurveTo(x+r*1.1,y,x,y+r);g.fillStyle=color;g.fill();line(g,[[x,y+r],[x,y-r*.4]],"#fff9e8",r*.12);}
  if(s===1){dot(g,x,y,r*.52,color);for(let i=0;i<9;i++){const a=i*Math.PI*2/9;line(g,[[x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7],[x+Math.cos(a)*r,y+Math.sin(a)*r]],color,r*.17);}}
  if(s===2){g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+r*1.15,y+r*.45,x,y+r);g.quadraticCurveTo(x-r*1.15,y+r*.45,x,y-r);g.fillStyle=color;g.fill();}
  if(s===3){for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5;dot(g,x+Math.cos(a)*r*.52,y+Math.sin(a)*r*.52,r*.42,color);}dot(g,x,y,r*.27,"#ffe39a");}
}
const w=96,h=140,faces=Array.from({length:52},(_,c)=>layer(w,h,g=>{
  box(g,1,1,w-2,h-2,"#fff9e8",10,"#c9b78b");box(g,3,3,15,h-6,tone(c),[8,0,0,8]);
  sign(g,c%4,w/2+8,h/2+6,24,tone(c));label(g,String((c>>2)+1),32,21,{size:23,weight:700,color:"#31413d",align:"left"});
},2));
export function card(ctx,c,x,y,{angle=0,scale=1,opacity=1}={}){group(ctx,{x,y,angle,sx:scale,opacity},()=>{ctx.save();ctx.shadowColor="#0008";ctx.shadowBlur=7;ctx.shadowOffsetX=-2;ctx.drawImage(faces[c],-w/2,-h/2,w,h);ctx.restore();});}
export const order=seed=>{const a=Array.from({length:52},(_,i)=>i);if(!seed)return a;const r=random(seed);for(let i=51;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// The whole deck as a fan. Between two orders every card travels to its new place.
export function fan(ctx,from,to,u,{y=648,r=440,spread=1.6,scale=1.25}={}){
  const place=(a)=>{const p=[];a.forEach((c,i)=>p[c]=i);return p;},a=place(from),b=place(to);
  const rows=Array.from({length:52},(_,c)=>({c,i:a[c]+(b[c]-a[c])*u,lift:Math.sin(Math.PI*u)*(c%2?52:-26)})).sort((p,q)=>p.i-q.i);
  for(const {c,i,lift} of rows){const t=(i/51-.5)*spread;card(ctx,c,W/2+Math.sin(t)*(r+lift),y-Math.cos(t)*(r+lift),{angle:t,scale});}
}
export { group,line,polygon,dot,box,label,glow,planet,gradient };
