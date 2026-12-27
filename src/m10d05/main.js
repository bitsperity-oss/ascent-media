import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { markedAxis } from "../../shared/math/tasks/marked-axis.js";
import { notation,pow,parens } from "../../shared/math/view/notation.js";
import { arrow,label,line } from "../../shared/math/view/draw.js";

function markZ({ctx,p,model}){
  notation(ctx,p,[pow("x",4),"− 13",pow("x",2),"+ 36 = 0"],380,62,{size:44});
  notation(ctx,p,model.done?[parens("z − 4"),parens("z − 9"),"= 0"]:["z =",pow("x",2)],380,172,{size:41,ink:p.other});
}
function back({ctx,p,selected,at,model}){
  for(const [j,z] of [4,9].entries()){
    const x=j?542:218;
    label(ctx,"z = "+z,x,58,{size:38,color:j?p.mark:p.other,face:"Fraunces"});
    if(!model.done)continue;
    for(const n of selected.filter(n=>n*n===z))
      arrow(ctx,[x,92],[at(n),245],j?p.mark:p.other,4,14,j?[7,6]:[]);
  }
  if(!model.done)notation(ctx,p,["x² = z"],380,166,{size:43});
}
exercise({decoration:false,lead:"Wir suchen alle reellen Lösungen von x⁴ − 13x² + 36 = 0. Die neue Variable z = x² vereinfacht die Rechnung. Auf den Achsen lassen sich die Kreise einzeln an- und abwählen.",
 steps:[
 {tag:"z-Achse",title:"Aus Grad vier wird Grad zwei",question:"Schreibe die linke Seite als Term in z. Nutze bei Bedarf ^ für Potenzen. Markiere auf der z-Achse alle Lösungen der vereinfachten Gleichung. Suche zwei Zahlen mit Summe 13 und Produkt 36.",
   widget:markedAxis({min:0,max:10,axis:"z",points:markZ,alt:"z-Achse von 0 bis 10. Wähle die beiden Lösungen der quadratischen Gleichung."}),
   fields:[term("formula","Linke Seite in z","z","z²-13z+36",{wrong:"x⁴ ist das Quadrat von x². Der konstante Term bleibt unverändert."})],
   validate:({marks=[]})=>{
     if(marks.some(v=>v*v-13*v+36!==0))return "Mindestens eine Marke liefert eingesetzt in z² − 13z + 36 einen Wert ungleich null.";
     if(marks.length!==2)return "Es gibt zwei verschiedene Lösungen in z. Markiere beide.";
   },
   hint:"Es gilt z² − 13z + 36 = (z − 4)(z − 9). Wann wird einer dieser Faktoren null?",
   solution:"Der neue Term lautet z² − 13z + 36. Weil 4 + 9 = 13 und 4 · 9 = 36 gilt, zerfällt er in (z − 4)(z − 9). Die Lösungen sind z = 4 und z = 9."},
 {tag:"x-Achse",title:"Wer hat das passende Quadrat?",question:"Markiere auf der neuen Achse alle x-Werte, die zu z = 4 oder z = 9 gehören. Welche Rolle spielt das Wurzelzeichen beim Rückweg?",
   widget:markedAxis({min:-5,max:5,axis:"x",paper:"tide",points:back,alt:"x-Achse von minus fünf bis fünf. Wähle alle Urbilder von 4 und 9 unter dem Quadrieren."}),
   fields:[choice("sqrt","Wähle die richtige Aussage",{two:"√4 hat zwei Werte, nämlich 2 und −2.",equation:"√4 ist 2. Die Gleichung x² = 4 hat die Lösungen 2 und −2.",one:"Negative x sind ausgeschlossen, weil z nicht negativ sein darf."},"equation",{wrong:"Das Wurzelzeichen meint die nichtnegative Wurzel. Auch eine negative Zahl kann ein positives Quadrat haben."})],
   validate:({marks=[]})=>{
     if(marks.some(n=>![4,9].includes(n*n)))return "Quadriere jede Markierung. Es darf nur 4 oder 9 herauskommen.";
     if(marks.length!==4)return "Prüfe zu jedem passenden Betrag auch die Gegenzahl. Markiere für beide z-Werte alle passenden x.";
   },
   hint:"Die Zahl 4 hat zwei Urbilder. Die Zahl 9 ebenfalls. Die Markierungen liegen symmetrisch zur Null.",
   solution:"Für 4 passen ±2, für 9 passen ±3. Alle vier Werte lösen die ursprüngliche Gleichung. Da es keine weiteren z-Lösungen und pro positivem z nur zwei reelle Urbilder gibt, ist die Liste vollständig."},
 {tag:"Grenzfälle",title:"Immer zwei Lösungen pro Treffer?",question:"Teste die Regel an x⁴ + 4x² = 0. Welche Werte liefert die quadratische Gleichung in z vor der Rückübersetzung? Welche x-Lösungen bleiben über den reellen Zahlen? Trenne Mengenwerte durch ein Semikolon. Zähle für den Vergleich auch die Urbilder von z = 0 und z = −4 einzeln.",
   paper:"meadow",alt:"Nach der Substitution lautet die Gleichung z mal z plus vier in Klammern gleich null. Gesucht sind die reellen Urbilder.",
   paint({ctx,p,model}){
     notation(ctx,p,["z",parens("z + 4"),"= 0"],380,72,{size:47});
     line(ctx,[[68,144],[692,144]],p.grid,2);
     for(const [j,z] of [0,-4].entries()){
       const x=218+324*j;
       notation(ctx,p,["x²","=",String(z).replace("-","−")],x,213,{size:37});
       label(ctx,model.done?(j?"kein reelles x":"nur x = 0"):"?",x,321,{size:36,color:p.other});
     }
   },
   fields:[solutionSet("all","Lösungen von z² + 4z = 0",[0,-4],{domain:"R",wrong:"Löse die Gleichung in z zuerst unabhängig davon, ob z als reelles Quadrat entstehen kann."}),
     number("zero","Anzahl der x-Werte bei z = 0",1,{wrong:"Die Zahlen +0 und −0 sind gleich."}),
     number("neg","Anzahl der x-Werte bei z = −4",0,{wrong:"Jedes reelle Quadrat ist nichtnegativ."}),
     solutionSet("x","Reelle x-Lösungen",[0],{domain:"R",wrong:"Nur das Quadrat null ist hier möglich. Für welches x tritt es ein?"})],
   hint:"Ausklammern von z ergibt z(z + 4) = 0. Ein negatives z hat kein reelles Urbild unter x ↦ x².",
   solution:"Die Hilfsgleichung hat die Lösungen 0 und −4. Nur z = 0 lässt sich als reelles Quadrat schreiben. Sein einziges Urbild ist 0. Die Lösungsmenge für x ist {0}. In x²(x² + 4) ist die Null eine doppelte Nullstelle."}
 ]});
