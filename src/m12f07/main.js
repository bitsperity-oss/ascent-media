import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { between,boundaries } from "../../shared/math/models/between.js";
import { betweenPlot } from "../../shared/math/view/between.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { dot,line,label } from "../../shared/math/view/draw.js";

const f=schoolPolynomial("x"),g=schoolPolynomial("x²");
const a=between(f,g,0,1,[0,1]),b=between(f,g,1,2,[0,1]);
function sketch(data,hi,top,explain){
  const grid=plane([0,hi],[0,top],[100,45,551,249]);
  const parts=boundaries(data);
  return reveal({paper:"linen",duration:3.2,alt:"Durchgezogen ist f(x) = x, gestrichelt g(x) = x². Der relevante Abschnitt reicht von "+data.cuts[0]+" bis "+data.cuts.at(-1)+".",
    explain,paint({ctx,p,m,model}){
      coordinateWindow(ctx,p,grid,{dx:hi===1?.25:.5,dy:hi===1?.25:1});
      betweenPlot(ctx,p,grid,f.value,g.value,parts,{select:()=>model.show,opacity:.22});
      for(const x of data.cuts){
        line(ctx,[grid.point(x,0),grid.point(x,g.value(x))],p.ink,1.8,[4,5]);
        dot(ctx,...grid.point(x,f.value(x)),7,p.glow,p.ink,2.1);
      }
      if(model.show){
        const x=hi-1+.12+.78*m.range(0,3);
        line(ctx,[grid.point(x,f.value(x)),grid.point(x,g.value(x))],p.ink,6);
      }
      label(ctx,"f(x) = x",236,363,{size:26,color:p.mark});
      label(ctx,"g(x) = x²",492,363,{size:26,color:p.other});
    }});
}
shortTest({decoration:false,lead:"Ein Grundstück liegt zwischen f(x) = x und g(x) = x² auf 0 ≤ x ≤ 1. Eine Einheit auf jeder Achse entspricht einem Meter.",
  steps:[{title:"Welche Höhe zählt?",
    question:"Gib alle gemeinsamen x-Werte auf dem Stück an, getrennt durch ein Semikolon. Bestimme die nichtnegative Streifenhöhe als Term und berechne den Flächeninhalt exakt.",
    widget:sketch(a,1,1,"Die Gerade liegt innen über der Parabel. Die bewegliche senkrechte Strecke hat die Länge x − x²."),
    fields:[solutionSet("where","Schnittstellen",[0,1],{domain:"R",wrong:"Löse x = x² durch Ausklammern. Dividieren durch x könnte eine Lösung verlieren."}),
      term("height","Höhe h(x)","x","x-x^2",{wrong:"Setze zum Vergleich x = 1/2 ein. Welche Linie liegt an dieser Stelle oben?"}),
      number("area","Flächeninhalt",String(a.area),{unit:"m²",wrong:"Integriere x − x². Setze 1 und 0 in x²/2 − x³/3 ein."})],
    hint:"Welche Kurve liegt oben? An welchen Stellen treffen sie sich? Prüfe die Differenz x(1 − x) im ganzen Intervall.",
    solution:"x(1 − x) = 0 liefert die Schnittstellen 0 und 1. Dazwischen sind beide Faktoren positiv. Die Höhe ist x − x². Der Flächeninhalt beträgt [x²/2 − x³/3] von 0 bis 1, also 1/2 − 1/3 = 1/6 m²."}]},
  {title:"Hinter dem Schnittpunkt",
    question:"Auf dem Nachbarstück von x = 1 bis x = 2 verlaufen dieselben Kurven f(x) = x und g(x) = x². Beide Achsen sind in Metern skaliert. Wer liegt innen oben? Berechne das orientierte Integral von f − g und den geometrischen Flächeninhalt getrennt.",
    widget:sketch(b,2,4,"Die Parabel wächst über die Gerade. Die Länge der senkrechten Strecke ist x² − x."),
    fields:[choice("top","Oberer Graph",{f:"f, weil die Gerade schon vorher oben lag.",g:"g, weil x² − x = x(x − 1) für x > 1 positiv ist.",both:"Beide, denn bei 1 sind sie gleich."},"g",
      {wrong:"Vergleiche bei x = 1,5 und untersuche dann die Vorzeichen der beiden Faktoren."}),
      number("net","Integral von f − g",String(b.balance),{unit:"m²",wrong:"Verwende H(x) = x²/2 − x³/3. H(1) muss mit abgezogen werden."}),
      number("area","Flächeninhalt",String(b.area),{unit:"m²",wrong:"Bei f unter g zählt für die Fläche g − f. Der Höhenunterschied hat im ganzen Inneren dasselbe Vorzeichen."})],
    hint:"Die Stammfunktion von f − g hat bei 2 den Wert −2/3 und bei 1 den Wert 1/6.",
    solution:"Auf (1, 2) ist x² > x. Die Bilanz ist −2/3 − 1/6 = −5/6 m². Da das Vorzeichen im Inneren gleich bleibt, ist die Fläche 5/6 m². Bei einem Wechsel müsste man vor dem Bilden der Beträge teilen."});
