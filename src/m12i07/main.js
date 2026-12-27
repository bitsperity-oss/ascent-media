import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { timedPath } from "../../shared/math/tasks/timed-path.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { axialReflection } from "../../shared/math/models/axial-reflection.js";
import { float3,squared } from "../../shared/math/models/triple.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { planeGrid } from "../../shared/math/view/space.js";
import { line,label,box,dot } from "../../shared/math/view/draw.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { waterSkin } from "../../shared/math/scenes/water-skin.js";

const g=spaceLine([1,0,3],[1,2,-1]),image=axialReflection(2).line(g),hit=g.trace(2);
const lake=waterSkin(318);
function flight({ctx,p,m,model}){
  const k=model.show?m.range(0,2.7):0;
  const c=spaceFrame({target:[2.5,3,0],center:[377,200],unit:58,pitch:.22-.22*k,yaw:.91,box:[[0,5],[0,6],[-3,3]]});
  const t=1+2*k,A=[1+t,2*t,3-t],B=[1+t,2*t,t-3];
  planeGrid(ctx,p,c,2,{fill:p.grid,edge:p.ink});
  line(ctx,[A,B].map(c.project),p.ink,2,[5,6]);
  for(const [i,Q] of [A,B].entries()){
    const color=i?p.other:p.mark;
    line(ctx,[i?[1,0,-3]:[1,0,3],Q].map(c.project),color,4.7,i?[8,5]:[]);
    dot(ctx,...c.project(Q),7,color,p.paper,1.9);
  }
  box(ctx,505,37,206,62,p.grid,12);
  label(ctx,"z = 0",608,68,{size:29,color:p.ink});
}
exercise({decoration:false,lead:"Wir verfolgen die Spitze des Hinterleibs. Für die letzte geradlinig modellierte Flugphase gilt g(t) = (1 + t | 2t | 3 − t). Die Koordinaten sind in Metern, t ist die Zeit in Sekunden ab Beginn dieser Phase. Bei der ersten Berührung mit z = 0 endet das Modell.",
  steps:[
    {tag:"Spiegelung",title:"Zwei Punkte, eine Uhr",question:"Gib das Spiegelbild beim Start und nach einer Sekunde an. Welche Koordinaten bleiben bei der Spiegelung am See unverändert?",
      paper:"night",alt:"Eine Libelle über der Wasserfläche. Ihr Spiegelbild liegt auf demselben Lot in entgegengesetzter Höhe.",
      paint({ctx,p,m}){lake(ctx,p,m.after(-18));},
      fields:[tripleField("start","Spiegelpunkt bei t = 0",image.A,{wrong:"Am Start ist die Spitze einen Meter in x-Richtung und drei Meter über dem Wasser. Ändere das Vorzeichen der Höhe."}),
        tripleField("one","Spiegelpunkt bei t = 1",image.point(1),{wrong:"Setze dieselbe Sekunde in alle drei Terme ein. Die gespiegelte Höhe ist −(3 − 1)."}),
        choice("fixed","Unveränderte Koordinaten",{xy:"x und y",yz:"y und z",z:"nur z"},"xy",{wrong:"In welche Richtung zeigt das Lot auf die Wasserfläche?"})],
      hint:"Die Wasserfläche hat z = 0. Die Strecke von einem Punkt zu seinem Spiegelpunkt steht senkrecht auf dieser Fläche.",
      solution:"Die Spitze startet bei (1 | 0 | 3), ihr Bild bei (1 | 0 | −3). Nach einer Sekunde gehört zu (2 | 2 | 2) das Bild (2 | 2 | −2). Nur z wechselt das Vorzeichen."},
    {tag:"Flugbahn",title:"Die Spiegelung für alle Zeiten",question:"Gib die gespiegelte Bahn mit derselben Zeit t als drei lineare Terme an. Welcher Geschwindigkeitsvektor gehört dazu? Begründe, warum eine andere Geschwindigkeit auf derselben Geraden hier nicht genügt.",
      paper:"tide",alt:"Der Start und die Änderung pro Sekunde werden getrennt betrachtet.",
      paint({ctx,p,model}){
        arrayMath(ctx,p,["g(t) =",col([1,0,3]),"+ t",col([1,2,-1])],380,94,{height:147});
        if(model.done)arrayMath(ctx,p,["Bild =",col(float3(image.A)),"+ t",col(float3(image.u))],380,294,{height:147});
        else notation(ctx,p,"(x | y | z)  →  (x | y | −z)",380,295,{size:36});
      },
      fields:[timedPath("path","Bildbahn in t",image,{speed:"Gehe eine Sekunde vor. Die Höhe des Bildes nimmt um genau einen Meter zu, x um einen und y um zwei."}),
        tripleField("v","Geschwindigkeitsvektor in m/s",image.u,{wrong:"Ziehe den gespiegelten Start von der Position des Bilds nach einer Sekunde ab."}),
        choice("time","Warum ist die Uhr wichtig?",{place:"Jeder Weg auf der gleichen Geraden ist als Bildbahn richtig.",same:"Die Spiegelpunkte müssen in jedem Augenblick zu den damaligen Orten der Spitze gehören."},"same",{wrong:"Vergleiche bei t = 1. Läge ein doppelt so schnelles Bild noch genau unter der Spitze?"})],
      hint:"Klammere die gesamte dritte Koordinate ein, bevor du das Minus davor setzt. Vergleiche dann die drei Faktoren vor t.",
      solution:"Die Bildbahn ist (1 + t | 2t | t − 3). Ihre Änderung pro Sekunde ist (1 | 2 | 1) m/s. Nur mit diesem Start und dieser Änderung stimmen die Spiegelpunkte zu jeder Zeit."},
    {tag:"Tempo",title:"Wie schnell bewegt sich das Bild?",question:"Berechne den Betrag beider Geschwindigkeitsvektoren als exakten Wurzelterm. Welche Beobachtung erklärt den Vergleich?",
      paper:"meadow",alt:"Geschwindigkeit der Spitze (1 | 2 | −1), Geschwindigkeit des Bilds (1 | 2 | 1).",
      paint({ctx,p}){
        notation(ctx,p,[pow("|v|",2),"=",pow(1,2),"+",pow(2,2),"+",pow("(−1)",2)],380,120,{size:41});
        notation(ctx,p,[pow("|w|",2),"=",pow(1,2),"+",pow(2,2),"+",pow(1,2)],380,278,{size:41,ink:p.other});
      },
      fields:[radical("speed","Tempo der Spitze",1,Number(squared(g.u).n),{unit:"m/s",wrong:"Addiere 1, 4 und 1. Das ergibt erst das Quadrat des Tempos."}),
        radical("ref","Tempo des Bilds",1,6,{unit:"m/s",wrong:"Das Spiegeln ändert nur ein Vorzeichen vor dem Quadrieren."}),
        choice("reason","Vergleich",{sign:"Gleiches Tempo. Das Vorzeichen der z-Komponente verschwindet beim Quadrieren.",opposite:"Das Bild hat ein negatives Tempo.",twice:"Die Geschwindigkeit des Bilds ist doppelt so groß, weil sich beide Punkte nähern."},"sign",
          {wrong:"Unterscheide das Tempo jedes einzelnen Punkts von der Änderung ihres gegenseitigen Abstands."})],
      hint:"Die drei Komponenten der Geschwindigkeit sind senkrechte Anteile. Wende Pythagoras im Raum an.",
      solution:"In beiden Fällen ist das Längenquadrat 1 + 4 + 1 = 6. Spitze und Bild bewegen sich mit √6 m/s. Ihr gegenseitiger Abstand nimmt um 2 m pro Sekunde ab, weil sich nur ihre Höhen unterscheiden."},
    {tag:"Berührung",title:"Wann erreichen beide das Wasser?",question:"Bestimme den ersten Kontaktzeitpunkt und die gemeinsamen Koordinaten. Berechne zusätzlich den Abstand von Spitze und Bild eine halbe Sekunde davor.",
      widget:reveal({paper:"night",paint:flight,alt:"Die Flugspur und ihre Spiegelung laufen auf die Wasserfläche zu.",
        explain:"Die Ansicht dreht in die Seitenansicht. Die beiden Spuren treffen genau bei Höhe null zusammen."}),
      fields:[number("t","Kontaktzeit",String(hit.t),{unit:"s",wrong:"Setze die Höhe 3 − t gleich null."}),
        tripleField("p","Kontaktpunkt",hit.point,{wrong:"Setze die Kontaktzeit in 1 + t, 2t und 3 − t ein."}),
        number("gap","Abstand eine halbe Sekunde vorher",1,{unit:"m",wrong:"Die Spitze ist dann einen halben Meter über dem See. Ihr Gegenüber liegt ebenso tief darunter."})],
      hint:"Am Wasser stimmen die beiden Höhen überein. Vorher ist der Abstand das Doppelte der Höhe der Spitze.",
      solution:"3 − t = 0 führt zu t = 3 s. Beide Bahnen liefern (4 | 6 | 0). Bei t = 2,5 s sind die Höhen 0,5 m und −0,5 m. Der Abstand beträgt 1 m. Über den Flug nach dem Kontakt trifft dieses Modell keine Aussage."}
  ]});
