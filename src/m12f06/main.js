import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { meanLevel } from "../../shared/math/models/mean-level.js";
import { depthSection } from "../../shared/math/scenes/depth-section.js";
import { group,dot,line,label } from "../../shared/math/view/draw.js";
import { curve,shade } from "../../shared/math/view/plot.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { frac,pow,notation,sub,root } from "../../shared/math/view/notation.js";

const f=schoolPolynomial("x²"),level=meanLevel(f,0,2);
const depth=depthSection(level,4),g=plane([0,2],[0,4],[101,57,539,244]);
const site=Math.sqrt(level.mean.number()),mean=sub("d","m");
const draw=(ctx,p,m,options)=>depth(ctx,p,m.reduced?0:m.t,options);
function marks({ctx,p,m}){
  const at=m.at(track([0,.17],[5,1],[9,1],[15,2],[24,2]));
  draw(ctx,p,m,{position:at,caption:m.t<9?"Tiefenprofil    ·    d(x) = x²":"Mittel der Randtiefen    ·    (0 + 4) / 2 = 2 m"});
}
function section({ctx,p,m}){
  const t=m.range(0,12,linear)*2;
  coordinateWindow(ctx,p,g,{yTitle:"Tiefe in m",xTitle:"x",dx:.5});
  shade(ctx,g,f.value,0,t,p.other+"55");
  curve(ctx,g,f.value,p.ink,{width:4.7});
  for(let i=1;i<=16;i++)if(i/8<=t){
    const x=i/8;
    line(ctx,[g.point(x,0),g.point(x,f.value(x))],p.other,1.9);
  }
  dot(ctx,...g.point(t,f.value(t)),8,p.glow,p.ink,2.4);
  label(ctx,"Abstand vom linken Rand in m",380,366,{size:25,color:p.ink});
}
function calc({ctx,p,m}){
  integralLine(ctx,p,["A =",integral(0,2,pow("x",2))],380,64,{size:39,height:116});
  group(ctx,{opacity:m.range(6,8)},()=>integralLine(ctx,p,["=",evaluateAt(0,2,frac(pow("x",3),3))],380,191,{size:42,height:114}));
  group(ctx,{opacity:m.range(13,15)},()=>notation(ctx,p,["=",frac(8,3),"− 0 =",frac(8,3),pow("m",2)],380,321,{size:42,height:106,ink:p.mark}));
}
function flatten({ctx,p,m}){
  const t=m.range(4,17);
  draw(ctx,p,m,{flat:t,guide:m.range(0,3),outline:m.range(5,9),caption:"Querschnitt    ·    8/3 m²"});
}
function balance({ctx,p,m}){
  const h=level.mean.number();
  coordinateWindow(ctx,p,g,{yTitle:"Tiefe in m",xTitle:"x",dx:.5});
  group(ctx,{opacity:m.range(2,7)*.4},()=>shade(ctx,g,()=>h,0,site,p.other,f.value));
  group(ctx,{opacity:m.range(7,11)*.4},()=>shade(ctx,g,f.value,site,2,p.mark,()=>h));
  curve(ctx,g,f.value,p.ink,{width:4.7});
  line(ctx,[g.point(0,h),g.point(2,h)],p.ink,3.8,[9,7]);
  dot(ctx,...g.point(site,h),8,p.glow,p.ink,2);
  group(ctx,{opacity:m.range(12,16)},()=>{
    line(ctx,[g.point(site,h),g.point(site,0)],p.ink,2,[7,5]);
    notation(ctx,p,["x =",root(frac(4,3)),"≈ 1,155"],380,359,{size:30,height:62});
  });
}
sequence([
  {paint:marks,paper:"tide",lines:[
    [0,"Blick quer durch einen zwei Meter breiten Graben. Wir messen x vom linken Rand aus in Metern. Die Tiefe in Metern ist das Quadrat dieses Zahlenwerts."],
    [8,"In der Mitte ist der Graben einen Meter tief, am rechten Rand vier. Würdest du als mittlere Tiefe einen oder zwei Meter angeben?"],
    [16,"Ein Meter ist die Tiefe bei halber Breite. Zwei Meter ist der Durchschnitt der beiden Randmessungen. Beides lässt die meisten Stellen außer Acht."]
  ]},
  {paint:({ctx,p,m})=>draw(ctx,p,m,{caption:"Gesucht    ·    gleiche Breite, gleiche Fläche"}),paper:"tide",lines:[
    [25,"Stell dir stattdessen einen zweiten Graben mit geradem, waagerechtem Boden vor. Er soll genauso breit sein und dieselbe Querschnittsfläche haben."],
    [33,"Dann würde bei einem Meter Länge und unverändertem Profil in beide genau gleich viel Wasser passen. Die Tiefe des Rechtecks ist das gesuchte Mittel."]
  ]},
  {paint:section,paper:"meadow",lines:[
    [42,"Im Koordinatensystem tragen wir die positive Tiefe nach oben auf. Die Abstände und Beträge bleiben erhalten. x läuft von null bis zwei."],
    [50,"Jeder schmale Streifen hat eine Breite und eine Tiefe. Sein Beitrag zum Querschnitt ist näherungsweise deren Produkt."],
    [58,"Das Integral liefert den Grenzwert dieser Summen. Meter mal Meter ergibt Quadratmeter. Das ist zunächst eine Fläche."]
  ]},
  {paint:calc,paper:"linen",lines:[
    [66,"In den gewählten Einheiten integrieren wir x Quadrat von null bis zwei."],
    [73,"Eine Stammfunktion ist x hoch drei durch drei. Ableiten bringt den Faktor drei zurück und kürzt ihn weg."],
    [80,"Zwei hoch drei ist acht. An der unteren Grenze entsteht null. Der Querschnitt beträgt also acht Drittel Quadratmeter."]
  ]},
  {paint:({ctx,p,m})=>mathLines(ctx,p,m,[[0,[mean,"· 2 m =",frac(8,3),pow("m",2)]],
    [8,[mean,"=",frac([frac(8,3),pow("m",2)],"2 m")]],
    [15,[mean,"=",frac(4,3),"m ≈ 1,33 m"]]],{size:40}),paper:"tide",lines:[
    [88,"Beim Rechteck ist die Fläche gleich Breite mal mittlere Tiefe. Genau diese Fläche soll acht Drittel Quadratmeter sein."],
    [96,"Teile die Fläche durch die Breite. Ein Faktor Meter kürzt sich heraus. Für die Tiefe bleibt die Einheit Meter."],
    [103,"Wir erhalten vier Drittel Meter. Das liegt zwischen den beiden ersten Vorschlägen. Keiner der beiden traf den Mittelwert."]
  ]},
  {paint:flatten,paper:"tide",lines:[
    [111,"Die gestrichelte Waagerechte zeigt die gesuchte Tiefe. Wir gleichen nun in einem Gedankenmodell an jeder Stelle denselben Anteil der Abweichung aus."],
    [119,"Wo der Graben flach ist, wird er tiefer. Wo er besonders tief ist, wird er flacher. Die gewonnene Fläche und die verlorene gleichen sich aus."],
    [127,"Sogar in jedem Zwischenbild bleibt die Fläche gleich. Denn die Summe aller vorzeichenbehafteten Abweichungen ist das Integral minus Breite mal Mittelwert, also null."]
  ]},
  {paint:balance,paper:"meadow",lines:[
    [136,"Im Diagramm siehst du die beiden gleich großen Ausgleichsflächen. Die Gerade liegt links über der Kurve und rechts darunter."],
    [144,"An einer Stelle hat der ursprüngliche Graben tatsächlich die mittlere Tiefe. Die stetige Kurve trifft die Waagerechte."],
    [152,"Löse x Quadrat gleich vier Drittel. Im Graben liegt nur die positive Lösung, rund 1,155 Meter vom linken Rand entfernt."]
  ]},
  {paint:({ctx,p,m})=>{
    integralLine(ctx,p,[sub("f","m"),"=",frac(1,"b − a"),integral("a","b","f(x)")],380,115,{size:46,height:192});
    group(ctx,{opacity:m.range(4,7)},()=>notation(ctx,p,["Minimum ≤",sub("f","m"),"≤ Maximum"],380,262,{size:37,ink:p.mark}));
    group(ctx,{opacity:m.range(11,14)},()=>notation(ctx,p,["f(ξ) =",sub("f","m"),"    für ein ξ in [a, b]"],380,342,{size:31}));
  },paper:"linen",lines:[
    [160,"Allgemein für stetiges f und a kleiner b. Teile das orientierte Integral durch die Intervallbreite. So entsteht der Mittelwert."],
    [168,"Jeder Funktionswert liegt zwischen Minimum und Maximum. Integrieren und Teilen durch die positive Breite zeigen dieselben Schranken für das Mittel."],
    [175,"Nach dem Zwischenwertsatz nimmt die stetige Funktion diesen Wert mindestens einmal an. Die passende Stelle muss nicht die Mitte sein."]
  ]}
],{cover:13});
