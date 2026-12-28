import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,sky,dusk,pencil,eyes,sun,earth,star,coin,glow,group,line,dot,label,arrow,polygon } from "./sights.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:35,color:cream,weight:600,halo:"#0d1733",haloWidth:6,...o});
function thumb({ctx,m}){
  ctx.drawImage(dusk,0,0,W,H);
  const open=Math.floor((m.t+1)/2)%2,s=mix(1,.42,m.range(9.5,12)),jump=300*s,x=open?W/2-jump/2:W/2+jump/2;
  pencil(ctx,open?W/2+jump/2:W/2-jump/2,s,.2);pencil(ctx,x,s);
  const o=m.range(3,4),y=H-392*s;
  if(o>0)group(ctx,{opacity:o},()=>{arrow(ctx,[W/2,y],[W/2-jump/2,y],gold,5,17);arrow(ctx,[W/2,y],[W/2+jump/2,y],gold,5,17);});
  eyes(ctx,open);
}
const S=[170,231],Q=130,A=[610,231],B=850;
function orbit({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const half=m.range(18,20),u=m.range(2.5,8),a=-Math.PI/2+Math.PI*u,top=[S[0],S[1]-Q],low=[S[0],S[1]+Q];
  ctx.beginPath();ctx.arc(...S,Q,0,7);ctx.lineWidth=2;ctx.strokeStyle="#8fb4e080";ctx.stroke();
  const hit=dy=>[B,A[1]+dy*(B-A[0])/(A[0]-S[0])];
  const sight=m.range(10.5,13),fade=1-half;
  if(sight>0){
    const go=(p,q,o)=>group(ctx,{opacity:o},()=>line(ctx,[p,[mix(p[0],q[0],sight),mix(p[1],q[1],sight)]],gold,3.5));
    go(top,hit(Q),fade);go(low,hit(-Q),fade);
    if(m.t>13){const o=m.range(13,14)*fade;star(ctx,...hit(Q),6,o);star(ctx,...hit(-Q),6,o);group(ctx,{opacity:o},()=>{arrow(ctx,[B,231],[B,hit(-Q)[1]+22],cream,4,14);arrow(ctx,[B,231],[B,hit(Q)[1]-22],cream,4,14);});}
  }
  if(half>0)group(ctx,{opacity:half},()=>{
    polygon(ctx,[S,top,A],"#9fe0dc24");line(ctx,[S,A],sea,4);line(ctx,[top,A],gold,4);line(ctx,[S,top],cream,5);
    line(ctx,[[S[0]+28,S[1]],[S[0]+28,S[1]-28],[S[0],S[1]-28]],cream,3);
    const w=Math.atan(Q/(A[0]-S[0]));ctx.beginPath();ctx.arc(...A,140,Math.PI,Math.PI+w);ctx.lineWidth=4;ctx.strokeStyle=gold;ctx.stroke();
    text(ctx,"r",138,164,{size:44});text(ctx,"d",400,268,{size:44,color:sea});text(ctx,"p",424,209,{size:38,color:gold});
  });
  sun(ctx,...S);star(ctx,...A,10);
  if(u>0)group(ctx,{opacity:.35+.65*half},()=>earth(ctx,...top));
  if(half<1)group(ctx,{opacity:1-half},()=>earth(ctx,S[0]+Q*Math.cos(a),S[1]+Q*Math.sin(a)));
  text(ctx,"Januar",S[0],62);group(ctx,{opacity:m.range(7.5,8.5)*fade},()=>text(ctx,"Juli",S[0],406));
  const dist=m.range(9,10)*fade;if(dist>0)group(ctx,{opacity:dist},()=>{line(ctx,[[S[0],S[1]-Q+18],[S[0],S[1]-26]],cream,3,[8,8]);line(ctx,[[S[0],S[1]+26],[S[0],S[1]+Q-18]],cream,3,[8,8]);text(ctx,"300 Mio. km",216,231,{align:"left",size:33});});
}
function tiny({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  polygon(ctx,[[-5,H],[-5,372],[180,384],[430,366],[700,350],[W+5,356],[W+5,H]],"#0c1a2c");
  group(ctx,{opacity:m.range(1,2)},()=>text(ctx,"0,31″",190,92,{face:"Fraunces",size:88,color:gold}));
  const o=m.range(9,10.5),aim=1-o;
  if(aim>0)group(ctx,{opacity:aim},()=>{star(ctx,650,130,12);line(ctx,[[150,322],[mix(150,632,m.range(2.5,4.5)),mix(322,137,m.range(2.5,4.5))]],"#ffe6a070",2.5);text(ctx,"61 Cygni",650,196,{size:38});});
  group(ctx,{},()=>{
    group(ctx,{x:92,y:352,angle:mix(-.38,-.07,o)},()=>{for(const [x,w,h] of [[-34,46,24],[6,50,18]])polygon(ctx,[[x,-h/2],[x+w,-h/2],[x+w,h/2],[x,h/2]],"#c99a4b","#5d3d18",2);});
    line(ctx,[[92,360],[66,418]],"#8b6236",6);line(ctx,[[92,360],[118,418]],"#8b6236",6);
  });
  if(o>0)group(ctx,{opacity:o},()=>{
    const u=m.range(10,12);line(ctx,[[156,342],[mix(156,772,u),mix(342,318,u)]],"#ffe6a080",2.5);
    dot(ctx,776,318,2.4,"#ffe6a0");glow(ctx,776,318,26);
    group(ctx,{opacity:m.range(11.5,12.5)},()=>{line(ctx,[[766,302],[600,222]],"#fff3cf60",2);line(ctx,[[782,302],[736,196]],"#fff3cf60",2);dot(ctx,640,138,104,"#101d3c",gold,5);coin(ctx,640,138,72);});
    text(ctx,"15 km",430,402,{size:40});
  });
}
const X0=84,X1=792,Y=276;
function light({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const u=m.range(0,3);
  line(ctx,[[X0,Y],[mix(X0,X1,u),Y]],"#9fe0dc",3);
  sun(ctx,X0,Y,9);star(ctx,mix(300,X1,u),Y,13);
  group(ctx,{opacity:m.range(2.5,3.5)*(1-.35*m.range(10,11))},()=>text(ctx,"660 000 · r",440,104,{face:"Fraunces",size:84,color:gold}));
  const go=m.range(11,17.5,t=>t),end=11.4,x=y=>X0+(X1-X0)*y/end;
  if(m.t>10)group(ctx,{opacity:m.range(10,11)},()=>{for(let i=1;i<=11;i++)line(ctx,[[x(i),Y-10],[x(i),Y+10]],go*end>=i?gold:"#8fb4e0",3);for(const i of [5,10])text(ctx,String(i),x(i),Y+44,{size:36,color:go*end>=i?gold:cream});text(ctx,"Jahre",x(7.5),Y+94,{size:36});});
  if(go>0){const q=x(go*end);line(ctx,[[X0,Y],[q,Y]],gold,5);glow(ctx,q,Y,38);dot(ctx,q,Y,6,"#ffffff");}
  if(m.t>=18.5)group(ctx,{opacity:m.range(18.5,20)},()=>{polygon(ctx,[[X0,Y-1],[X0,Y-7],[X1,Y]],"#ffd36b88");glow(ctx,X1,Y,120);});
}

sequence([
  {paint:thumb,paper:"night",width:W,height:H,lines:[
    [0,"Halt einen Stift vor dich und schließ abwechselnd ein Auge. Der Stift springt hin und her."],
    [9,"Je weiter er weg ist, desto kleiner wird der Sprung. Der Sprung verrät also die Entfernung."]]},
  {paint:orbit,paper:"night",width:W,height:H,lines:[
    [18,"Für Sterne liegen deine Augen viel zu nah beieinander. Aber die Erde wandert um die Sonne."],
    [27,"Von Januar bis Juli sind das 300 Millionen Kilometer. Dabei springt ein naher Stern vor den fernen."],
    [36,"Der halbe Sprung ergibt ein rechtwinkliges Dreieck. Die Strecke r ist bekannt, gesucht ist d.","tan p = r : d"]]},
  {paint:tiny,paper:"night",width:W,height:H,lines:[
    [47,"1838 misst Friedrich Wilhelm Bessel so den Stern 61 Cygni. Der Winkel p ist winzig."],
    [56,"Unter diesem Winkel siehst du eine Euromünze, die 15 Kilometer entfernt ist."]]},
  {paint:light,paper:"night",width:W,height:H,lines:[
    [65,"Der Tangens macht daraus eine Entfernung. Der Stern ist rund 660 000-mal so weit weg wie die Sonne.","d = r : tan p"],
    [75.5,"Sogar das Licht braucht dafür über zehn Jahre. Heute wissen wir es genauer: gut elf."],
    [84.5,"Niemand war je dort. Ein sehr schmales Dreieck hat genügt."]]}
],{cover:42});
