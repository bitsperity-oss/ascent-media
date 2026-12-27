import { exercise } from "../../shared/math/tasks/exercise.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { progression,geometric } from "../../shared/math/models/series.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { label,dot,box } from "../../shared/math/view/draw.js";
import { notation,pow } from "../../shared/math/view/notation.js";

const a=progression(8,4),b=geometric(8,new Fraction(3,2));
const rows=[["0",8,8],...[1,2,3,4,5].map(i=>[i,
 number("a"+i,"A in Saison "+i,a.term(i),{wrong:"Addiere 4 zum vorherigen Wert der Spalte A."}),
 number("b"+i,"B in Saison "+i,b.term(i),{wrong:"Addiere die Hälfte des vorherigen Werts zu diesem Wert. Runde nicht."})])];
const g=plane([0,5],[0,70],[68,47,467,189]);
function graph({ctx,p,model}){
  chart(ctx,p,g,{dx:1,dy:10,xTitle:"n",yTitle:"Höhe in cm",size:21});
  for(const [j,key] of ["a","b"].entries()){
    const color=j?p.mark:p.other;
    const mark=(x,y)=>j?dot(ctx,x,y,6,color,p.paper,1.3):box(ctx,x-10,y-10,20,20,color,2,p.ink);
    mark(612,84+j*72);
    label(ctx,key.toUpperCase(),658,84+j*72,{size:31,color:p.ink});
    mark(...g.point(0,8));
    for(let i=1;i<=5;i++){
      const s=model.values[key+i];
      if(!s?.trim())continue;
      try{
        const y=polynomial(s)[0].number();
        if(y>=0&&y<=70)mark(...g.point(i,y));
      }catch{/* Keep a partially entered expression editable. */}
    }
  }
}
exercise({decoration:false,lead:"Zwei Modellpflanzen sind bei n = 0 je 8 cm hoch. A wächst jede Saison um 4 cm. Bei B wird die bisherige Höhe mit 1,5 multipliziert. Rechne ohne Runden.",
 steps:[{tag:"Tabelle",title:"Fünf Schritte ab null",question:"Vervollständige beide Spalten in cm. Die Zeichnung trägt deine Werte von 0 bis 70 ein. In welcher Saison ist B erstmals höher als A? Wie groß ist dann der Abstand?",
  ...ledger({caption:"Höhe nach n Saisons",columns:["n","A · +4","B · ×1,5"],rows,
    visual:{paper:"meadow",paint:graph,height:295,alt:"Quadrate zeigen deine Einträge für A, Kreise die für B. Vergleiche die eingegebenen Werte in jeder Tabellenzeile."}}),
  fields:[number("first","Erste Saison mit B > A",2,{wrong:"Vergleiche zeilenweise. Bei Gleichstand ist die Bedingung noch nicht erfüllt."}),
    number("gap","Unterschied in dieser Saison",2,{unit:"cm",wrong:"Ziehe die kleinere von der größeren Höhe in der ersten unterschiedlichen Zeile ab."})],
  hint:"1,5 bedeutet einmal der bisherige Wert plus dessen Hälfte. In Saison 1 erreichen beide Modelle 12 cm.",
  solution:"Die Spalte A enthält 8, 12, 16, 20, 24 und 28. B enthält 8, 12, 18, 27, 40,5 und 60,75. In Saison 2 sind die ersten unterschiedlichen Werte 16 und 18. Das sind 2 cm Abstand."},
 {tag:"Direkte Probe",title:"Die letzte Zeile ohne die vier davor",question:"Schreibe die direkte Formel für die Höhe von A in cm mit n. Wähle die Formel für B und berechne beide Werte für n = 5 ein zweites Mal.",
   paper:"linen",alt:"Vom Startwert 8 geht es in fünf Schritten zur gesuchten Höhe.",
   paint({ctx,p,model}){
     const n=model.done?5:"n";
     notation(ctx,p,["A", "=",8,"+",model.done?"5 · 4":"?"],380,114,{size:55});
     notation(ctx,p,["B","=",8,"·",model.done?pow("1,5",n):"?"],380,267,{size:55,ink:p.other});
   },
   fields:[term("formula","A in Abhängigkeit von n","n","8+4n",{wrong:"Setze am Start n = 0 ein. Pro Übergang kommen vier Zentimeter hinzu."}),
    choice("rule","B in Abhängigkeit von n",{a:"8 · 1,5ⁿ",b:"8 + 1,5n",c:"8 · 1,5ⁿ⁻¹"},"a",{wrong:"Der erste Schritt multipliziert einmal. Beim Start mit n = 0 muss der Faktor 1 sein."}),
    number("x","A nach Saison 5",28,{unit:"cm",wrong:"Addiere fünfmal 4 zum Startwert 8."}),
    number("y","B nach Saison 5","243/4",{unit:"cm",wrong:"Berechne 8 · (3/2)⁵. Runde nicht."})],
   hint:"Es sind fünf Veränderungen, obwohl die Tabelle sechs Zeilen hat. Setze 5 für n ein.",
   solution:"A ist 8 + 4n. B ist 8 · 1,5ⁿ. Bei n = 5 sind das 28 cm und 8 · 243/32 cm = 60,75 cm. Der direkte Weg bestätigt beide letzten Einträge."}]});
