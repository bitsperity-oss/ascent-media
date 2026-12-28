import { sequence } from "../../shared/math/stage/sequence.js";
import { quadraticStock } from "../../shared/math/models/quadratic-stock.js";
import { plane } from "../../shared/math/models/plane.js";
import { secant } from "../../shared/math/models/rates.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";
import { chart } from "../../shared/math/view/chart.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { stockPanels } from "../../shared/math/view/stock-pair.js";
import { secantView,slopeLine } from "../../shared/math/view/rates.js";
import { group,dot,label,line,polygon } from "../../shared/math/view/draw.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,tint } from "../../shared/math/view/notation.js";

const water=quadraticStock([6,4,-1],0,3);
const board=stockPanels(water,{stockRange:[5,11],rateRange:[-2,4]});
const g=plane([0,3],[5,11],[73,45,583,226]);
const narrow=track([0,1],[9,1],[14,.5],[17,.5],[23,.05],[25,.05],[28,.001]);
function windowAtOne({ctx,p,m}){
  chart(ctx,p,g,{xTitle:"Zeit in min",yTitle:"Bestand in l",dx:.5,dy:1,size:20});
  parabola(ctx,p,g,water.stock,{ink:p.other});
  const h=m.at(narrow),q=secant(water.stock.value,1,1+h);
  if(m.t<28)secantView(ctx,p,g,q);
  else{
    slopeLine(ctx,p,g,[1,9],2);
    dot(ctx,...g.point(1,9),9,p.glow,p.ink,2);
  }
  const value=m.t>=28?"V′(1) = 2 l/min":"h = "+decimal(h,3)+" min      ΔV / h ≈ "+decimal(q.slope,3)+" l/min";
  label(ctx,value,380,361,{size:31,color:p.mark,weight:600});
}
function difference({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["V(t)","=","6 + 4t −",pow("t",2)],"0 ≤ t ≤ 3"],
    [7,["V(t+h) − V(t)","=","4h − 2th −",pow("h",2)],"ausmultiplizieren"],
    [16,["ΔV","=",tint("h",p.mark),"(4 − 2t − h)"],"ausklammern"],
    [22,[frac("ΔV","h"),"=","4 − 2t − h"],"h ≠ 0"],
    [30,["V′(t)","=","4 − 2t"],"h → 0"]
  ],{size:35});
}
const journey=track([0,0],[7,0],[14,1,linear],[19,1],[26,2,linear],[31,2],[39,3,linear]);
function dual({ctx,p,m}){
  const t=m.at(journey);
  board.paint(ctx,p,t,{areas:0,full:false});
  group(ctx,{opacity:1-m.range(38,40)},()=>parabola(ctx,p,board.upper,water.stock,{left:t,ink:p.other+"9a",width:2.4}));
  label(ctx,"t = "+decimal(t,2)+" min",467,186,{color:p.mark,size:21});
}
const collect=track([0,0],[11,2,linear],[23,2],[32,3,linear]);
function signed({ctx,p,m}){
  const t=m.at(collect),s=board.paint(ctx,p,t);
  label(ctx,"6 + "+decimal(s.gain,2)+" − "+decimal(s.loss,2)+" = "+decimal(s.value,2)+" l",458,186,
    {size:22,color:p.mark,max:360});
  for(const z of s.pieces){
    if(z.b-z.a<.62)continue;
    const sign=z.area>0?"+":"−";
    label(ctx,sign,board.lower.x((z.b+z.a)*.5),board.lower.y((z.u+z.v)*.25),{size:24,color:p.ink,halo:p.paper});
  }
}
function general({ctx,p,m}){
  const a=.5,b=1+1.5*m.range(0,8),g=board.lower;
  board.paint(ctx,p,b,{areas:0,guides:false,tangent:0,markRate:false,showValue:false});
  const at=x=>g.point(x,water.rate.value(x));
  for(const [u,v] of [[a,Math.min(b,2)],[2,b]])if(v>u)
    polygon(ctx,[g.point(u,0),at(u),at(v),g.point(v,0)],(u<2?p.other:p.mark)+"77");
  for(const t of [a,b]){
    const top=board.upper,stock=top.point(t,water.stock.value(t));
    const foot=top.point(t,top.y0);
    line(ctx,[g.point(t,g.y0),g.point(t,g.y1)],p.ink,2.4,[4,4]);
    line(ctx,[stock,foot],p.ink,2.4,[4,4]);
    dot(ctx,...at(t),7,p.glow,p.ink,2);
    dot(ctx,...stock,7,p.glow,p.ink,2);
    label(ctx,t===a?"a":"b",g.x(t),foot[1]+17,{size:24,color:p.mark});
  }
  group(ctx,{opacity:m.range(1,4)},()=>slopeLine(ctx,p,board.upper,[a,water.stock.value(a)],4-a-b,{dash:[10,5]}));
}
function trapezoid({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["V(b) − V(a)","=","4(b−a) − (b²−a²)"],"Differenz"],
    [7,["=","(b−a) (4−a−b)"],"b²−a² = (b−a)(b+a)"],
    [14,[frac("V′(a) + V′(b)",2),"=",frac("8−2a−2b",2),"=","4−a−b"],"mittlere Höhe"],
    [23,["V(b) − V(a)","=","(b−a)",frac("V′(a) + V′(b)",2)],"Breite × Höhe"]
  ],{size:34});
}
sequence([
  {paint:windowAtOne,paper:"tide",lines:[
    [0,"Am Messbecken stehen wir bei Minute eins. Was sagt der nächste Messpunkt über den Zufluss genau jetzt?","V(1) = 9 l     V(2) = 10 l"],
    [8,"Die Sekante verteilt einen Liter gleichmäßig auf eine Minute. Verkürze das Zeitfenster im Modell.","h = 1 min     ΔV = 1 l"],
    [15,"Schon in der ersten halben Minute kommen drei Viertel Liter hinzu. Das ergibt anderthalb Liter je Minute.","0,75 l / 0,5 min = 1,5 l/min"],
    [22,"Je näher der zweite Punkt heranrückt, desto steiler wird hier die Verbindung."],
    [28,"Die Grenzlage ist die Tangente. Wir erhalten zwei Liter je Minute. Wie geht das an jeder Stelle?"]
  ]},
  {paint:difference,paper:"linen",lines:[
    [35,"Nimm eine Zeit t und einen Schritt h. Beide Zeiten müssen im dreiminütigen Modellfenster liegen."],
    [42,"Setze t+h ein und ziehe den alten Bestand ab. Beim Quadrat kommt der gemischte Term zweimal vor.","(t+h)² = t² + 2th + h²"],
    [51,"Die Sechs, das alte 4t und der alte quadratische Anteil heben sich auf. In allem Übrigen steckt h."],
    [57,"Teile die Mengenänderung durch die Zeitänderung. Dafür müssen die beiden Zeiten noch verschieden sein."],
    [65,"Erst jetzt lasse h gegen null laufen. Der letzte Summand verschwindet. Die Rate ist eine affine Funktion.","V′(t) = 4 − 2t"]
  ]},
  {paint:dual,paper:"night",lines:[
    [74,"Zu Beginn kommen wir nur von rechts an die Stelle heran. Die Anfangssteigung vier wird unten zur ersten Höhe.","V′₊(0) = 4 l/min"],
    [82,"Oben lesen wir Liter. Unten lesen wir die Steigung von oben in Litern pro Minute. Beide Punkte teilen sich dieselbe Zeit."],
    [89,"Minute eins. Aus der Steigung zwei wird ein Punkt der Geraden. Das passt zur Sekante im Grenzfall."],
    [95,"Die Rate fällt jede Minute um zwei Liter pro Minute. Solange sie positiv bleibt, nimmt der Bestand zu."],
    [101,"Minute zwei. Genau hier schneidet die Rate die Zeitachse. Der Bestand erreicht seinen Gipfel."],
    [107,"Danach fällt der Bestand. Am rechten Rand lesen wir die letzte Steigung von links ab.","V′₋(3) = −2 l/min"]
  ]},
  {paint:signed,paper:"meadow",lines:[
    [116,"Jetzt lesen wir von unten nach oben. Jede Zeitspanne trägt eine Änderung des Bestands bei."],
    [124,"Bis Minute zwei entsteht unter der Geraden ein Dreieck. Seine Grundseite misst zwei Minuten, seine Höhe vier Liter pro Minute."],
    [132,"Die Zeiteinheit kürzt sich heraus. Vier Liter kommen zu den sechs Litern vom Anfang hinzu.","½ · 2 min · 4 l/min = 4 l"],
    [140,"In der letzten Minute liegt die Gerade unter der Achse. Die Fläche hat die Größe eins, der Beitrag zur Bilanz ist negativ.","−½ · 1 min · 2 l/min = −1 l"],
    [149,"Am Ende sind neun Liter im Becken. Der Betrag der beiden Änderungen zusammen wäre fünf Liter. Für den Endstand zählt die Bilanz.","6 l + (4 − 1) l = 9 l"]
  ]},
  {paint:general,paper:"tide",lines:[
    [158,"Funktioniert das auch für einen beliebigen Ausschnitt? Betrachte zwei Zeiten a und b mit a kleiner als b."],
    [166,"Oben suchen wir den Höhenunterschied. Unten ist die Rate gerade. Liegt ein Stück unter null, zählt es mit Minuszeichen."]
  ]},
  {paint:trapezoid,paper:"linen",lines:[
    [174,"Setze die beiden Zeiten in das Bestandsmodell ein. Der Anfangswert fällt bei der Differenz weg."],
    [181,"Zerlege die Differenz der Quadrate. Klammere die Dauer aus. Der zweite Faktor ist die mittlere Rate des Intervalls."],
    [188,"Bilde nun den Mittelwert der beiden Randraten. Die Rechnung liefert denselben Faktor."],
    [197,"Dauer mal mittlere Höhe ist hier genau die Bestandsänderung. Beim Achsenschnitt verrechnet die Formel die beiden Teildreiecke."],
    [205,"Bei gekrümmten Raten ist ein einziges Trapez oft nur eine Näherung. Dann brauchen wir feinere Teilstücke."]
  ]}
],{cover:103});
