import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { compoundYear } from "../../shared/math/models/compound.js";
import { equalProduct } from "../../shared/math/models/product-balance.js";
import { balanceBars } from "../../shared/math/view/product-balance.js";
import { specimenGlass } from "../../shared/math/scenes/specimen-glass.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,parens,sub,notation } from "../../shared/math/view/notation.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { decimal } from "../../shared/math/view/plot.js";
import { group,dot,label,line,box } from "../../shared/math/view/draw.js";

const glass=specimenGlass(),a=n=>compoundYear(n).final;
const sample=(n,height=a(n))=>{
  const f=compoundYear(n);
  const k=Math.round(Math.log(height)/Math.log1p(f.part));
  const moving=Math.abs(f.at(k).value-height)>1e-10;
  return {label:"n = "+n,height,text:moving?"…":undefined};
};
const height=track([0,1],[5,2],[9,2]);
const half=track([0,1],[12,1],[17,1.5],[21,1.5],[26,2.25]);
const quarter=track([0,1],[29,1],...[1,2,3,4].map(k=>[29+2*k,compoundYear(4).at(k).value]));
function grow({ctx,m}){
  const samples=[sample(1,m.at(height))];
  if(m.t>=9)samples.push(sample(2,m.at(half)));
  if(m.t>=29)samples.push(sample(4,m.at(quarter)));
  glass.paint(ctx,samples);
}
const A=sub("a","n"),B=sub("b","n"),factor=parens(["1 +",frac(1,"n")]);
function formula({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["H","⟶","H +",frac("H","n")],"ein Schritt"],
    [8,["H +",frac("H","n"),"=","H ·",factor],"neue Basis"],
    [17,[A,"=","1 ·",pow(factor,"n")],"ein Jahr"],
    [25,[sub("a",12),"=",pow(parens(frac(13,12)),12),"≈","2,6130"],"zwölf Schritte"]
  ],{size:37});
}
const example=equalProduct([1,new Q(4,3),new Q(4,3),new Q(4,3)]);
function share({ctx,p,m}){
  const k=m.range(10,14)+m.range(17,21)+m.range(23,27);
  balanceBars(ctx,p,example,k,{view:[62,80,636,200],range:1.55});
  label(ctx,"Summe = 5",64,51,{size:24,color:p.ink,align:"left"});
}
function improve({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["0 < u < M < v"],"zwei Faktoren"],
    [8,["(u, v)","⟶","(u + v − M, M)"],"Summe bleibt"],
    [16,["M(u + v − M) − uv"],"Gewinn im Paar"],
    [24,["= (M − u)(v − M) > 0"],"beide positiv"]
  ],{size:36});
}
function increase({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[A,"=","1 ·",pow(factor,"n")],"n + 1 Faktoren"],
    [7,["1 + n ·",factor,"=","n + 2"],"Summe"],
    [14,["M","=",frac("n + 2","n + 1"),"=","1 +",frac(1,"n + 1")],"Mittel"],
    [22,[A,"<",pow("M","n+1"),"=",sub("a","n+1")],"Ausgleich"]
  ],{size:38});
}
function upper({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[B,"=",pow(factor,"n+1"),"=",A,"·",factor],"ein Faktor mehr"],
    [8,[frac(1,B),"=","1 ·",pow(parens(frac("n","n+1")),"n+1")],"n + 2 Faktoren"],
    [16,["M","=",frac("1 + n","n + 2")],"neues Mittel"],
    [23,[frac(1,B),"<",pow(parens(frac("n+1","n+2")),"n+2"),"=",frac(1,sub("b","n+1"))],"Ausgleich"],
    [32,[sub("b","n+1"),"<",B],"Kehrwerte"]
  ],{size:32});
}
const grid=plane([0,24],[1.8,4.2],[75,57,611,231]);
function squeeze({ctx,p,m}){
  chart(ctx,p,grid,{dx:4,dy:.5,xTitle:"Teilung n",yTitle:"Höhe",size:21});
  const n=Math.floor(1+23*m.range(0,20,linear));
  for(let i=1;i<=n;i++){
    const u=a(i),v=u*(1+1/i);
    const low=grid.point(i,u),high=grid.point(i,v);
    line(ctx,[low,high],i===n?p.ink:p.grid,2.2);
    dot(ctx,...low,5.5,p.other,p.paper,1.4);
    dot(ctx,...high,5.5,p.mark,p.paper,1.4);
  }
  const u=a(n),v=u*(1+1/n);
  label(ctx,"n = "+n+"      "+decimal(u,5)+"  …  "+decimal(v,5),380,365,{size:26,color:p.ink});
  group(ctx,{opacity:m.range(23,27)},()=>{
    line(ctx,[grid.point(0,Math.E),grid.point(24,Math.E)],p.ink,2.4,[4,6]);
    label(ctx,"e",713,grid.y(Math.E),{size:32,color:p.ink,face:"Fraunces"});
  });
}
function final({ctx,p,m}){
  glass.paint(ctx,[sample(10),sample(100),sample(10000)],{light:2,mist:.48});
  group(ctx,{opacity:1-m.range(8,13)},()=>{
    box(ctx,161,124,413,116,"#0a2828ed",20,"#ffdf84");
    notation(ctx,p,["e","≈","2,718 281 828"],367,183,{size:38,width:360,ink:"#fff0c1"});
  });
}
sequence([
  {paint:grow,paper:"night",lines:[
    [0,"Stell dir ein Jahr mit nur einem Wachstumsschub vor. Die Höhe beginnt bei eins. Einmal die ganze Höhe dazu ergibt zwei."],
    [9,"Jetzt teilen wir das gleiche Jahr in zwei Abschnitte. Pro Abschnitt kommt die Hälfte der jeweils vorhandenen Höhe dazu."],
    [17,"Im ersten Halbjahr ist das ein halber Schritt. Zur Jahresmitte steht die goldene Spitze bei anderthalb."],
    [23,"Der nächste Zuwachs beträgt drei Viertel. Im zweiten Halbjahr wächst auch der erste Zuwachs mit.","1,5 + 0,75 = 2,25"],
    [30,"Bei vier gleich langen Abschnitten kommt jeweils ein Viertel des letzten Wertes hinzu. Die Spitze steigt noch höher.","1,25⁴ = 2,44140625"],
    [39,"Wenn wir das Jahr immer feiner teilen, wächst die Höhe dann über jede Grenze hinaus?"]
  ]},
  {paint:formula,paper:"linen",lines:[
    [46,"Die Anzahl der Abschnitte nennen wir n. Sie ist eine positive ganze Zahl. H ist die Höhe vor einem Schritt."],
    [54,"Klammere H aus. Jeder Schritt multipliziert die aktuelle Höhe mit demselben Faktor."],
    [63,"Vom Startwert eins aus wiederholen wir die Multiplikation n-mal. Das Ergebnis heißt a mit Index n."],
    [71,"Bei zwölf gleich langen Modellmonaten kommen wir auf etwas über 2,61. Die Zahlen steigen bisher. Wir wollen das für jedes n wissen."]
  ]},
  {paint:share,paper:"meadow",lines:[
    [80,"Vergleiche drei und vier Schritte. Die drei Faktoren vier Drittel bekommen einen vierten Partner, die Eins. Das Produkt bleibt gleich.","a₃ = 1 · 4/3 · 4/3 · 4/3"],
    [89,"Die Summe der vier Zahlen ist fünf. Die gestrichelte Linie liegt bei ihrem Mittelwert fünf Viertel."],
    [96,"Von den großen Faktoren fließt der Überschuss zum kleinen. Die Summe bleibt fest, das Produkt wächst."],
    [104,"Jetzt stehen alle vier Faktoren bei fünf Vierteln. Das Produkt ist genau das Ergebnis für vier Schritte.","(4/3)³ < (5/4)⁴"]
  ]},
  {paint:improve,paper:"clay",lines:[
    [112,"Warum hilft der Ausgleich? Bei ungleichen positiven Faktoren gibt es einen unter dem Mittelwert M und einen darüber."],
    [120,"Übertrage v minus M auf u. Ein weiterer Faktor sitzt jetzt genau auf der Ziellinie. Die Summe bleibt erhalten."],
    [128,"Vergleiche das neue und das alte Produkt der beiden Faktoren. Alle übrigen Faktoren sind positiv und bleiben unverändert."],
    [136,"Multipliziere die Klammern zur Probe aus. Der Unterschied ist positiv. Jeder Ausgleich macht das gesamte Produkt größer."],
    [145,"Lass erreichte Mittelwerte stehen. Mit jedem Schritt kommt mindestens einer dazu. Nach endlich vielen Schritten sind alle gleich."]
  ]},
  {paint:increase,paper:"linen",lines:[
    [152,"Zurück zum Jahr. Ergänze die n gleichen Faktoren um eine Eins. So bekommen wir n plus eins Faktoren."],
    [159,"Addiere alle. Aus den n kleinen Brüchen entsteht zusammen eine weitere Eins."],
    [166,"Teile diese Summe durch die Anzahl der Faktoren. Das Mittel ist genau der Faktor, den die feinere Teilung verlangt."],
    [174,"Das Ausgleichen erhöht das Produkt. Die Folge der Jahreshöhen steigt also streng."]
  ]},
  {paint:upper,paper:"tide",lines:[
    [182,"Wir suchen eine obere Schranke. Gib dem Modell einen zusätzlichen Schritt mit demselben Faktor. Nenne das höhere Ergebnis b mit Index n."],
    [190,"Betrachte den Kehrwert. Ergänze wieder eine Eins. Jetzt haben wir n plus zwei Faktoren."],
    [198,"Die n plus eins gleichen Brüche summieren sich zu n. Mit der Eins ergibt das die Summe n plus eins."],
    [205,"Der Ausgleich erhöht auch dieses Produkt. Rechts steht genau der Kehrwert des nächsten oberen Werts."],
    [214,"Beim Zurückdrehen der positiven Brüche kehrt sich das Zeichen um. Die obere Folge fällt streng."]
  ]},
  {paint:squeeze,paper:"meadow",lines:[
    [221,"Unten steigt die eine Folge, oben fällt die andere. Beide bleiben zwischen zwei und vier. Monotone beschränkte Folgen haben Grenzwerte."],
    [230,"Ihr Abstand ist genau ein zusätzlicher Zuwachs. Er ist höchstens vier geteilt durch n und geht damit gegen null.","bₙ − aₙ = aₙ / n ≤ 4 / n"],
    [239,"Es bleibt nur eine gemeinsame Grenze. Diese Zahl nennen wir e. Schon die obere Grenze bei fünf Schritten liegt unter drei.","b₅ = (6/5)⁶ = 2,985984"]
  ]},
  {paint:final,paper:"night",lines:[
    [249,"Die Eulersche Zahl e hat den Näherungswert 2,71828. Jede endliche Teilung liefert noch etwas weniger."],
    [257,"Hier wächst eine Zahl nach einer Regel. Bei einem echten Farn müssten wir erst messen, wie sich Licht, Wasser und Platz auswirken."]
  ]}
],{cover:253});
