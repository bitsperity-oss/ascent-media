import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { board } from "../../shared/math/tasks/board.js";
import { checkCenter } from "../../shared/math/models/triangle-center.js";
import { bloom } from "../../shared/math/material/flower.js";
import { frond } from "../../shared/math/material/botany.js";
import { layer } from "../../shared/math/view/surface.js";
import { group,dot } from "../../shared/math/view/draw.js";
import { normal } from "../../shared/math/view/loci.js";
import { polar } from "../../shared/math/models/geometry.js";
import { samePoint } from "../../shared/math/models/sketch.js";

const base={A:[106,332],B:[651,332],C:[305,55]};
const check=steps=>checkCenter(base,steps,{inside:true,lots:true,circle:true});
const {center,radius}=check([]);
const margin=layer(760,400,ctx=>{
  for(const [x,y,a,l] of [[-30,230,-.93,245],[17,0,.7,179],[796,137,3.54,247],[717,-13,1.81,122]]){
    frond(ctx,x,y,l,a,l);
  }
  for(const [x,y,r] of [[128,68,31],[56,166,21],[615,48,35],[680,125,24],[583,109,14]])bloom(ctx,x,y,r,{n:8});
},1.7);
const bed=layer(760,400,ctx=>{
  dot(ctx,...center,radius,"#557a55");
  for(let i=0;i<42;i++){
    const [x,y]=polar(center,Math.sqrt(i/45)*radius*.89,i*2.39996);
    bloom(ctx,x,y,10+(i*7%5),{n:9,color:["pearl","poppy","sky"][i%3],rotation:i});
  }
},1.7);
const drawing=board({base,operations:["mid","median","angle","cross","foot","circle"],paper:"meadow",
  offsets:{A:[-23,20],B:[23,20],C:[0,-29]},
  alt:"Ein ungleichseitiges Dreieck ABC. Zeichne zwei Hilfslinien, ihren Schnittpunkt, drei Lote und einen Kreis.",
  underlay({ctx}){
    ctx.drawImage(margin,0,0,760,400);
  },
  overlay({ctx,p,data,record}){
    if(!record.done)return;
    group(ctx,{opacity:.37},()=>ctx.drawImage(bed,0,0,760,400));
    for(const item of data.items)if(item.op==="foot"&&samePoint(item.a,center)){
      normal(ctx,p,center,base[item.y[0]],base[item.y[1]],{ink:p.ink,n:2});
    }
  }});
exercise({decoration:false,lead:"Ein rundes Beet soll alle drei Gartenwege von innen berühren. Sie bilden die Seiten des Dreiecks ABC.",
 steps:[{title:"Zeichne den Inkreis",widget:drawing,
   question:"Konstruiere zwei passende Hilfslinien und schneide sie. Fälle vom Schnittpunkt je ein Lot auf AB, BC und CA. Lege zuletzt den Kreis durch einen Lotfuß.",
   fields:[choice("why","Warum bestimmt schon das erste Linienpaar den Mittelpunkt?",{
    corners:"Es sichert gleiche Wege zu den drei Ecken.",
    common:"Die beiden Vergleiche der Lotlängen haben eine Seite gemeinsam. Damit stimmen alle drei Abstände überein.",
    halves:"Es halbiert jede Dreiecksseite."},"common",{wrong:"Der Kreis berührt die Seiten. Wo genau endet sein Radius an einer geraden Seite?"})],
   validate:({steps=[]})=>check(steps).issue,
   hint:"Wähle die Winkelhalbierenden bei A und B und „Schneiden“. Falls D ihr Schnitt ist, wähle für jedes Lot D als Ausgangspunkt und dann eine andere Seite.",
   solution:"Bei A werden die Abstände zu AB und CA gleich, bei B die zu AB und BC. Am Schnittpunkt stimmen deshalb alle drei Lotlängen überein. Jeder Lotfuß liefert denselben Radius."}],
 ending:"Auch die dritte Winkelhalbierende verläuft durch diesen Punkt. An jeder Berührstelle steht der Radius im rechten Winkel zum Weg."});
