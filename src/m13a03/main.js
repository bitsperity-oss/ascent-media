import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { crossLines } from "../../shared/math/tasks/cross-lines.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { plane } from "../../shared/math/models/plane.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { hyperbola,guides } from "../../shared/math/view/reciprocal.js";
import { notation,frac } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { dot,line,label } from "../../shared/math/view/draw.js";

const g=plane([-6,6],[-4,8],[66,83,560,270]),f=reciprocal(-6,-1,2);
const sketch=crossLines({grid:g,paper:"linen",axes:{dx:1,dy:2},
  alt:"Setze am oberen Rand die senkrechte und am rechten Rand die waagerechte Asymptote. Nach der Prüfung erscheinen die beiden Äste.",
  x:{key:"h",label:"Senkrechte",min:-6,max:6,start:1},y:{key:"v",label:"Waagerechte",min:-4,max:8,start:4},
  overlay({ctx,p,model}){
    if(model.done){
      hyperbola(ctx,p,g,f);
      dot(ctx,...g.point(2,0),7.5,p.glow,p.ink,2.4);
    }
  }});
const full=plane([-6,6],[-4,8],[80,55,602,276]);
function compare({ctx,p,model,m}){
  if(!model.open){
    mathLines(ctx,p,m,[[0,["f(x) =",frac("2x − 4","x + 1")]], [0,["g(x) =",frac("2x + 2","x + 1")]]],{size:54});
    return;
  }
  coordinateWindow(ctx,p,full,{dy:2});
  guides(ctx,p,full,-1,2,{color:p.ink});
  hyperbola(ctx,p,full,f,{left:m.range(0,1.3),right:m.range(0,1.3)});
  const k=m.range(1.3,2.2);
  if(k>0){
    line(ctx,[full.point(-6,2),full.point(-6+12*k,2)],p.mark,4.6);
    if(k>=5/12)dot(ctx,...full.point(-1,2),10,p.paper,p.mark,4);
  }
  label(ctx,"f",164,134,{color:p.other,size:31});
  if(k)label(ctx,"g",591,165,{color:p.mark,size:31});
}
exercise({decoration:false,lead:"„Der Zähler und der Nenner sind beide linear. Beim Teilen bleibt nur das Verhältnis der Leitkoeffizienten.“ Untersuche diese Behauptung für f(x) = (2x − 4)/(x + 1).",
  steps:[{tag:"Festlegen",title:"Wohin laufen die Äste?",
    question:"Setze die beiden Asymptoten mit den Griffen. Ergänze die Nullstelle und begründe, was beim Teilen übrig bleibt. Erst deine Lösung legt den Verlauf frei.",
    widget:sketch,validate:({h=1,v=4})=>h!==-1?"Wo verschwindet der Nenner, während der Zähler von null verschieden bleibt?":v!==2?"Was erhältst du für sehr große Beträge von x?":null,
    fields:[number("zero","Nullstelle x",2,{wrong:"Löse 2x − 4 = 0. Der Nenner muss an dieser Stelle von null verschieden sein."}),
      number("r","Rest r in 2x − 4 = 2(x+1) + r",-6,{wrong:"Beim Ausmultiplizieren entstehen 2x und +2. Wie kommst du auf −4?"}),
      choice("claim","Folgerung",{fixed:"Die ganze Funktion ist konstant 2.",pole:"Der Restbruch bleibt. An der Nennernullstelle entsteht ein Pol.",hole:"Die Zählernullstelle ist zugleich eine Lücke."},"pole",
        {wrong:"Teile auch den Rest durch den Nenner. Wann wird dieser Quotient besonders groß?"})],
    hint:"Schreibe den Zähler mit einem Vielfachen von x + 1 und einer festen Zahl. Prüfe getrennt Zählernullstelle und Nennernullstelle.",
    solution:"Der Rest ist −6. Damit ist f(x) = 2 − 6/(x+1) für x ≠ −1. Bei x = 2 ist der Zähler null und der Nenner 3. Bei x = −1 steht oben −6. Der Betrag wächst dort unbegrenzt. Für |x| → ∞ strebt der Restbruch gegen null. Die Asymptoten sind x = −1 und y = 2."},
  {tag:"Annähern",title:"Ein Hundertstel vor und hinter dem Pol",
    question:"Berechne f(−1,01) und f(−0,99). Welches einseitige Grenzverhalten folgt aus den Vorzeichen des Restbruchs? Erreicht f irgendwo den Wert 2?",
    ...sealed({alt:"Für einen kleinen positiven Abstand d sind die Nenner links und rechts von minus eins gleich minus d und plus d.",
      explain:"Die Werte am Abstand ein Hundertstel sind 602 auf der linken Seite und minus 598 auf der rechten Seite.",
      paint({ctx,p,m,model}){
        mathLines(ctx,p,m,[[0,["f(−1 − d)","= 2 −",frac(6,"−d")],"d > 0"],
          [0,["f(−1 + d)","= 2 −",frac(6,"d")],"d > 0"],
          [model.open ? .25 : 4,["d = 0,01","→","602","und","−598"]]],{size:40});
      }}),
    fields:[number("l","f(−1,01)",602,{wrong:"Hier ist der Nenner −0,01. Ziehe einen negativen Quotienten ab."}),
      number("r","f(−0,99)",-598,{wrong:"Die Zwei bleibt als Summand erhalten. Der Nenner des Restbruchs ist positiv."}),
      choice("lim","Annäherung an −1",{fall:"Links −∞, rechts +∞",rise:"Links +∞, rechts −∞",flat:"Beide Male 2"},"rise",
        {wrong:"Für d > 0 sind die beiden Zusatzterme +6/d und −6/d. Ihr Betrag wächst ohne Grenze."}),
      choice("two","Wert 2 erreichbar?",{yes:"Ja, zum Beispiel bei x = 2.",never:"Nein. Der Restbruch hat einen konstanten Zähler ungleich null.",rule:"Nein, weil kein Graph eine waagerechte Asymptote schneiden darf."},"never",
        {wrong:"Eine waagerechte Asymptote beschreibt nur das Verhalten im Unendlichen. Löse für diese Funktion f(x) = 2."})],
    hint:"Benutze 2 − 6/(x + 1). Links steht ein kleiner negativer Nenner, rechts ein kleiner positiver. Der Zähler 6 wird nie null.",
    solution:"Links gilt 2 + 6/d, rechts 2 − 6/d. Für d = 0,01 sind das 602 und −598. Für d gegen null von oben geht der linke Term gegen +∞ und der rechte gegen −∞. Ein Wert 2 ist ausgeschlossen, weil 6/(x+1) niemals null ist."},
  {tag:"Gegenfall",title:"Derselbe Nenner, anderer Zähler",
    question:"Nur das letzte Glied im Zähler ändert sich. Für g(x) = (2x + 2)/(x + 1) soll bei x = −1 wieder ein Pol liegen. Entscheide vor dem Aufdecken. Durch welche Ergänzung könnte man g stetig fortsetzen?",
    ...sealed({paint:compare,duration:2.4,paper:"meadow",alt:"Vergleiche die Brüche (2x−4)/(x+1) und (2x+2)/(x+1).",
      explain:"Die ursprüngliche Hyperbel bleibt blau. Bei der konstanten Funktion g zeigt ein offener Kreis die entfernte Stelle bei (−1 | 2)."}),
    fields:[choice("case","Bei x = −1 …",{pole:"liegt ein Pol, denn der Nenner ist null.",filled:"ist g schon gleich 2, weil man kürzen kann.",hole:"ist g nicht definiert. Der Grenzwert ist endlich."},"hole",
        {wrong:"Kürzen ist an der verbotenen Stelle selbst nicht erlaubt. Was bleibt an allen anderen Stellen?"}),
      number("fill","Wert der Ergänzung",2,{wrong:"Klammere im Zähler die Zwei aus und kürze für x ≠ −1."}),
      number("count","Anzahl der Nullstellen von g",0,{wrong:"An der einzigen Zählernullstelle ist der Quotient nicht definiert."})],
    hint:"2x + 2 = 2(x+1). Kürze den gemeinsamen Faktor nur für x ≠ −1 und halte die ursprüngliche Definitionsmenge fest.",
    solution:"Für alle x ≠ −1 ist g(x) = 2, es gibt keine Nullstelle. An −1 liegt eine behebbare Lücke mit Grenzwert 2. Die Ergänzung durch 2 liefert die konstante Funktion auf ganz ℝ. Bei f gibt es dagegen keinen gemeinsamen Faktor."}]});
