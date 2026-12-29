import {bean} from "../../../shared/math/material/bean.js";
import {group,line,label,box} from "../../../shared/math/view/draw.js";
import {clamp,mix} from "../../../shared/math/core/numbers.js";
import {unfold} from "../../../shared/math/scenes/unfold.js";
import {number,choice} from "../../../shared/math/tasks/answer.js";

const count=[4,4,4,12];
export function beansAt(progress){
  return count.flatMap((n,i)=>Array.from({length:n},(_,j)=>{
    const light=i===3,index=light?j:4*i+j;
    const startX=light?77+55*index:145+235*i+(j-1.5)*44;
    const startY=light?239:95;
    const u=clamp((progress-.06)/.83),v=u*u*(3-2*u);
    return {light,id:index+Number(light)*12,
      x:mix(startX,94+52*index,v),y:mix(startY,light?220:120,v),radius:mix(20,23,v)};
  }));
}
const picture=unfold({
  alt:"Drei Tüten mit je vier roten Bohnen und eine Tüte mit zwölf hellen Bohnen.",
  explain:"Die roten Bohnen verlassen die drei Tüten. In der oberen Reihe liegen nun zwölf rote Bohnen. Unter jeder liegt genau eine der hellen Bohnen aus der vierten Tüte.",
  start:"Eine Tüte oder eine Bohne?",finish:"3 von 4   ·   12 von 24",
  paper:"linen",body:341,develop:3.6,rest:2.2,size:35,
  draw({ctx,p,progress}){
    const faint=1-clamp(progress*2.35),show=clamp((progress-.66)*3);
    group(ctx,{opacity:faint},()=>{
      for(let i=0;i<4;i++){
        const big=i===3,x=big?380:145+i*235,y=big?239:95,w=big?684:214;
        box(ctx,x-w/2,y-64,w,128,"#d4ad7e",12,"#99673e");
        box(ctx,x-w/2+9,y-38,w-18,76,"#6e472b",11);
        box(ctx,x-w/2+2,y-65,w-4,18,"#f1d6a1",5,"#916038");
        line(ctx,[[x-w/2+12,y-56],[x+w/2-12,y-56]],"#966b48",2,[4,6]);
        line(ctx,[[x-w/2+12,y+51],[x+w/2-12,y+51]],"#966b48",2,[4,6]);
        box(ctx,x-31,y+31,62,47,"#fff6d8",9,"#99673e");
        label(ctx,String(i+1),x,y+54,{size:31,color:"#452400"});
      }
    });
    group(ctx,{opacity:show},()=>{
      for(let j=0;j<12;j++){
        const x=94+52*j;
        box(ctx,x-24,85,48,170,"#704130",21);
        line(ctx,[[x,151],[x,188]],"#e8c99a",2.5);
      }
      label(ctx,"12 rote Bohnen",380,43,{size:33,color:p.ink});
      label(ctx,"12 helle Bohnen",380,292,{size:33,color:p.ink});
    });
    for(const {x,y,radius,light,id} of beansAt(progress))bean(ctx,x,y,radius,{light,id});
  }
});

export const seeds={
  name:"Die Verlosung am Samentisch",from:["6A","6E","6K"],field:"chance",
  invite:"Kannst du die Chance auf Rot ändern, ohne eine Bohne hinzuzufügen?",
  goal:"Welches Los würdest du wählen?",
  task:"Drei Tüten enthalten je vier rote Bohnen. In der vierten liegen zwölf helle. Bei Rot gewinnst du. Beim ersten Spiel lost ihr eine Tüte aus. Jede Tüte ist gleich wahrscheinlich. Beim zweiten leert ihr alles in eine Schale und zieht eine einzelne Bohne. Jede Bohne hat dieselbe Chance. Wie groß ist deine Gewinnchance jeweils?",
  fields:[
    number("packet","Eine Tüte auslosen",75,{unit:"%",wrong:raw=>raw==="50"?
      "Beim ersten Spiel bekommt jede Tüte genau ein Los. Die große Tüte hat nur eines.":"Zähle die Gewinnlose unter den vier Tüten. Gib den Anteil in Prozent an."}),
    number("loose","Eine einzelne Bohne ziehen",50,{unit:"%",wrong:raw=>raw==="75"?
      "Würden in allen Tüten gleich viele Bohnen liegen, könntest du den Anteil der Tüten übernehmen. Zähle diesmal die Bohnen.":"Wie viele rote und wie viele helle Bohnen liegen in der Schale? Rechne den roten Anteil in Prozent um."}),
    choice("reason","Warum ändern sich die Chancen?",{
      size:"Die Tüten sind unterschiedlich voll. Ein Tütenlos steht für vier oder zwölf Bohnen.",
      shade:"Die roten Bohnen behalten ihre Farbe auch in der Schale.",
      total:"Nach dem Ausschütten sind insgesamt weniger rote Bohnen da."
    },"size",{wrong:"Zeige für jedes der vier Tütenlose, wie viele einzelne Bohnen es vertritt."})
  ],
  hint:"Schreibe die vier Tütennummern auf vier Zettel. Markiere die Gewinnzettel. Ersetze anschließend jeden Zettel durch eine Marke pro Bohne.",
  solution:"Beim Tütenlos gewinnst du mit 3 von 4 Losen, also mit 75 %. In der Schale sind 3 · 4 = 12 rote und 12 helle Bohnen. Nun gewinnst du mit 12 von 24, also mit 50 %. Beim ersten Spiel hättest du die größere Chance.",
  transfer:"Du darfst die hellen Bohnen auf mehrere volle Tüten zu je vier verteilen. Alle Tüten nehmen an der Verlosung teil. Was wird dadurch an der Verlosung anders? Welche Chance bleibt gleich?",
  sample:"Es gibt dann drei rote und drei helle Tüten. Drei von sechs Tüten gewinnen, also 50 %. Die Schale enthält unverändert zwölf rote und zwölf helle Bohnen. Nun ergeben beide Verfahren dieselbe Gewinnchance.",
  picture
};
