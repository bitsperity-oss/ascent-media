import { sequence } from "../../shared/math/stage/sequence.js";
import { mix,random } from "../../shared/math/core/numbers.js";
import { W,H,board,sky,card,order,fan,glow,planet,group,line,dot,box,label } from "./cards.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#0f2030",haloWidth:7,...o});
const big=(ctx,s,x,y,o={})=>text(ctx,s,x,y,{face:"Fraunces",size:64,weight:500,...o});
const mixes=[[1.5,101],[3.5,1234],[5.5,98765]];
function shuffle({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  let from=order(0),to=from,u=1;for(const [t,s] of mixes)if(m.t>=t){from=to;to=order(s);u=m.range(t,t+1.5);}
  const o=m.range(8.5,10);if(o>0)glow(ctx,440,250,420,.5*o);
  fan(ctx,from,to,u);
}
const six=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],pick=[16,21,30];
function small({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const away=m.range(10.5,11.5);
  if(away<1)group(ctx,{opacity:1-away},()=>{
    six.forEach((p,i)=>{const o=m.range(1+i*1.1,1.7+i*1.1),x=160+(i%3)*280,y=112+Math.floor(i/3)*190;p.forEach((k,j)=>card(ctx,pick[k],x+(j-1)*68,y+(1-o)*30,{scale:1.02,opacity:o,angle:(j-1)*.07}));});
  });
  if(away>0){
    const rows=[["3","6",11],["4","24",12],["10","3 628 800",15]];
    rows.forEach(([n,v,t],i)=>group(ctx,{opacity:m.range(t,t+1)},()=>{const y=92+i*136;text(ctx,n+" Karten",120,y,{align:"left",size:44});big(ctx,v,470,y,{align:"left",size:i===2?86:70,color:gold});}));
  }
}
const digits="80658175170943878571660636856403766975289505440883277824000000000000";
function vast({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  glow(ctx,440,230,430,.35*m.range(1,3));
  for(let r=0;r<4;r++)for(let i=0;i<17;i++){const k=r*17+i,o=m.range(.6+k*.045,1+k*.045);if(o>0)group(ctx,{opacity:o},()=>label(ctx,digits[k],112+i*41,84+r*82,{face:"Fraunces",size:62,color:k<1?"#ffffff":gold}));}
  group(ctx,{opacity:m.range(5,6)},()=>text(ctx,"52 Karten",440,416,{size:42}));
}
const crowd=(()=>{const r=random(77);return Array.from({length:620},()=>[r()*W,120+r()**.7*340,.8+r()*2.1,r()*6.28]);})();
function people({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const u=m.range(.5,6,t=>t);
  crowd.forEach(([x,y,r,p],i)=>{if(i<u*620)dot(ctx,x,y,r,`rgba(255,${200+i%40},${120+i%60},${m.reduced?.7:.45+.4*Math.sin(m.t*3+p)})`);});
  group(ctx,{opacity:m.range(1.5,3)*(1-m.range(8.5,9.2))},()=>big(ctx,"10 Milliarden",440,72,{size:62}));
  const o=m.range(9,10.5);if(o>0){group(ctx,{opacity:.55*o},()=>box(ctx,0,0,W,H,"#0a1128"));group(ctx,{opacity:o},()=>big(ctx,"4 · 10²⁷",440,205,{size:104,color:gold}));group(ctx,{opacity:m.range(11,12)},()=>text(ctx,"von 8 · 10⁶⁷",440,315,{size:48}));}
}
function weigh({ctx,m}){
  ctx.drawImage(sky,0,0,W,H);
  const u=m.range(4.5,6);
  planet(ctx,mix(440,250,u),224,150,m.reduced?0:m.t*.06);group(ctx,{opacity:u},()=>text(ctx,"alle",250,424));
  const o=m.range(5.5,7);
  if(o>0)group(ctx,{opacity:o},()=>{
    dot(ctx,650,224,118,"#12302f",gold,5);
    group(ctx,{x:650,y:224,angle:-.5+(m.reduced?0:.05*Math.sin(m.t*1.3))},()=>{for(let i=-2;i<3;i++){ctx.beginPath();ctx.moveTo(58,i*7);for(let k=1;k<=10;k++)ctx.lineTo(58+k*4,i*9+5*Math.sin(k+i+(m.reduced?0:m.t*3)));ctx.lineWidth=2;ctx.strokeStyle="#9fe0b088";ctx.stroke();}box(ctx,-60,-25,120,50,"#7fd39a",25,"#d5ffdf");for(let i=0;i<7;i++)dot(ctx,-40+i*13,(i%3-1)*9,3.4,"#2f7f58");});
    text(ctx,"je gemischt",650,424);
  });
}
const mine=order(98765);
function yours({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  glow(ctx,440,250,440,.6*m.range(.5,2.5));
  const u=m.range(7.5,9);fan(ctx,mine,order(47),u);
}

sequence([
  {paint:shuffle,paper:"night",width:W,height:H,lines:[
    [0,"Misch einen Stapel mit 52 Karten, und zwar gründlich. Lieber siebenmal als einmal."],
    [8.5,"Diese Reihenfolge hat vor dir so gut wie sicher noch nie jemand in der Hand gehabt. Warum?"]]},
  {paint:small,paper:"night",width:W,height:H,lines:[
    [18.5,"Fang mit drei Karten an. Drei zur Wahl für den ersten Platz, dann zwei, dann eine.","3! = 3 · 2 · 1 = 6"],
    [29,"Mit vier Karten sind es schon 24 Reihenfolgen. Mit zehn über drei Millionen.","10! = 10 · 9 · 8 · … · 1"]]},
  {paint:vast,paper:"night",width:W,height:H,lines:[
    [39.5,"Und mit 52? Dafür braucht es eine Zahl mit 68 Stellen.","52! ≈ 8 · 10⁶⁷"]]},
  {paint:people,paper:"night",width:W,height:H,lines:[
    [49.5,"Stell dir vor, zehn Milliarden Menschen mischen seit dem Urknall. Jeder einmal in der Sekunde."],
    [58.5,"Das wären ungeheuer viele Stapel. Und trotzdem fast nichts."]]},
  {paint:weigh,paper:"night",width:W,height:H,lines:[
    [66.5,"Stünde die ganze Erde für alle Reihenfolgen, dann wären alle je gemischten zusammen leichter als ein Bakterium."]]},
  {paint:yours,paper:"night",width:W,height:H,lines:[
    [77.5,"Unmöglich ist ein Doppelgänger nicht. Aber darauf warten solltest du lieber nicht."],
    [85.5,"Diese Reihenfolge gehört dir. Bis zum nächsten Mischen."]]}
],{cover:7.5});
