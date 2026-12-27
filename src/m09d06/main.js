import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { differenceSquare,tile } from "../../shared/math/models/dissection.js";
import { piece } from "../../shared/math/view/pieces.js";
import { notation,pow,parens } from "../../shared/math/view/notation.js";
import { label,group } from "../../shared/math/view/draw.js";

function move({ctx,p,m,model}){
  const at={x:83,y:126,unit:39};
  const items=differenceSquare(6,2,1-m.range(0,3.8));
  for(const [i,t] of items.entries())piece(ctx,p,t,{...at,grid:1,fill:i?p.glow:p.soft});
  group(ctx,{opacity:1-m.range(0,.5)},()=>{
    label(ctx,"8",239,381,{size:25,color:p.ink});
    label(ctx,"4",56,282,{size:25,color:p.ink});
  });
  group(ctx,{opacity:m.range(3.8,4.6)},()=>{
    piece(ctx,p,tile("missing",4,0,2,2),{...at,text:"2²",fill:p.paper,edge:p.mark,ink:p.mark,dash:[7,5]});
    label(ctx,"6",200,380,{size:25,color:p.ink});
    label(ctx,"6",56,243,{size:25,color:p.ink});
  });
  notation(ctx,p,["A", "=", "x",parens("12 − x")],550,107,{size:37,width:332});
  label(ctx,"Beispiel x = 8",554,181,{size:29,color:p.other});
  notation(ctx,p,model.show?[pow(6,2),"−",pow(2,2),"=",32]:[8,"·",4,"=",32],556,266,{size:35,width:316});
}
exercise({decoration:false,lead:"Ein Rechteck hat die Seiten x und 12 − x. An den Rändern x = 0 und x = 12 lassen wir die Fläche null zu.",
 steps:[{tag:"Maximum",title:"Kann ein Zwischenwert mehr liefern?",question:"Bestimme das Maximum von A(x) = x(12 − x) auf 0 ≤ x ≤ 12. Begründe, warum es auch bei nicht ganzzahligen Seitenlängen nicht größer werden kann.",
  widget:reveal({paint:move,paper:"meadow",duration:5,
    alt:"Ein Beispielrechteck mit acht mal vier Einheiten, in zwei Teile geschnitten.",
    explain:"Das Rechteck acht mal vier passt umgelegt in ein Quadrat sechs mal sechs. Es fehlt eine Ecke der Seitenlänge zwei."}),
  fields:[number("x","Stelle x des Maximums",6,{wrong:"Suche die Mitte zwischen den beiden Stellen mit Fläche null."}),
    number("area","Größter Flächeninhalt in Flächeneinheiten",36,{wrong:"Multipliziere x mit der zweiten Seitenlänge 12 − x."}),
    choice("proof","Welche Begründung genügt?",{sample:"Ich habe alle ganzen x von 0 bis 12 in eine Tabelle eingetragen.",
      sign:"A(x) = 36 − (x − 6)². Das abgezogene Quadrat ist mindestens null. Es wird bei x = 6 null.",
      positive:"A(x) = 36 + (x − 6)². Bei x = 6 ist der Zusatz besonders groß."},"sign",
      {wrong:"Eine Tabelle mit ganzzahligen x lässt Zwischenwerte offen. Prüfe das Vorzeichen von x² und suche eine Schranke, die tatsächlich erreicht wird."})],
  hint:"x(12 − x) = −x² + 12x. Ergänze nach dem Ausklammern von −1 die fehlende Ecke zu (x − 6)².",
  solution:"Die Fläche ist 36 − (x − 6)². Für alle reellen x gilt (x − 6)² ≥ 0. Bei x = 6 ist die Fläche genau 36 Flächeneinheiten. Jede Abweichung d von sechs kostet d² Flächeneinheiten."}]});
