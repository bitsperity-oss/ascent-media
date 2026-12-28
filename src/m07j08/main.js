import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label,box } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,LEVEL,METRE,depths,spot,lake,sign,walker } from "./lake.js";

const gold="#ffd98d",cream="#fff6da",red="#ff9a76";
const halo={halo:"#0d2b38e6",haloWidth:7};
// Dark figures stand in front of the bright sky.
const ink="#12343f",ember="#a5311a",sky={halo:"#fff8dfd9",haloWidth:5};
const metre=d=>String(d).replace(".",",");

function arrive({ctx,m}){
  lake(ctx,{open:0,time:m.t,calm:m.reduced});
  const come=m.range(8.5,12);
  sign(ctx,300,92,250,92,[["im Mittel",30],["1 m tief",42]],m.range(.6,1.8));
  walker(ctx,mix(-30,72,come),LEVEL-30,{step:come>0&&come<1&&!m.reduced?m.t*6:.35});
}
function plumb(ctx,i,u,strong=0){
  const x=spot(i),y=LEVEL+depths[i]*METRE*u;
  line(ctx,[[x,LEVEL],[x,y]],"#0d2b38b3",7);line(ctx,[[x,LEVEL],[x,y]],strong?red:gold,3.5);
  dot(ctx,x,y,6,strong?red:gold,"#0d2b38",2);
}
function sound({ctx,m}){
  lake(ctx,{open:m.range(.2,2),time:m.t,calm:m.reduced});
  walker(ctx,72,LEVEL-30,{step:.35});
  const warn=m.range(12,13);
  for(const [i,d] of depths.entries()){
    const at=2.6+i*.7,u=m.arrive(at,.9),deep=d>1&&warn>0;
    if(u<=0)continue;
    plumb(ctx,i,u,deep);
    group(ctx,{opacity:m.range(at+.4,at+.9)},()=>label(ctx,metre(d),spot(i),LEVEL-27,{face:"Fraunces",weight:650,size:deep?mix(35,48,warn):35,color:deep?ember:ink,...sky}));
  }
  group(ctx,{opacity:m.range(1.6,2.6)},()=>label(ctx,"Tiefe in Metern",W/2+40,72,{size:30,weight:600,color:ink,...sky}));
}
function level({ctx,m}){
  const flat=m.range(11,15.5)*(1-m.range(20.6,24));
  lake(ctx,{flat,time:m.t,calm:m.reduced});
  walker(ctx,72,LEVEL-30,{step:.35});
  group(ctx,{opacity:1-m.range(9.6,10.8)},()=>{
    for(const i of depths.keys()){plumb(ctx,i,1);label(ctx,metre(depths[i]),spot(i),LEVEL-27,{face:"Fraunces",weight:650,size:35,color:ink,...sky});}
  });
  group(ctx,{opacity:m.range(1,2)*(1-m.range(9.6,10.8))},()=>label(ctx,"zusammen 10 m",470,70,{face:"Fraunces",weight:650,size:50,color:ink,...sky}));
  const even=m.range(15,16)*(1-m.range(20,20.8));
  group(ctx,{opacity:even},()=>{
    line(ctx,[[spot(0),LEVEL+METRE],[spot(9),LEVEL+METRE]],gold,4,[10,8]);
    label(ctx,"überall 1 m",470,LEVEL+METRE+56,{face:"Fraunces",size:50,color:gold,...halo});
  });
}

const slate=layer(W,H,g=>{
  g.fillStyle=gradient(g.createLinearGradient(0,0,0,H),"#1b4a58","#123545","#0b2030");g.fillRect(0,0,W,H);grain(g,8,51);
},1.4);
const order=[...depths.keys()].sort((a,b)=>depths[a]-depths[b]||a-b);
const place=i=>124+order.indexOf(i)*70;
function sorted({ctx,m}){
  ctx.drawImage(slate,0,0,W,H);
  const top=112,unit=70,go=m.range(1.4,6.4),half=m.range(9.4,10.6)*(1-m.range(20.6,21.6)),deep=m.range(21.4,22.6);
  line(ctx,[[60,top],[820,top]],"#d7fff06b",2);
  for(const i of depths.keys()){
    const d=depths[i],rank=order.indexOf(i),x=mix(spot(i),place(i),go),middle=rank===4||rank===5,last=rank===9;
    const quiet=1-.62*(middle?0:half)-.62*(last?0:deep);
    // Shallow soundings pass in front of the deep ones while they trade places.
    group(ctx,{opacity:m.range(0,.6)*Math.max(.3,quiet)},()=>{
      const h=d*unit,on=(middle&&half>.5)||(last&&deep>.5);
      box(ctx,x-24,top,48,h,on?gradient(ctx.createLinearGradient(0,top,0,top+h),last?"#ffc2a0":"#ffeab0",last?"#e8653f":"#e6a83e"):gradient(ctx.createLinearGradient(0,top,0,top+h),"#8fdccd","#2c8f97"),6);
      // No figures while the soundings change places.
      group(ctx,{opacity:Math.max(1-6*go,6*go-5)},()=>label(ctx,metre(d),x,top-28,{face:"Fraunces",size:36,color:on?(last?red:gold):cream}));
    });
  }
  group(ctx,{opacity:half},()=>{label(ctx,"Median",439,218,{face:"Fraunces",size:48,color:gold});label(ctx,"0,5 m",439,276,{face:"Fraunces",size:58,color:gold});});
  group(ctx,{opacity:deep},()=>{label(ctx,"tiefste Stelle",430,218,{face:"Fraunces",size:48,color:red});label(ctx,"4 m",430,284,{face:"Fraunces",size:70,color:red});});
}
function honest({ctx,m}){
  const leave=m.range(10,17);
  lake(ctx,{time:m.t,calm:m.reduced});
  walker(ctx,mix(72,-40,leave),LEVEL-30,{step:leave>0&&leave<1&&!m.reduced?m.t*6:.35,flip:leave>0?-1:1});
  sign(ctx,560,108,372,168,[["im Mittel",30,"1 m"],["Median",30,"0,5 m"],["tiefste Stelle",30,"4 m"]],m.range(.5,1.8));
}

sequence([
  {paint:arrive,paper:"meadow",width:W,height:H,lines:[
    [0,"Ein See am Morgen. Auf dem Schild steht: im Mittel ein Meter tief."],
    [9,"Ein Meter, da kann man doch durchlaufen. Oder?"]]},
  {paint:sound,paper:"meadow",width:W,height:H,lines:[
    [17,"Schauen wir unter das Wasser. An zehn Stellen messen wir, wie tief es ist."],
    [29,"Acht Stellen sind flach. An zwei Stellen steht man plötzlich im Tiefen."]]},
  {paint:level,paper:"meadow",width:W,height:H,lines:[
    [38,"Für das Mittel zählt man alle Tiefen zusammen und teilt durch die Zahl der Stellen.","10 m : 10 = 1 m"],
    [48.5,"Das Mittel verteilt alles gleichmäßig. Es tut so, als wäre der Grund überall gleich."],
    [58,"Diesen flachen See gibt es aber nicht."]]},
  {paint:sorted,paper:"night",width:W,height:H,lines:[
    [65,"Stellen wir die zehn Messungen der Größe nach auf."],
    [74,"In der Mitte steht zweimal ein halber Meter. Das ist der Median. Mindestens die Hälfte der Stellen ist höchstens so tief."],
    [86,"Vor dem Loch warnt auch der Median nicht. Dafür musst du nach der tiefsten Stelle fragen."]]},
  {paint:honest,paper:"meadow",width:W,height:H,lines:[
    [96,"Mit drei Zahlen sagt das Schild viel mehr."],
    [105,"Eine Zahl allein lässt immer etwas weg. Frag nach, was."]]}
],{cover:35});
