import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,O,board,sky,net,coin,group,line,dot,label,glow } from "./mirror.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
const Y=272,at=v=>70+158*v;
function hop(ctx,v,u,color){
  const a=at(v),b=at(1/v),c=(a+b)/2,q=(a-b)/2,h=Math.min(190,q*.95),n=60;
  line(ctx,Array.from({length:Math.max(2,Math.ceil(n*u)+1)},(_,i)=>{const w=Math.PI*i/n;return [c+q*Math.cos(w),Y-h*Math.sin(w)];}),color,3.5);
  const w=Math.PI*u,x=c+q*Math.cos(w),y=Y-h*Math.sin(w);glow(ctx,x,y,26);dot(ctx,x,y,7,"#ffffff");
}
function strip({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const all=m.range(10.5,12);
  group(ctx,{opacity:all},()=>{ctx.fillStyle="#ffd36b2e";ctx.fillRect(at(0),Y-26,at(1)-at(0),52);});
  line(ctx,[[at(0),Y],[W,Y]],cream,3.5);
  for(let v=0;v<=5;v++){line(ctx,[[at(v),Y-11],[at(v),Y+11]],cream,3.5);text(ctx,String(v),at(v),Y+44,{size:36});}
  for(const [v,t,s,dy] of [[2,1.5,"1/2",96],[5,4.5,"1/5",96]]){const u=m.range(t,t+2);if(u>0)hop(ctx,v,u,v===2?gold:sea);group(ctx,{opacity:m.range(t+1.7,t+2.4)},()=>{line(ctx,[[at(1/v),Y],[at(1/v),Y+dy-24]],v===2?gold:sea,2.5);text(ctx,s,at(1/v)+(v===2?26:-8),Y+dy,{size:36,color:v===2?gold:sea});});}
  if(m.t>11)for(let i=0;i<30;i++){const v=5.6+i*i*.7,u=m.range(11+i*.14,13.5+i*.14);if(u<=0)continue;const a=at(v),b=at(1/v),x=mix(a,b,u),y=Y-150*Math.sin(Math.PI*u)*(1-i*.012);if(x<W+20){glow(ctx,x,y,15,.7);dot(ctx,x,y,3.6,"#fff3cf");}}
}
const U=112;
const rays=Array.from({length:14},(_,i)=>[i*2.4+.35,1.35+((i*7)%14)*.17]);
function rays2({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const way=m.range(11,12),u=m.range(2.5,7);
  group(ctx,{x:O[0],y:O[1]},()=>{
    ctx.beginPath();ctx.arc(0,0,U,0,7);ctx.fillStyle="#ffd36b1c";ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=gold;ctx.stroke();
    if(way<1)group(ctx,{opacity:1-way},()=>{for(const [a,r] of rays){const c=Math.cos(a),s=Math.sin(a),q=mix(r,1/r,u)*U;line(ctx,[[0,0],[c*r*U,s*r*U]],"#fff3cf40",2);dot(ctx,c*r*U,s*r*U,5,"#9fe0dc80");glow(ctx,c*q,s*q,18);dot(ctx,c*q,s*q,6,cream);}});
    if(way>0)group(ctx,{opacity:way},()=>{
      const d=1.35,go=m.range(12.5,20.5,t=>t),w=mix(-1.46,1.46,go),n=80,q=U/(2*d);
      line(ctx,[[-W,-d*U],[W,-d*U]],"#9fe0dc66",3);
      line(ctx,Array.from({length:n+1},(_,i)=>{const a=mix(-1.46,w,i/n);return [Math.tan(a)*d*U,-d*U];}),sea,6);
      line(ctx,Array.from({length:n+1},(_,i)=>{const a=mix(-1.46,w,i/n)*2;return [Math.sin(a)*q,-q-Math.cos(a)*q];}),gold,6);
      const p=[Math.tan(w)*d*U,-d*U],i=[Math.sin(2*w)*q,-q-Math.cos(2*w)*q];line(ctx,[[0,0],p],"#fff3cf70",2,[8,8]);glow(ctx,...p,28);dot(ctx,...p,8,"#ffffff");glow(ctx,...i,28);dot(ctx,...i,8,"#ffffff");
    });
  });
}
const V=172;
function fold({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const e=mix(1,-1,m.range(2,7.5)),face=m.range(7.5,9),zoom=7**m.range(13.5,19),dark=m.range(22.5,24.5);
  if(face<1){net(ctx,V,e,{opacity:1-face});ctx.beginPath();ctx.arc(...O,V,0,7);ctx.lineWidth=5;ctx.strokeStyle=gold;ctx.stroke();}
  if(face>0)coin(ctx,V*zoom,{opacity:face,hole:dark});
}
function back({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const face=1-m.range(1.5,2.5),e=mix(-1,1,m.range(2.5,8)),again=m.range(10,13.5),last=m.range(13.5,14.5);
  if(face<1&&last<1)net(ctx,V,again>0?mix(1,-1,again):e,{opacity:(1-face)*(1-last)});
  if(Math.max(face,last)>0)coin(ctx,V,{opacity:Math.max(face,last)});
  else{ctx.beginPath();ctx.arc(...O,V,0,7);ctx.lineWidth=5;ctx.strokeStyle=gold;ctx.stroke();}
}

sequence([
  {paint:strip,paper:"night",width:W,height:H,lines:[
    [0,"Der Kehrwert: Aus der 2 wird ein Halbes, aus der 5 ein Fünftel.","f(x) = 1 : x"],
    [10,"Was weit draußen liegt, landet nah bei null. Alles jenseits der 1 passt zwischen 0 und 1."]]},
  {paint:rays2,paper:"night",width:W,height:H,lines:[
    [20.5,"Mach das in jede Richtung. Ein Punkt bleibt auf seinem Strahl, nur sein Abstand r wird zu 1 : r.","r → 1 : r"],
    [31.5,"Geh jetzt einen geraden Weg, der nie endet. Drinnen wird daraus ein Kreis, der zur Mitte zurückführt."]]},
  {paint:fold,paper:"night",width:W,height:H,lines:[
    [42.5,"Und nun ein Kästchenpapier ohne Rand. Alles, was außerhalb liegt, klappt in den Kreis."],
    [55,"Geh zur Mitte. Dort liegen die fernsten Kästchen, immer kleiner und immer mehr davon."],
    [64.5,"Nur die Mitte selbst bleibt leer. Kein Punkt landet dort, denn 1 : r wird nie null."]]},
  {paint:back,paper:"night",width:W,height:H,lines:[
    [73.5,"Und der Rückweg? Einfach dasselbe noch einmal. Diese Funktion macht sich selbst rückgängig.","1 : (1 : r) = r"],
    [83,"Eine kleine Funktion, und alles rund um die Münze, ohne Ende, passt in sie hinein."]]}
],{cover:54});
