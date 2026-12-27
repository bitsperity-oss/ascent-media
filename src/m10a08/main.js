import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { growthTerm } from "../../shared/math/tasks/growth-rule.js";
import { fromTriple,exponential } from "../../shared/math/models/exp.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { book } from "../../shared/math/view/book.js";
import { line,arrow,label,box,group,dot } from "../../shared/math/view/draw.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { gradient } from "../../shared/math/view/surface.js";

const readings=[14,8,5],data=readings.map((v,n)=>[n,v]);
const {a,q,b,next}=fromTriple(...readings),f=exponential(a.number(),q.number(),b.number()),g=quadratic(1.5,-7.5,14);
const grid=plane([0,3.5],[0,16],[78,64,544,255]);
function graph(ctx,p){
  chart(ctx,p,grid,{dx:.5,dy:2,xTitle:"Messschritt n",yTitle:"Anzeige"});
  series(ctx,p,grid,[],{marks:data,ink:p.ink,r:7});
}
function panel({ctx,p,m,model}){
  for(const [i,v] of readings.entries()){
    const x=127+i*253;
    const edge=gradient(ctx.createLinearGradient(x,40,x,210),"#f3d09a","#bc7f38","#61331b");
    box(ctx,x-93,44,186,165,edge,18);
    box(ctx,x-80,55,160,103,"#0a2624",15);
    label(ctx,v,x,107,{size:59,face:"Fraunces",color:"#fbed91"});
    label(ctx,"n = "+i,x,182,{size:25,color:"#fff0d5"});
    for(const d of [-1,1])dot(ctx,x+d*65,182,5,"#dbaf6d","#48271a",1.3);
    if(i>0){
      const u=model.show?m.stagger(i-1,.88,0,1.3):1;
      arrow(ctx,[x-245,251],[x-245+232*u,251],p.other,3.4,14);
      label(ctx,model.show&&u===1?(i===1?"−6":"−3"):"?",x-125,304,{size:35,color:p.other});
    }
  }
  group(ctx,{opacity:m.range(1.8,3.2)},()=>notation(ctx,p,["Δ","=","a ·",pow("q","n"),"· (q − 1)"],380,368,{size:33}));
}
exercise({decoration:false,lead:"Ein Sensor liefert die Werte 14, 8 und 5 zu gleich weit auseinanderliegenden Zeiten n = 0, 1, 2. Wir vermuten f(n) = a · qⁿ + b mit q > 0, q ≠ 1 und a ≠ 0. Die Konstante b ist unbekannt.",
 steps:[
 {tag:"Spuren",title:"Was entfernt die Verschiebung?",question:"Berechne die erste und zweite Änderung mit Vorzeichen. Bestimme daraus q. Wieso verwenden wir hier den Quotienten der Änderungen?",
  widget:reveal({paint:panel,paper:"night",duration:3.6,alt:"Der Sensor zeigt 14, 8 und 5 an. Zwei Pfeile verbinden die Ablesungen.",
   explain:"Von 14 auf 8 beträgt die Änderung −6, dann −3. Die Differenz aufeinanderfolgender Funktionswerte ist a mal q hoch n mal (q − 1)."}),
  fields:[number("d","Änderung von 0 bis 1",-6,{wrong:"Rechne neuer Wert minus alter Wert."}),
   number("e","Änderung von 1 bis 2",-3,{wrong:"Der Messwert ist gefallen. Das Vorzeichen gehört zur Änderung."}),
   number("q","Faktor q",String(q),{wrong:"Teile die zweite Änderung durch die erste. Beide sind negativ."}),
   choice("why","Begründung",{raw:"8/14 und 5/8 stimmen genau überein.",diff:"Beim Subtrahieren verschwindet b. Von a(q − 1) zu aq(q − 1) kommt ein Faktor q hinzu.",linear:"Die Differenzen müssen bei allen Messungen gleich sein."},"diff",
     {wrong:"Bilde f(1) − f(0) und f(2) − f(1) mit Buchstaben. Welche Konstante fällt heraus?"})],
  hint:"Die Werte selbst enthalten alle das gleiche b. Subtrahiere zuerst. Danach sind die Änderungen proportional zu 1 und q.",
  solution:"Die Änderungen sind 8 − 14 = −6 und 5 − 8 = −3. Allgemein gilt f(n + 1) − f(n) = a · qⁿ · (q − 1). Darin ist b verschwunden. Weil −6 ≠ 0, gilt q = (−3)/(−6) = 1/2."},
 {tag:"Nullmarke",title:"Wo liegt die Grundlinie?",question:"Nutze f(0) = 14 und f(1) = 8. Bestimme a und b mit q = 1/2. Überprüfe an allen drei Messungen, wie groß die Abstände über b sind.",
  paper:"tide",alt:"Drei Punkte bei 14, 8 und 5. Erst nach der Eingabe erscheint die vermutete Grundlinie.",
  paint({ctx,p,model}){
    graph(ctx,p);
    if(model.done){
      expGraph(ctx,p,grid,f,{guide:true,to:2,marks:[0,1,2]});
      for(const [x,y] of data)line(ctx,[grid.point(x,2),grid.point(x,y)],p.other,4,[6,6]);
      label(ctx,"b = 2",686,grid.y(2),{size:25,color:p.other});
    }
  },
  fields:[number("a","Startabstand a",String(a),{wrong:"Es gilt −6 = a(1/2 − 1). Wie groß ist a?"}),
    number("b","Grundlinie b",String(b),{wrong:"Bei n = 0 gilt a + b = 14."}),
    ...readings.map((v,n)=>number("s"+n,"Abstand bei n = "+n,String(b.mul(-1).add(v)),{wrong:"Ziehe die Grundlinie von der Ablesung ab. Die Abstände sollen sich halbieren."}))],
  hint:"Die Differenz der ersten beiden Gleichungen ist −a/2 = −6. Damit folgt der Startabstand. Subtrahiere ihn von 14.",
  solution:"Aus a + b = 14 und 0,5a + b = 8 folgt a = 12. Damit ist b = 2. Die Abstände 12, 6 und 3 haben den festen Faktor 1/2."},
 {tag:"Prognose",title:"Die nächste Ablesung",question:"Gib deinen Funktionsterm mit der Variablen n ein. Schreibe * für mal und ^ für hoch. Sage den Wert bei n = 3 voraus und ermittle den Abstand zur Grundlinie bei n = 4.",
  paper:"linen",alt:"Eine Tabelle mit den ersten drei Sensorwerten und einem freien Feld für Schritt 3.",
  paint({ctx,p,model}){
    book(ctx,p,[["n",0,1,2,3],["Anzeige",14,8,5,model.done?"3,5":null],["Abstand",12,6,3,model.done?"1,5":null]],
      {weights:[1.65,1,1,1,1],y:48,h:79});
    if(model.done)notation(ctx,p,["f(n)","=",12,"·",pow("0,5","n"),"+ 2"],380,344,{size:37});
  },
  fields:[growthTerm("rule","f(n)","n",{a,q,b},{name:"f",wrong:"Deine Funktion soll bei 14 starten, den Abstand zur Zwei halbieren und die Verschiebung außerhalb der Potenz enthalten."}),
    number("next","Anzeige bei n = 3",String(next),{wrong:"Halbiere nur den Abstand 5 − 2 und addiere wieder 2."}),
    number("gap","Abstand bei n = 4","0,75",{wrong:"Gefragt ist nur der Abstand, ohne die Grundlinie."})],
  hint:"Der Abstand lautet 12 · (1/2)^n. Für den Sensorwert musst du b ergänzen.",
  solution:"f(n) = 12 · (1/2)^n + 2. Beim dritten Schritt ist der Abstand 1,5 und die Anzeige 3,5. Bei n = 4 bleiben 0,75 Abstand."},
 {tag:"Modellwahl",title:"Eine zweite Spur passt ebenfalls",question:"Eine Kollegin schlägt g(n) = 1,5n² − 7,5n + 14 vor. Auch das ergibt 14, 8 und 5. Prüfe ihren vierten Wert. Eine fehlerfreie vierte Messung ergibt 3,5. Was folgt daraus?",
  paper:"meadow",alt:"Zwei Kurven durch dieselben drei Punkte. Eine verläuft exponentiell, die andere ist eine Parabel.",
  paint({ctx,p,model}){
    graph(ctx,p);
    const end=model.done?3.5:2;
    expGraph(ctx,p,grid,f,{to:end,marks:model.done?[3]:[]});
    parabola(ctx,p,grid,g,{right:end,ink:p.other,dash:[8,6]});
    label(ctx,"f",687,136,{size:32,color:p.mark});
    line(ctx,[[653,165],[722,165]],p.mark,4);
    label(ctx,"g",687,205,{size:32,color:p.other});
    line(ctx,[[653,234],[722,234]],p.other,4,[8,6]);
    if(model.done)dot(ctx,...grid.point(3,g.value(3)),7,p.paper,p.other,3);
  },
  fields:[number("par","g(3)",5,{wrong:"Setze 3 für n ein. Der erste Summand ist 1,5 · 9."}),
   choice("claim","Aussagekraft",{both:"Beide Modelle passen weiterhin.",within:"Unter diesen zwei Vorschlägen passt nur f. Weitere Regeln könnten dieselben vier Messungen erklären.",all:"Jetzt ist für alle künftigen Messungen bewiesen, dass f gilt."},"within",
    {wrong:"Ein einzelner Widerspruch schließt ein exaktes Modell aus. Vier Treffer schließen andere mögliche Regeln für die Zukunft nicht aus."})],
  hint:"Vergleiche die beiden Vorhersagen 12 · (1/2)³ + 2 und 1,5 · 9 − 7,5 · 3 + 14 mit der neuen Beobachtung.",
  solution:"g(3) = 13,5 − 22,5 + 14 = 5. Die vierte Messung passt zu f und widerspricht g. Innerhalb der vermuteten Exponentialfamilie waren die Parameter bereits eindeutig. Außerhalb dieser Familie reichen auch vier Messungen nicht für einen Beweis über alle späteren Zeiten."}]});
