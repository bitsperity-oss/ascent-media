import { sequence } from "../../shared/math/stage/sequence.js";
import { bedBranch,bedSortScene } from "../../shared/math/scenes/sort-trays.js";
import { box,label,group } from "../../shared/math/view/draw.js";

const {tray,columns,bench,frame,gather}=bedSortScene();
const first=[1,0,1,0],picked=columns.paths.find(row=>row.bits.every((v,i)=>v===first[i]));
function opening({ctx,m}){
  bench(ctx);
  const k=m.range(7,11);
  const row=first.map((v,i)=>v*m.range(1+i,3+i));
  tray(ctx,380,180,505,row,{numbers:true});
  frame(ctx,380,180,505,k);
  group(ctx,{opacity:k},()=>{
    box(ctx,269,29,222,62,"#193831ed",17);
    label(ctx,"X = 2",380,60,{size:36,color:"#fff0d3",face:"Fraunces"});
  });
}
function branch({ctx,m,index}){
  bench(ctx);
  for(const row of columns.paths){
    const pose=bedBranch(row,index,m);
    if(!pose)continue;
    const {x,y,width,bits,opacity,known}=pose;
    group(ctx,{opacity},()=>tray(ctx,x,y,width,bits,{known}));
    if(row===picked&&index===3)frame(ctx,x,y,width,m.range(26,27));
  }
}
sequence([
  {paper:"night",paint:opening,lines:[
    [0,"Vier Samen liegen auf nummerierten Plätzen. Am Stichtag hat jeder entweder gekeimt oder noch nicht."],
    [6,"Hier sind die Plätze eins und drei grün. Wenn wir nur die Zahl X der Keimlinge notieren, welche Information geht verloren?","X = 2"]
  ]},
  {paper:"night",paint:branch,lines:[
    [13,"Wir öffnen alle Möglichkeiten. Platz eins bleibt ein Korn oder trägt einen Keimling. Die drei Fragezeichen warten noch."],
    [20,"Auch am zweiten Platz gibt es zwei Ausgänge. Jeder bisherige Fall teilt sich in zwei.","2 · 2 = 4"],
    [27,"Der dritte Platz verdoppelt die Zahl der Muster. Gleich viele grüne Spitzen können verschieden liegen.","4 · 2 = 8"],
    [34,"Jetzt gibt es 16 Muster. Wo ist das erste Beet mit Grün an den Plätzen eins und drei?","8 · 2 = 16"]
  ]},
  {paper:"linen",paint:shot=>gather(shot,picked.index),lines:[
    [41,"Folge dem goldenen Rand. Jedes Beet wandert zur Zahl seiner Keimlinge. Kein Platz im Kasten wechselt seine Nummer."],
    [49,"Unser Beet steht bei zwei. Ganz links und ganz rechts landet je ein Beet.","1 + 4 + 6 + 4 + 1 = 16"],
    [55,"Sechs verschiedene Beete zeigen genau zwei grüne Spitzen. Schau auf die wechselnden Paare in der Mitte."],
    [62,"Bei gleichen Chancen für alle Muster entfallen 6 von 16 auf zwei Keimlinge. Wann sind die Chancen gleich?","P(X = 2) = 6/16 = 3/8"]
  ]}
],{cover:56});
