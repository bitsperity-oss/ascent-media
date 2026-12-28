import { sequence } from "../../shared/math/stage/sequence.js";
import { mix,random } from "../../shared/math/core/numbers.js";
import { W,H,P,board,kitchen,pot,spoon,person,polls,bin,group,line,dot,label,glow } from "./pot.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",rose="#ff9a7d",dim="#5f7f86";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
function soup({ctx,m}){
  ctx.drawImage(kitchen,0,0,W,H);const t=m.reduced?0:m.t,big=m.range(8,10),x=mix(440,250,big);
  pot(ctx,x,212,mix(150,86,big),t);if(big>0)group(ctx,{opacity:big},()=>pot(ctx,628,170,186,t));
  const up=m.range(2.5,5);if(big<.05)spoon(ctx,440+up*40,mix(214,120,up),1,m.range(2.6,3.4));
  if(big>=1){spoon(ctx,250,mix(196,112,m.range(10,11.5)),.8);spoon(ctx,628,mix(170,76,m.range(10,11.5)),.8);}
}
const crowd=(()=>{const r=random(31),list=[];for(let j=0;j<13;j++)for(let i=0;i<27;i++)list.push([18+i*32.5+(j%2)*12+(r()-.5)*9,52+j*33+(r()-.5)*7,r()<P,r()]);return list;})();
function people({ctx,m}){
  ctx.drawImage(board,0,0,W,H);const show=m.range(5,7);
  for(const [x,y,yes,k] of crowd){const asked=k<.11;group(ctx,{opacity:asked?1:1-.72*show},()=>{if(asked&&show>0)glow(ctx,x,y,26*show,.7);person(ctx,x,y,asked?mix(22,27,show):22,yes?gold:sea);});}
}
const X0=110,X1=790,at=v=>mix(X0,X1,(v-.3)/.2);
function axis(ctx,y,marks=[.3,.35,.4,.45,.5]){line(ctx,[[X0-30,y],[X1+30,y]],cream,3);for(const v of marks){line(ctx,[[at(v),y-8],[at(v),y+8]],cream,3);text(ctx,Math.round(v*100)+" %",at(v),y+38,{size:36});}}
function dots(ctx,list,shown,y,n,r,color){
  const pile={},whole=Math.floor(shown);
  for(let i=0;i<Math.min(list.length,Math.ceil(shown));i++){
    const b=bin(list[i]),h=pile[b]=(pile[b]??-1)+1,ty=y-r-4-h*r*2,u=i<whole?1:shown-whole,x=at(P+b/250);
    dot(ctx,x,mix(-20,ty,Math.min(1,u*u)),r-.8,typeof color==="function"?color(b):color);
  }
}
const thousand=polls(100,1000,P,354);
function many({ctx,m}){
  ctx.drawImage(board,0,0,W,H);const y=386,band=m.range(12,13.5);
  if(band>0)group(ctx,{opacity:band},()=>{ctx.fillStyle="#ffd36b24";ctx.fillRect(at(.37),70,at(.43)-at(.37),y-70);for(const v of [.37,.43])line(ctx,[[at(v),70],[at(v),y]],gold,3,[9,8]);text(ctx,"höchstens 3 daneben",at(P),42,{color:gold,size:40});});
  axis(ctx,y);line(ctx,[[at(P),y-8],[at(P),y+12]],gold,7);
  const n=m.range(1,2.2)+3*m.range(3.5,5.5,t=>t)+96*m.range(6,11.5,t=>t);
  dots(ctx,thousand,n,y,100,6.8,b=>Math.abs(b)<=7?gold:rose);
}
const left=polls(70,1000,P,60),wide=polls(70,1000,P,86),sharp=polls(70,4000,P,47);
function size({ctx,m}){
  ctx.drawImage(board,0,0,W,H);const two=m.range(9.5,10.5);
  const row=(y,list,u,name,color)=>{line(ctx,[[250,y],[846,y]],cream,3);const x=v=>548+(v-P)*3400,pile={};for(let i=0;i<list.length*u;i++){const b=bin(list[i]),h=pile[b]=(pile[b]??-1)+1;dot(ctx,x(P+b/250),y-9-h*12.4,5.6,color);}line(ctx,[[548,y-6],[548,y+12]],cream,4);name.forEach((s,i)=>text(ctx,s,30,y-54+i*42,{align:"left",size:36,color:i?cream:color}));};
  if(two<1)group(ctx,{opacity:1-two},()=>{row(202,left,m.range(1,4,t=>t),["Stadt","100.000"],sea);row(410,wide,m.range(2.5,5.5,t=>t),["Land","80 Mio."],gold);});
  if(two>0)group(ctx,{opacity:two},()=>{row(202,left,1,["1000","gefragt"],sea);row(410,sharp,m.range(11,14,t=>t),["4000","gefragt"],gold);});
}
function stir({ctx,m}){
  ctx.drawImage(kitchen,0,0,W,H);const mixd=m.range(9.5,14),t=m.reduced?0:m.t,x=440,y=150,r=214,e=r*.3;
  pot(ctx,x,y,r,mixd*9+t*.2);const q=random(12);
  ctx.save();ctx.beginPath();ctx.ellipse(x,y+e*.1,r*.9,e*.82,0,0,7);ctx.clip();
  for(let i=0;i<130;i++){const a=q()*6.283,d=Math.sqrt(q())*.86,u=q(),v=q(),sx=x-r*.5+(u-.5)*r*.5,sy=y+e*.2+(v-.5)*e*.7,turn=a+mixd*7;dot(ctx,mix(sx,x+Math.cos(turn)*d*r,mixd),mix(sy,y+Math.sin(turn)*d*e,mixd),2.9,"#ffffff");}
  ctx.restore();
  const dip=m.range(2,4),a=mixd>0&&mixd<1?mixd*21:0;
  if(mixd<=0||mixd>=1){const lift=mixd>=1?m.range(14.5,16.5):m.range(4,5.5);spoon(ctx,mix(720,588,dip),mix(60,152,dip)-lift*80,1,dip);}
  else spoon(ctx,x+Math.cos(a)*r*.55,y+Math.sin(a)*e*.55,1,0);
}

sequence([
  {paint:soup,paper:"night",width:W,height:H,lines:[
    [0,"Ist die Suppe salzig? Ein Löffel genügt. Niemand isst dafür den ganzen Topf."],
    [8,"Und bei einem viel größeren Topf? Auch da reicht derselbe Löffel."]]},
  {paint:people,paper:"night",width:W,height:H,lines:[
    [17,"Genauso arbeiten Umfragen. Achtzig Millionen Menschen, und gefragt werden nur tausend. Kann das gut gehen?"]]},
  {paint:many,paper:"night",width:W,height:H,lines:[
    [28.5,"Sagen wir, vierzig Prozent sind dafür. Eine Umfrage trifft das selten genau. Hundert Umfragen zeigen, wie weit sie danebenliegen."],
    [40.5,"Rund 95 von 100 landen höchstens drei Prozentpunkte daneben.","σ = √(0,4 · 0,6 / 1000) ≈ 1,5 %"]]},
  {paint:size,paper:"night",width:W,height:H,lines:[
    [50.5,"Ob du in einer Stadt fragst oder im ganzen Land, macht fast keinen Unterschied. In der Rechnung kommt das Land gar nicht vor."],
    [60,"Es zählt, wie viele du fragst: Viermal so viele Leute machen das Ergebnis doppelt so genau.","√4 = 2"]]},
  {paint:stir,paper:"night",width:W,height:H,lines:[
    [70,"Nur eines darfst du nicht vergessen. Liegt das Salz noch auf einem Haufen, verrät dir der Löffel nichts."],
    [79,"Umrühren heißt bei Menschen: Jeder hat die gleiche Chance, gefragt zu werden."],
    [87,"Dann spricht ein Löffel für den ganzen Topf."]]}
],{cover:43});
