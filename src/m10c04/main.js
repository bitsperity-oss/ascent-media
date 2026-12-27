import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { piSeries } from "../../shared/math/tasks/pi-family.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { wave } from "../../shared/math/models/wave.js";
import { plane } from "../../shared/math/models/plane.js";
import { waveWindow,wavePlot } from "../../shared/math/view/wave.js";
import { label,dot,line } from "../../shared/math/view/draw.js";

const pi=Math.PI,f=wave(3,2);
function graph(lo,hi,dx,caption,types){
  const g=plane([lo,hi],[-4,4],[73,68,617,242]);
  return ({ctx,p,model})=>{
    waveWindow(ctx,p,g,{dx,dy:2,size:21});
    wavePlot(ctx,p,g,f);
    label(ctx,caption,380,29,{color:p.ink,size:28,face:"Fraunces"});
    if(!model.done)return;
    for(const [a,step] of types){
      for(const x of f.points(lo,hi,a,step)){
        const q=g.point(x,f.value(x));
        line(ctx,[q,g.point(x,g.y0)],p.other,1.9,[6,6]);
        dot(ctx,...q,7,p.glow,p.ink,2.4);
      }
    }
  };
}
const peaks=[[f.high,pi],[f.low,pi]],zeros=[[0,pi/2]];
exercise({decoration:false,lead:"Wir untersuchen f(x) = 3 sin(2x) auf der ganzen Zahlengeraden. Schreibe π oder pi. Für wiederkehrende Stellen steht k für eine beliebige ganze Zahl, auch null oder negativ.",
 steps:[
 {tag:"Ein Umlauf",title:"Eine Welle im Fenster",question:"Betrachte das geschlossene Intervall von 0 bis π. Bestimme seine erste Nullstelle nach null, die x-Stellen von Hochpunkt und Tiefpunkt und den Abstand zwischen zwei benachbarten Hochpunkten der fortgesetzten Kurve.",
  paper:"linen",paint:graph(0,pi,pi/4,"Ein ganzer Umlauf",[...peaks,...zeros]),alt:"Der Graph von 3 sin(2x) auf dem Intervall von null bis π. Die Achse ist in Vierteln von π beschriftet.",
  fields:[piTerm("z","Erste Nullstelle nach 0","π/2",{wrong:"Für den nächsten Nulldurchgang muss 2x den Wert π erreichen."}),
    piTerm("h","x am Hochpunkt","π/4",{wrong:"Setze 2x = π/2. Teile beide Seiten durch zwei."}),
    piTerm("l","x am Tiefpunkt","3π/4",{wrong:"Der erste Tiefpunkt des gewöhnlichen Sinus liegt bei 3π/2. Hier steht innen 2x."}),
    piTerm("p","Abstand der Hochpunkte","π",{wrong:"Zwei benachbarte Hochpunkte unterscheiden sich im inneren Winkel um 2π."})],
  hint:"Der innere Winkel läuft doppelt so schnell wie x. Die Grundwelle durchläuft 0, π/2, π, 3π/2, 2π. Halbiere alle fünf Winkel.",
  solution:"Die Nullstellen im Fenster sind 0, π/2 und π. Dazwischen liegen der Hochpunkt (π/4 | 3) und der Tiefpunkt (3π/4 | −3). Zwei benachbarte Hochpunkte sind π voneinander entfernt."},
 {tag:"Alle Stellen",title:"Ein Term pro Menge",question:"Beschreibe jeweils alle x-Werte mit einem Term in k. Beispiel für die Menge der geraden Vielfachen von π wäre 2*k*pi. Gib auch die Höhen der Extrempunkte an. Die Reihenfolge deiner Zählung ist frei.",
  paper:"tide",paint:graph(-pi,2*pi,pi/2,"Links und rechts geht es weiter",[...peaks,...zeros]),alt:"Dasselbe Muster reicht über den linken und den rechten Rand hinaus.",
  fields:[piSeries("z","Alle Nullstellen","kπ/2",{spacing:"Null ist der Sinus bei jedem Vielfachen von π. Für 2x = kπ reicht schon eine halbe Periode von x zum nächsten Nulldurchgang.",origin:"Dein Startwert muss selbst eine Nullstelle sein. Probiere den Ursprung."}),
   piSeries("h","Alle Hochpunktstellen","π/4+kπ",{spacing:"Von Hochpunkt zu Hochpunkt vergeht eine ganze Periode.",origin:"Dein Startpunkt muss die Höhe 3 haben. Prüfe mit 2x = π/2."}),
   number("max","Höhe der Hochpunkte",3,{wrong:"Multipliziere den größtmöglichen Sinuswert mit 3."}),
   piSeries("l","Alle Tiefpunktstellen","3π/4+kπ",{spacing:"Der Abstand zweier benachbarter Tiefpunkte ist genauso groß wie der zweier Hochpunkte.",origin:"Suche einen Startwinkel mit sin(2x) = −1."}),
   number("min","Höhe der Tiefpunkte",-3,{wrong:"Der kleinste Wert des Sinus ist −1. Der äußere Faktor ist 3."})],
  hint:"Nimm für jede Menge eine passende Stelle als Start und addiere k mal den richtigen Abstand. Bei den Nullstellen ist der Abstand nur halb so groß wie bei den Hochpunkten.",
  solution:"Für jedes ganze k gilt x = kπ/2 an den Nullstellen. Die Hochpunkte haben Koordinaten (π/4 + kπ | 3), die Tiefpunkte (3π/4 + kπ | −3). Setzt du beispielsweise für die Tiefpunkte bei −π/4 an, erhältst du dieselbe Menge."},
 {tag:"Vor dem Start",title:"Was fehlt bei k ≥ 0?",question:"Bestimme den letzten Hochpunkt und den letzten Tiefpunkt strikt links von x = 0. Warum ist es wichtig, auch negative ganze Zahlen für k zuzulassen?",
  paper:"meadow",paint:graph(-pi,0,pi/4,"Ein Blick zurück",peaks),alt:"Ein Ausschnitt von minus π bis null.",
  fields:[piTerm("h","x des letzten Hochpunkts vor 0","-3π/4",{wrong:"Gehe vom ersten positiven Hochpunkt π weit nach links."}),
    piTerm("l","x des letzten Tiefpunkts vor 0","-π/4",{wrong:"Ziehe eine ganze Periode von 3π/4 ab."}),
    choice("why","Vollständigkeit",{all:"Mit ganzen k kann ich von jeder Startstelle aus beliebig viele Perioden nach links und rechts gehen.",rare:"Für negative x wechselt die Periode ihr Vorzeichen und die Regel gilt nicht mehr.",even:"Es reicht, in allen Formeln nur gerade k einzusetzen."},"all",{wrong:"Die Kurve wiederholt sich in beiden Richtungen. Gerade k würden jede zweite passende Stelle überspringen."})],
  hint:"Nimm die positiven Startstellen aus dem ersten Fenster und gehe eine Periode zurück.",
  solution:"π/4 − π = −3π/4 führt zum Hochpunkt und 3π/4 − π = −π/4 zum Tiefpunkt. Der Faktor k muss alle ganzen Zahlen durchlaufen, weil das Muster nach beiden Seiten unbeschränkt fortgesetzt ist."}
 ]});
