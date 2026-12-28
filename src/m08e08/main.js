import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,yard,barrel,ladle,slate,heavens,plot } from "./barrel.js";

const cream="#fff3cf",gold="#ffd36b",red="#ff9d7a",sea="#9fe0dc";
const serif={face:"Fraunces",color:cream};
function fault({ctx,m}){
  ctx.drawImage(yard,0,0,W,H);
  barrel(ctx,210,12,{time:m.t,calm:m.reduced});
  slate(ctx,"12 : 0",610,130,330,{size:76,h:140});
  group(ctx,{opacity:m.range(3,3.6)},()=>slate(ctx,"Fehler",610,300,330,{size:62,h:112,color:red}));
}
// Every ladle takes its volume out of the glass. Small ones are only counted.
const rounds=[
  {at:7,litres:3,name:"3 l",times:4,step:1.5},
  {at:17,litres:1,name:"1 l",times:12,step:.42},
  {at:24.5,litres:.1,name:"0,1 l",times:120,step:.034},
  {at:31.5,litres:.01,name:"0,01 l",times:1200,step:.0034}];
function scoop({ctx,m}){
  ctx.drawImage(yard,0,0,W,H);
  const k=rounds.findLastIndex(r=>m.t>=r.at),r=rounds[k];
  let left=12,n=0,u=0;
  if(r){const q=Math.max(0,(m.t-r.at-.9)/r.step);n=m.reduced?(m.t>r.at+3?r.times:0):Math.min(r.times,Math.floor(q));u=n<r.times&&!m.reduced?q-n:0;left=12-n*r.litres;}
  else if(m.t<4)left=12*m.range(.5,3.4);
  barrel(ctx,210,left,{time:m.t,calm:m.reduced});
  if(r){
    const busy=n<r.times,swing=r.step>.3&&busy?u:.5;
    const x=busy?mix(210,366,Math.sin(Math.PI*Math.min(1,swing))**1):372,y=busy?116-40*Math.sin(Math.PI*swing):236;
    ladle(ctx,x,y,r.litres,{fill:busy?1:0});
  }
  for(const [i,q] of rounds.entries()){
    if(i>k)break;
    const live=i===k,count=live?n:q.times,y=74+i*88;
    group(ctx,{opacity:m.range(q.at,q.at+.6)},()=>{
      label(ctx,q.name,600,y,{size:38,color:sea,align:"right",weight:600});
      label(ctx,"·",628,y,{size:38,color:cream});
      label(ctx,String(count).replace(/(\d\d)(\d{3})$/,"$1 $2"),818,y,{...serif,size:54,color:count===q.times?gold:cream,align:"right"});
    });
  }
}
// Equal times shrink the distance from zero by equal factors.
const reach=(least,u)=>12*(least/12)**u;
// The highest value in view, as a power of ten. Every zoom divides the frame by ten.
const lift=track([0,1.5],[3.5,1.5],[6,2.5],[7.5,2.5],[10,3.5],[11.5,3.5],[14,4.5],[30,4.5]);
function rise({ctx,m}){
  ctx.drawImage(heavens,0,0,W,H);
  const e=m.at(lift),max=10**e,sy=390/max,b=12,sx=700/b;
  const least=12/(max*1.2);
  const at=plot(ctx,{x0:96,y0:416,sx,sy,right:[reach(least,m.range(.2,3)),12]});
  // The two marks travel down as the frame opens.
  for(const p of [1,2,3,4]){
    const y=416-10**p*sy;
    if(y>36&&y<392)group(ctx,{opacity:Math.min(1,(392-y)/40)},()=>{line(ctx,[[88,y],[W-40,y]],"#fff3cf33",1.6,[6,7]);label(ctx,String(10**p).replace(/(\d\d)(\d{3})$/,"$1 $2"),W-48,y-20,{size:32,color:cream,align:"right"});});
  }
  const x=12/(max*.92),p=at(x);
  if(m.t>3)dot(ctx,...p,11,gold,"#0a1830",3);
  label(ctx,"12 : x",520,96,{...serif,size:60,color:gold});
  label(ctx,"x",W-46,444,{size:32,color:cream});label(ctx,"0",76,440,{size:32,color:cream});
}
function probe({ctx,m}){
  ctx.drawImage(yard,0,0,W,H);
  barrel(ctx,210,12,{time:m.t,calm:m.reduced});
  const x=602,second=m.t>=8.5;
  slate(ctx,"12 : 3 = 4",x,96,450);
  group(ctx,{opacity:m.range(2.4,3.2)},()=>slate(ctx,"3 · 4 = 12",x,226,450,{color:gold}));
  if(second)group(ctx,{opacity:m.range(8.5,9.2)},()=>slate(ctx,"12 : 0 = ?",x,96,450));
  if(second)group(ctx,{opacity:m.range(10.5,11.3)},()=>slate(ctx,"0 · ? = 12",x,226,450,{color:red}));
  if(m.t>=18){
    const n=m.reduced?1000:Math.min(1000,Math.floor(10**Math.min(3,(m.t-18.5)/2.1)));
    // A bare handle dips into the water and brings nothing back.
    const s=m.reduced?0:Math.sin(m.t*5)*16;
    ladle(ctx,214,120+s,.0001,{fill:0});
    if(m.t>18.5)slate(ctx,"0 · "+String(n).replace(/(\d\d)(\d{3})$/,"$1 $2")+" = 0",x,356,450,{color:"#f4f0de"});
  }
}
function both({ctx,m}){
  ctx.drawImage(heavens,0,0,W,H);
  const near=m.range(1,5),far=m.range(6.5,10.5);
  const at=plot(ctx,{x0:440,y0:231,sx:31,sy:3.4,right:[reach(.06,near),12],left:m.t>6?[reach(.06,far),12]:null});
  if(m.t<11){
    const sign=m.t<6.2?1:-1,x=sign*reach(.06,sign>0?near:far),p=at(x);
    if(p[1]>14&&p[1]<H-14)dot(ctx,...p,11,gold,"#0a1830",3);
  }
  label(ctx,"0",416,256,{size:36,color:cream});
  const o=m.range(12,13.4);
  if(o>0)group(ctx,{opacity:o},()=>{line(ctx,[[440,24],[440,H-24]],red,3,[9,9]);dot(ctx,440,231,15,"#0a1830",red,5);});
  group(ctx,{opacity:m.range(20,21.5)},()=>label(ctx,"x ≠ 0",230,120,{...serif,size:70,color:red}));
}

sequence([
  {paint:fault,paper:"night",width:W,height:H,lines:[
    [0,"Zwölf geteilt durch null. Der Taschenrechner meldet einen Fehler."],
    [7.5,"Ist die Antwort zu groß für ihn? Oder gibt es gar keine?"]]},
  {paint:scoop,paper:"night",width:W,height:H,lines:[
    [14,"Teilen heißt: Wie oft passt etwas hinein? In diesem Fass sind zwölf Liter."],
    [22,"Mit einer Kelle für drei Liter schöpfst du viermal, dann ist es leer.","12 : 3 = 4"],
    [31,"Mit einem Liter zwölfmal. Die nächste Kelle fasst nur noch einen Zehntelliter."],
    [43,"Hundertzwanzigmal. Und mit einem Hundertstel zwölfhundertmal."]]},
  {paint:rise,paper:"night",width:W,height:H,lines:[
    [53,"Je kleiner die Kelle, desto öfter schöpfst du."],
    [59,"Tausend, zehntausend, immer weiter. Die Kurve hört nie auf zu steigen."]]},
  {paint:probe,paper:"night",width:W,height:H,lines:[
    [69,"Also unendlich oft? Machen wir die Probe. Drei mal vier ist zwölf, das stimmt."],
    [78,"Bei der Null müsste null mal irgendetwas zwölf ergeben."],
    [87,"Schöpfe mit einer Kelle, in die nichts hineinpasst. Tausendmal. Das Fass bleibt voll."]]},
  {paint:both,paper:"night",width:W,height:H,lines:[
    [97,"Von rechts kommend schießt die Kurve in den Himmel."],
    [103.5,"Mit negativen Zahlen kommt sie von links. Dort stürzt sie in die Tiefe."],
    [111,"Genau bei null bleibt eine Lücke. Keine Zahl passt hinein."],
    [118,"Darum darf man nicht durch null teilen. Keine Antwort besteht die Probe."]]}
],{cover:116});
