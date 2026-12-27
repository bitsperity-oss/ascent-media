import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { growth,eulerPath } from "../../shared/math/models/evolution.js";
import { plane } from "../../shared/math/models/plane.js";
import { pool } from "../../shared/math/models/shore.js";
import { duckweed } from "../../shared/math/material/duckweed.js";
import { chart } from "../../shared/math/view/chart.js";
import { decimal } from "../../shared/math/view/plot.js";
import { box,line,group,label,arrow,polygon,dot } from "../../shared/math/view/draw.js";
import { dial } from "../../shared/math/view/dial.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { directions,solutionPath,eulerTrail } from "../../shared/math/view/directions.js";
import { pow,frac,sub,notation,parens } from "../../shared/math/view/notation.js";

const pond=duckweed(391),water=pool();
const law=growth("exponential",.25),start=16,end=4,exact=t=>law.at(start,t);
const paths=[4,8,16,64,256].map(n=>eulerPath(law,start,end,n));
const g=plane([0,4],[12,48],[88,57,589,231]);
const axes=(ctx,p)=>chart(ctx,p,g,{dx:1,dy:8,yTitle:"B in m²",xTitle:"Tage",size:21});
const stamp=(ctx,p,t)=>label(ctx,t,359,364,{size:27,color:p.ink,max:665});
const intro=track([0,0],[11,0],[20,1,linear],[28,1],[35,2,linear]);
function waterView({ctx,p,m},final=false){
  const t=final?4:m.at(intro),A=paths[0].point(t)[1],B=final?exact(t):A;
  pond(ctx,B/100,m.reduced?0:m.t);
  if(t>0){
    const from=final?A:paths[0].nodes[Math.ceil(t)-1].B;
    polygon(ctx,water.band(from/100,B/100),"#ffd9549c");
    line(ctx,water.edge(from/100),"#fffcad",2.5,[6,6]);
    line(ctx,water.edge(B/100),"#f9ffe4",2.8);
  }
  box(ctx,446,19,286,126,"#102d2bee",16);
  label(ctx,"Tag "+decimal(t,2),589,52,{color:p.ink,size:26});
  label(ctx,"B "+(B===+B.toFixed(2)?"= ":"≈ ")+decimal(B,2)+" m²",589,103,{color:p.other,size:32});
  if(!final)dial(ctx,p,653,300,65,t,{ticks:24,hand:p.mark});
  else{
    box(ctx,377,238,363,126,"#0c2526ed",17);
    label(ctx,"Täglich     ≈ 39,06 m²",558,274,{size:26,color:p.ink});
    label(ctx,"Unterschied ≈ "+decimal(B-A,2)+" m²",558,327,{size:25,color:p.mark});
  }
}
function step({ctx,p,m}){
  axes(ctx,p);
  const a=m.t<15?0:1,B=paths[0].nodes[a].B,t=m.after(a*15);
  if(a)eulerTrail(ctx,p,g,paths[0],{progress:1});
  const first=g.point(a,B),corner=g.point(a+1,B),next=g.point(a+1,B+law.rate(B));
  const run=t.range(1,5),rise=t.range(5,9),hyp=t.range(9,12);
  arrow(ctx,first,g.point(a+run,B),p.other,4.7,12);
  arrow(ctx,corner,g.point(a+1,B+rise*law.rate(B)),p.mark,4.7,12);
  line(ctx,[first,g.point(a+hyp,B+hyp*law.rate(B))],p.ink,3.8,[7,5]);
  dot(ctx,...first,7.3,p.ink,p.paper,2.1);
  if(hyp===1)dot(ctx,...next,7.3,p.glow,p.ink,2.3);
  label(ctx,"r("+B+") = "+law.rate(B)+" m²/Tag",437,101,{size:27,color:p.mark});
  label(ctx,"Δt = 1 Tag",435,153,{size:25,color:p.other});
  stamp(ctx,p,"Neu    "+B+" + 1 · "+law.rate(B)+(hyp===1?" = "+(B+law.rate(B))+" m²":" = ?"));
}
function refine({ctx,p,m}){
  axes(ctx,p);
  const cuts=[0,10,20,27,34],j=cuts.findLastIndex(t=>t<=m.t);
  const q=paths[j],u=m.range(cuts[j],cuts[j]+(j<2?7:4),linear);
  if(j)eulerTrail(ctx,p,g,paths[j-1],{ink:p.grid,marks:false,width:3});
  const [t,B]=eulerTrail(ctx,p,g,q,{progress:q.n*u,marks:j<3,r:j>1?3.5:5.5});
  const status=t===4?"    B(4) ≈ "+decimal(B,3):"    Tag "+decimal(t,2);
  stamp(ctx,p,q.n+" Schritte    ·    Δt = "+decimal(q.h,6)+status);
}
const rows=[16,24,32,40,48],times=[.25,.75,1.25,1.75,2.25,2.75,3.25,3.75];
function arrows({ctx,p,m}){
  axes(ctx,p);
  directions(ctx,p,g,{levels:rows,times,rate:law.rate,length:41,opacity:(_,t,j,i)=>m.stagger(j,.8,0,1.8)*m.stagger(i,.46,0,.9)});
  solutionPath(ctx,p,g,law,start,{end:4*m.range(10,25,linear),ink:p.mark});
  stamp(ctx,p,"B′(t) = 0,25 · B(t)");
}
function split({ctx,p,m}){
  axes(ctx,p);
  const s=m.range(1,11,linear);
  solutionPath(ctx,p,g,law,start,{end:4*s,ink:p.other,tip:false});
  eulerTrail(ctx,p,g,paths[0],{progress:4*s,width:3.7,dash:[8,5]});
  if(s===1)line(ctx,[g.point(4,exact(4)),g.point(4,paths[0].last.B)],p.ink,3);
  group(ctx,{opacity:m.range(1,4)},()=>{
    label(ctx,"stetig",199,80,{size:25,color:p.other});
    label(ctx,"täglich",199,135,{size:25,color:p.mark});
  });
  stamp(ctx,p,"Gleicher Start    ·    unterschiedliche Regeln");
}
const zero=sub("B",0),kB=pow("e","kt"),minus=pow("e","−kt");
sequence([
  {paint:waterView,paper:"night",lines:[
    [0,"Am Teich sind sechzehn von hundert Quadratmetern mit Wasserlinsen bedeckt. Wir nennen diese Fläche B. Für vier Tage testen wir zwei denkbare Wachstumsregeln."],
    [10,"Regel eins. Am Ende jedes Tages kommen 25 Prozent der Fläche vom Tagesanfang hinzu. Die Uhr läuft einmal herum. Der goldene Streifen zeigt den Zuwachs."],
    [20,"Ein Viertel von sechzehn ist vier. Am nächsten Morgen sind zwanzig Quadratmeter bewachsen. Erst jetzt wird neu gerechnet."],
    [28,"Die zweite Tagesration beträgt schon fünf Quadratmeter. Unsere Uhr sagt, wann ein neuer Bestand den Zuwachs bestimmt."]
  ]},
  {paint:step,paper:"meadow",lines:[
    [37,"Trage die Zeit waagerecht und den Bestand senkrecht auf. Ein Tag ist die Schrittweite Δt. Die Rate r(B) hat die Einheit Quadratmeter pro Tag."],
    [45,"Ein Tag mal vier Quadratmeter pro Tag sind vier Quadratmeter. Erst diese Änderung darfst du zur Fläche addieren."],
    [52,"Die zweite Strecke beginnt beim neuen Punkt. Darum verwendet sie den neuen Bestand zwanzig und die neue Rate fünf."],
    [61,"Das ist eine Bilanz. Wir zählen zum alten Bestand die Änderung hinzu. Allgemein kann eine negative Rate auch einen Verlust bedeuten."]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,[sub("B","neu"),"=",sub("B","alt"),"+ Δt · r",parens(sub("B","alt"))]],
    [8,["r(B) = kB"],"hier k = 0,25 pro Tag"],
    [16,[sub("B","neu"),"=",sub("B","alt"),"· (1 + k Δt)"]],
    [24,["1 + 0,25 · 0,5 = 1,125"],"halber Tag"]
  ]),paper:"linen",lines:[
    [70,"Solange wir die Rate für einen ganzen Schritt festhalten, ist diese Formel die Vorschrift des diskreten Modells. Die Zwischenbilder zeigen nur den Weg zwischen den Ständen."],
    [78,"Für unseren Versuch ist die Rate proportional zum Bestand. Der Proportionalitätsfaktor k hat die Einheit eins pro Tag."],
    [86,"Setze k mal B für die Rate ein und klammere B aus. So entsteht der Faktor für genau einen Schritt."],
    [94,"Regel zwei soll jeden Augenblick gelten. Als ersten Versuch aktualisieren wir schon nach einem halben Tag. Dann kommen zunächst nur 12,5 Prozent hinzu."]
  ]},
  {paint:refine,paper:"night",lines:[
    [103,"Wir behalten den Zeitraum von vier Tagen fest. Vier ganze Schritte bringen den Bestand auf rund 39,06 Quadratmeter."],
    [113,"Acht halbe Schritte liefern mehr. Schon während des ersten Tages erhöht sich der Bestand, auf den wir den nächsten halben Zuwachs beziehen."],
    [123,"Sechzehn Vierteltage. Jede Strecke nutzt die Rate an ihrem linken Anfang. Diese Näherung heißt explizites Euler-Verfahren."],
    [130,"Nun vierundsechzig Schritte. Der alte Weg bleibt blass sichtbar. Jede einzelne Strecke wird kürzer."],
    [137,"Die Eckpunkte scheinen eine glatte Kurve nachzuzeichnen. Ein Bild allein sichert uns den Grenzwert noch nicht."]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,[frac("B(t + h) − B(t)","h"),"≈ r(B(t))"],"h klein und positiv"],
    [9,["B′(t) = r(B(t))"],"Modellannahme"],
    [18,["B′(t) = k · B(t)"],"k > 0"],
    [26,["B(0) =",zero],"Anfangswert"]
  ]),paper:"tide",lines:[
    [146,"Bei der stetigen Regel ist eine feste Anfangsrate über ein ganzes Zeitstück meist nur eine Näherung. Die tatsächliche mittlere Rate ist der Differenzenquotient."],
    [155,"Wir fordern, dass die momentane Rate in jedem Augenblick durch den aktuellen Bestand bestimmt wird. Das ist eine Differentialgleichung. Gesucht ist eine ganze Funktion."],
    [164,"Für proportionalen Zuwachs soll ihre Ableitung an jeder Stelle k mal so groß wie der Funktionswert sein."],
    [172,"Auch der Start gehört zur Aufgabe. Ohne ihn wären viele verschiedene Höhen möglich."]
  ]},
  {paint:arrows,paper:"meadow",lines:[
    [180,"Ein Pfeil steht für eine mögliche Tangentenrichtung. Auf gleicher Höhe sind alle Pfeile gleich, weil unsere Rate nur vom Bestand abhängt."],
    [189,"Weiter oben ist der Bestand größer. Die Pfeile steigen stärker. Der Startpunkt legt fest, welchem Weg wir folgen."],
    [198,"Die Kurve muss sich überall der lokalen Richtung anschmiegen. Welche Funktion entsteht beim Ableiten bis auf einen Faktor wieder?"]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,["B(t) =",zero,"·",kB],"Vermutung"],
    [7,["B(0) =",zero,"· 1 =",zero]],
    [14,["B′(t) =",zero,"· k ·",kB,"= k B(t)"]],
    [22,["B(4) = 16 ·",pow("e",1),"≈ 43,49"],"in m²"]
  ]),paper:"linen",lines:[
    [207,"Die Exponentialfunktion ist unser Kandidat. Der Exponent kt ist eine Zahl ohne Einheit."],
    [214,"Setze null ein. Der Exponentialfaktor ist eins. Die Anfangsbedingung stimmt."],
    [221,"Leite mit der Kettenregel ab. Die innere Ableitung liefert genau k. Auch die Differentialgleichung stimmt für alle Zeiten."],
    [229,"Nach vier Tagen ist der Exponent eins. Der Bestand erreicht rund 43,49 Quadratmeter."]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[
    [0,["C(t) = B(t) ·",minus]],
    [7,["C′(t) = (B′(t) − kB(t)) ·",minus,"= 0"]],
    [14,["C(t) = C(0) =",zero,"   ⇒   B(t) =",zero,"·",kB]]
  ]),paper:"clay",lines:[
    [236,"Könnte noch eine andere Funktion passen? Multipliziere irgendeine Lösung mit e hoch minus kt."],
    [243,"Die Produktregel ergibt eine Ableitung von null. Denn für jede Lösung ist B′ minus kB gleich null."],
    [250,"Also ist das Produkt auf unserem Zeitintervall konstant, gleich dem Anfangswert. Zurückmultiplizieren lässt nur unsere eine Lösung übrig."]
  ]},
  {paint:split,paper:"tide",lines:[
    [258,"Die gestrichelte Tagesbilanz und die glatte Kurve gehen auseinander. Die eine Regel gibt einen Tagesfaktor vor, die andere eine momentane relative Rate."],
    [266,"Zur stetigen Rate 0,25 pro Tag gehört der Tagesfaktor e hoch 0,25, ungefähr 1,284. Für einen Tagesfaktor 1,25 müsste die stetige Rate ln(1,25) pro Tag heißen."]
  ]},
  {paint:f=>waterView(f,true),paper:"night",lines:[
    [276,"Gold markiert den Unterschied am vierten Tag. Für diesen Teich müssen wir irgendwann auch den freien Platz berücksichtigen. Keine der beiden Regeln kann hier unbegrenzt gelten."]
  ]}
],{cover:20});
