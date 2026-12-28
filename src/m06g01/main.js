import { bench } from "../../shared/math/stage/bench.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { bean } from "../../shared/math/material/bean.js";
import { seedBox } from "../../shared/math/material/nut.js";
import { line,box,dot,group,label } from "../../shared/math/view/draw.js";
import { shareLine } from "../../shared/math/view/share-line.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";

const table=forestTable(),cream="#fff5c8",ink="#123b36";
const redX=i=>100+112*i,goldX=i=>72+56*i;
function single(ctx,x,y,yes,light,id){
  dot(ctx,x,y,26,"#38211077","#ebc48699",2);
  if(yes)bean(ctx,x,y,29,{light,id});
}
function loose(ctx,v){
  seedBox(ctx,27,25,706,214);
  for(let i=0;i<6;i++)single(ctx,redX(i),83,i<v.red,false,i);
  line(ctx,[[54,130],[706,130]],cream,2.4,[4,8]);
  for(let i=0;i<12;i++)single(ctx,goldX(i),183,i<v.gold,true,20+i);
}
function packets(ctx,v){
  for(let i=0;i<6;i++){
    const x=redX(i);
    seedBox(ctx,x-53,25,106,214);
    if(i>=v.count){
      box(ctx,x-40,39,80,185,"#20150566",3);continue;
    }
    bean(ctx,x,81,32,{id:i});
    for(let j=0;j<2;j++)bean(ctx,x,146+52*j,27,{light:true,id:20+2*i+j});
  }
}
function compare(ctx,v){
  for(let i=0;i<2;i++){
    const x=i?554:206;
    box(ctx,x-160,28,320,209,ink,13);
    label(ctx,i?"Portionen":"Frei",x,69,{size:35,color:cream});
    const pair=i?[v.count,2*v.count]:[v.red,v.gold];
    for(const [j,n] of pair.entries()){
      bean(ctx,x-109,127+65*j,30,{light:!!j,id:j});
      label(ctx,n+(j?" gold":" rot"),x+29,127+65*j,{size:36,weight:580,color:cream});
    }
  }
}
function edge(ctx,v,mode){
  const packed=mode===1;
  const rows=mode===2?[["Frei",v.red,v.red+v.gold],["Portionen",v.count,3*v.count]]:
    [["Rezept",1,3],["Mischung",packed?v.count:v.red,packed?3*v.count:v.red+v.gold]];
  const ends=rows.map(([title,part,total],i)=>shareLine(ctx,{y:271+62*i,title,part,total}));
  if(ends[0]===ends[1])line(ctx,[[ends[0],314],[ends[1],325]],cream,3,[4,4]);
}
bench({aria:"Art des Mischens",width:760,height:400,views:["Frei","Portionen","Vergleich"],travel:(a,b)=>Math.abs(a-b)>1?0:Math.abs(a-b)*640,
  parameters:[
    {id:"red",label:"Rote Samen",min:1,max:6,value:2,views:[0]},
    {id:"gold",label:"Goldene Samen",min:1,max:12,value:3,views:[0]},
    {id:"count",label:"Ganze Portionen",min:1,max:6,value:3,views:[1]}],
  paint({ctx,m,model}){
    table(ctx);
    const mode=Math.round(m.t),u=1-2*Math.abs(m.t-mode);
    box(ctx,24,252,712,135,ink,11);
    group(ctx,{opacity:u,y:-13*(1-u)},()=>{
      [loose,packets,compare][mode](ctx,model);
      edge(ctx,model,mode);
    });
  },
  select({mode,y,set}){
    if(mode===2||y<21||y>239)return;
    const light=mode===0&&y>130;
    const id=mode===1?"count":light?"gold":"red";
    return u=>set(id,1+(u-(light?goldX(0):redX(0)))/(light?56:112));
  },
  effect(sound,from,to,seconds){
    sound.cue(to===2?"compare":"scatter",{level:.6,pan:from===0?-.44:.58,to:to===0?-.43:.52});
    if(seconds>.34)sound.cue(to===1?"stone":"paper",{delay:seconds-.19,level:.51,pan:.39,to:-.18});
  },
  read({red,gold,count},mode){
    const total=red+gold,same=gold===2*red;
    const part=new Q(red,total).toString();
    const odd=gold>2*red&&gold%2;
    const loose=red+" von "+total,packet=count+" von "+3*count;
    const one="Frei liegen "+red+" rote und "+gold+" goldene Samen.";
    const two=count+(count===1?" Portion":" Portionen")+" mit insgesamt "+count+" rot und "+2*count+" gold.";
    const value=" Der rote Anteil ist schraffiert. Das Rezept verlangt ein Drittel rot.";
    if(mode===0)return {title:loose+" rot",description:one+value,
      text:same?"Beide Grenzen im Streifen stehen genau übereinander. Schaffst du dieselbe Mischung auch mit einer anderen Gesamtzahl?":
        (gold<2*red?"Dein roter Anteil ist größer als im Rezept.":"Dein roter Anteil ist kleiner als im Rezept.")+
        (odd?" Zu jedem roten gehören zwei goldene Samen. Bei einer ungeraden Zahl goldener Samen bleibt einer übrig. Ändere zuerst die goldene Reihe.":" Fülle nur eine Farbe nach, bis beide Grenzen übereinanderstehen.")};
    if(mode===1)return {title:packet+" rot",description:two+value,
      text:"Eine Schale enthält immer einen roten und zwei goldene Samen. Streiche über die Schalen. Wandert die Grenze unten mit?"};
    return {title:same?"Gleicher Anteil":gold<2*red?"Mehr Rot bei „Frei“":"Mehr Rot bei „Portionen“",
      description:one+" "+two+value,
      text:"Frei sind "+loose+" rot, also "+part+". In den Portionen sind "+packet+" rot, also 1/3. "+
      (same?red===count?"Sogar die Anzahlen stimmen überein. Ändere nur die Zahl der ganzen Portionen.":"Die Gesamtzahlen unterscheiden sich. Der Anteil ist gleich geblieben.":"Wie musst du „Frei“ ändern, damit genau ein Drittel rot ist?")};
  }
});
