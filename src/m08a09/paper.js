import { group,line,polygon,dot,box } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { mountainAir,pine } from "../../shared/math/material/valley.js";
import { wood } from "../../shared/math/material/wood.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random,mix,clamp } from "../../shared/math/core/numbers.js";

export const W=880,H=463;
export const cream="#fff3cf",gold="#ffd36b";
// Thickness in metres after n foldings of a sheet of 0,1 mm.
export const thick=n=>1e-4*2**n;
const de=(x,digits)=>x.toFixed(digits).replace(".",",");
export function measure(n){
  const m=thick(n);
  if(m<.01)return de(m*1000,1)+" mm";
  if(m<.095)return de(m*100,1)+" cm";
  if(m<1)return Math.round(m*100)+" cm";
  if(m<10)return de(m,1)+" m";
  if(m<1000)return Math.round(m)+" m";
  if(m<1e4)return de(m/1000,1)+" km";
  if(m<1e6)return Math.round(m/1000)+" km";
  const k=Math.round(m/1e6)*1000;
  return (k<1e4?String(k):String(k/1000)+" 000")+" km";
}
export function moon(ctx,x,y,r,glow=1){
  dot(ctx,x,y,r*4,gradient(ctx.createRadialGradient(x,y,r*.8,x,y,r*4),"#fff1c4"+(glow>.5?"4d":"26"),"#fff1c400"));
  group(ctx,{x,y,sx:r},()=>{
    ellipse(ctx,0,0,1);ctx.save();ctx.clip();
    ctx.fillStyle=gradient(ctx.createRadialGradient(-.35,-.35,.1,0,0,1.15),"#fffbe6","#f4e3b4","#bfa677");ctx.fillRect(-1,-1,2,2);
    for(const [u,v,q,k] of moon.marks){ellipse(ctx,u,v,q*1.2,q);ctx.fillStyle=k<.6?"#9c835736":"#fffbe640";ctx.fill();}
    ctx.restore();
  });
}
moon.marks=(()=>{const r=random(12);return Array.from({length:26},()=>{const a=r()*7,d=Math.sqrt(r())*.86;return [Math.cos(a)*d,Math.sin(a)*d,.04+r()**2*.2,r()];});})();

const nightAir=layer(W,H,g=>{mountainAir(g,W,H,"night",77);grain(g,7,12);},1.5);
const sill=layer(W,130,g=>{wood(g,W,130,88);g.fillStyle=gradient(g.createLinearGradient(0,0,0,130),"#1a22308f","#0c1018d9");g.fillRect(0,0,W,130);line(g,[[0,1],[W,1]],"#ffe2a68c",2);},1.5);
export function window(ctx,{x=695,y=148,r=50}={}){
  ctx.drawImage(nightAir,0,0,W,H);
  moon(ctx,x,y,r);
}
export function ledge(ctx,{sheet=1}={}){
  ctx.drawImage(sill,0,341,W,130);
  if(sheet)group(ctx,{opacity:sheet},()=>{
    polygon(ctx,[[214,443],[266,371],[498,371],[486,443]],"#05080f80");
    polygon(ctx,[[208,435],[262,363],[494,363],[480,435]],gradient(ctx.createLinearGradient(210,435,490,363),"#d9cfae","#fff6d8","#fffdf0"),"#fffef4",1);
    polygon(ctx,[[208,435],[480,435],[480,437.5],[208,437.5]],"#a99a72");
  });
}
export const desk=layer(W,H,g=>{
  wood(g,W,H,214);
  g.fillStyle=gradient(g.createRadialGradient(360,200,60,440,220,560),"#30201499","#120b0ae0");g.fillRect(0,0,W,H);
  grain(g,9,5);
},1.4);

// One edge of the folded strip. Width halves while the layers double.
export function strip(ctx,x,y,w,h,layers,{opacity=1}={}){
  if(opacity<=0)return;
  group(ctx,{opacity},()=>{
    box(ctx,x+5,y-h+8,w,h,"#00000059",3);
    box(ctx,x,y-h,w,h,gradient(ctx.createLinearGradient(x,0,x+w,0),"#fffaf0","#f6e6bd","#d9be87"),Math.min(3,h/3));
    const n=Math.min(layers,64);
    for(let i=1;i<n;i++)line(ctx,[[x+1,y-h*i/n],[x+w-1,y-h*i/n]],"#8d6d3f",Math.min(1.5,.35*h/n));
  });
}

// The climb keeps everything in metres. Only the camera moves.
const BASE=416,X0=250;
const hills=(()=>{const r=random(5);return Array.from({length:61},(_,i)=>{const u=i/60;return [u,Math.sin(Math.PI*u)**1.5*(.86+.14*Math.sin(u*19)+.05*Math.sin(u*47))+.012*r()];});})();
const starfield=(()=>{const r=random(400);return Array.from({length:190},()=>[r()*W,r()*H,.4+r()**3*1.5]);})();
const steps=[
  [-1,["#33436b","#eda070"]],[1.2,["#2c4a78","#f2bb86"]],[3,["#1f4b7d","#c9cdbb"]],[4,["#174377","#8fbccb"]],[4.8,["#0f2c58","#4d83ad"]],[5.4,["#050a1c","#1d3f70"]],[9,["#03050f","#060b1c"]]];
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function sky(k){
  const i=Math.max(0,steps.findLastIndex(([a])=>k>=a)),a=steps[i],b=steps[Math.min(i+1,steps.length-1)];
  const u=a===b?0:clamp((k-a[0])/(b[0]-a[0]));
  return [0,1].map(j=>"rgb("+hex(a[1][j]).map((v,c)=>Math.round(mix(v,hex(b[1][j])[c],u))).join(",")+")");
}
export function climb(ctx,n,{calm=false,t=0}={}){
  const high=thick(n),s=322/high,k=Math.log10(high);
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,0,BASE),...sky(k));ctx.fillRect(0,0,W,H);
  const dark=clamp((k-4.3)/1);
  if(dark)group(ctx,{opacity:dark},()=>{for(const [x,y,r] of starfield)dot(ctx,x,y,r,"#fffbe0");});
  const px=(size,draw)=>{const q=size*s;if(q>4&&q<4600)group(ctx,{opacity:clamp((q-4)/14)},()=>draw(q));};
  // A ridge 800 m high, a kilometre and a half away.
  px(800,q=>{
    const x=X0+640*s-2300*s,w=4600*s;
    polygon(ctx,[[x,BASE+2],...hills.map(([u,v])=>[x+u*w,BASE-v*q]),[x+w,BASE+2]],gradient(ctx.createLinearGradient(0,BASE-q,0,BASE),"#7f9b9a","#48685f","#2f5046"));
      polygon(ctx,[...hills.slice(23,34).map(([u,v])=>[x+u*w,BASE-v*q]),[x+.535*w,BASE-q*.84],[x+.505*w,BASE-q*.72],[x+.47*w,BASE-q*.82],[x+.435*w,BASE-q*.7]],"#f3f5ea");
  });
  // Earth is a sphere, however flat it looks from here.
  const R=6.371e6*s;
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,BASE,0,H),k>4.6?"#3d7f8f":"#6f8f4e",k>4.6?"#173f5c":"#2f4a2f");
  if(R<4e5){ctx.beginPath();ctx.arc(X0,BASE+R,R,0,2*Math.PI);ctx.fill();if(k>4.4)line(ctx,Array.from({length:45},(_,i)=>{const x=i*20;return [x,BASE+R-Math.sqrt(R*R-(x-X0)**2)];}),"#a7e3ef",2.5);}
  else ctx.fillRect(0,BASE,W,H-BASE);
  for(const [dx,h,seed] of [[6.2,12.6,3],[10.4,10.2,8],[-4.6,11.4,5],[-8.6,8,2]])px(h,q=>pine(ctx,X0+dx*s,BASE+2,q,seed%2?"#234a3c":"#2f5a44",seed));
  px(1.6,q=>child(ctx,X0+1.15*s,BASE,q));
  px(.095,q=>mug(ctx,X0+.062*s,BASE,q));
  px(11000,()=>{const y=BASE-11000*s,L=clamp(1300*s,11,52);if(y<BASE-40&&k<4.75)plane(ctx,X0+4600*s+(calm?0:t*3),y,L);});
  if(k>4.55){const y=BASE-1e5*s;if(y<BASE-60)group(ctx,{opacity:clamp((k-4.55)*4)},()=>line(ctx,[[0,y],[W,y]],"#a7e3efb3",1.6,[9,8]));}
  const top=BASE-322;
  box(ctx,X0-17,top,34,322,gradient(ctx.createLinearGradient(X0-17,0,X0+17,0),"#fffdf4","#f8e8bd","#cfae72"),3);
  for(let i=1;i<76;i++)line(ctx,[[X0-16,BASE-i*4],[X0+16,BASE-i*4]],"#8d6d3f66",.7);
  dot(ctx,X0,top,54,gradient(ctx.createRadialGradient(X0,top,2,X0,top,54),"#fff4c680","#fff4c600"));
}
function child(ctx,x,y,h){
  group(ctx,{x,y,sx:h/100},()=>{
    line(ctx,[[-7,-44],[-8,-3]],"#2a4157",10);line(ctx,[[7,-44],[8,-3]],"#22364a",10);
    line(ctx,[[-10,-2],[-3,-2]],"#6a3b25",6);line(ctx,[[6,-2],[13,-2]],"#6a3b25",6);
    ctx.beginPath();ctx.roundRect(-14,-78,28,40,9);ctx.fillStyle="#d3573a";ctx.fill();
    line(ctx,[[-12,-72],[-21,-52],[-20,-44]],"#c14c32",7);line(ctx,[[12,-72],[21,-86],[18,-98]],"#c14c32",7);
    dot(ctx,0,-88,11,"#e2ab7f");ctx.beginPath();ctx.arc(0,-90,11.6,Math.PI*.95,Math.PI*2.05);ctx.closePath();ctx.fillStyle="#4a2d1c";ctx.fill();
  });
}
function mug(ctx,x,y,h){
  group(ctx,{x,y,sx:h/100},()=>{
    ctx.beginPath();ctx.ellipse(48,-52,24,25,0,0,2*Math.PI);ctx.lineWidth=10;ctx.strokeStyle="#2f7f86";ctx.stroke();
    box(ctx,-42,-96,84,96,gradient(ctx.createLinearGradient(-42,0,42,0),"#7fd0cb","#3c969a","#1f5c66"),9);
    ellipse(ctx,0,-96,42,8);ctx.fillStyle="#174a52";ctx.fill();
    line(ctx,[[-40,-34],[40,-34]],"#fff0c8b3",5);
  });
}
function plane(ctx,x,y,L){
  group(ctx,{x,y,sx:L/60},()=>{
    line(ctx,[[-330,3],[-36,1]],gradient(ctx.createLinearGradient(-330,0,-36,0),"#ffffff00","#ffffffc7"),4);
    ellipse(ctx,0,0,33,5);ctx.fillStyle="#f7f5ec";ctx.fill();
    polygon(ctx,[[-32,-1],[-40,-16],[-31,-16],[-21,-3]],"#d3573a");
    polygon(ctx,[[7,1],[-15,17],[-7,17],[17,2]],"#bfc9cc");
  });
}

// Distances are to scale, the two bodies are drawn larger.
export const EARTH=78,KM=740/440000;
export function space(ctx,reach,{t=0,calm=false}={}){
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,W,H),"#050817","#0b1430","#04060f");ctx.fillRect(0,0,W,H);
  dot(ctx,560,120,300,gradient(ctx.createRadialGradient(560,120,10,560,120,300),"#4a4f8a38","#4a4f8a00"));
  for(const [i,[x,y,r]] of starfield.entries())dot(ctx,x,y,r*(calm?1:1+.25*Math.sin(t+i)),"#fffbe0b8");
  const y=226,x1=EARTH+reach*KM;
  for(const [w,c] of [[34,"#ffe6a81f"],[18,"#ffe6a83d"],[7,"#fff6d6"]])line(ctx,[[EARTH,y],[x1,y]],c,w);
  dot(ctx,x1,y,40,gradient(ctx.createRadialGradient(x1,y,2,x1,y,40),"#fff7d6cc","#fff7d600"));
  dot(ctx,EARTH,y,62,gradient(ctx.createRadialGradient(EARTH,y,30,EARTH,y,62),"#79c8e580","#79c8e500"));
  group(ctx,{x:EARTH,y,sx:38},()=>{
    ellipse(ctx,0,0,1);ctx.save();ctx.clip();
    ctx.fillStyle=gradient(ctx.createRadialGradient(-.3,-.35,.1,0,0,1.1),"#7fd2ea","#2f7fae","#123a68","#081a36");ctx.fillRect(-1,-1,2,2);
    for(const p of [[[-.5,-.7],[-.1,-.75],[.15,-.45],[-.1,-.15],[-.35,-.2],[-.3,.05],[-.6,-.25]],[[-.2,.1],[.15,.15],[.2,.45],[-.02,.85],[-.18,.5]],[[.4,-.6],[.95,-.5],[.95,.1],[.6,.2],[.5,-.1],[.35,-.25]]])polygon(ctx,p,"#6f9a5e");
    for(const [u,v,w] of [[-.4,-.45,.4],[.3,.02,.45],[-.3,.6,.35],[.4,-.75,.3]]){ellipse(ctx,u,v,w,.06,.2);ctx.fillStyle="#ffffff8c";ctx.fill();}
    ctx.restore();
  });
}
