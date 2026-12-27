import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { mapping } from "../../shared/math/view/mapping.js";
import { notation,pow,root } from "../../shared/math/view/notation.js";
import { label } from "../../shared/math/view/draw.js";

exercise({decoration:false,lead:"„x² = 9 ist gleichwertig mit x = 3.“ Gleichwertig heißt, dass für jedes zugelassene x beide Aussagen zugleich wahr oder zugleich falsch sind.",
 steps:[{tag:"Gegenprobe",title:"Gilt das über allen reellen Zahlen?",question:"Prüfe die Behauptung in beiden Richtungen. Finde einen Wert, für den genau eine der beiden Aussagen wahr ist.",
   widget:reveal({paper:"tide",duration:4.7,alt:"Geprüft wird die Gleichwertigkeit der Aussagen x² = 9 und x = 3.",
    explain:"Sowohl −3 als auch 3 werden durch Quadrieren auf 9 abgebildet.",
    paint({ctx,p,m,model}){
      if(!model.show){
        notation(ctx,p,[pow("x",2),"=",9],380,103,{size:60});
        label(ctx,"in beide Richtungen?",380,208,{size:32,color:p.other});
        notation(ctx,p,["x","=",3],380,303,{size:60});
        return;
      }
      label(ctx,"quadrieren",380,55,{size:31,color:p.ink});
      mapping(ctx,p,{left:["−3","3"],right:["9"],pairs:[[0,0],[1,0]],time:[m.range(2,4),m.range(0,1.8)],accent:[0],top:127,bottom:306});
    }}),
   fields:[choice("direction","Welche Folgerung gilt immer?",{both:"Beide Richtungen.",one:"Nur aus x = 3 folgt x² = 9.",other:"Nur aus x² = 9 folgt x = 3."},"one",{wrong:"Setze erst 3 ein. Prüfe danach, ob auch die Gegenzahl beim Quadrieren 9 ergibt."}),
    number("counter","Gegenbeispiel x",-3,{wrong:"Bei x = 3 sind beide Aussagen wahr. Welche andere Zahl hat dasselbe Quadrat?"})],
   hint:"Beim Multiplizieren zweier gleicher negativer Zahlen ist das Ergebnis positiv.",
   solution:"x = 3 führt sicher zu x² = 9. Umgekehrt ist −3 ein Gegenbeispiel. (−3)² = 9, aber −3 ≠ 3."},
 {tag:"Bedingung",title:"Wann ist der Rückweg eindeutig?",question:"Wähle die Bedingung, unter der beide Aussagen gleichwertig sind und 3 als Lösung erhalten bleibt. Prüfe die verwendete Wurzelregel bei x = −5.",
   paper:"linen",alt:"Das Wurzelzeichen steht für die nichtnegative Quadratwurzel.",
   paint({ctx,p,model}){
     notation(ctx,p,[root(pow("x",2)),"=",model.done?"|x|":"?"],380,128,{size:65});
     notation(ctx,p,[root("25"),"=",model.done?5:"?"],380,283,{size:50,ink:p.mark});
   },
   fields:[choice("cond","Bedingung an x",{nz:"x ≠ 0",pos:"x ≥ 0",neg:"x ≤ 0"},"pos",{wrong:"−3 muss ausscheiden, während 3 zugelassen bleibt."}),
     number("absolute","Wert von √(x²) für x = −5",5,{wrong:"Die Quadratwurzel einer nichtnegativen Zahl bezeichnet den nichtnegativen Wert."})],
   hint:"Für jedes reelle x gilt √(x²) = |x|. Für x ≥ 0 darfst du den Betrag durch x ersetzen.",
   solution:"Auf x ≥ 0 ist die Rückrichtung sicher. Über allen reellen Zahlen ergibt das Wurzelziehen aus x² = 9 dagegen |x| = 3. Das bedeutet x = 3 oder x = −3."}]});
