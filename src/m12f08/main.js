import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { signStrips } from "../../shared/math/tasks/sign-strips.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { between,boundaries } from "../../shared/math/models/between.js";
import { betweenPlot } from "../../shared/math/view/between.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { notation,pow,frac } from "../../shared/math/view/notation.js";
import { line,label,dot } from "../../shared/math/view/draw.js";

const f=schoolPolynomial("x"),g=schoolPolynomial("x^2"),axis=schoolPolynomial("0");
const simple=between(f,axis,-1,2,[0]),land=between(f,g,-1,2,[0,1]);
const grid=plane([-1,2],[-1,4],[91,41,580,251]);
const describe=({i})=>["−1 bis 0","0 bis 1","1 bis 2"][i];
function plan(ctx,p,data,show){
  coordinateWindow(ctx,p,grid,{dx:.5});
  betweenPlot(ctx,p,grid,f.value,data.g.value,boundaries(data),{select:q=>show(q),mark:false});
  for(const z of data.cuts){
    const t=z.number();
    line(ctx,[grid.point(t,f.value(t)),grid.point(t,data.g.value(t))],p.ink,1.9,[6,5]);
    dot(ctx,...grid.point(t,f.value(t)),6,p.glow,p.ink,2.4);
  }
  label(ctx,"f(x) = x",221,361,{color:p.mark,size:28});
  label(ctx,data===simple?"Achse y = 0":"g(x) = x²",519,361,{color:p.other,size:28});
}
const rows=land.parts.map(q=>[describe(q),
  number("net"+q.i,"Bilanz von "+describe(q),String(q.signed),{wrong:"Berechne H("+q.right+") − H("+q.left+") mit H(x) = x²/2 − x³/3. Das Vorzeichen muss zum markierten Streifen passen."}),
  number("size"+q.i,"Fläche von "+describe(q),String(q.area),{wrong:"In diesem Einzelstück kreuzen sich die Graphen im Inneren nicht. Nimm den Betrag des vorherigen Eintrags."})]);
exercise({decoration:false,lead:"Ein Uferplan zeigt die Gerade f(x) = x und die Parabel g(x) = x² von −1 bis 2. Die Zahlen auf beiden Achsen geben Meter an. Gesucht sind zwei unterschiedliche Flächen in diesem Fenster. Rechne exakt.",
  steps:[{tag:"Achse",title:"Vom Ufer zur Achse",
    question:"Betrachte zuerst den Bereich zwischen der Geraden und der x-Achse. An welcher inneren Stelle musst du teilen? Berechne die gesamte Fläche und die Bilanz als Integral von f.",
    paper:"linen",alt:"Links der Null liegt die Gerade unter der Achse, rechts darüber. Die Randwerte sind −1 und 2.",
    paint({ctx,p}){plan(ctx,p,simple,()=>true);},
    fields:[number("cut","Trennstelle x",0,{unit:"m",wrong:"Teile an der Nullstelle von f. Die Parabel wird hier noch nicht gebraucht."}),
      number("area","Flächeninhalt",String(simple.area),{unit:"m²",wrong:"Das linke Dreieck hat Grundseite 1 und Höhe 1. Das rechte hat Grundseite 2 und Höhe 2. Beide Flächen zählen positiv."}),
      number("net","Bilanz",String(simple.balance),{unit:"m²",wrong:"Beim Integral trägt das linke Dreieck negativ bei. Der rechte Beitrag bleibt positiv."})],
    hint:"Mit der Stammfunktion x²/2 sind die beiden orientierten Beiträge 0 − 1/2 und 2 − 0.",
    solution:"Teile bei x = 0. Die Dreiecksflächen sind 1/2 und 2. Für den Flächeninhalt zählen beide positiv, zusammen 5/2 m². Die Bilanz ist −1/2 + 2 = 3/2 m²."},
  {tag:"Vorzeichen",title:"Wo wechselt die obere Linie?",
    question:"Betrachte nun die beiden Kurven. Setze unter jedem offenen Teilintervall das Vorzeichen von f − g durch Antippen oder mit der Tastatur. Gib eine Stammfunktion H der Differenz mit H(0) = 0 an. Was rechtfertigt die Trennung?",
    ...signStrips({name:"f − g",labels:["−1","0","1","2"],signs:land.parts.map(q=>q.top),
      alt:"Die drei Abschnitte reichen von −1 bis 0, von 0 bis 1 und von 1 bis 2. Wähle jeweils Plus oder Minus für f minus g.",
      top({ctx,p}){
        notation(ctx,p,["f(x) − g(x) = x −",pow("x",2)],380,60,{size:41});
        label(ctx,"Einmal wählen für +, erneut für −",380,134,{size:25,color:p.other});
      },explain:["Setze x = −1/2 ein. Die Gerade ist negativ, die Parabel positiv.","Für x = 1/2 ist x größer als x².","Für x = 3/2 ist x² größer als x."]}),
    fields:[term("H","H(x)","x","x²/2-x³/3",{wrong:"Integriere x und −x² einzeln. Prüfe den Ableitungsterm und den Wert bei null."}),
      choice("why","Reichweite des Vorzeichentests",{one:"Ein einziger Testwert auf dem ganzen Bereich genügt bei jeder stetigen Funktion.",factor:"x(1 − x) hat nur bei 0 und 1 Nullstellen. Auf jedem offenen Stück bleiben beide Faktoren im Vorzeichen fest.",square:"Weil x² nie negativ ist, liegt die Parabel immer oben."},"factor",
        {wrong:"Vergleiche x und x² an drei Stellen. Was zeigt die Faktorisierung über weitere mögliche Wechsel?"})],
    hint:"Die Bilanz läuft immer in der Reihenfolge f − g. Prüfe nacheinander die Faktoren x und 1 − x.",
    solution:"x(1 − x) ist von −1 bis 0 negativ, von 0 bis 1 positiv und von 1 bis 2 negativ, jeweils im Inneren. Eine passende Stammfunktion ist H(x) = x²/2 − x³/3."},
  {tag:"Messblatt",title:"Drei Stücke getrennt auswerten",
    question:"Trage je Abschnitt zuerst das orientierte Integral von f − g ein und daneben den Flächeninhalt. Alle Werte sind in m². Schreibe Brüche etwa als 1/6.",
    ...ledger({caption:"Teilflächen in m²",columns:["von … bis","Bilanz","Fläche"],rows,
      visual:{paper:"meadow",height:235,alt:"Stammfunktion H(x) = x²/2 − x³/3. Jeweils H am rechten Rand minus H am linken Rand.",
        paint({ctx,p}){
          notation(ctx,p,["H(x) =",frac(pow("x",2),2),"−",frac(pow("x",3),3)],380,71,{size:41});
          notation(ctx,p,"H(rechts) − H(links)",380,180,{size:34,ink:p.other});
        }}}),fields:[],
    hint:"H(−1) = 5/6. Achte auf das negative Vorzeichen der dritten Potenz bei −1. H(0) = 0 und H(1) = 1/6.",
    solution:"Die vier Randwerte von H sind 5/6, 0, 1/6 und −2/3. Die Differenzen ergeben −5/6, +1/6 und −5/6. In der Flächenspalte stehen 5/6, 1/6 und 5/6."},
  {tag:"Gutachten",title:"Reicht der Betrag am Schluss?",
    question:"Ein Planer setzt für die zweite Fläche den Betrag der Gesamtbilanz an. Gib die Bilanz von f − g, die tatsächliche Fläche zwischen den Kurven und den fehlenden Flächenanteil in m² an. Begründe den Fehler.",
    ...sealed({paper:"tide",alt:"Gerade und Parabel begrenzen drei aneinanderstoßende Stücke.",
      explain:"Die äußeren Stücke tragen beide negativ bei. Das innere trägt positiv bei und hebt einen Teil davon auf.",
      paint({ctx,p,m,model}){plan(ctx,p,land,q=>model.open&&m.t>=q.i*.75);}}),
    fields:[number("net","Gesamtbilanz",String(land.balance),{unit:"m²",wrong:"Addiere die erste Spalte mit allen Vorzeichen."}),
      number("area","Gesuchte Fläche",String(land.area),{unit:"m²",wrong:"Addiere die drei positiven Flächeninhalte der zweiten Spalte."}),
      number("loss","Fehlende Fläche","1/3",{unit:"m²",wrong:"Vergleiche die richtige Fläche mit dem Betrag der Bilanz. Das mittlere Stück wurde verrechnet, statt hinzugezählt."}),
      choice("reason","Begründung",{small:"Das kleinste Stück darf man ignorieren.",cancel:"Das mittlere Stück zählt bei der Fläche positiv. Beim Betrag der Bilanz mindert es den Beitrag der äußeren Stücke.",always:"Bei jeder Parabel genügt der Betrag der Gesamtbilanz."},"cancel",
        {wrong:"Was geschieht mit der mittleren Fläche bei der Addition entgegengesetzter Beiträge?"})],
    hint:"Für die Bilanz entsteht −9/6, für die Fläche eine Summe mit drei positiven Zählern. Bilde erst danach die Differenz.",
    solution:"Die Bilanz ist −9/6 = −3/2 m². Der Planer berücksichtigt nur 3/2 m². Benötigt werden 11/6 m². Es fehlen 2/6 = 1/3 m², genau zweimal die mittlere Fläche. Bei Vorzeichenwechseln muss der Betrag vor der Addition auf jedes Teilintegral angewandt werden."}
  ]});
