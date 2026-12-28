import { group,line,polygon,dot,box,label,trace } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { mix,random } from "../../shared/math/core/numbers.js";
import { board as ground,glow } from "../../shared/math/view/night.js";

export const W=880,H=463,X0=150,X1=730,Y=322;
export const at=u=>mix(X0,X1,u);
export const board=ground(W,H);
export const oval=(ctx,x,y,rx,ry,color,angle=0)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,7);ctx.fillStyle=color;ctx.fill();};
export const brook=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,Y),"#101c46","#23406f","#4d7f93");g.fillRect(0,0,W,Y);
  const r=random(4);for(let i=0;i<90;i++)dot(g,r()*W,r()*190,.5+r()**3*1.4,"#eef3ffaa");
  glow(g,640,84,150,.55,"255,240,200");dot(g,640,84,33,"#fff4d2");
  for(const [y,c,s] of [[236,"#1c3a4d",3],[270,"#16323c",7]])polygon(g,[[0,Y],...Array.from({length:45},(_,i)=>[i*20,y+20*Math.sin(i*.42+s)+11*Math.sin(i*1.3*s)]),[W,Y]],c);
  g.fillStyle=gradient(g.createLinearGradient(0,Y-6,0,H),"#5a97a4","#2b6377","#123948");g.fillRect(0,Y-6,W,H);
  for(let i=0;i<26;i++){const x=X0+r()*(X1-X0),y=Y+8+r()*120;line(g,[[x,y],[x+22+r()*46,y]],"#c9eef030",2);}
  line(g,[[600,Y+14],[682,Y+14]],"#fff1c066",4);line(g,[[618,Y+30],[664,Y+30]],"#fff1c04d",4);
  for(const [a,b] of [[[-4,Y-10],X0],[[W+4,Y-10],X1]]){const d=b===X0?1:-1;polygon(g,[[a[0],H],[a[0],Y-22],[b-d*46,Y-16],[b,Y-2],[b+d*4,Y+46],[b-d*18,H]],gradient(g.createLinearGradient(0,Y-20,0,H),"#5c8a45","#38552f","#22321f"));
    for(let i=0;i<34;i++){const x=a[0]+d*r()*140,h=12+r()*26;line(g,[[x,Y-12],[x+(r()-.5)*14,Y-14-h]],i%3?"#79a94f":"#4f7f3b",3);}}
  grain(g,7,4);
},1.5);
export function pad(ctx,x,y,s=1){group(ctx,{x,y,sx:s,sy:s},()=>{oval(ctx,0,5,37,9,"#0c2f3a77");oval(ctx,0,0,35,8.5,"#4f9a58");oval(ctx,-4,-1.5,26,5.4,"#73ba68");});}
// The feet stand at (x,y). In the air the hind legs stretch out behind.
export function frog(ctx,x,y,s=1,air=0){
  group(ctx,{x,y,sx:s,sy:s,angle:-.32*air},()=>{
    const leg="#3f8f3c",skin="#6cc04f";
    line(ctx,[[-13,-13],[mix(-27,-40,air),mix(-6,-3,air)],[mix(-10,-62,air),mix(-1,6,air)]],leg,8);
    line(ctx,[[13,-14],[mix(17,30,air),mix(-1,-8,air)]],leg,6);
    oval(ctx,0,-18,25,15,skin,-.28);oval(ctx,6,-12,16,8,"#d6efa0",-.2);oval(ctx,-13,-13,13,9,"#58ad45",-.3);
    oval(ctx,19,-29,14,11,skin,-.1);dot(ctx,20,-39,7,skin);dot(ctx,21,-40,5,"#fffbe6");dot(ctx,23,-40,2.6,"#16261a");
    line(ctx,[[14,-25],[23,-23],[31,-26]],"#2f6f30",2);
  });
}
// One crossing: which hop is it, and where is the frog?
export function crossing(ctx,hops,t,pace=1.2){
  let u=0;const marks=[0];for(const h of hops)marks.push(u+=h);
  const i=Math.min(hops.length-1,Math.max(0,Math.floor(t/pace))),q=Math.min(1,Math.max(0,(t-i*pace)/(pace*.62)));
  const done=t>=(hops.length-1)*pace+pace*.62;
  marks.slice(1,-1).forEach((m,k)=>{const o=Math.min(1,Math.max(0,(t-k*pace)*3));if(o>0)group(ctx,{opacity:o},()=>pad(ctx,at(m),Y+4));});
  const path=k=>Array.from({length:25},(_,j)=>{const v=j/24;return [mix(at(marks[k]),at(marks[k+1]),v)-(k?0:34*(1-v)),Y-20-4*v*(1-v)*(50+130*hops[k])];});
  for(let k=0;k<=i;k++){const p=k<i||done?path(k):trace(path(k),t<0?0:q);if(p.length>1)line(ctx,p,"#fff3cfb0",3,[4,9]);}
  const v=t<0?0:done?1:q,x=mix(at(marks[i]),at(marks[i+1]),v)-(i?0:34*(1-v)),land=marks[i+1]>=1?12:0,start=i?0:12;
  frog(ctx,x,Y+2-mix(start,land,v)-4*v*(1-v)*(50+130*hops[i]),1.15,Math.sin(Math.PI*v));
  return done;
}
export function hopsNeeded(r){let x=0,n=0;while(x<1){x+=r();n++;}return n;}
export { group,line,polygon,dot,box,label,glow };
