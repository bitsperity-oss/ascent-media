import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { whole } from "../../shared/math/tasks/natural.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { beaker,strip } from "../../shared/math/view/amount.js";
import { label,line,box,arrow } from "../../shared/math/view/draw.js";
import { fraction } from "../../shared/math/view/algebra.js";

function closed({ctx,p,model}){
  for(const [j,n] of [5,2].entries()){
    const x=208+344*j;
    beaker(ctx,p,{x,y:313,unit:220,w:168,volume:0,capacity:1.1,scale:false});
    box(ctx,x-87,74,174,241,j?p.glow:p.soft,5,p.ink);
    fraction(ctx,n,j?3:8,x,179,p,39);
    label(ctx,"Liter",x,268,{color:p.ink,size:27});
    if(model.assisted||model.done){
      const parts=j?3:8;
      strip(ctx,p,{x:x-131,unit:262,y:340,height:37,amount:n/parts,parts,paint:j?p.mark:p.other});
    }
  }
}
const mark=pointer({key:"position",label:"Strich auf der Literskala",max:24,start:12,paper:"tide",
  alt:"Ein Liter in vierundzwanzig gleichen Schritten. Die Marke steht auf der unteren Skala.",
  describe:i=>i+" von 24 Schritten",
  paint({ctx,p,model}){
    for(const [j,d] of [8,3].entries()){
      const y=69+j*95;
      strip(ctx,p,{x:60,y,unit:640,height:48,amount:model.assisted||model.done?(j?2:5)/d:0,parts:d,
        fine:24,reveal:model.assisted||model.done?1:0,paint:j?p.mark:p.other});
    }
    const x=model.at(model.pos);
    strip(ctx,p,{x:60,y:267,unit:640,height:48,amount:model.pos/24,parts:24,paint:p.other});
    line(ctx,[[x,52],[x,318]],p.ink,3,[4,5]);
    arrow(ctx,[x,367],[x,318],p.mark,5,14);
    for(const [u,t] of [[60,"0"],[700,"1 l"]])label(ctx,t,u,35,{size:31,color:p.ink});
  }});
exercise({decoration:false,lead:"Zwei geschlossene Flaschen enthalten noch 5/8 l und 2/3 l.",
  steps:[{tag:"Vorhersagen",title:"In welcher ist mehr?",question:"Entscheide ohne Dezimalzahlen. Wähle eine Einteilung des Liters, auf der beide Füllmengen an einem Teilstrich liegen.",
    paint:closed,paper:"linen",alt:"Zwei verdeckte Gefäße, beschriftet mit fünf Achtellitern und zwei Drittellitern.",
    fields:[choice("larger","Größer ist …",{a:"5/8 l",b:"2/3 l",same:"Beide sind gleich groß."},"b",{wrong:"Fünf Teile müssen nicht mehr sein als zwei. Ein Achtel ist deutlich kleiner als ein Drittel."}),
      number("parts","Anzahl gleicher Abschnitte je Liter, höchstens 240",24,{check:s=>{
        const n=whole(s,1,240);
        return n&&n%3===0&&n%8===0||"Ein ganzer Liter muss sich daraus sowohl in acht als auch in drei gleiche Gruppen teilen lassen.";
      }})],
    hint:"Suche ein gemeinsames Vielfaches von drei und acht. Wie viele der kleinen Teile gehören jeweils zu einer Portion?",
    solution:"24 passt als gemeinsame Teilung. 5/8 l = 15/24 l und 2/3 l = 16/24 l. Auch eine feinere gemeinsame Teilung wie 48 ist möglich."},
    {tag:"Markieren",title:"Wie knapp ist es?",question:"Setze die Marke unten bei der größeren Menge. Die obere Spur zeigt Achtel, die mittlere Drittel. Um wie viel mehr enthält die vollere Flasche?",
     widget:mark,validate:v=>(v.position??12)===16?null:"Gehe zwei Drittel der gesamten Strecke. Ein Drittel entspricht acht kleinen Schritten.",
     fields:[number("gap","Unterschied als Bruch","1/24",{unit:"l",wrong:"Zähle nur die kleinen Schritte zwischen den beiden Endpunkten."})],
     hint:"Beide Endpunkte liegen direkt nebeneinander. Wie groß ist ein einzelner Schritt?",
     solution:"Die Marke sitzt beim 16. Schritt. Der andere Rest endet am 15. Strich nach null. Die Differenz ist 16/24 l − 15/24 l = 1/24 l."}],
  ending:"Mit 48 Abschnitten wären es zwei Schritte. Die Menge 2/48 l ist genau dieselbe."});
