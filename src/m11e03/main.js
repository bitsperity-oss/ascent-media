import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,term } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { point,coordinates } from "../../shared/math/tasks/coordinates.js";
import { signStrips } from "../../shared/math/tasks/sign-strips.js";
import { extremes } from "../../shared/math/models/sign-chart.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { plane } from "../../shared/math/models/plane.js";
import { curve } from "../../shared/math/view/plot.js";
import { dot,line,label } from "../../shared/math/view/draw.js";
import { notation } from "../../shared/math/view/notation.js";

const f=schoolPolynomial("x³-3x"),report=extremes(f,[-1,1],-3,3);
const local=plane([-2,2],[-3,3],[68,53,623,291]),all=plane([-3,3],[-21,21],[70,48,616,295]);
const points=report.entries.map(({x,y})=>[x.number(),y.number()]);
const [L,H,T,R]=points;
function plot(grid,targets,dy,known=[]){
  return coordinates({grid,targets,axes:{dx:1,dy,yTitle:"f(x)",size:21},alt:"Graph von x hoch drei minus drei x. Wähle einen Punktnamen und tippe ins Koordinatensystem oder schreibe das Paar in sein Feld.",
    paper:dy===1?"tide":"linen",underlay({ctx,p}){
      curve(ctx,grid,f.value,p.other,{width:5});
      for(const q of known){
        dot(ctx,...grid.point(...q),6,p.paper,p.ink,2.7);
      }
    }});
}
const inside=[{id:"high",name:"H",offset:[0,-29]},{id:"low",name:"T",offset:[0,31]}];
const ends=[{id:"left",name:"L",offset:[28,-8]},{id:"right",name:"R",offset:[-28,8]}];
const zero=report.chart.roots.map(r=>String(r.x));
exercise({decoration:false,
  lead:"Untersuche f(x) = x³ − 3x auf [−3, 3]. Ein lokales Extremum hält dem Vergleich in einer Umgebung stand. Ein globales Extremum muss den Vergleich mit allen Stellen des Intervalls bestehen.",
  steps:[
    {tag:"Kandidaten",title:"Welche Stellen kommen innen infrage?",question:"Bestimme f′, löse f′(x) = 0 und trenne mehrere Lösungen durch ein Semikolon. Begründe, warum eine differenzierbare Funktion an einem inneren Hochpunkt eine waagerechte Tangente hat.",
      paper:"linen",alt:"Am inneren Hochpunkt liegt kein naher Funktionswert höher. Der Schritt kann nach links oder rechts gehen.",
      paint({ctx,p}){
        const g=plane([-1.9,-.1],[0,2.5],[65,75,620,237]);
        const P=g.point(...H);
        curve(ctx,g,f.value,p.mark,{width:5});
        line(ctx,[[59,P[1]],[693,P[1]]],p.ink,2,[7,6]);
        for(const x of [-1.6,-.4]){
          const Q=g.point(x,f.value(x));
          line(ctx,[P,Q],p.other,3.8);dot(ctx,...Q,7,p.glow,p.ink,2);
          label(ctx,x< -1?"h < 0":"h > 0",Q[0]+(x< -1?38:-36),Q[1]+35,{size:26,color:p.other});
        }
        dot(ctx,...P,8,p.mark,p.ink,2.4);
        label(ctx,"Δf ≤ 0",P[0],P[1]-48,{size:36,color:p.ink});
        label(ctx,"Ein innerer Hochpunkt",380,358,{size:28,color:p.ink});
      },
      fields:[term("d","f′(x)","x","3x²-3",{wrong:"Beim Ableiten wird aus x³ die dreifache zweite Potenz und aus −3x eine Konstante."}),
        solutionSet("zero","Nullstellen der Ableitung",zero,{domain:"R",wrong:"Teile durch drei. Welche beiden Zahlen haben das Quadrat eins?"}),
        choice("necessary","Warum f′ = 0 am inneren Hochpunkt?",{value:"Jeder Hochpunkt hat den Wert null.",left:"Die Quotienten sind links ≥ 0 und rechts ≤ 0. Der gemeinsame Grenzwert kann nur null sein.",all:"Beide Quotienten müssen bei jedem noch so kleinen Schritt genau null sein."},"left",{wrong:"Im Zähler ist die Änderung höchstens null. Welches Vorzeichen hat der Nenner links und welches rechts?"})],
      hint:"Die Schrittweite links ist negativ. Am inneren Hochpunkt kann der Zähler auf keiner Seite positiv werden. Erst im Grenzwert müssen beide Seiten übereinstimmen.",
      solution:"f′(x) = 3x² − 3 = 3(x − 1)(x + 1). Die einzigen Kandidaten im Inneren sind −1 und 1. Am inneren Hochpunkt erzwingen die einseitigen Vorzeichen der Quotienten den Grenzwert null. Beim Tiefpunkt vertauschen sich die Vorzeichen. Allein f′ = 0 genügt noch nicht."},
    {tag:"Vorzeichen",title:"Wo wechselt die Richtung?",question:"Tippe auf jedes Feld, bis das Vorzeichen von f′ im betreffenden offenen Teilintervall stimmt. Beim erneuten Tippen wechselt es. Welche Stelle ist ein Hochpunkt?",
      ...signStrips({name:"f′",labels:["−3","−1","1","3"],signs:[-2,0,2].map(report.chart.at),paper:"meadow",
        alt:"Vorzeichentabelle für f′(x) = 3(x − 1)(x + 1). Die Nullstellen −1 und 1 teilen das Intervall.",
        top({ctx,p}){
          notation(ctx,p,"f′(x) = 3(x − 1)(x + 1)",380,60,{size:43,width:680});
          label(ctx,"Vorzeichen der Steigung",380,132,{size:29,color:p.mark});
        },explain:["Beide Faktoren x − 1 und x + 1 sind negativ.","Teste x = 0. Die beiden Faktoren haben verschiedene Vorzeichen.","Beide Faktoren sind positiv."]}),
      fields:[choice("top","Hochpunktstelle im Inneren",{one:"1",minus:"−1",both:"Beide Stellen"},"minus",{wrong:"Suche den Wechsel von positiver zu negativer Steigung."})],
      hint:"Wähle die Teststellen −2, 0 und 2. Die stetige Ableitung könnte ihr Vorzeichen innerhalb eines Teilintervalls nur über eine weitere Nullstelle wechseln.",
      solution:"Es gilt +, −, +. Links von −1 steigt der Graph, bis 1 fällt er und danach steigt er wieder. Bei −1 liegt also ein Hochpunkt, bei 1 ein Tiefpunkt. Mit der Stetigkeit von f erreichen die Abschnitte ihre gemeinsamen Endpunkte."},
    {tag:"Innen",title:"Trage die lokalen Extrempunkte ein",question:"Hier ist nur der mittlere Ausschnitt des Graphen zu sehen. Markiere den inneren Hochpunkt H und Tiefpunkt T. Du kannst einen Namen wählen und in die Zeichnung tippen oder das Paar als x | y eingeben.",
      widget:plot(local,inside,1),
      fields:[point("high","Hochpunkt H",H,{wrong:"Setze x = −1 in die ursprüngliche Funktion ein. Achte auf das Minus vor 3x."}),
        point("low","Tiefpunkt T",T,{wrong:"Die x-Koordinate ist 1. Die Höhe kommt aus f, nicht aus f′."})],
      hint:"Berechne f(−1) und f(1) getrennt. Der Graph ist punktsymmetrisch zum Ursprung.",
      solution:"H ist (−1 | 2), T ist (1 | −2). Beide Punkte sind nur mit ihren Nachbarn verglichen. Noch fehlen die äußersten Stücke."},
    {tag:"Gesamtblick",title:"Öffne das ganze Intervall",question:"Die senkrechte Skala hat sich geändert. Trage den linken Randpunkt L und den rechten Randpunkt R ein. Wo liegen das globale Minimum und Maximum auf [−3, 3]?",
      widget:plot(all,ends,6,[H,T]),
      fields:[point("left","Linker Rand L",L,{wrong:"Bei −3 ist die dritte Potenz −27. Hinzu kommt −3·(−3)."}),
        point("right","Rechter Rand R",R,{wrong:"Setze 3 im Ausgangsterm ein. Ziehe von 27 noch 9 ab."}),
        choice("winners","Globale Extrema",{a:"Minimum T, Maximum H",b:"Minimum L, Maximum R",c:"Minimum T, Maximum R"},"b",{wrong:"Vergleiche die y-Koordinaten aller vier Kandidaten. Das Intervall enthält beide Enden."})],
      hint:"Hier ist f ein Polynom und damit stetig. Auf einem abgeschlossenen, begrenzten Intervall nimmt es Minimum und Maximum an. Ein Extremum kann am Rand liegen, auch wenn dort die Steigung nicht null ist.",
      solution:"Die vier Höhen in x-Reihenfolge sind −18, 2, −2 und 18. Das globale Minimum ist −18 bei −3, das Maximum 18 bei 3. An beiden Rändern ist f′ = 24. Dort fehlt innerhalb des Intervalls jeweils eine Seite für das Argument mit den Quotienten. Auf dem offenen Intervall (−3, 3) gäbe es hier weder ein globales Minimum noch ein globales Maximum."}
  ]});
