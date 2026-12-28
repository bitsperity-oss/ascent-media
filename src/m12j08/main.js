import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,TOSSES,board,real,fake,thousand,longest,clumps,sheet,ring,coin,face,group,line,dot,box,label } from "./coins.js";

const cream="#fff3cf",gold="#ffcf5c",sea="#5cc4d6",rose="#ff8a72";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
const LX=31,RX=457,Y=118,G=20.6,cx=[LX+9.5*G,RX+9.5*G],runs=[longest(real),longest(fake)],within=([a,n])=>i=>i>=a&&i<a+n;
const heads=(ctx,a="Liste A",b="Liste B")=>{text(ctx,a,cx[0],62,{size:46});text(ctx,b,cx[1],62,{size:46});};
const key=ctx=>{dot(ctx,318,400,13,face[0]);text(ctx,"Kopf",342,401,{align:"left",size:36});dot(ctx,474,400,13,face[1]);text(ctx,"Zahl",498,401,{align:"left",size:36});};
function lists({ctx,m}){ctx.drawImage(board,0,0,W,H);const n=m.range(1,9.5,t=>t)*TOSSES;heads(ctx);sheet(ctx,real,LX,Y,G,n);sheet(ctx,fake,RX,Y,G,n);key(ctx);}
function serie({ctx,m}){
  ctx.drawImage(board,0,0,W,H);const a=m.range(2,3),b=m.range(5,6),show=m.range(12,13);heads(ctx);
  sheet(ctx,real,LX,Y,G,TOSSES,a,within(runs[0]));sheet(ctx,fake,RX,Y,G,TOSSES,b,within(runs[1]));
  if(a>0)group(ctx,{opacity:a},()=>{ring(ctx,runs[0],LX,Y,G,"#ffffff");text(ctx,String(runs[0][1]),cx[0],372,{size:72,color:cream,face:"Fraunces"});});
  if(b>0)group(ctx,{opacity:b},()=>{ring(ctx,runs[1],RX,Y,G,"#ffffff");text(ctx,String(runs[1][1]),cx[1],372,{size:72,color:cream,face:"Fraunces"});});
  if(show>0)group(ctx,{opacity:show},()=>{text(ctx,"echt",cx[0],432,{size:44,color:"#a8e6a1"});text(ctx,"ausgedacht",cx[1],432,{size:44,color:rose});});
}
function memory({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  [0,1,2].forEach(i=>{const u=m.range(1+i,1.7+i,t=>t);if(u>0)coin(ctx,130+i*150,mix(-80,140,u),58,0,m.reduced?1:Math.cos((1-u)*9.42));});
  const q=m.range(4.2,5);if(q>0)group(ctx,{opacity:q},()=>{ctx.beginPath();ctx.arc(610,140,58,0,7);ctx.setLineDash([11,10]);ctx.lineWidth=4;ctx.strokeStyle=cream;ctx.stroke();ctx.setLineDash([]);text(ctx,"?",610,142,{size:76,face:"Fraunces"});});
  const bar=(y,name,p,o)=>{if(o<=0)return;group(ctx,{opacity:o},()=>{text(ctx,name,48,y+22,{align:"left",size:42});const x=300,w=500;box(ctx,x,y,w,44,face[1],10);ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,44,10);ctx.clip();ctx.fillStyle=face[0];ctx.fillRect(x,y,w*p,44);ctx.restore();text(ctx,"Kopf",x+w*p/2,y+23,{size:p<.2?33:36});text(ctx,"Zahl",x+w*(1+p)/2,y+23,{size:36});});};
  bar(268,"Gefühl",mix(.5,.2,m.range(6,7.5)),m.range(5.2,6));bar(356,"Münze",.5,m.range(10.5,11.5));
}
const hx=n=>116+(n-4)*62,hy=n=>372-n*1.12;
function many({ctx,m}){
  ctx.drawImage(board,0,0,W,H);const u=m.range(1.5,8,t=>t),mark=m.range(8.5,9.5);
  line(ctx,[[70,372],[850,372]],cream,3);
  for(let n=4;n<=15;n++){const c=n<15?thousand[n]:thousand.slice(15).reduce((s,v)=>s+v,0),h=c*u,x=hx(n);if(h>0)box(ctx,x-25,hy(h),50,372-hy(h),n<6&&mark>.5?rose:"#9cc9bd",5);text(ctx,n<15?String(n):"15+",x,400,{size:34,color:n<6&&mark>.5?rose:cream});}
  text(ctx,"längste Serie",480,440,{size:36});
  if(mark>0)group(ctx,{opacity:mark},()=>{line(ctx,[[hx(5.5),70],[hx(5.5),384]],gold,4,[10,9]);text(ctx,"6 oder mehr: rund 965",hx(5.5)+24,62,{align:"left",size:42,color:gold});});
  const o=m.range(12.5,13.5);if(o>0)group(ctx,{opacity:o},()=>text(ctx,"rund 35",hx(5.5)-14,290,{align:"right",size:42,color:rose}));
}
const loud=[clumps(real,5),clumps(fake,5)];
function end({ctx,m}){
  ctx.drawImage(board,0,0,W,H);heads(ctx,"Zufall","Fantasie");const u=m.range(.8,2.5);
  sheet(ctx,real,LX,Y,G,TOSSES,u,i=>loud[0][i]);sheet(ctx,fake,RX,Y,G,TOSSES,u,i=>loud[1][i]);
  if(u>0)group(ctx,{opacity:u},()=>text(ctx,"Serien ab fünf leuchten",440,400,{size:42}));
}

sequence([
  {paint:lists,paper:"night",width:W,height:H,lines:[
    [0,"Zwei Klassen, eine Aufgabe: 200 Münzwürfe aufschreiben. Die eine wirft wirklich, die andere denkt sich alles nur aus."],
    [11,"Welche Liste ist erfunden? Schau dir beide genau an."]]},
  {paint:serie,paper:"night",width:W,height:H,lines:[
    [19,"Such in jeder Liste die längste Serie, also gleiche Würfe hintereinander. Links sind es acht, rechts nur vier."],
    [30,"Acht gleiche, das riecht nach Schummeln. Aber es ist umgekehrt: Links ist echt."]]},
  {paint:memory,paper:"night",width:W,height:H,lines:[
    [39,"Wer sich Zufall ausdenkt, wechselt zu früh. Nach dreimal Kopf fühlt sich Zahl einfach überfällig an."],
    [49,"Die Münze weiß davon nichts. Für sie steht es bei jedem Wurf wieder eins zu eins."]]},
  {paint:many,paper:"night",width:W,height:H,lines:[
    [58,"Lass tausend Klassen wirklich werfen. In rund 965 Listen steckt eine Serie von sechs oder mehr."],
    [69.5,"Ohne so eine Serie ist eine Liste verdächtig. Ein Beweis ist das nicht: Rund 35 ehrliche sehen auch so aus."]]},
  {paint:end,paper:"night",width:W,height:H,lines:[
    [80,"Echter Zufall hat Klumpen. Misstrau dem, der zu ordentlich aussieht."]]}
],{cover:25});
