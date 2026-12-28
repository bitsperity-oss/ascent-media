import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,ellipse,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,SHRINK=.3,TILT=-.32,DROP=[560,206];
export const board=ground(W,H);
const river=[[610,-10],[560,60],[470,96],[398,150],[372,220],[300,280],[262,360],[286,470]];
const curve=(g,p)=>{g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)g.quadraticCurveTo(...p[i],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);g.lineTo(...p.at(-1));};
export const land=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,W,H),"#a9cf8b","#8bbd77","#6fa869");g.fillRect(0,0,W,H);
  const r=random(52);
  for(const [x,y,w,h,a,c] of [[690,350,150,86,.2,"#dcc672"],[560,392,110,70,.12,"#c9d880"],[800,250,90,100,-.1,"#e5b566"],[90,370,130,80,-.2,"#d8cf7c"]]){
    group(g,{x,y,angle:a},()=>{box(g,-w/2,-h/2,w,h,c,5);for(let i=1;i<9;i++)line(g,[[-w/2+4,-h/2+i*h/9],[w/2-4,-h/2+i*h/9]],"#8d7a3a44",1.6);});}
  curve(g,river);g.lineCap="round";g.strokeStyle="#e9dcaa";g.lineWidth=28;g.stroke();g.strokeStyle="#4fa3c4";g.lineWidth=20;g.stroke();g.strokeStyle="#8fd0e2";g.lineWidth=5;g.stroke();
  g.beginPath();g.ellipse(150,140,96,62,-.25,0,7);g.fillStyle="#e9dcaa";g.fill();g.beginPath();g.ellipse(150,140,88,54,-.25,0,7);g.fillStyle="#3f93b8";g.fill();g.beginPath();g.ellipse(134,126,48,20,-.25,0,7);g.fillStyle="#79c2da88";g.fill();
  for(const p of [[[-10,280],[120,250],[250,262],[360,250],[470,300],[640,280],[760,310],[890,290]],[[470,300],[500,200],[620,140],[700,60],[720,-10]]]){curve(g,p);g.strokeStyle="#f3e3b8";g.lineWidth=9;g.stroke();}
  for(const [cx,cy,rx,ry,n] of [[330,60,110,50,46],[800,110,80,80,48],[450,410,90,42,34],[60,30,70,30,18],[200,430,60,30,14]])
    for(const [x,y] of Array.from({length:n},()=>{const a=r()*7,q=Math.sqrt(r());return [cx+Math.cos(a)*q*rx,cy+Math.sin(a)*q*ry];}).sort((a,b)=>a[1]-b[1])){dot(g,x+3,y+4,11,"#2d5a4155");dot(g,x,y,11,"#3f7d51");dot(g,x-3,y-3,6,"#62a266");}
  for(const [x,y,c,a] of [[676,214,"#c9573c",.2],[716,232,"#d8744a",-.1],[660,250,"#b94a3a",.5],[744,196,"#c9573c",.05],[330,320,"#d8744a",.3]])group(g,{x,y,angle:a},()=>{box(g,-13,-8,30,22,"#2d5a4155",2);box(g,-15,-11,30,11,c,1);box(g,-15,0,30,11,"#8f3a2c",1);});
  grain(g,52,8);
},1.8);
// Where a place of the valley lies on the map.
export const onMap=([x,y],{x:cx=DROP[0],y:cy=DROP[1],angle=TILT,s=SHRINK}={})=>{const a=x-W/2,b=y-H/2,c=Math.cos(angle)*s,d=Math.sin(angle)*s;return [cx+a*c-b*d,cy+a*d+b*c];};
export const fixed=(()=>{let p=[0,0];for(let i=0;i<60;i++)p=onMap(p);return p;})();
export function sheet(ctx,at,depth=0,lift=0){
  if(lift)group(ctx,{x:at.x+lift*26,y:at.y+lift*70,angle:at.angle,sx:at.s},()=>box(ctx,-W/2-26,-H/2-26,W+52,H+52,"#1e3d2c55",16));
  group(ctx,{...at,sx:at.s},()=>{
    box(ctx,-W/2-20,-H/2-16,W+52,H+52,"#1e3d2c66",10);box(ctx,-W/2-26,-H/2-26,W+52,H+52,"#fffaea",8);
    ctx.translate(-W/2,-H/2);ctx.drawImage(land,0,0,W,H);ctx.fillStyle="rgba(255,246,218,.26)";ctx.fillRect(0,0,W,H);
    if(depth)sheet(ctx,HOME,depth-1);
  });
}
export const HOME={x:DROP[0],y:DROP[1],angle:TILT,s:SHRINK};
export function pin(ctx,[x,y],color,s=1){group(ctx,{x,y,sx:s},()=>{
  ellipse(ctx,4,1,9,3.5);ctx.fillStyle="#16352666";ctx.fill();
  ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-4,-15,-15,-20,-15,-33);ctx.arc(0,-33,15,Math.PI,0);ctx.bezierCurveTo(15,-20,4,-15,0,0);ctx.fillStyle=color;ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle="#ffffff";ctx.stroke();dot(ctx,0,-33,5.5,"#ffffff");
});}
export { group,line,polygon,dot,box,label,glow,ellipse };
