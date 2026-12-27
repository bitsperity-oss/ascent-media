import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term,writing } from "../../shared/math/tasks/answer.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { preimageLine } from "../../shared/math/tasks/preimage-line.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { planarColumns } from "../../shared/math/models/vector-map.js";
import { pressedFern } from "../../shared/math/scenes/pressed-fern.js";
import { fibrePair } from "../../shared/math/view/fibre-pair.js";
import { mix } from "../../shared/math/core/numbers.js";
import { fieldGlass } from "../../shared/math/view/field-glass.js";
import { curve } from "../../shared/math/view/plot.js";
import { dot,line,group,label } from "../../shared/math/view/draw.js";

const fern=pressedFern();
const T=planarColumns([1,2],[2,4]),R=planarColumns([1,2],[2,3]);
const chart=fibrePair(T,{right:7,output:["u","v"]});
const goals=[[3,6],[3,5]];
function reach(i){
  return reveal({paper:i?"clay":"tide",alt:"Links die Eingabeebene, rechts das Ziel "+(i?"B bei (3 | 5).":"A bei (3 | 6)."),
    explain:i?"B liegt unter der Geraden v = 2u. Es gibt kein Urbild.":"Eine ganze schräge Gerade in der Eingabeebene wird auf A abgebildet.",
    paint({ctx,p,m,model}){
      chart.draw(ctx,p,{goal:goals[i],caption:i?"B":"A",offset:i?[22,5]:[29,4],show:model.show?m.range(.1,1.2):0,t:m.range(1.3,2.9),mark:!i});
      if(i&&model.show)group(ctx,{opacity:m.range(1.2,2.3)},()=>{
        line(ctx,[chart.target.at(goals[1]),[660,204]],p.ink,1.9,[6,5]);
        fieldGlass(ctx,[3,5.5],82,g=>{
          curve(ctx,g,u=>2*u,p.other,{width:4});
          line(ctx,[g.point(3,5),g.point(3,6)],p.ink,2.6,[5,4]);
          for(const [j,q] of goals.entries()){
            const [x,y]=g.point(...q);
            dot(ctx,x,y,6.8,j?p.mark:p.other,p.paper,2);
            label(ctx,j?"B":"A",x+(j?22:-22),y,{size:23,color:p.ink});
          }
        },{x:655,y:285,r:77,cross:false,measure:false});
      });
    }});
}
exercise({decoration:false,lead:"Zwei Antriebe bewegen einen Stift. Jeder reelle Befehl (x | y) ist möglich. Der Stift landet bei (u | v) = T(x, y) = (x + 2y | 2x + 4y).",
  steps:[
    {tag:"Diagnose",title:"Der Farn wird zum Strich",question:"Die Spitze hat im Original die Koordinaten (2 | 1). Finde ihre gedruckte Position. Leite eine Gleichung für alle erreichbaren Punkte her und begründe beide Richtungen.",
      widget:reveal({paper:"night",duration:3.4,alt:"Ein gepresster Farn im Koordinatengitter. Sein Stiel beginnt im Ursprung.",
        explain:"Der Abdruck wird zu einer Strecke. Beide Antriebe zeigen in dieselbe Richtung, der zweite reicht doppelt so weit.",
        paint({ctx,m,model}){
          const k=model.show?m.range(.1,3.2):0;
          fern(ctx,T.frame(k),{unit:mix(86,35,k),name:"Farnstudie",image:k===1?"Abdruck":k===0?"Vorlage":""});
        }}),
      fields:[point("tip","Gedruckte Spitze",T.apply([2,1]),{wrong:"Berechne die beiden Koordinaten einzeln mit x = 2 und y = 1."}),
        term("rule","v als Term in u","u","2u",{wrong:"Faktoriere 2x + 4y so, dass x + 2y sichtbar wird."}),
        choice("both","Warum ist das die ganze Bildmenge?",{trace:"Der gedruckte Farn ist ein Strich. Seine Länge beweist die ganze Gerade.",
          onto:"Jeder Befehl erfüllt die Bildgleichung. Umgekehrt trifft (u | 0) für jedes reelle u den Punkt (u | 2u).",
          off:"Beide Antriebe haben zwei Komponenten. Zusammen decken sie daher die Ebene ab."},"onto",
          {wrong:"Eine notwendige Gleichung könnte zu viele Ziele übrig lassen. Gib für jeden Punkt darauf einen passenden Befehl an."})],
      hint:"Die zweite Koordinate ist ein Vielfaches der ersten. Betrachte auch Befehle mit y = 0.",
      solution:"Die Spitze landet bei (4 | 8). Es gilt stets v = 2(x+2y) = 2u. Umgekehrt erzeugt (u | 0) jedes (u | 2u). Der einzelne Farn bedeckt dabei nur einen Ausschnitt der Bildgeraden."},
    {tag:"Alle Befehle",title:"Eine Marke auf dem Papier",question:"Gesucht ist A = (3 | 6). Gib alle Befehle als zwei lineare Terme in einem Parameter t ∈ ℝ an. Verwende | zwischen den Termen. Erkläre, warum keine Eingabe fehlt.",
      widget:reach(0),
      fields:[preimageLine("path","Alle Befehle für A",T,goals[0]),
        choice("why","Vollständigkeit",{two:"Zwei Treffer genügen, weil damit alle anderen Eingaben ausgeschlossen sind.",
          free:"Die zweite Gleichung ist das Doppelte der ersten. Jedes y erzwingt genau ein x = 3 − 2y. Die ganze Lösungsgerade ist damit festgelegt.",
          rank:"Eine Gleichung fällt weg. Die andere setzt deshalb beide Variablen frei."},"free",
          {wrong:"Halte y kurz fest. Wie viele Möglichkeiten bleiben dann für x?"})],
      hint:"Wähle die zweite Koordinate frei und löse x + 2y = 3 auf. Prüfe, wie sich beide Gleichungen bei einer Bewegung im Kern ändern.",
      solution:"T(x, y) = (3 | 6) ist äquivalent zu x + 2y = 3. Also (x | y) = (3 − 2t | t) für t ∈ ℝ. Einsetzen liefert für jedes t das Ziel. Umgekehrt passt zu jeder Lösung t = y. Eine andere Startstelle oder eine andere Schrittweite ungleich null auf derselben Geraden ist gleichwertig."},
    {tag:"Unmöglich",title:"Einen Schritt tiefer",question:"Die zweite Marke ist B = (3 | 5). Ziehe im Gleichungssystem das Doppelte der ersten Zeile von der zweiten ab. Was bleibt? Beurteile die Idee, den ersten Antrieb genauer einzustellen.",
      widget:reach(1),fields:[number("left","Koeffizient von y nach dem Abziehen",0,{wrong:"Rechne 4 − 2 · 2."}),
        number("right","Rechte Seite danach",-1,{wrong:"Die Reihenfolge lautet II − 2 · I. Rechne auch rechts in dieser Reihenfolge."}),
        choice("possible","Urteil",{yes:"Feinere Schritte reichen aus.",none:"Die Zeile bedeutet 0 = −1. Kein reeller Befehl erreicht B.",same:"Die Zeile kann entfallen. Sie enthält keine Unbekannte mehr."},"none",
          {wrong:"Eine Zeile ohne Variablen kann entweder immer gelten oder unmöglich sein. Vergleiche ihre beiden Seiten."})],
      hint:"Die Marken haben dasselbe u. Kann sich v ändern, solange u fest bleibt?",
      solution:"Die Zeile 0x + 0y = 5 − 6 führt auf den Widerspruch 0 = −1. Für u = 3 wäre immer v = 6. Noch feinere Antriebsschritte ändern diese Bindung nicht."},
    {tag:"Reparatur",title:"Ein Zahnrad tauschen",question:"Die Werkstatt ändert nur den zweiten Antrieb. Jetzt gilt R(x, y) = (x + 2y | 2x + 3y). Bestimme den Befehl für B = (3 | 5). Begründe, ob nun jeder Punkt der Ebene eindeutig erreichbar ist. Was bedeutet das für den Farn?",
      widget:reveal({paper:"night",alt:"Die alte Steuerung lässt den Farn zu einem Strich zusammenfallen.",
        explain:"Nach der Veränderung spannen die Antriebe wieder eine Ebene auf. Der Abdruck ist schmal und spiegelverkehrt, hat aber eine Fläche.",
        paint({ctx,m,model}){const k=model.show?m.range(.1,2.9):0;
          if(!model.show)fern(ctx,T.frame(),{unit:35,name:"Alter Antrieb"});
          else {
            const frame={first:[1,2],second:[2,4-k],apply:([x,y])=>[x+2*y,2*x+(4-k)*y]};
            fern(ctx,frame,{unit:35,name:k===1?"Nach der Reparatur":"Antrieb",image:k===1?"Spitze (4 | 7)":""});
          }
        }}),
      fields:[point("reach","Befehl für B",R.coordinates(goals[1]),{wrong:"Ziehe wieder zweimal die erste Gleichung von der zweiten ab. Jetzt bleibt links −y."}),
        number("det","Determinante von R",R.det,{wrong:"Multipliziere auf den beiden Diagonalen und subtrahiere in der Reihenfolge Hauptdiagonale minus Nebendiagonale."}),
        writing("advice","Deine Begründung an die Werkstatt")],
      hint:"Verbinde die Determinante mit der Unabhängigkeit der Spalten. Was sagt ein einzelner erfolgreicher Druck über andere Punkte aus?",
      solution:"Für B ergeben −y = −1 und x + 2y = 3 den Befehl (1 | 1). Die Probe liefert (3 | 5). Wegen det R = 3 − 4 = −1 bilden die beiden Antriebe eine Basis der Ebene. Jeder Punkt hat genau einen Befehl. Die Farnfläche bleibt vom Betrag her gleich groß, die Orientierung kehrt sich um. Der Abdruck kann stark verzerrt sein.",
      criteria:["Ich prüfe den Befehl an beiden Koordinaten.","Ich begründe für alle Ziele, warum die neue Steuerung umkehrbar ist.","Ich erkläre, warum das Bild des Farns wieder eine Fläche hat, aber nicht unbedingt dieselbe Form."]}
  ],ending:"Eine leere Lösungsmenge, eine Gerade und ein einzelner Punkt beschreiben hier drei verschiedene Möglichkeiten des Steuerns."});
