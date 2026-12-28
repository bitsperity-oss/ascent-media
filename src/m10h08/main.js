import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,ROAD,board,street,person,bus,stop,glow,group,line,polygon,dot,box,label } from "./street.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",rose="#f7a98f";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:36,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
function wait({ctx,m}){
  ctx.drawImage(street,0,0,W,H);
  stop(ctx,560,ROAD);person(ctx,mix(930,490,m.range(0,3.5)),ROAD+2,0,1.12);if(m.t>4.5)person(ctx,mix(-40,424,m.range(4.5,8)),ROAD+2,3,1.05);
  const u=m.range(1,4,t=>t*t);if(u<1)bus(ctx,mix(330,-260,u),ROAD+40,{riders:14});
}
// 40 minutes. The height above a moment is how long you wait from there.
const AT=t=>80+18*t,BASE=372,UP=15.5;
function saw(ctx,stops,shown,colorOf){
  line(ctx,[[60,BASE],[826,BASE]],cream,3);
  for(let i=1;i<stops.length;i++){
    const [a,b]=[stops[i-1],stops[i]],o=Math.min(1,Math.max(0,shown-i+1));if(o<=0)continue;
    group(ctx,{opacity:o},()=>polygon(ctx,[[AT(a),BASE],[AT(a),BASE-UP*(b-a)*o],[AT(b),BASE]],colorOf(b-a)+"55",colorOf(b-a),3.5));
  }
  stops.forEach((s,i)=>{if(shown>=i-.5)bus(ctx,AT(s),BASE+30,{s:.112});});
}
const even=[0,10,20,30,40],odd=[0,2,20,22,40],tone=g=>g<5?sea:g>12?gold:sea;
function regular({ctx,m}){
  ctx.drawImage(board,0,0,W,H);saw(ctx,even,m.range(1,5,t=>t)*4,()=>sea);
  const o=m.range(5.5,6.5);if(o>0)group(ctx,{opacity:o},()=>{line(ctx,[[80,BASE-5*UP],[800,BASE-5*UP]],cream,3,[12,10]);text(ctx,"im Mittel 5 Minuten",440,150,{size:46});});
  group(ctx,{opacity:m.range(2,3)},()=>text(ctx,"10 min",AT(5),430,{size:34}));
}
const guests=Array.from({length:100},(_,i)=>{const t=(i*.61803398875%1)*40;return {t,big:!(t<2||t>=20&&t<22),start:i};});
function uneven({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const swap=m.range(0,2.5),s=swap<1?even.map((v,i)=>mix(v,odd[i],swap)):odd,calm=m.range(29.5,30.5);
  saw(ctx,s,4,tone);
  group(ctx,{opacity:m.range(3,4)},()=>{text(ctx,"18 min",AT(11),430,{size:34,color:gold});text(ctx,"2 min",AT(1)-4,430,{size:34,color:sea});});
  const rain=m.range(11,18,t=>t)*112;let big=0,small=0;
  if(rain>0)for(const g of guests){const u=Math.min(1,(rain-g.start)/12);if(u<=0)continue;const c=g.big?gold:sea;if(u>=1)g.big?big++:small++;const y=mix(-10,BASE-7-((g.start*7)%5)*7,u*u);dot(ctx,AT(g.t),y,5,c,"#10231f",1.5);}
  const n=m.range(12,13)*(1-calm);
  if(n>0)group(ctx,{opacity:n},()=>{text(ctx,String(big),300,56,{size:64,face:"Fraunces",color:gold});text(ctx,String(small),620,56,{size:64,face:"Fraunces",color:sea});});
  if(calm>0)group(ctx,{opacity:calm},()=>{for(const [a,b,v,c] of [[2,20,9,gold],[22,40,9,gold]])line(ctx,[[AT(a),BASE-v*UP],[AT(b),BASE-v*UP]],c,3,[12,10]);text(ctx,"9 min",AT(14.5),BASE-9*UP-32,{color:gold,size:42});text(ctx,"1 min",AT(1)-34,BASE-2*UP-34,{color:sea,size:36});});
}
function bars({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const row=(y,v,name,c,t)=>{const u=m.range(t,t+2);if(m.t<t)return;text(ctx,name,70,y-60,{align:"left",size:38});box(ctx,70,y-30,Math.max(1,72*v*u),62,c,10);if(u>=1)text(ctx,String(v).replace(".",",")+" min",70+72*v+24,y+2,{align:"left",size:48,face:"Fraunces",color:c});};
  row(150,5,"alle 10 Minuten",sea,.5);row(330,8.2,"mal 2, mal 18 Minuten",gold,3);
}
function full({ctx,m}){
  ctx.drawImage(street,0,0,W,H);
  const a=m.range(.3,3),b=m.range(2,5);
  bus(ctx,mix(1120,214,a),ROAD+30,{riders:2,s:1.15,color:"#4a8f8a"});bus(ctx,mix(1120,652,b),ROAD+30,{riders:18,s:1.15});
  const o=m.range(5,6);if(o>0)group(ctx,{opacity:o},()=>{text(ctx,"2",214,212,{size:84,face:"Fraunces",color:sea,halo:"#1a2846"});text(ctx,"18",652,212,{size:84,face:"Fraunces",color:gold,halo:"#1a2846"});});
  const q=m.range(11.5,12.5),z=m.range(14,15);if(q>0)group(ctx,{opacity:q},()=>text(ctx,"im Schnitt 10",433,56,{size:46,halo:"#0f1936"}));if(z>0)group(ctx,{opacity:z},()=>text(ctx,"18 von 20 Leuten",652,132,{size:42,color:gold,halo:"#0f1936"}));
}

sequence([
  {paint:wait,paper:"night",width:W,height:H,lines:[
    [0,"Im Schnitt kommt alle zehn Minuten ein Bus. Trotzdem stehst du meistens viel länger da als gedacht. Pech?"]]},
  {paint:regular,paper:"night",width:W,height:H,lines:[
    [10,"Käme er genau alle zehn Minuten, wartest du mal zehn, mal gar nicht. Im Mittel sind das fünf Minuten."]]},
  {paint:uneven,paper:"night",width:W,height:H,lines:[
    [20,"Jetzt kommt er unregelmäßig: mal nach 2 Minuten, mal nach 18. Der Durchschnitt bleibt zehn.","(2 + 18) : 2 = 10"],
    [30,"Hundert Leute gehen einfach irgendwann los. In welche Lücke geraten sie?"],
    [39.5,"In die große! Von 20 Minuten gehören ihr 18. Neun von zehn Leuten landen dort."],
    [49.5,"Dort warten sie im Mittel neun Minuten, in der kleinen Lücke nur eine.","0,9 · 9 + 0,1 · 1 = 8,2"]]},
  {paint:bars,paper:"night",width:W,height:H,lines:[
    [60,"Gleich viele Busse, gleicher Durchschnitt, und du wartest 8,2 statt 5 Minuten. Schuld ist allein die Streuung."]]},
  {paint:full,paper:"night",width:W,height:H,lines:[
    [70.5,"Mit dem Gedränge ist es genauso. In einem Bus sitzen 2 Leute, im nächsten 18."],
    [81.5,"Im Schnitt sind es zehn. Aber fast alle, die du fragst, saßen im vollen."],
    [89.5,"Frag bei jedem Durchschnitt: Wer wurde hier gezählt?"]]}
],{cover:42});
