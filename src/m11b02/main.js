import { sequence } from "../../shared/math/stage/sequence.js";
import { seam,approachPair } from "../../shared/math/models/seam.js";
import { seamGraph,sideMarkers } from "../../shared/math/view/seam.js";
import { plane } from "../../shared/math/models/plane.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { hyperbola } from "../../shared/math/view/reciprocal.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { sub,frac } from "../../shared/math/view/notation.js";
import { book } from "../../shared/math/view/book.js";
import { decimal } from "../../shared/math/view/plot.js";
import { box,line,label } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { boardwalk } from "../../shared/math/scenes/boardwalk.js";

const g=plane([-4,4],[-3,3],[76,43,608,260]);
const pier=boardwalk(g),lineRule=x=>1+x/2;
const gap=at=>seam(0,{left:lineRule,right:lineRule,at});
const jump=at=>seam(0,{left:x=>-1,right:x=>1,at});
const f=reciprocal(1),pole=seam(0,{left:f.at,right:f.at,minus:-Infinity,plus:Infinity});
const text=(ctx,p,t)=>label(ctx,t,380,368,{color:p.ink,size:28,max:695});
function lake({ctx,m}){pier(ctx,0,{time:m.reduced?0:m.t,offset:194*(1-m.range(0,7))});}
function nearby({ctx,p,m}){
  const d=Math.round(100*m.at(track([0,3],[6,1],[9,1],[15,.5],[18,.5],[23,.2])))/100;
  coordinateWindow(ctx,p,g,{dx:1});
  seamGraph(ctx,p,g,gap(),{distance:d});
  text(ctx,p,approachPair(gap(),d).map(([x,y])=>decimal(x,2)+"  ↦  "+decimal(y,3)).join("         "));
}
function accuracy({ctx,p,m}){
  const e=Math.round(100-75*m.range(18,23))/100,d=2*e;
  const x=g.x(-d),y=g.y(1+e);
  box(ctx,g.x(-4),y,608,2*e*g.sy,p.other+"31");
  for(const s of [-1,1])line(ctx,[g.point(-4,1+s*e),g.point(4,1+s*e)],p.other,2.1,[7,6]);
  if(m.t>6){
    box(ctx,x,g.y(3),2*d*g.sx,260,p.mark+"1f");
    for(const s of [-1,1])line(ctx,[g.point(s*d,-3),g.point(s*d,3)],p.mark,2.5,[6,6]);
  }
  coordinateWindow(ctx,p,g);seamGraph(ctx,p,g,gap());
  text(ctx,p,"ε = "+decimal(e)+(m.t>6?"     ·     0 < |x| < "+decimal(d)+"    ⇒    |f(x) − 1| < "+decimal(e):"     ·     Abstand zur Höhe 1"));
}
function stitch(isJump){
  return ({ctx,p,index,m})=>{
    const a=isJump?[undefined,0,1,-1][index]:[undefined,-1,1,1][index];
    const f=isJump?jump(a):gap(a);
    coordinateWindow(ctx,p,g);
    seamGraph(ctx,p,g,f,{distance:index===0?2.45-2.22*m.range(0,7):null});
    text(ctx,p,a===undefined?"f(0) fehlt":"f(0) = "+decimal(a)+(f.continuous?"     ·     stetig":"     ·     unstetig"));
  };
}
function limits({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[sub("lim","x → 0⁻"),"f(x) = 1"],"von links"],
    [7,[sub("lim","x → 0⁺"),"f(x) = 1"],"von rechts"],
    [14,[sub("lim","x → 0"),"f(x) = 1"],"beide Seiten"]
  ]);
}
function blow({ctx,p,m}){
  // Open the vertical window first, then move the probes inward.
  // The axis divisions stay readable, even during the change of scale.
  const phase=offset=>[0,10,19].reduce((s,t)=>s+m.range(t+offset,t+offset+4),0);
  const a=Math.round(10**phase(0)),d=Math.round(10000*10**(-phase(3)))/10000;
  const h=plane([-4*d,4*d],[-3*a,3*a],[87,43,596,260]);
  coordinateWindow(ctx,p,h,{dx:2*d,dy:a,size:20});
  hyperbola(ctx,p,h,f);
  sideMarkers(ctx,p,h,approachPair(pole,d));
  text(ctx,p,"x = ±"+decimal(d,4)+"      ·      1/x "+(Number.isInteger(1/d)?"= ":"≈ ")+"±"+decimal(1/d,1));
}
function poles({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["M > 0",",","0 < |x| <",frac(1,"M")]],
    [10,[frac(1,"|x|"),"> M"]],
    [19,[sub("lim","x → 0⁻"),frac(1,"x"),"= −∞",",",sub("lim","x → 0⁺"),frac(1,"x"),"= +∞"]]
  ]);
}
function summary({ctx,p,m}){
  book(ctx,p,[["bei x = 0","links","rechts","stetig mit …"],
    ["1 + x/2","1","1","f(0) = 1"],["Stufe","−1","1","unmöglich"],["1/x","−∞","+∞","unmöglich"]],
    {weights:[1.35,1,1,1.9],h:72,y:51,size:30,show:i=>i<=1?1:m.stagger(i-2,4,2,1.5)});
}
sequence([
 {paper:"tide",paint:lake,lines:[
   [0,"Am Steg verraten die Enden der Bretter, welche Höhe die fehlende Bohle haben müsste. Welche Information brauchen wir dafür vom Weg selbst?"]
 ]},
 {paper:"linen",paint:nearby,lines:[
   [10,"Wir geben dem Weg nun eine Steigung. Für x ungleich null sei die Höhe eins plus x halbe. Der Kreis bei null bleibt offen.","f(x) = 1 + x/2   für x ≠ 0"],
   [19,"Von links bedeutet mit kleineren x-Werten. Von rechts bedeutet mit größeren. Die Punkte müssen die Stelle selbst nie betreten."],
   [28,"Die Höhen nähern sich von unten und oben der Eins. Wie weit müssen wir horizontal gehen, um eine vorgegebene Genauigkeit sicher zu erreichen?"]
 ]},
 {paper:"tide",paint:accuracy,lines:[
   [38,"Lege ein offenes Band um die Höhe eins. Der Abstand des Funktionswerts zur Eins ist genau die Hälfte des Abstands von x zur Null.","|f(x) − 1| = |x|/2"],
   [47,"Für einen Höhenfehler unter eins reicht ein horizontaler Abstand unter zwei. Null selbst klammern wir beim Grenzwert aus."],
   [56,"Ein engeres Höhenband verlangt einen kleineren Bereich der x-Werte. Die beiden seitlichen Grenzen rücken mit."],
   [65,"Für jedes ε größer null passt die horizontale Toleranz δ gleich zweimal ε. So haben wir alle nahen x erfasst, auch die zwischen den Messpunkten.","0 < |x| < 2ε   ⇒   |f(x) − 1| < ε"]
 ]},
 {paper:"night",paint:limits,lines:[
   [76,"Das kleine Minus an der Null bezeichnet die Annäherung von links. Der Grenzwert beträgt eins."],
   [83,"Das kleine Plus bezeichnet die rechte Seite. Das Zeichen beschreibt die Seite der Eingabe, nicht das Vorzeichen des Ergebnisses."],
   [90,"Beide einseitigen Grenzwerte existieren und sind gleich. Deshalb gibt es den zweiseitigen Grenzwert eins."]
 ]},
 {paper:"linen",paint:stitch(false),lines:[
   [99,"Der Grenzwert ist schon festgelegt, obwohl f von null fehlt. Die Lücke heißt hebbar, weil sie sich stetig schließen lässt."],
   [108,"Versuchsweise bekommt die Stelle den Wert minus eins. Das ändert keinen der Nachbarwerte. Die Funktion ist nun dort definiert, aber unstetig."],
   [118,"Wir setzen stattdessen f von null gleich eins. Der ausgefüllte Punkt sitzt jetzt genau auf der gemeinsamen Grenzhöhe."],
   [127,"An einer inneren Stelle mit beidseitiger Umgebung bedeutet Stetigkeit, dass Grenzwert und Funktionswert existieren und übereinstimmen.","lim f(x) für x → 0  =  f(0)"]
 ]},
 {paper:"meadow",paint:stitch(true),lines:[
   [137,"Die Stufe vom zweiten Steg hat links Höhe minus eins, rechts Höhe eins. Beide Regeln sind auf ihrer Seite konstant."],
   [146,"Setze den Punkt auf die Mitte. Von keiner Seite kommen wir dieser Höhe beliebig nahe."],
   [154,"Setze ihn ganz nach oben. Nun stimmt der Wert rechts, während die linke Seite um zwei abweicht."],
   [162,"Unten bleibt der Abstand nach rechts. Bei einem Sprung gibt es keinen gemeinsamen Grenzwert, den wir einsetzen könnten."]
 ]},
 {paper:"clay",paint:blow,lines:[
   [171,"An der Felswand wechseln wir zu eins durch x. Mit jedem Schritt vergrößern wir den Ausschnitt waagerecht und verkleinern ihn senkrecht. Die Zahlen an den Achsen ändern sich."],
   [181,"Beim Heranrücken auf ein Hundertstel wächst der Betrag von zehn auf hundert. Links liegt der Wert unter null, rechts darüber."],
   [190,"Bis zu einem Tausendstel Abstand wächst der Betrag weiter auf tausend. Das ähnliche Bild täuscht. Die Höhen laufen in entgegengesetzte Richtungen davon."]
 ]},
 {paper:"linen",paint:poles,lines:[
   [200,"Wähle irgendeine positive Höhe M als Schranke. Betrachte alle Abstände von null, die positiv und kleiner als eins durch M sind."],
   [210,"Beim Bilden der Kehrwerte dreht sich die Ordnung um. Der Betrag des Funktionswerts übersteigt dort M. Wir können jede vorgegebene Schranke überschreiten."],
   [219,"Links strebt der Wert gegen minus unendlich, rechts gegen plus unendlich. Das bezeichnet unbeschränktes Verhalten. Unendlich ist hier keine einsetzbare Zahl."]
 ]},
 {paper:"tide",paint:summary,lines:[
   [230,"Zum Schluss liegen die drei Wege nebeneinander. An der hebbaren Lücke stimmen beide endlichen Grenzwerte überein. Am Sprung unterscheiden sie sich."],
   [239,"Am Pol fehlt schon die endliche Grenzhöhe. Nur am ersten Weg kann ein einziger passend gesetzter Punkt Stetigkeit herstellen."]
 ]}
],{cover:60});
