import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random,mix,clamp } from "../../shared/math/core/numbers.js";

export const W=880,H=463,METRE=66,ZERO=372;
export const yOf=h=>ZERO-h*METRE;
// A model day with two tides, twelve hours apart. Height in metres.
export const tide=t=>2-1.5*Math.cos(Math.PI*(t-2)/6);

const lights=[
  [0,["#0c1730","#24395a","#33506b"]],[4,["#13203f","#3b4c70","#4f6680"]],[5,["#3d4a7a","#d98f7c","#c49a8b"]],[6.4,["#6f9cc0","#ffd3a0","#9bb8b4"]],
  [9,["#6db0d2","#d9eee6","#7fbcc0"]],[16.5,["#78b2cf","#f1ecd0","#86b9b8"]],[19,["#51588c","#ef9a6e","#b98f86"]],[20.6,["#1b2850","#6a5878","#55627e"]],[22,["#0c1730","#24395a","#33506b"]],[24,["#0c1730","#24395a","#33506b"]]];
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function light(t){
  const i=Math.min(lights.length-2,lights.findLastIndex(([a])=>t>=a)),[a,p]=lights[i],[b,q]=lights[i+1],u=clamp((t-a)/(b-a));
  return p.map((c,k)=>"rgb("+rgb(c).map((v,j)=>Math.round(mix(v,rgb(q[k])[j],u))).join(",")+")");
}
const night=t=>clamp(Math.max((5.2-t)/1.4,(t-19.6)/1.6));
const stars=(()=>{const r=random(63);return Array.from({length:90},()=>[r()*W,r()**1.4*230,.5+r()*1.1]);})();
const isle=(()=>{const r=random(17);return Array.from({length:90},(_,i)=>{const x=i*10;return [x,238-34*Math.exp(-(((x-620)/150)**2))-16*Math.exp(-(((x-430)/90)**2))-10*Math.exp(-(((x-820)/80)**2))-r()*2.4];});})();
const bank=[[-10,2.05],[30,1.5],[60,1.4],[236,1.4],[330,.1],[430,-.45],[620,-.8],[890,-1.1]];
export const ground=x=>{const i=Math.max(1,bank.findIndex(([a])=>a>=x)),[a,p]=bank[i-1],[b,q]=bank[i],u=clamp((x-a)/(b-a));return mix(p,q,u*u*(3-2*u));};
const top=Array.from({length:181},(_,i)=>[i*5-10,yOf(ground(i*5-10))]);
const mud=layer(W,H,g=>{
  g.beginPath();g.moveTo(-10,H+5);for(const p of top)g.lineTo(...p);g.lineTo(890,H+5);g.closePath();
  g.fillStyle=gradient(g.createLinearGradient(0,270,0,H),"#a98a67","#6f573f","#3b2f27");g.fill();g.save();g.clip();
  const r=random(8);
  for(let i=0;i<340;i++){const x=r()*W,y=yOf(ground(x))+r()**1.5*150,w=5+r()*22;ellipse(g,x,y,w,1+r()*2.4);g.fillStyle=i%2?"#ffe2ad24":"#1d14102e";g.fill();}
  for(let i=0;i<24;i++)dot(g,r()*330,yOf(1.35)+6+r()*60,1.5+r()*3,"#efe1bd80");
  grain(g,10,3);g.restore();line(g,top,"#e9cfa0",2.4);
},1.5);

export function boat(ctx,x,bottom,{tilt=0,sail=0,s=1}={}){
  group(ctx,{x,y:bottom,angle:tilt,sx:s},()=>{
    line(ctx,[[6,-38],[6,-162]],"#6b4526",5);
    if(sail>0){
      polygon(ctx,[[1,-158],[1,-50],[1-74*sail,-50]],gradient(ctx.createLinearGradient(-70,0,0,0),"#fff8e2","#f0cf95"),"#c98f52",1.4);
      polygon(ctx,[[11,-150],[11,-46],[11+58*sail,-46]],gradient(ctx.createLinearGradient(10,0,70,0),"#e8734d","#b8432e"),"#7a2d20",1.4);
    }else line(ctx,[[4,-52],[-62,-47]],"#f0dcb0",9);
    ctx.beginPath();ctx.moveTo(-88,-44);ctx.quadraticCurveTo(-78,-4,-46,0);ctx.lineTo(48,0);ctx.quadraticCurveTo(84,-8,102,-52);ctx.quadraticCurveTo(10,-34,-88,-44);ctx.closePath();
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-50,0,2),"#e9f0e6","#d9e2d6","#c0553a","#7f2f23");ctx.fill();
    ctx.lineWidth=2;ctx.strokeStyle="#33251f";ctx.stroke();
    line(ctx,[[-86,-43],[8,-37],[100,-50]],"#2f6f7a",5);
  });
}
export function harbour(ctx,{hour,level=tide(hour),x=148,sail=0,time=0,calm=false}={}){
  const [high,low,sea]=light(hour),dark=night(hour),y=yOf(level);
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,0,300),high,low);ctx.fillRect(0,0,W,H);
  if(dark)group(ctx,{opacity:dark},()=>{for(const [u,v,r] of stars)dot(ctx,u,v,r,"#fffbe0c4");});
  // Sun over the island. It climbs until noon.
  const a=(hour-5)/14.5;
  if(a>0&&a<1){const sx=mix(760,-60,a),sy=240-Math.sin(Math.PI*a)*215;dot(ctx,sx,sy,70,gradient(ctx.createRadialGradient(sx,sy,10,sx,sy,70),"#fff4c88c","#fff4c800"));dot(ctx,sx,sy,17,"#fff8dc");}
  polygon(ctx,[[-5,H],...isle,[890,238],[890,H]],mixInk(dark));
  ctx.fillStyle=sea;ctx.fillRect(0,Math.min(y,240),W,H);
  ctx.drawImage(mud,0,0,W,H);
  const floor=ground(x)+.02,bottom=Math.max(floor,level-.6),bob=level-.6>floor&&!calm?1.6*Math.sin(time*1.6):0;
  const lean=clamp((floor+.6-level)/.35);
  boat(ctx,x,yOf(bottom)+bob,{tilt:-.05*lean+(bob?.012*Math.sin(time*1.1):0),sail});
  ctx.save();ctx.beginPath();ctx.moveTo(-10,y);
  for(let u=0;u<=W;u+=8)ctx.lineTo(u,y+(calm?0:1.5*Math.sin(u*.045+time*1.5)));
  ctx.lineTo(W,H);ctx.lineTo(-10,H);ctx.closePath();ctx.clip();
  ctx.beginPath();ctx.moveTo(-10,y-4);ctx.lineTo(890,y-4);for(const p of top.toReversed())ctx.lineTo(...p);ctx.closePath();
  ctx.globalAlpha=.68;ctx.fillStyle=gradient(ctx.createLinearGradient(0,y,0,Math.min(H,y+260)),dark>.5?"#2f6678":"#4fa9ad",dark>.5?"#0f2c44":"#1a6078");ctx.fill();ctx.restore();
  if(level>.6||x>300){
    const from=top.find(([u,v])=>v>y)?.[0]??0;
    line(ctx,Array.from({length:112},(_,i)=>i*8).filter(u=>u>=from).map(u=>[u,y+(calm?0:1.5*Math.sin(u*.045+time*1.5))]),"#f3ffee",2.4);
  }
}
const mixInk=d=>d>.5?"#1a2b45":"#5f8088";
export function gauge(ctx,x=286){
  box(ctx,x-15,yOf(4.35),30,yOf(ground(x))-yOf(4.35)+8,gradient(ctx.createLinearGradient(x-15,0,x+15,0),"#fffbe9","#e5d6ae"),3,"#4a3a2a");
  for(let q=0;q<=17;q++){const h=q/4;if(yOf(h)>yOf(ground(x)))continue;line(ctx,[[x-14,yOf(h)],[x-14+(q%4?9:28),yOf(h)]],"#b3412c",q%4?2:3.4);}
  for(const h of [1,2,3,4])label(ctx,String(h),x-31,yOf(h),{size:30,color:"#fffbe9",weight:700,halo:"#16283c",haloWidth:5});
}

export const PX=404,HOUR=18.4;
export const xOf=t=>PX+t*HOUR;
export function paper(ctx,{marks=[0,6,12,18,24]}={}){
  box(ctx,346,28,526,416,"#00000040",12);
  box(ctx,340,20,532,418,gradient(ctx.createLinearGradient(340,20,860,440),"#fffaf0","#f7eccd"),12,"#b59a68");
  for(let t=0;t<=24;t++)line(ctx,[[xOf(t),yOf(4.4)],[xOf(t),ZERO]],t%6?"#2f6f7a1c":"#2f6f7a45",t%6?1:1.5);
  for(let h=1;h<=4;h++)line(ctx,[[PX,yOf(h)],[xOf(24),yOf(h)]],"#2f6f7a45",1.5);
  line(ctx,[[PX,yOf(4.5)],[PX,ZERO],[xOf(24)+8,ZERO]],"#163e35",2.6);
  for(const h of [1,2,3,4])label(ctx,String(h),PX-18,yOf(h),{size:28,color:"#163e35"});
  label(ctx,"m",PX+22,yOf(4.42),{size:28,color:"#163e35"});
  for(const t of marks)label(ctx,String(t),xOf(t),ZERO+26,{size:28,color:"#163e35"});
  label(ctx,"Uhr",xOf(marks.length===5?21:20.2),ZERO+(marks.length===5?26:52),{size:26,color:"#163e35"});
}
export const curve=(a,b)=>{const n=Math.max(1,Math.ceil((b-a)*6));return Array.from({length:n+1},(_,i)=>{const t=mix(a,b,i/n);return [xOf(t),yOf(tide(t))];});};
