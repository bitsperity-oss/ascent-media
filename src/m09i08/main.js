import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { progression,geometric } from "../../shared/math/models/series.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { soil,sapling } from "../../shared/math/material/sapling.js";
import { landscape } from "../../shared/math/material/valley.js";
import { staff } from "../../shared/math/material/staff.js";
import { numberLine,decimal } from "../../shared/math/view/plot.js";
import { line,box,label,dot } from "../../shared/math/view/draw.js";

const a=progression(4,2),b=geometric(4,new Fraction(3,2));
const field=soil(),back=landscape(),y=338,unit=28;
const ticks=Array.from({length:21},(_,j)=>[unit*j/2,j%2?null:j/2]);
function bed(ctx){
  back(ctx,760,400,"dawn",272);
  box(ctx,0,0,760,338,"#fffde4a9");
  field(ctx,y);
}
function measuring({ctx,model}){
  bed(ctx);
  staff(ctx,{x:486,y,height:280,w:72,ticks,size:23,tag:"cm"});
  sapling(ctx,310,y,unit*8.5);
  const a=y-unit*model.pos/10;
  line(ctx,[[150,a],[450,a]],"#1a2c31",7);
  line(ctx,[[150,a],[450,a]],"#fbec94",3);
  dot(ctx,150,a,11,"#efb948","#152c23",3);
  label(ctx,"Vom Boden bis zur Knospenspitze",380,370,{color:"#fffbe3",size:28});
}
function bands({ctx,p,model}){
  for(const [i,v] of [8,9].entries()){
    const y=95+i*184;
    label(ctx,i?"B":"A",58,y,{color:p.ink,size:32});
    const at=numberLine(ctx,7,10,122,y,549,p,{step:.5,size:23});
    line(ctx,[[at(v-.5),y],[at(v+.5),y]],i?p.mark:p.other,11);
    for(const n of [v-.5,v+.5])dot(ctx,at(n),y,8,p.ink);
    label(ctx,v+" cm",at(v),y-44,{color:p.ink,size:26});
    if(model.done)dot(ctx,at(8.5),y,13,p.glow,p.ink,3);
  }
  if(model.done)line(ctx,[[396.5,124],[396.5,257]],p.ink,2,[7,6]);
}
exercise({decoration:false,lead:"Ein Trieb ist anfangs 4 cm hoch. Für die Höhe in cm nach n vollen Jahren gelten zwei Vorschläge. A rechnet 4 + 2n, B rechnet 4 · 1,5ⁿ. Gemessen wird nur am Jahresende.",
 steps:[{tag:"Prognose",title:"Wann lohnt der Vergleich?",question:"Welche Höhe sagen beide für n = 1 voraus? Nenne die früheste ganze Jahreszahl, bei der sich die Vorhersagen unterscheiden, und beide Höhen zu genau diesem Zeitpunkt.",
   paper:"linen",alt:"Start bei 4 cm für beide Modelle. A wächst um zwei Zentimeter, B mit dem Faktor 1,5.",
   paint({ctx,model}){
     bed(ctx);
     const n=model.done?2:0;
     for(const [i,f] of [a,b].entries()){
       const x=168+370*i;
       sapling(ctx,x,y,unit*f.term(n).number(),27);
       staff(ctx,{x:x+127,y,height:280,w:63,ticks,size:22});
       label(ctx,(i?"B":"A")+"   ·   Jahr "+n,x,371,{color:"#fffbdf",size:28});
     }
   },
   fields:[number("same","Beide bei n = 1",6,{unit:"cm",wrong:"Multipliziere 4 einmal mit 1,5 und vergleiche mit 4 + 2."}),
    number("first","Frühestes n",2,{wrong:"Teste die ganzen Jahre in Reihenfolge, angefangen bei null."}),
    number("a","A bei diesem n",8,{unit:"cm",wrong:"Bei A wächst die Höhe jedes Jahr um 2 cm."}),
    number("b","B bei diesem n",9,{unit:"cm",wrong:"Bei B multiplizierst du den jeweils vorigen Wert mit 1,5."})],
   hint:"Nach einem Jahr haben beide Modelle 6 cm erreicht. Prüfe nun die nächsten beiden Vorhersagen.",
   solution:"Beide starten bei 4 cm und erreichen nach einem Jahr 6 cm. Dann ist 4 + 2 · 2 = 8, während 4 · 1,5² = 9 gilt. Die erste Abweichung liegt bei n = 2."},
 {tag:"Messung",title:"Die Spitze liegt dazwischen",question:"Ein Bild aus Jahr 2. Ziehe die gelbe Messlinie genau an die obere Knospenspitze. Der Regler geht in Schritten von 0,1 cm. Die Messabweichung beträgt höchstens 0,5 cm. Welche Modelle passen noch?",
   widget:pointer({label:"Messlinie",min:0,max:100,start:40,vertical:true,pick:(x,v)=>10*(y-v)/unit,
     describe:n=>"Messlinie bei "+decimal(n/10)+" cm",paper:"linen",paint:measuring,alt:"Die obere Knospenspitze steht auf dem halben Schritt zwischen 8 und 9 cm."}),
   validate:v=>v.position===85?null:"Richte die Messlinie an der Spitze aus. Zwischen zwei Zentimetern liegen zehn Schritte des Reglers.",
   fields:[choice("match","Mit der Messung vereinbar",{a:"Nur Modell A",b:"Nur Modell B",both:"Beide Modelle",none:"Keines der Modelle"},"both",{wrong:"Der Fehler darf den Grenzwert erreichen. Prüfe den Abstand zu jeder Vorhersage."})],
   hint:"Eine Anzeige von 8,5 cm kann zu jeder wahren Höhe zwischen 8 und 9 cm einschließlich passen.",
   solution:"Der Messwert 8,5 cm liegt genau 0,5 cm über 8 und 0,5 cm unter 9. Mit dieser Fehlergrenze bleiben beide möglich."},
 {tag:"Folgemessung",title:"Wann trennen sich auch die Messbereiche?",question:"Im zweiten Jahr berühren sich die möglichen Anzeigen bei 8,5 cm. Berechne die Werte für n = 3 und die Lücke zwischen den beiden Bereichen bei ebenfalls höchstens 0,5 cm Messabweichung.",
   paper:"meadow",paint:bands,alt:"Bereiche der möglichen Anzeigen im zweiten Jahr. Bei A von 7,5 bis 8,5 cm, bei B von 8,5 bis 9,5 cm.",
   fields:[number("nextA","A nach drei Jahren",10,{unit:"cm",wrong:"Addiere 2 zur zweiten Vorhersage."}),
    number("nextB","B nach drei Jahren","27/2",{unit:"cm",wrong:"Multipliziere die 9 mit 1,5."}),
    number("space","Lücke zwischen den Bereichen","5/2",{unit:"cm",wrong:"Ziehe von der kleinsten Anzeige bei B die größte bei A ab. Beachte beide Fehlergrenzen."}),
    choice("claim","Was bedeutet dann eine Anzeige von 13,4 cm?",{b:"Sie passt nur zu B. Weitere Jahre bleiben offen.",always:"B beschreibt jetzt sicher das ganze Pflanzenleben.",none:"Sie passt zu keinem Modell."},"b",{wrong:"Vergleiche die ganze Spanne der zulässigen Anzeigen mit 13,4 cm. Eine passende Messung beweist keine unbegrenzte Gültigkeit."})],
   hint:"Für A reicht der Bereich bis 10,5 cm. Wo beginnt der Bereich von B?",
   solution:"A prognostiziert 10 cm und B 13,5 cm. Die Bereiche [9,5; 10,5] und [13; 14] lassen 2,5 cm frei. Die Anzeige 13,4 cm spricht unter unseren Annahmen gegen A und passt zu B. Beide bleiben vereinfachte Modelle."}]});
