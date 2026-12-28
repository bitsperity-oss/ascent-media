import { seedBundles } from "../../../shared/math/models/seed-bundles.js";
import { packingTable } from "../../../shared/math/scenes/packing-table.js";
import { seedShelf,packets,looseSeeds,placeX } from "../../../shared/math/scenes/seed-inventory.js";
import { crate } from "../../../shared/math/material/seed-packet.js";
import { bean } from "../../../shared/math/material/bean.js";
import { box,group,label,dot } from "../../../shared/math/view/draw.js";
import { gradient } from "../../../shared/math/view/surface.js";
import { mix,clamp } from "../../../shared/math/core/numbers.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number } from "../../../shared/math/tasks/answer.js";

export function beans(index){
  if(index===0)return {width:900,height:500,
    alt:"Die Bohnen aus dem ersten Blatt liegen einzeln auf dem Tuch. Eine ist hell gesprenkelt.",
    paint:ctx=>packingTable()({ctx,model:seedBundles(37),m:{t:0}})};
  if(index===1)return {
    alt:"Im mittleren Fach liegen neun volle Tüten, im rechten neun einzelne Bohnen. Links ist das Fach leer.",
    paint(ctx){seedShelf()(ctx,[9,9,0]);packets(ctx,9);looseSeeds(ctx,9);}
  };
  return {
    alt:"Ein geschlossener Karton links und eine Bohne rechts. Dazwischen liegt keine lose Tüte.",
    paint(ctx){
      seedShelf()(ctx,[1,0,1]);
      crate(ctx,placeX(2),188,154);
      box(ctx,placeX(2)-70,118,140,140,"#d4a36a",10,"#6e3715");
      label(ctx,"?",placeX(2),188,{size:78,color:"#472f15"});
      bean(ctx,placeX(0),188,43,{light:true,id:3});
    }
  };
}
function honey(ctx,x,y,r){
  group(ctx,{x,y,sx:r},()=>{
    box(ctx,-29,-29,58,66,"#fff9e4",10,"#633519");
    box(ctx,-25,-17,50,48,gradient(ctx.createLinearGradient(-24,0,26,0),"#ab470e","#ffbd22","#e27510"),7);
    box(ctx,-13,-34,26,11,"#efb43f",1);
    box(ctx,-27,-39,54,12,"#31584a",4,"#183527");
    box(ctx,-21,-21,5,45,"#ffffedaf",2);
    box(ctx,-13,-9,32,28,"#fff2c3",4);
    dot(ctx,3,5,7,"#98431b");
  });
}
export function jars(){
  return {
    goal:"Der letzte Karton",transfer:"Bei 240 Gläsern reichen 40 Kartons. Finde die kleinste und die größte Anzahl von Gläsern, für die der Imker genau 41 Kartons braucht.",
    sample:"Mit Glas 241 ist der erste Platz im neuen Karton belegt. Darin ist noch Platz für fünf weitere Gläser. Bei 246 ist der Karton voll. Erst Glas 247 braucht einen neuen. Jede Zahl von 241 bis 246 führt also zur gleichen Bestellung.",
    fields:[
      number("crates","Benötigte Kartons",41,{keypad:"numeric",wrong:raw=>raw==="40"?
        "Das reicht für die vollen Kartons. Bleiben noch Gläser am Stand zurück?":"Rechne zurück. Wie viele Plätze stellen deine Kartons bereit? Prüfe auch einen Karton weniger."}),
      number("empty","Freie Plätze zusammen",3,{keypad:"numeric",wrong:"Zähle alle verfügbaren Plätze und ziehe die Zahl der Gläser ab."})
    ],
    picture:unfold({paper:"linen",body:331,develop:3.3,rest:2.1,size:40,
      start:"243 Gläser verpacken",finish:"41 · 6 − 243 = 3",
      alt:"Ein Karton bietet zwei Reihen mit je drei Plätzen für Gläser.",
      explain:"40 volle Kartons enthalten zusammen 240 Gläser. Drei weitere Gläser stehen in der oberen Reihe eines eigenen Kartons. Drei Plätze sind frei.",
      draw({ctx,p,progress:t}){
        const open=clamp(t*2.7),u=clamp((t-.36)/.64),x=mix(380,555,open);
        group(ctx,{opacity:open},()=>{
          for(let j=0;j<40;j++){
            const cx=60+(j%8)*38,cy=95+Math.floor(j/8)*35;
            box(ctx,cx-17,cy-14,32,28,"#b77738",4,"#754625");
            for(let k=0;k<6;k++)dot(ctx,cx+(k%3-1)*9-1,cy+(k<3?-6:5),3.7,"#f8cb64");
          }
          label(ctx,"40 volle Kartons",192,51,{size:31,color:p.ink});
          label(ctx,"240 Gläser",192,280,{size:32,color:p.ink});
        });
        box(ctx,x-164,70,328,218,"#b2783f",13,"#744220");
        for(let i=0;i<6;i++){
          const left=x-101+101*(i%3),top=129+100*Math.floor(i/3);
          box(ctx,left-46,top-46,92,92,"#70421b",9);
          box(ctx,left-41,top-40,83,81,"#ead1a0",6);
          if(i<3){
            const f=clamp(u*2-.5*i);
            group(ctx,{opacity:f},()=>honey(ctx,left,top-58*(1-f),1.05));
          }
        }
        label(ctx,u===1?"Noch 3 Gläser":"6 Plätze",x,33,{color:p.ink,size:32});
      }})
  };
}
