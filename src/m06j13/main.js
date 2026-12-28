import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,GROUND,floor,block,person,house,group,box,label } from "./cubes.js";

const gold="#ffd36b",cream="#fff3cf",sea="#9fe0dc";
const FULL=20;
const big=(ctx,text,x,y,size=84,color=gold)=>label(ctx,text,x,y,{face:"Fraunces",size,color,halo:"#17233f",haloWidth:5});
const step=(m,a,b)=>Math.max(1,Math.min(10,1+Math.floor(m.range(a,b)*9.001)));
// The single cube shrinks tenfold, then ten cubes make a row, a plate and a block.
function grow(ctx,m,t){
  const s=FULL*10**(1-m.range(t,t+2)),d=[step(m,t+2.4,t+4.4),step(m,t+5,t+7),step(m,t+7.6,t+9.6)];
  block(ctx,440,GROUND,s,d);
  return d;
}
function thousand({ctx,m}){
  ctx.drawImage(floor,0,0,W,H);
  const d=grow(ctx,m,8),n=d[0]*d[1]*d[2];
  if(m.t<8)group(ctx,{opacity:m.range(1,2)*(1-m.range(7,8))},()=>label(ctx,"1 cm breit",640,300,{size:46,color:cream,weight:600,align:"left"}));
  else if(m.t>10.3)big(ctx,String(n),730,90);
  if(m.t>=18.5)group(ctx,{opacity:m.range(18.5,19.3)},()=>label(ctx,"10 cm breit",730,150,{size:36,color:cream,weight:600}));
}
const spaced=n=>String(n).replace(/\B(?=(\d{3})+$)/g," ");
function million({ctx,m}){
  ctx.drawImage(floor,0,0,W,H);
  const d=grow(ctx,m,1),n=1000*d[0]*d[1]*d[2];
  if(m.t<1.4)big(ctx,"1 000",730,90);
  if(m.t>3.3){big(ctx,spaced(n),m.t>=11?186:700,74,n>=1e6?68:62);}
  if(m.t>=12.5)group(ctx,{opacity:m.range(12.5,13.5)},()=>{person(ctx,728,GROUND+6,1.45*200);label(ctx,"1 m breit",186,132,{size:38,color:cream,weight:600});});
}
// Every second one cube: the days pass by.
function days({ctx,m}){
  ctx.drawImage(floor,0,0,W,H);
  const u=m.range(1,8.6),n=Math.round(1e6*u),k=Math.floor(n/1e4);
  block(ctx,250,GROUND,16,[10,10,Math.max(1,Math.floor(k/10))]);
  big(ctx,spaced(n),640,130,78);label(ctx,"Sekunden",640,192,{size:40,color:cream,weight:600});
  const day=n/86400;
  for(let i=0;i<12;i++){const f=Math.min(1,Math.max(0,day-i)),x=478+(i%6)*66,y=270+Math.floor(i/6)*66;
    box(ctx,x-26,y-26,52,52,"#ffffff24",9);if(f>0)box(ctx,x-26,y-26,52*f,52,"#ffd36bd9",Math.min(9,26*f));}
  group(ctx,{opacity:m.range(8.4,9.2)},()=>label(ctx,"etwa 11½ Tage",640,410,{size:42,color:sea,weight:700}));
}
function milliard({ctx,m}){
  ctx.drawImage(floor,0,0,W,H);
  const d=grow(ctx,m,1),show=m.range(11,12);
  if(show<1)group(ctx,{opacity:1-m.range(1,2.6)},()=>person(ctx,728,GROUND+6,1.45*200*(1-.9*m.range(1,3))));
  if(m.t>3.3){const n=1e6*d[0]*d[1]*d[2];big(ctx,spaced(n),m.t>=11?220:680,62,n>=1e9?58:54);}
  if(show>0)group(ctx,{opacity:show},()=>{house(ctx,756,GROUND+4,20);person(ctx,628,GROUND+8,29);label(ctx,"10 m breit",142,124,{size:38,color:cream,weight:600});});
  if(m.t>=14.5)group(ctx,{opacity:m.range(14.5,15.5)},()=>{label(ctx,"fast",106,322,{size:38,color:sea,weight:600});big(ctx,"32 Jahre",130,378,60,sea);});
}

sequence([
  {paint:thousand,paper:"night",width:W,height:H,lines:[
    [0,"Ein kleiner Würfel. Er ist einen Zentimeter breit, so wie dein Fingernagel."],
    [8,"Zehn in eine Reihe, zehn Reihen nebeneinander, zehn Schichten übereinander. Tausend Stück."]]},
  {paint:million,paper:"night",width:W,height:H,lines:[
    [21,"Und dasselbe noch einmal, mit lauter solchen Tausenderwürfeln."],
    [32,"Tausend mal tausend. Das ist eine Million! Der Würfel ist jetzt einen Meter breit.","1000 · 1000 = 1 000 000"]]},
  {paint:days,paper:"night",width:W,height:H,lines:[
    [42,"Leg jede Sekunde einen kleinen Würfel hin, Tag und Nacht. Nach elfeinhalb Tagen bist du fertig."]]},
  {paint:milliard,paper:"night",width:W,height:H,lines:[
    [54,"Und eine Milliarde? Wieder zehnmal so breit, zehnmal so tief und zehnmal so hoch."],
    [65,"Der Würfel ragt so hoch wie ein Haus. Eine Milliarde Sekunden sind fast 32 Jahre!"],
    [75,"Million und Milliarde klingen ähnlich. Aber das eine ist tausendmal so viel wie das andere."]]}
],{cover:39});
