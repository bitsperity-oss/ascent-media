import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { lineFamily } from "../../shared/math/tasks/line-family.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { spaceLine,through3 } from "../../shared/math/models/space-line.js";
import { commonNormal } from "../../shared/math/models/common-normal.js";
import { footOnLine } from "../../shared/math/models/vector-products.js";
import { float3 } from "../../shared/math/models/triple.js";
import { move3,spaceFrame } from "../../shared/math/models/space-frame.js";
import { crossingDecks } from "../../shared/math/scenes/crossing-decks.js";
import { spot3 } from "../../shared/math/view/space.js";
import { rightCorner3 } from "../../shared/math/view/angle-space.js";
import { line } from "../../shared/math/view/draw.js";
import { notation,pow } from "../../shared/math/view/notation.js";

const g=spaceLine([0,0,0],[1,0,0]),h=spaceLine([0,0,3],[0,1,0]),A=[1,1,1];
const gap=commonNormal(g,h),lot=through3(gap.P,gap.Q);
const decks=crossingDecks(g,h,{lengths:[6.5,6.6],seed:711});
const samples=[g,h].map(l=>footOnLine(A,l));
function sketch({ctx,p,m,model}){
  const k=model.show?m.range(0,2.4):0;
  const c=spaceFrame({target:[.5,.5,1.5],center:[374,200],unit:86,pitch:.31+.05*k,yaw:.61+.22*k});
  for(const [i,l] of [g,h].entries()){
    const color=i?p.other:p.mark,at=t=>c.project(float3(l.point(t)));
    line(ctx,[at(-4),at(4)],color,4.6,i?[10,5]:[]);
    spot3(ctx,p,c,float3(l.point(-3)),{name:i?"h":"g",offset:[-15,i?-26:23],ink:color,r:1});
    if(k){
      const X=float3(samples[i].foot);
      line(ctx,[A,move3(A,X.map((x,j)=>x-A[j]),k)].map(c.project),color,4.6);
      if(k===1){
        spot3(ctx,p,c,X,{name:i?"H":"G",offset:[19,i?-26:24],ink:color});
        rightCorner3(ctx,p,c,A,X,move3(X,float3(l.u)),{mark:.26});
      }
    }
  }
  spot3(ctx,p,c,A,{name:"A",ink:p.ink,offset:[25,-7]});
}
exercise({decoration:false,lead:"Zwei Stege führen am Hang eines Uferwegs entlang. Ihre Mittellinien modellieren wir durch g(t) = (t | 0 | 0) und h(s) = (0 | s | 3). Alle Koordinaten sind in Metern. Zunächst sind t und s beliebige reelle Zahlen.",
  steps:[
    {tag:"Modell",title:"Kreuzung oder Lücke?",question:"Gib die Einheitsrichtungen von g und h für wachsende Parameter an. Was verrät die Ansicht von oben über einen Schnitt im Raum?",
      paper:"night",alt:"Zwei Wege in der Draufsicht. Ihre Mittellinien kreuzen sich im Grundriss.",
      paint({ctx,p}){decks(ctx,p,2,{pitch:Math.PI/2,yaw:.61,unit:43});},
      fields:[tripleField("u","Richtung von g",g.u,{wrong:"Lass t um eins wachsen und vergleiche die Koordinaten vor und nach dem Schritt."}),
        tripleField("v","Richtung von h",h.u,{wrong:"Die konstante Höhe 3 gehört zum Ort und verschwindet in der Änderung."}),
        choice("case","Lage der Geraden",{point:"Rechtwinklige Kreuzung im Grundriss, also gemeinsamer Punkt im Raum.",skew:"Die Richtungen sind unabhängig und die Höhen verschieden. Die Geraden sind windschief.",parallel:"Die Geraden liegen in parallelen Ebenen und sind daher parallel."},"skew",
          {wrong:"Vergleiche die dritte Koordinate an den möglichen Schnittpunkten. Vergleiche getrennt davon die Richtungen."})],
      hint:"Die Draufsicht lässt z weg. Kann ein Punkt gleichzeitig auf Höhe 0 und Höhe 3 liegen?",
      solution:"Die Richtungen sind u = (1 | 0 | 0) und v = (0 | 1 | 0). Sie stehen senkrecht aufeinander. Kein Paar t, s gleicht den Höhenunterschied aus. Die Geraden sind windschief."},
    {tag:"Lot",title:"Der kürzeste Übergang",question:"Gesucht sind P auf g und Q auf h mit PQ senkrecht zu beiden Wegen. Gib P und Q, die ganze Lotgerade mit Parameter r und die Länge des Übergangs an.",
      widget:reveal({paper:"night",alt:"Die Wege im Seitenblick mit markierten Mittellinien.",
        explain:"Die Wege sind auf ihre Mittellinien reduziert. Das gemeinsame Lot trägt an jedem Ende ein Rechtwinkelzeichen.",
        paint({ctx,p,m,model}){
          const k=model.show?m.range(0,2.7):0;
          decks(ctx,p,2,{yaw:.69+.26*k,pitch:.31,unit:51,texture:1-k,show:1,marks:k});
        }}),
      fields:[tripleField("P","P auf g",gap.P,{wrong:"Beide x-Koordinaten müssen gleich sein. Auf h ist x immer null."}),
        tripleField("Q","Q auf h",gap.Q,{wrong:"Q hat Höhe 3 und dieselbe y-Koordinate wie P."}),
        lineFamily("line","Lotgerade in r",lot,{variable:"r",start:"Muss dein Startpunkt auf einer Achse liegen? Vergleiche mit P und Q.",direction:"Die Lotrichtung muss zu u und zu v senkrecht sein."}),
        number("d","Länge von PQ",Math.sqrt(gap.distance2.number()),{unit:"m",wrong:"Berechne die Länge des Pfeils von P nach Q. Beachte den Unterschied zwischen Länge und Längenquadrat."})],
      hint:"Für den Pfeil Q − P = (−t | s | 3) müssen die Skalarprodukte mit u und v beide verschwinden.",
      solution:"Die Skalarprodukte sind −t und s. Sie verschwinden genau für t = s = 0. Das gibt P(0 | 0 | 0) und Q(0 | 0 | 3). Die Lotgerade ist die z-Achse (0 | 0 | r). Die Strecke von r = 0 bis 3 ist 3 m lang."},
    {tag:"Nachweis",title:"Hält der Übergang jedem Vergleich stand?",question:"Nimm zwei beliebige Punkte der Wege. Gib die Koeffizienten a, b und c im Ansatz für ihr Abstandsquadrat an. Begründe, warum das gefundene Lot das einzige Minimum liefert.",
      paper:"linen",alt:"Abstandsquadrat D² = a t² + b s² + c für den Vektor mit den Komponenten −t, s und 3.",
      paint({ctx,p}){
        notation(ctx,p,"h(s) − g(t) = (−t | s | 3)",380,126,{size:41});
        notation(ctx,p,[pow("D",2),"= a",pow("t",2),"+ b",pow("s",2),"+ c"],380,263,{size:42});
      },
      fields:[number("a","a",1,{wrong:"Multipliziere −t mit −t."}),number("b","b",1,{wrong:"Der zweite Eintrag ist genau s."}),
        number("c","c",9,{wrong:"Die konstante Differenz von 3 m geht ebenfalls quadriert ein."}),
        choice("why","Begründung",{cancel:"Für t = −s heben sich die variablen Teile auf.",square:"Beide Quadrate sind nichtnegativ und nur bei t = s = 0 gemeinsam null. Die Wurzel erhält diese Ordnung.",shadow:"Jeder Weg zwischen zwei Punkten mit denselben Höhenunterschieden ist gleich lang."},"square",
          {wrong:"Teste t = 1 und s = −1. Was wird aus den Vorzeichen beim Quadrieren?"})],
      hint:"Die drei Koordinatendifferenzen liegen auf senkrechten Achsen. Verwende Pythagoras und untersuche den kleinsten möglichen Beitrag jedes Summanden.",
      solution:"D² = (−t)² + s² + 3² = t² + s² + 9 ≥ 9. Also D ≥ 3. Gleichheit verlangt t = s = 0. Bei begrenzten Stegen gilt die Länge 3 m nur, wenn beide Fußpunkte tatsächlich auf den Stegen liegen."},
    {tag:"Messpunkt",title:"Drei Abstände im selben Bild",question:"Ein Sensor hängt in A(1 | 1 | 1). Bestimme seine Lotfüße G und H auf g und h, beide Abstände als exakte Wurzelterme und den näheren Weg. Die Stege reichen in beide Richtungen jeweils 6 m über ihre Lotfüße P und Q hinaus.",
      widget:reveal({paper:"tide",paint:sketch,alt:"Messpunkt A zwischen den beiden versetzt verlaufenden Wegen g und h.",
        explain:"Von A führen zwei verschieden lange Lote nach G auf g und H auf h. Beide stehen senkrecht auf ihrem jeweiligen Weg."}),
      fields:[tripleField("G","G auf g",samples[0].foot,{wrong:"Die x-Koordinate von A bleibt erhalten. Der Weg g hat y = z = 0."}),
        radical("dg","Abstand zu g",1,Number(samples[0].distance2.n),{unit:"m",wrong:"Wie weit geht es in y und z vom Sensor zu G? Addiere die Quadrate dieser Änderungen."}),
        tripleField("H","H auf h",samples[1].foot,{wrong:"Die y-Koordinate bleibt diesmal erhalten. Auf dem zweiten Weg ist z = 3."}),
        radical("dh","Abstand zu h",1,Number(samples[1].distance2.n),{unit:"m",wrong:"Die Höhendifferenz zu h ist zwei. Dazu kommt der seitliche Abstand in x-Richtung."}),
        choice("near","Näher am Sensor",{g:"Der untere Weg g",h:"Der obere Weg h",same:"Beide gleich weit"},"g",
          {wrong:"Vergleiche die Abstandsquadrate. Beide Lotfüße liegen innerhalb der Stege."})],
      hint:"Beim Lot auf g darf der Verbindungsvektor keine x-Komponente haben. Beim Lot auf h darf er keine y-Komponente haben. Prüfe danach, ob die Parameter zwischen −6 und 6 liegen.",
      solution:"Die Füße sind G(1 | 0 | 0) für t = 1 und H(0 | 1 | 3) für s = 1. Beide liegen auf den Stegen. Die Pfeile von A sind (0 | −1 | −1) und (−1 | 0 | 2). Mit √2 m ist g näher als h mit √5 m. Die 3 m zwischen den Stegen messen eine andere Strecke. A liegt nicht auf dem gemeinsamen Lot."}
  ]});
