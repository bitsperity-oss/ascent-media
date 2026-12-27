import { track } from "../../shared/math/core/motion.js";
import { sequence } from "../../shared/math/stage/sequence.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { massView } from "../../shared/math/view/cumulative.js";
import { densityBars,densityFrame,densityRegion } from "../../shared/math/view/density-chart.js";
import { bins } from "../../shared/math/models/histogram.js";
import { plane } from "../../shared/math/models/plane.js";
import { token } from "../../shared/math/material/coin.js";
import { brassRule } from "../../shared/math/material/brass-rule.js";
import { boards } from "../../shared/math/material/jetty.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,pow,frac } from "../../shared/math/view/notation.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { decimal } from "../../shared/math/view/plot.js";
import { group,label,box } from "../../shared/math/view/draw.js";

const table=boards(760,400,{planks:4,seed:217});
const rule=brassRule(0,.5,{major:.1});
const coins=massView(binomialLaw(4,.5),{max:.41});
const grid=plane([0,.5],[0,2.4],[88,62,613,213]);
const up=plane([0,1],[0,3.3],[81,58,615,206]);
function count({ctx,m,p}){
  table(ctx);
  for(let i=0;i<4;i++){
    const t=m.stagger(i,.67,1,3.2);
    const a=t*Math.PI*(i%2?7:6),face=Math.cos(a);
    token(ctx,125+i*170,197-110*4*t*(1-t),67,{text:face>0?"K":"Z",silver:face<0,aspect:Math.max(.09,Math.abs(face))});
  }
  group(ctx,{opacity:m.range(7,10)},()=>{
    box(ctx,187,297,386,69,"#203b33ef",16);
    label(ctx,"X = 2",380,330,{size:36,color:p.ink});
  });
}
function discrete({ctx,p,m,index}){
  coins.paint(ctx,p,{pick:k=>index<2?k===2:k>=2&&k<=3,
    title:index<2?"X = 2":"2 ≤ X ≤ 3",phase:r=>m.stagger(r.i,.37,0,2.1)});
}
function unequal({ctx,p,m}){
  const g=plane([30,37],[0,.26],[101,73,594,216]);
  const bars=bins([30,31,33,37],[.2,.4,.4]);
  densityFrame(ctx,p,g,{dy:.1,marks:[30,31,33,37],unit:"cm"});
  densityBars(ctx,p,g,bars,{pick:b=>b.i===2});
  for(const b of bars)group(ctx,{opacity:m.range(b.i*3,b.i*3+2)},()=>{
    label(ctx,Math.round(100*b.mass)+" %",g.x(b.center),g.y(b.height)+26,{size:24,color:p.ink,max:g.sx*b.width-6});
  });
  group(ctx,{opacity:m.range(13,17)},()=>notation(ctx,p,"4 cm · 0,1/cm = 0,4",330,366,{size:31,ink:p.mark}));
}
function ruler({ctx,p,m}){
  box(ctx,0,0,760,400,"#1b4138");
  const x=m.at(track([0,.072],[7,.385],[14,.265],[19,.3],[23,.3]));
  rule.paint(ctx,380,203,x,{readout:decimal(x,3)+" cm",caption:"Ausschnitt von 0 bis 0,5 cm"});
}
function flat(ctx,p){
  densityFrame(ctx,p,grid,{marks:[0,.1,.2,.3,.4,.5],unit:"cm",dy:1});
  densityRegion(ctx,p,grid,{height:()=>2},0,.5,{ink:p.other,area:false,edge:false,width:4.5});
}
function panel({ctx,p,m,index}){
  flat(ctx,p);
  const a=index<2?0:.2,b=index<2?.5:.3;
  densityRegion(ctx,p,grid,{height:()=>2},a,b,{opacity:m.range(2,6),ink:p.other,hatch:true});
  notation(ctx,p,index<2?"0,5 cm · 2/cm = 1":"0,1 cm · 2/cm = 0,2",331,364,{size:33,ink:p.mark});
}
function narrow({ctx,p,m}){
  flat(ctx,p);
  const half=Math.round(2000*m.at(track([0,.1],[7,.05],[15,.01],[22,0])))/2000;
  densityRegion(ctx,p,grid,{height:()=>2},.3-half,.3+half,{hatch:true,ink:p.mark});
  label(ctx,"Breite "+decimal(2*half,3)+" cm",90,363,{size:25,color:p.ink,align:"left"});
  label(ctx,"Fläche "+decimal(4*half,3),571,363,{size:25,color:p.mark,align:"right"});
}
function statements({ctx,p,m}){
  mathLines(ctx,p,m,[[0,"f(x) ≥ 0"],[8,["P(X = c) = 0"],"ein Punkt"],
    [16,"P(a < X < b) = P(a ≤ X ≤ b)"]],{size:37});
}
function general({ctx,p,m}){
  notation(ctx,p,"f(x) ≥ 0",380,59,{size:38});
  group(ctx,{opacity:m.range(2,5)},()=>integralLine(ctx,p,[integral("−∞","∞","f(x)"),"= 1"],380,170,{size:42}));
  group(ctx,{opacity:m.range(9,12)},()=>integralLine(ctx,p,["P(a ≤ X ≤ b) =",integral("a","b","f(x)")],380,309,{size:39,ink:p.mark}));
}
const ramp={height:x=>3*x*x};
function curved({ctx,p,m,index}){
  const a=index<2?0:.5;
  densityFrame(ctx,p,up,{dx:.25,dy:1,marks:[0,.25,.5,.75,1]});
  densityRegion(ctx,p,up,ramp,a,1,{ink:p.other,hatch:true,opacity:m.range(0,3)});
  integralLine(ctx,p,[integral(a?"0,5":0,1,["3",pow("x",2)]),"=",evaluateAt(a?"0,5":0,1,pow("x",3)),"=",a?frac(7,8):1],363,350,{size:30,height:87});
}
function rounded({ctx,p,m}){
  const ticks=Math.round(1000*m.at(track([0,.3],[7,.345],[12,.258],[17,.27],[23,.366])));
  const x=ticks/1000;
  rule.paint(ctx,380,204,x,{readout:decimal(Math.round(ticks/100)/10)+" cm",lo:.25,hi:.35,
    caption:"Position   "+decimal(x,3)+" cm"});
}
function end({ctx,p,m}){
  flat(ctx,p);
  densityRegion(ctx,p,grid,{height:()=>2},.25,.35,{hatch:true});
  integralLine(ctx,p,["P(Anzeige 0,3) =",integral("0,25","0,35","2"),"= 0,2"],350,359,{size:30,height:82,width:584});
}
sequence([
  {paint:count,paper:"dusk",lines:[
    [0,"Vier unabhängige Würfe mit einer fairen Münze. K steht für Kopf und Z für Zahl. Wir zählen, wie oft Kopf oben liegt."],
    [8,"Genau zweimal Kopf. Die Zufallsgröße X kann nur die Werte null, eins, zwei, drei oder vier annehmen. Man nennt sie diskret."]
  ]},
  {paint:discrete,paper:"linen",lines:[
    [16,"Für jeden möglichen Wert gibt es eine Wahrscheinlichkeit. Die gleich breiten Balken haben Breite eins. Die Höhe über zwei ist zugleich die Fläche dieses Balkens."],
    [24,"Sechs der sechzehn gleich wahrscheinlichen Folgen enthalten genau zweimal Kopf. Der einzelne Wert zwei trägt also die Wahrscheinlichkeit 0,375.","P(X = 2) = 6/16"],
    [32,"Zwei oder drei Köpfe schließen einander aus. Wir dürfen die beiden Chancen addieren. Die Stücke im unteren Streifen zeigen die Summe.","P(2 ≤ X ≤ 3) = 10/16"]
  ]},
  {paint:unequal,paper:"meadow",lines:[
    [40,"Bei gemessenen Längen können wir Klassen verschiedener Breite wählen. Hier liegen zwanzig Prozent der Messwerte zwischen 30 und 31 Zentimetern."],
    [48,"Die nächste Klasse ist zwei Zentimeter breit. Sie hat dieselbe Höhe und enthält doppelt so viele Messwerte. Die Anteile sind die Flächen."],
    [56,"Die rechte Klasse enthält ebenfalls vierzig Prozent, verteilt über vier Zentimeter. Ihre Höhe ist nur halb so groß wie die der mittleren Klasse."],
    [64,"Für die Höhe teilen wir den Anteil durch die Breite. Ihre Einheit ist eins pro Zentimeter. Beim Multiplizieren mit der Breite kürzen sich die Einheiten weg."]
  ]},
  {paint:ruler,paper:"dusk",lines:[
    [73,"Jetzt lösen wir uns von schon gemessenen Daten. Ein idealer Zeiger hält zufällig auf einem halben Zentimeter an. Jede Position im Abschnitt kommt als Endpunkt infrage."],
    [81,"Die Anzeige hat nur wenige Stellen. Im Modell hat die Position selbst keine kleinste Schrittweite. Zwischen zwei verschiedenen Stellen liegen immer weitere."],
    [89,"Wir wählen eine besondere Regel. Gleich lange Teilstücke des Abschnitts sollen die gleiche Wahrscheinlichkeit erhalten. Das nennt man Gleichverteilung."]
  ]},
  {paint:panel,paper:"tide",lines:[
    [97,"Dann ist die Dichte konstant. Allein der Abschnitt von null bis 0,5 Zentimetern trägt Wahrscheinlichkeit. Die gesamte Fläche muss eins sein."],
    [105,"Welche Höhe mal ein halb ergibt eins? Die Dichte muss zwei pro Zentimeter betragen. Eine Dichte darf also größer als eins sein."],
    [113,"Der Abschnitt von 0,2 bis 0,3 Zentimetern ist ein Zehntel Zentimeter breit. Die schraffierte Fläche ist ein Zehntel mal zwei, also ein Fünftel."],
    [121,"Das passt auch ohne Zeichnung. Das Teilstück ist ein Fünftel so lang wie der ganze Abschnitt. Es erhält ein Fünftel der Wahrscheinlichkeit."]
  ]},
  {paint:narrow,paper:"night",lines:[
    [129,"Wir legen ein Band um die Marke 0,3. Es wird immer schmaler. Die Höhe des Rechtecks bleibt dabei genau zwei."],
    [137,"Halbieren wir die Breite, halbiert sich die Wahrscheinlichkeit. Die genaue Marke liegt in jedem dieser Bänder."],
    [145,"Die Wahrscheinlichkeit der einzelnen Marke kann nicht größer sein als die eines beliebig schmalen Bandes um sie herum. Diese Schranke geht gegen null."],
    [153,"Am Schluss bleibt nur ein Strich. Seine Breite und seine Fläche sind null. Die Dicke der gezeichneten Linie hilft uns nur, ihn zu sehen."]
  ]},
  {paint:statements,paper:"clay",lines:[
    [161,"Der Zeiger hält irgendwo. Wie können alle einzelnen Positionen Wahrscheinlichkeit null haben? Der Abschnitt enthält überabzählbar viele Punkte."],
    [169,"Die Regel zum Addieren der Wahrscheinlichkeiten disjunkter Ereignisse gilt für endliche oder abzählbar viele Teile. Eine Liste aller Punkte des Abschnitts gibt es nicht."],
    [177,"Bei einer Verteilung mit Dichte hat jeder einzelne Wert Wahrscheinlichkeit null. Deshalb ändert es bei Intervallen nichts, wenn wir die Endpunkte einbeziehen oder weglassen."]
  ]},
  {paint:general,paper:"linen",lines:[
    [185,"Eine Wahrscheinlichkeitsdichte f ist nichtnegativ. Über die ganze Zahlengerade muss die Fläche unter ihr genau eins betragen."],
    [193,"Bei einer unbegrenzten Kurve denken wir uns die Grenzen immer weiter nach außen geschoben. Die aufgesammelte Fläche nähert sich eins."],
    [201,"Für die Wahrscheinlichkeit eines Bereichs integrieren wir die Dichte zwischen seinen Grenzen. Hier bekommt das bestimmte Integral eine neue Bedeutung."]
  ]},
  {paint:curved,paper:"meadow",lines:[
    [209,"Ein zweites Modell. Die Dichte ist drei mal x zum Quadrat von null bis eins und sonst null. Größere Werte liegen unter einem höheren Teil der Kurve."],
    [217,"Die Stammfunktion in diesem Intervall ist x hoch drei. Von null bis eins ergibt das eine Gesamtfläche von eins. Die Dichte ist zulässig."],
    [225,"Wie wahrscheinlich ist nun ein Wert in der rechten Hälfte? Obere Grenze eins, untere Grenze ein halb. Wir ziehen die Werte der Stammfunktion voneinander ab."],
    [233,"Eins minus ein Achtel ist sieben Achtel. Die rechte Hälfte trägt siebenmal so viel Wahrscheinlichkeit wie die linke, obwohl beide Intervalle gleich breit sind."],
    [241,"Selbst bei x gleich eins, wo die Dichte drei beträgt, hat der einzelne Wert Wahrscheinlichkeit null. Die Fläche zwischen gleichen Grenzen ist null."]
  ]},
  {paint:rounded,paper:"night",lines:[
    [249,"Zurück zum gleichverteilten Zeiger. Diesmal rundet das Messgerät auf Zehntelzentimeter. Verschiedene Positionen führen zur selben Anzeige."],
    [257,"Bei Rundung zur nächsten Marke und Aufrunden am halben Schritt zeigt das Gerät 0,3 ab 0,25 bis knapp unter 0,35 Zentimetern."],
    [265,"Die Anzeige wechselt erst an einer Grenze. Für die Wahrscheinlichkeit spielt es hier keine Rolle, welcher Anzeige wir den exakten Grenzfall zuordnen."]
  ]},
  {paint:end,paper:"tide",lines:[
    [273,"Das Messgerät zeigt genau 0,3 mit Wahrscheinlichkeit 0,2. Dahinter steckt das ganze schraffierte Intervall."],
    [281,"Die ungerundete Position ist mit Wahrscheinlichkeit null genau 0,3. Dasselbe Zahlzeichen steht hier für zwei verschiedene Ereignisse."],
    [289,"Frage bei jeder Messung zuerst, was die Zahl bezeichnet. Dann weißt du, welche Fläche zählt."]
  ]}
],{cover:10});
