import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { differenceSquare,tile } from "../../shared/math/models/dissection.js";
import { piece } from "../../shared/math/view/pieces.js";
import { notation,pow,parens } from "../../shared/math/view/notation.js";
import { label,group } from "../../shared/math/view/draw.js";

function move({ctx,p,m,model}){
  const at={x:58,y:133,unit:33};
  const items=differenceSquare(6,2,1-m.range(0,3.8));
  for(const [i,t] of items.entries())piece(ctx,p,t,{...at,grid:1,fill:i?p.glow:p.soft});
  group(ctx,{opacity:1-m.range(0,.5)},()=>{
    label(ctx,"8",at.x+4*at.unit,at.y+6*at.unit+24,{size:25,color:p.ink});
    label(ctx,"4",at.x-25,at.y+4*at.unit,{size:25,color:p.ink});
  });
  group(ctx,{opacity:m.range(3.8,4.6)},()=>{
    piece(ctx,p,tile("missing",4,0,2,2),{...at,text:"2²",fill:p.paper,edge:p.mark,ink:p.mark,dash:[7,5]});
    label(ctx,"6",at.x+3*at.unit,at.y+6*at.unit+24,{size:25,color:p.ink});
    label(ctx,"6",at.x-25,at.y+3*at.unit,{size:25,color:p.ink});
  });
  notation(ctx,p,["A", "=", "x",parens("12 − x")],575,107,{size:36,width:312});
  label(ctx,"Beispiel x = 8",575,181,{size:29,color:p.other});
  notation(ctx,p,model.show?[pow(6,2),"−",pow(2,2),"=",32]:[8,"·",4,"=",32],575,266,{size:35,width:316});
}
const longer=reveal({paper:"tide",duration:5,alt:"Ein Rechteck, elf Meter lang und sieben Meter breit.",
  explain:({done})=>done?"Bis zum Quadrat mit neun Metern Seitenlänge fehlen vier Quadratmeter.":"Lege den Streifen um. Aus dem Rechteck wird fast ein Quadrat. Was fehlt?",
  paint({ctx,p,m,model}){
    const at={x:62,y:128,unit:21},t=model.show?m.range(0,3.8):0;
    for(const [i,shape] of differenceSquare(9,2,1-t).entries())piece(ctx,p,shape,{...at,grid:1,fill:i?p.glow:p.soft});
    if(t===0){
      label(ctx,"11 m",at.x+5.5*at.unit,at.y+9*at.unit+27,{size:27,color:p.ink});
      label(ctx,"7 m",at.x-32,at.y+5.5*at.unit,{size:27,color:p.ink});
    }
    group(ctx,{opacity:model.show?m.range(3.8,4.6):0},()=>{
      piece(ctx,p,tile("gap",7,0,2,2),{...at,text:model.done?"4":"?",fill:p.paper,edge:p.mark,ink:p.mark,dash:[7,5]});
      for(const [x,y] of [[4.5*at.unit,9*at.unit+27],[-30,4.5*at.unit]])label(ctx,model.done?"9 m":"h",at.x+x,at.y+y,{size:27,color:p.ink});
    });
    notation(ctx,p,["A","=","x",parens("18 − x")],584,120,{size:36,width:312});
    label(ctx,"x = 7 m",584,194,{size:30,color:p.other});
    notation(ctx,p,model.done?[81,"−",4,"=",77]:["M","−",pow(parens("7 − h"),2)],584,276,{size:36,width:300,ink:p.mark});
  }});
shortTest({decoration:false,lead:"Ein Rechteck hat die Seiten x und 12 − x. An den Rändern x = 0 und x = 12 lassen wir die Fläche null zu.",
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
  solution:"Die Fläche ist 36 − (x − 6)². Für alle reellen x gilt (x − 6)² ≥ 0. Bei x = 6 ist die Fläche genau 36 Flächeneinheiten. Jede Abweichung d von sechs kostet d² Flächeneinheiten."}]}, {title:"Eine andere Gesamtlänge",widget:longer,
  question:"Zwei benachbarte Seiten eines Rechtecks ergänzen sich zu 18 m. Schreibe A(x) = x(18 − x) in der Form M − (x − h)². Wo wird auf dem Intervall 0 ≤ x ≤ 18 die größte Fläche erreicht?",
  fields:[number("h","Stelle h",9,{unit:"m",wrong:"Halbiere den Koeffizienten von x in 18x − x²."}),
    number("M","Größter Flächeninhalt M",81,{unit:"m²",wrong:"Berechne x(18 − x) an der Stelle h."}),
    number("loss","Verlust gegenüber M bei x = 7 m",4,{unit:"m²",wrong:"Quadriere den Abstand von 7 zur Stelle h. Gesucht ist nur der Verlust."})],
  hint:"Ziehe das Quadrat der Abweichung vom besten Wert für x ab. Für x = 7 ist eine Seite zwei Meter kürzer.",
  solution:"A(x) = 81 − (x − 9)². Bei h = 9 m erreichen wir 81 m². Bei 7 m Breite sind es 77 m². Der Verlust ist (7 − 9)² = 4 in Quadratmetern."});
