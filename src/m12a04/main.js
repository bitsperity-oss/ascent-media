import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { plane } from "../../shared/math/models/plane.js";
import { exponential } from "../../shared/math/models/exp.js";
import { exponentialRate,smallStepBounds } from "../../shared/math/models/exponential-rate.js";
import { ridgeline } from "../../shared/math/material/ridgeline.js";
import { chart } from "../../shared/math/view/chart.js";
import { decimal } from "../../shared/math/view/plot.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { slopeLine,secantView } from "../../shared/math/view/rates.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,sub,parens,tint } from "../../shared/math/view/notation.js";
import { group,dot,line,label,box,polygon } from "../../shared/math/view/draw.js";

const natural=exponentialRate(Math.E),base2=exponentialRate(2);
const g=plane([-5.6,2],[-.4,3.6],[0,0,760,400],true);
const ridge=ridgeline(g,natural.value,{seed:421,sun:[314,94],air:"#526584"});
const ascent=track([0,-1.7],[10,0],[14,0],[22,1],[27,1]);
function mountain({ctx,p,m,data}){
  const final=data===true,t=final?m.range(0,7)*1.8-1:m.at(ascent);
  const u=natural.value(t),at=g.point(t,u),A=g.point(t-1,0),B=g.point(t,0);
  ridge(ctx,m.reduced?0:m.t);
  line(ctx,[g.point(-5.6,0),g.point(2,0)],"#ffffff94",2,[6,6]);
  group(ctx,{opacity:final?1:m.range(1,6)},()=>{
    polygon(ctx,[A,B,at],"#ffd96764");
    slopeLine(ctx,p,g,[t,u],u,{ink:"#173939",width:7.7});
    slopeLine(ctx,p,g,[t,u],u,{ink:"#fffae7",width:3.3});
    line(ctx,[A,B,at],"#fffde6",3);
    dot(ctx,...A,5,"#fcdf88");dot(ctx,...at,8,"#ffeb8c","#113831",3);
    label(ctx,"1",B[0]-50,B[1]+18,{size:23,color:"#fffbe3"});
  });
  box(ctx,22,32,236,133,"#102d2ff2",17,"#d4ad6f");
  for(const [i,name] of ["x","Höhe","Steigung"].entries()){
    label(ctx,name,39,58+40*i,{size:22,color:p.ink,align:"left"});
    label(ctx,i===2&&!final&&m.t<8?"?":decimal(i?u:t,3),236,58+40*i,{size:24,color:i?p.mark:p.ink,align:"right"});
  }
}
const graph=plane([-.25,2.1],[0,4.5],[70,48,600,251]);
const close=track([0,1],[14,1],[22,.5],[28,.5],[39,.04]);
function compare({ctx,p,m}){
  const h=m.at(close);
  chart(ctx,p,graph,{xTitle:"x",yTitle:"2ˣ",dx:.5,dy:1,size:20});
  expGraph(ctx,p,graph,exponential(1,2),{ink:p.ink,width:4});
  for(const [j,x] of [0,1].entries()){
    const k=j?m.range(6,10):1;
    group(ctx,{opacity:k},()=>{
      const q=base2.chord(x,h);
      secantView(ctx,p,graph,q,{through:.34,ink:j?p.mark:p.other,r:6});
      label(ctx,"x = "+x+"     m ≈ "+decimal(q.slope,4),207+j*342,364,{size:24,color:j?p.mark:p.other});
    });
  }
  label(ctx,"h = "+decimal(h,3),538,25,{size:21,color:p.ink});
}
const bx=pow("b","x"),bh=pow("b","h"),chord=frac([bh,"− 1"],"h");
function split({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["f(x) =",bx,"    b > 0"],"x reell"],
    [7,[frac([pow("b","x+h"),"−",bx],"h")],"h ≠ 0"],
    [15,["=",frac([bx,"·",bh,"−",bx],"h")],"Potenzgesetz"],
    [23,["=",tint(bx,p.other),"·",tint(chord,p.mark)],"Faktor vorziehen"],
    [31,["f′(x) =",bx,"·",sub("L","b")],"falls der Limes existiert"]
  ],{size:34});
}
const zoom=plane([-1.1,1.1],[0,3.1],[72,56,569,239]);
const near=track([0,1],[9,.5],[14,.1],[21,.01],[26,.001]);
function approach({ctx,p,m}){
  chart(ctx,p,zoom,{dx:.5,dy:1,size:20,xTitle:"x",yTitle:"eˣ"});
  const h=m.at(near);
  expGraph(ctx,p,zoom,exponential(1,Math.E),{ink:p.ink});
  for(const [i,v] of [-h,h].entries()){
    const q=natural.chord(0,v),ink=i?p.mark:p.other;
    secantView(ctx,p,zoom,q,{ink,triangle:false,through:1,dash:i?[7,6]:[],r:6});
    label(ctx,"D("+decimal(v,4)+") ≈ "+decimal(q.slope,5),201+i*355,366,{color:ink,size:25,max:330});
  }
  dot(ctx,...zoom.point(0,1),7,p.glow,p.ink,1.9);
}
const low=frac(1,"n+1"),high=frac(1,"n"),eh=pow("e","h"),D=frac([eh,"− 1"],"h");
function steps({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["0 <",low,"≤ h ≤",high],"n ≥ 2"],
    [9,[pow(parens(["1 +",low]),"n+1"),"< e <",pow(parens(["1 +",frac(1,"n−1")]),"n")],"aₙ₊₁ und bₙ₋₁"],
    [19,[["1 +",low],"<",pow("e",low),"≤",eh],"untere Wurzel"],
    [29,[eh,"≤",pow("e",high),"< 1 +",frac(1,"n−1")],"obere Wurzel"]
  ],{size:32});
}
function ratio({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[low,"<",eh,"− 1 <",frac(1,"n−1")],"eins abziehen"],
    [8,["n ≤",frac(1,"h"),"≤ n + 1"],"Kehrwerte"],
    [17,[frac("n","n+1"),"<",D,"<",frac("n+1","n−1")],"positive Faktoren"],
    [28,["1 ←",frac("n","n+1"),"      ",frac("n+1","n−1"),"→ 1"],"n → ∞"]
  ],{size:37});
}
const fine=track([0,3],[6,10],[13,100],[21,1000]);
function squeeze({ctx,p,m}){
  const n=Math.round(m.at(fine)),r=smallStepBounds(n),h=.5*(r.left+r.right);
  const x=v=>380+197*(v-1);
  const names=["untere Schranke","D(h)","obere Schranke"];
  for(const [i,v] of [r.lower,natural.chord(0,h).slope,r.upper].entries()){
    const y=100+86*i;
    line(ctx,[[171,y],[625,y]],p.grid,2);
    line(ctx,[[380,y],[x(v),y]],i===1?p.mark:p.other,9);
    dot(ctx,x(v),y,8,i===1?p.mark:p.other,p.ink,2);
    label(ctx,names[i],17,y,{size:20,max:150,color:p.ink,align:"left"});
    label(ctx,decimal(v,6),739,y,{size:22,color:p.ink,align:"right"});
  }
  line(ctx,[[380,64],[380,311]],p.ink,2,[4,6]);
  label(ctx,"1",380,39,{size:28,color:p.ink});
  label(ctx,"n = "+n+"    h ≈ "+decimal(h,7),380,358,{size:27,color:p.ink});
}
function reverse({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["D(−h) =",frac([pow("e","−h"),"− 1"],"−h")],"h > 0"],
    [8,["=",frac([eh,"− 1"],["h ·",eh])],"mit eʰ erweitern"],
    [15,["=",frac("D(h)",eh),"→",frac(1,1),"= 1"],"h ↓ 0"],
    [23,[sub("L","e"),"= 1    ⟹   (",pow("e","x"),")′ =",pow("e","x")],"beide Seiten"]
  ],{size:38});
}
function anyBase({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["b =",pow("e","c"),"     c =",sub("log","e"),"b"],"b > 0"],
    [7,[chord,"= c ·",frac([pow("e","ch"),"− 1"],"ch")],"c ≠ 0"],
    [15,[sub("L","b"),"= c     ⇒    (",bx,")′ = c ·",bx],"ch → 0"],
    [24,[sub("L",2),"≈ 0,6931    ",sub("L",1),"= 0"],"Vergleich"]
  ],{size:35});
}
sequence([
  {paint:mountain,paper:"night",lines:[
    [0,"Eine goldene Linie zieht sich über den Hang. Unser Modell hat eine merkwürdige Eigenschaft. Suche sie im Steigungsdreieck."],
    [8,"Die waagerechte Strecke ist immer eins. Jetzt lies die Höhe über der Grundlinie ab und vergleiche sie mit der Steigung."],
    [16,"Je höher der Punkt liegt, desto steiler wird der Weg. Beide Zahlen stimmen überall überein. Welche Basis kann das?","f(x) = bˣ"]
  ]},
  {paint:compare,paper:"meadow",lines:[
    [24,"Beginnen wir bei der vertrauten Basis zwei. Von null bis eins verdoppelt sich die Höhe von eins auf zwei. Die Sekante hat Steigung eins."],
    [32,"Noch eine Einheit weiter verdoppelt sich die Höhe von zwei auf vier. Die zweite Sekante ist doppelt so steil."],
    [40,"Nimm zweimal dieselbe kleinere Schrittweite. Die Anstiege werden kleiner. Ihr Verhältnis bleibt erhalten."],
    [48,"Die beiden Sekantensteigungen stehen weiter im Verhältnis eins zu zwei. Jeder Zuwachs bekommt denselben Faktor wie der alte Wert."],
    [56,"Auch für winzige Schritte bleibt dieser Zusammenhang bestehen. Das lässt sich mit einem einzigen Potenzgesetz erklären."]
  ]},
  {paint:split,paper:"linen",lines:[
    [65,"Sei b eine positive Basis. Wir suchen die momentane Steigung von b hoch x an einer beliebigen reellen Stelle."],
    [72,"Schreibe die Änderung des Funktionswerts und teile durch den Schritt h. Mit h gleich null wäre der Quotient undefiniert."],
    [80,"Das Addieren im Exponenten entspricht einer Multiplikation der Potenzen. Die Basis bleibt dieselbe."],
    [88,"Klammere die alte Höhe aus. Der zweite Faktor ist genau der Differenzenquotient an der Stelle null.","D für Basis b = (bʰ − 1) / h"],
    [96,"Existiert sein Grenzwert, nennen wir ihn L mit Index b. Die alte Höhe steht fest. Dadurch genügt eine einzige Startsteigung für die ganze Kurve."]
  ]},
  {paint:approach,paper:"tide",lines:[
    [106,"Für Höhe gleich Steigung suchen wir den Faktor eins. Probiere als Basis die Grenze aus dem Glas, die Zahl e.","D(h) = (eʰ − 1) / h"],
    [114,"Die durchgezogene Sekante kommt von links, die gestrichelte von rechts. Beide treffen den Punkt mit den Koordinaten null und eins."],
    [122,"Die Werte nähern sich eins. Der Grenzwertsatz sagt tatsächlich, dass beide Seiten gegen eins gehen."],
    [130,"Warum folgt das ausgerechnet aus unseren Jahresschritten? Für den Beweis beginnen wir mit einem kleinen positiven h."]
  ]},
  {paint:steps,paper:"linen",lines:[
    [138,"Zu jedem positiven h bis ein halb gibt es ein passendes n. Nimm den ganzzahligen Anteil von eins durch h. Geht h gegen null, wächst n unbegrenzt."],
    [147,"Benutze die beiden Folgen vom Farn. Die untere Schranke nehmen wir bei n plus eins, die obere bei n minus eins."],
    [157,"Ziehe links die Wurzel vom Grad n plus eins. Weil e größer als eins ist, wächst die Potenz mit dem Exponenten. So kommen wir bis e hoch h."],
    [167,"Rechts ziehen wir die n-te Wurzel. Der Exponent eins durch n ist mindestens so groß wie h. Jetzt ist die Höhe von beiden Seiten eingeschlossen."]
  ]},
  {paint:ratio,paper:"clay",lines:[
    [177,"Ziehe auf allen Seiten den Startwert eins ab. In der Mitte steht nun der Höhenzuwachs."],
    [185,"Wir brauchen diesen Zuwachs pro Schritt. Beim Kehrwert der positiven Schrittweite drehen sich die Ungleichungen um."],
    [194,"Multipliziere die unteren Grenzen miteinander und die oberen miteinander. Das ist erlaubt, weil alle beteiligten Größen positiv sind."],
    [205,"Teile die äußeren Brüche oben und unten durch n. Beide Schranken gehen gegen eins."]
  ]},
  {paint:squeeze,paper:"night",lines:[
    [215,"Die Spur in der Mitte zeigt einen Schritt zwischen den beiden Kehrwerten. Die äußeren beiden Spuren gelten für alle Schritte dazwischen."],
    [223,"Die Schranken nähern sich einander. Ganz gleich, wie wir die positiven Schritte gegen null schicken, die Steigung muss gegen eins gehen."],
    [232,"Damit ist die rechte Seite gesichert. Für die linke brauchen wir keine zweite Einschließung."]
  ]},
  {paint:reverse,paper:"linen",lines:[
    [240,"Gehe vom Startpunkt um h nach links. Mit negativem Exponenten entsteht der Kehrwert."],
    [248,"Erweitere mit e hoch h und wechsle beide Vorzeichen. Im Zähler taucht der bekannte positive Schritt wieder auf."],
    [255,"Oben strebt D von h gegen eins. Unten strebt e hoch h gegen eins, wie schon die beiden Wurzelschranken zeigen."],
    [263,"Damit ist L für die Basis e gleich eins. Die Ableitung von e hoch x ist an jeder Stelle wieder e hoch x."]
  ]},
  {paint:anyBase,paper:"tide",lines:[
    [272,"Ist e die einzige solche Basis? Jede positive Zahl b hat die Form e hoch c. Den passenden Exponenten kennen wir als Logarithmus."],
    [279,"Für c ungleich null forme den Startquotienten um. Multipliziere mit c und teile zugleich durch c."],
    [287,"Der kleine Schritt heißt jetzt c mal h. Auch wenn c negativ ist, greift der beidseitige Grenzwert. Der Startfaktor ist genau c."],
    [296,"Bei zwei ist er rund 0,6931. Bei eins ist die ganze Funktion konstant, also hat sie Steigung null."],
    [305,"Nur c gleich eins liefert den gesuchten Faktor. Damit ist b gleich e eindeutig."]
  ]},
  {paint:mountain,paper:"night",lines:[
    [313,"Zurück am Hang. Die Tangente durch den Punkt schneidet die Grundlinie genau eine Einheit weiter links.","f′(x) = f(x) = eˣ",true],
    [320,"Über eine waagerechte Einheit steigt diese Gerade genau um die Höhe des Kurvenpunkts. Das siehst du an jeder Stelle.","m = eˣ / 1",true]
  ]}
],{cover:20});
