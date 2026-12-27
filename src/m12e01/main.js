import { sequence } from "../../shared/math/stage/sequence.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { accumulation,meanStrip } from "../../shared/math/models/primitive.js";
import { plane } from "../../shared/math/models/plane.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { accumulationPanels,meanRectangle,signedRegion } from "../../shared/math/view/accumulation.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { chart } from "../../shared/math/view/chart.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";
import { sub,frac,notation } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";

const f=schoolPolynomial("2t-t²/2","t"),pair=accumulation(f);
const panels=accumulationPanels(pair,{range:[0,4],rateRange:[0,2.4],amountRange:[0,6]});
const g=plane([0,4],[0,2.5],[78,60,428,250]),x=1.5;
const M=sub("M","h"),L=sub("m","h"),D=frac("F(x + h) − F(x)","h");
const I=(a,b)=>integral(a,b,"f(t)","t");
function together({ctx,p,m},end=false){
  const t=m.at(end?track([0,1.5],[4,1.5],[12,3.8,linear]):track([0,.15],[16,3.7,linear],[19,3.7],[24,1.5]));
  panels.paint(ctx,p,t,{full:end,values:true,tangent:end?1:0,top:"Höhe f(t)",bottom:"Gesammelte Fläche F(x)"});
  label(ctx,"x",708,370,{color:p.ink,size:22});
}
function difference({ctx,p,m}){
  const t=x+m.range(1,7),original=1-m.range(10,14);
  const grid=plane([0,4],[0,2.5],[82,56,577,210]);
  chart(ctx,p,grid,{dx:.5,dy:1,yTitle:"f(t)",xTitle:"t"});
  group(ctx,{opacity:original},()=>signedRegion(ctx,p,grid,f.value,0,x,{opacity:.43}));
  signedRegion(ctx,p,grid,f.value,x,t,{positive:p.mark,opacity:.45});
  curve(ctx,grid,f.value,p.ink,{width:4.7});
  for(const z of [x,t]){
    line(ctx,[grid.point(z,0),grid.point(z,f.value(z))],p.ink,2.2,[5,6]);
    dot(ctx,...grid.point(z,f.value(z)),7,p.glow,p.ink,2);
  }
  notation(ctx,p,original?"F(x + h)":"F(x + h) − F(x)",380,362,{size:35});
}
function identity({ctx,p,m}){
  integralLine(ctx,p,["F(x) =",I("a","x")],380,87,{size:38,height:145});
  group(ctx,{opacity:m.range(4,7)},()=>integralLine(ctx,p,["F(x + h) =",I("a","x"),"+",I("x","x + h")],380,208,{size:36,height:118}));
  group(ctx,{opacity:m.range(12,15)},()=>integralLine(ctx,p,["F(x + h) − F(x) =",I("x","x + h")],380,332,{size:33,height:113}));
}
function band(direction,shrink=false){
  return ({ctx,p,m})=>{
    const v=shrink?1-.99*m.range(1,12):1;
    const h=direction*Number(v.toFixed(4));
    const s=meanStrip(f,[2],x,h);
    chart(ctx,p,g,{dx:1,dy:.5,xTitle:"t",yTitle:"f(t) = 2t − t²/2"});
    const bounds=shrink?1:m.range(4,7),average=shrink?1:m.range(12,15);
    meanRectangle(ctx,p,g,f.value,s,{bounds,average});
    const names=[["Maximum",s.upper,p.mark,bounds],["Mittel",s.average,p.ink,average],["Minimum",s.lower,p.other,bounds]];
    for(const [i,[name,q,ink,opacity]] of names.entries()){
      group(ctx,{opacity},()=>{
        label(ctx,name,635,52+i*103,{size:23,color:ink});
        label(ctx,"≈ "+decimal(q.number(),5),635,91+i*103,{size:29,color:ink,weight:600});
      });
    }
    label(ctx,"x = 1,5      h = "+decimal(h)+"      f(x) = 1,875",367,369,{size:26,color:p.ink});
  };
}
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:37});
function approach({ctx,p,m}){
  const unit=139,h0=1-m.range(0,14)*.995;
  const mid=1.875,y=v=>197-(v-mid)*unit;
  line(ctx,[[63,y(mid)],[698,y(mid)]],p.ink,2.5,[7,6]);
  box(ctx,299,y(mid)-24,160,48,p.paper,6);
  label(ctx,"f(x) = 1,875",380,y(mid),{size:24,color:p.ink});
  for(const [i,sign] of [-1,1].entries()){
    const u=i?580:177,s=meanStrip(f,[2],x,sign*Number(h0.toFixed(4)));
    const lo=y(s.lower.number()),hi=y(s.upper.number());
    box(ctx,u-61,hi,122,lo-hi,p.glow+"93");
    line(ctx,[[u-61,lo],[u+61,lo]],p.other,4);
    line(ctx,[[u-61,hi],[u+61,hi]],p.mark,4);
    dot(ctx,u,y(s.average.number()),8,p.ink,p.paper,2);
    label(ctx,sign>0?"von rechts":"von links",u,37,{size:29,color:p.ink});
    label(ctx,"h = "+decimal(s.h.number(),4),u,371,{size:26,color:p.ink});
  }
}
sequence([
  {paint:f=>together(f),paper:"meadow",lines:[
    [0,"Oben steht eine feste Kurve. Eine senkrechte Marke wandert. Bis zu ihr sammeln wir die Fläche über der Achse."],
    [8,"Unten tragen wir bei jeder Stellung die bisherige Fläche als Höhe auf. Bei zwei ist der obere Graph am höchsten."],
    [16,"Danach fällt der obere Graph. Trotzdem steigt der untere weiter, weil oben noch positive Beiträge hinzukommen."],
    [23,"Wie schnell wächst die gesammelte Fläche an einer bestimmten Stelle? Halten wir bei x gleich 1,5 an."]
  ]},
  {paint:difference,paper:"linen",lines:[
    [30,"Bewege den rechten Rand um einen positiven Schritt h weiter. Der rote Streifen kommt neu dazu."],
    [38,"Um wie viel hat sich die untere Höhe geändert? Die alte Fläche kommt in beiden Werten vor."],
    [45,"Subtrahiere die alte Fläche. Alles vor x fällt weg. Die gesamte Änderung steckt in dem einen Streifen."]
  ]},
  {paint:identity,paper:"tide",lines:[
    [53,"Jetzt allgemein. f sei stetig auf einem Intervall und a ein fester Start darin. F ordnet jedem x das orientierte Integral von a bis x zu."],
    [60,"Teile das neue Integral bei x. Diese Regel folgt aus der Addition benachbarter Zeitstücke. Bei vertauschten Grenzen wechselt das Vorzeichen."],
    [69,"Ziehe den alten Wert F(x) ab. Die Identität gilt für beide Richtungen des Schritts, solange beide Stellen im Intervall liegen."]
  ]},
  {paint:band(1),paper:"meadow",lines:[
    [78,"Zuerst h größer als null. Im Beispiel gehen wir von 1,5 bis 2,5. Das höchste Stück der Kurve liegt zwischen den Rändern."],
    [85,"Auf diesem abgeschlossenen Streifen nimmt die stetige Funktion ein Minimum und ein Maximum an. Die Randwerte allein würden das Maximum verfehlen."],
    [93,"Denke den Streifen zu einem gleich breiten Rechteck mit derselben Fläche umgeformt. Seine gestrichelte Oberkante zeigt die mittlere Höhe."],
    [101,"Diese Höhe ist die Fläche geteilt durch die Breite. Sie kann weder kleiner als das Minimum noch größer als das Maximum sein."]
  ]},
  {paint:rows([[0,[L,"≤ f(t) ≤",M]],[8,[L,"· h ≤ F(x + h) − F(x) ≤",M,"· h"]],
    [16,[L,"≤",D,"≤",M]]]),paper:"linen",lines:[
    [109,"Wir nennen die niedrigste Höhe m und die höchste M, jeweils mit dem Index h für das betrachtete Stück."],
    [117,"Multipliziere beide Schranken mit der positiven Breite. Die orientierte Fläche liegt dazwischen. Die Argumentation gilt auch für negative Funktionswerte."],
    [125,"Teile alle drei Ausdrücke durch h. In der Mitte steht der Differenzenquotient von F. Er ist die mittlere Höhe von f im Streifen."]
  ]},
  {paint:band(-1),paper:"meadow",lines:[
    [135,"Und für einen negativen Schritt? Wir gehen jetzt von 1,5 zurück bis 0,5. Das gezeichnete Stück verschwindet aus der bisherigen Fläche."],
    [143,"Die untere und die obere Höhe gehören diesmal zum Intervall von x plus h bis x."],
    [151,"Die Änderung von F ist hier negativ. Aber auch h ist negativ. Der Quotient ist wieder die gewöhnliche mittlere Höhe."]
  ]},
  {paint:({ctx,p,m})=>{
    integralLine(ctx,p,["F(x + h) − F(x) = −",I("x + h","x")],380,84,{size:38,height:142});
    group(ctx,{opacity:m.range(5,8)},()=>integralLine(ctx,p,[D,"=",frac(1,"−h"),"·",I("x + h","x")],380,210,{size:37,height:119}));
    group(ctx,{opacity:m.range(13,16)},()=>notation(ctx,p,[L,"≤",D,"≤",M],380,333,{size:36,height:107}));
  },paper:"tide",lines:[
    [160,"Vertausche die Grenzen des Streifenintegrals. Deshalb steht vor dem Integral ein Minuszeichen."],
    [168,"Teile durch h. Das Minus wandert in den Nenner. Minus h ist bei diesem Schritt die positive Breite."],
    [176,"Damit gilt dieselbe Abschätzung von beiden Seiten. Bei h gleich null wäre der Quotient selbst nicht definiert."]
  ]},
  {paint:band(1,true),paper:"meadow",lines:[
    [184,"Lass die rechte Grenze auf x zulaufen. Alle Stellen des Streifens rücken näher an x."],
    [192,"Die niedrigste und die höchste Höhe nähern sich dem Wert der Kurve bei x. Die mittlere Höhe bleibt dazwischen."]
  ]},
  {paint:approach,paper:"linen",lines:[
    [200,"Links und rechts stehen jetzt nur die beiden Höhenbänder. Jeder dunkle Punkt ist ein Differenzenquotient von F."],
    [207,"Warum schrumpfen beide Bänder auf denselben Wert? Hier brauchen wir die Stetigkeit von f an der Stelle x."],
    [215,"Für jede gewünschte Genauigkeit gibt es eine Umgebung von x, in der alle Werte von f weniger als diese Vorgabe von f(x) abweichen."]
  ]},
  {paint:rows([[0,["0 < |h| < δ"]],[7,["f(x) − ε <",L,"≤",M,"< f(x) + ε"]],
    [15,["f(x) − ε <",D,"< f(x) + ε"]],[24,"F′(x) = f(x)"]]),paper:"tide",lines:[
    [224,"Wähle zu jedem positiven Epsilon eine solche Umgebung mit Radius Delta. Ein kürzerer Schritt bleibt mit dem ganzen Streifen darin."],
    [231,"Minimum und Maximum werden im Streifen angenommen. Auch sie liegen deshalb innerhalb des Epsilonbandes."],
    [239,"Damit liegt der Differenzenquotient selbst darin. Das ist genau die Grenzwertaussage für die Ableitung."],
    [248,"Im Inneren des Intervalls hat die Integralfunktion die Ableitung f. Am Rand gilt die passende einseitige Aussage."]
  ]},
  {paint:f=>together(f,true),paper:"meadow",lines:[
    [256,"Oben die Höhe von f, unten die Tangente an F. Die Zahl, die oben als Höhe erscheint, misst unten die Steigung."],
    [264,"Ist f positiv, wächst F. Wenn f negativ wird, fällt F. Der Hauptsatz verbindet eine angesammelte Größe mit ihrer momentanen Änderung."]
  ]}
],{cover:12});
