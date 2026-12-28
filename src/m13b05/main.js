import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { hornStage } from "../../shared/math/scenes/horn.js";
import { tailWindow,restBar } from "../../shared/math/view/tail-window.js";
import { decimal } from "../../shared/math/view/plot.js";
import { fixedBar } from "../../shared/math/view/fixed-bar.js";
import { line,box,label,group } from "../../shared/math/view/draw.js";
import { frac,pow,sub,notation } from "../../shared/math/view/notation.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";

const horn=hornStage(),window1=tailWindow(1),window2=tailWindow(2);
const reciprocal=frac(1,"x"),square=frac(1,pow("x",2));
const I=(f,end="R")=>integral(1,end,f);
const R1=track([0,2],[5,2],[14,4],[19,4],[25,6]);
function cut({ctx,p,m}){
  const x=m.at(R1);
  horn(ctx,p,m.reduced?0:m.t,{x,cut:true,scale:111,pitch:-.42});
  box(ctx,333,270,321,89,"#071d2ad9",14);
  label(ctx,"1 ≤ x ≤ R",494,294,{color:p.ink,size:26});
  label(ctx,"R "+(Number.isInteger(x)?"= ":"≈ ")+decimal(x,2),494,334,{color:p.mark,size:29});
}
function define({ctx,p,m}){
  integralLine(ctx,p,["F(R) =",I("f(x)")],380,78,{size:44,height:127});
  group(ctx,{opacity:m.range(7,9)},()=>integralLine(ctx,p,[I("f(x)","∞"),"=",sub("lim","R → ∞"),"F(R)"],380,220,{size:44,height:130}));
  group(ctx,{opacity:m.range(16,18)},()=>label(ctx,"Konvergenz     ·     endlicher Grenzwert",380,344,{color:p.mark,size:29}));
}
const cutoff=track([0,1],[9,2],[17,4],[24,8],[28,8]);
function drawArea({ctx,p,m},squared){
  const R=m.at(cutoff),board=squared?window2:window1,ink=squared?p.other:p.mark;
  const data=board.paint(ctx,p,R,{title:squared?"1/x²":"1/x",ink,grouped:true});
  label(ctx,"R "+(Number.isInteger(R)?"= ":"≈ ")+decimal(R,2),135,357,{size:27,color:p.ink});
  label(ctx,"Fläche ≈ "+decimal(data.area,4),482,357,{size:28,color:ink});
}
function derive({ctx,p,m},squared){
  const ink=squared?p.other:p.mark,name=squared?"G":"F";
  integralLine(ctx,p,[name+"(R) =",I(squared?square:reciprocal)],380,69,{size:41,height:115,ink});
  group(ctx,{opacity:m.range(8,10)},()=>integralLine(ctx,p,["=",evaluateAt(1,"R",squared?["−",reciprocal]:"ln x",ink)],
    380,201,{size:43,height:112}));
  group(ctx,{opacity:m.range(17,19)},()=>notation(ctx,p,squared?
    ["= −",frac(1,"R"),"+ 1 = 1 −",frac(1,"R")]:["= ln R − ln 1 = ln R"],380,325,{size:42,height:99}));
}
function blocks({ctx,p,m}){
  const count=5;
  label(ctx,"Neuer Beitrag bei jeder Verdopplung von R",380,34,{color:p.ink,size:26,face:"Fraunces"});
  label(ctx,"1/x",51,118,{color:p.mark,size:26});
  label(ctx,"1/x²",51,272,{color:p.other,size:26});
  for(let i=0;i<count;i++){
    const a=2**i,b=2*a,x=93+126*i;
    const gain=board=>board.F.cut(b).area-board.F.cut(a).area;
    const A=gain(window1),B=gain(window2);
    const u=m.stagger(i,4,0,2.1);
    line(ctx,[[x,192],[x+115,192]],p.ink,1.8);
    line(ctx,[[x,341],[x+115,341]],p.ink,1.8);
    fixedBar(ctx,x,x+115,192,192-139*A,p.mark,{phase:u,fill:p.mark+"94",outline:0,cap:1.8});
    fixedBar(ctx,x,x+115,341,341-139*B,p.other,{phase:u,fill:p.other+"bf",outline:0,cap:1.8});
    label(ctx,a+" → "+b,x+57,372,{size:21,color:p.ink});
    group(ctx,{opacity:u},()=>{
      label(ctx,"ln 2",x+57,74,{color:p.mark,size:24});
      label(ctx,"1/"+b,x+57,315-139*B,{size:24,color:p.other});
    });
  }
}
function rest({ctx,p,m}){
  const R=m.at(track([0,2],[7,4],[13,10],[20,100],[24,100],[30,101],[34,101]));
  const q=window2.F.cut(R);
  notation(ctx,p,["G(R) = 1 −",frac(1,"R")],380,68,{size:43,ink:p.other});
  notation(ctx,p,["1 − G(R) =",frac(1,"R")],380,185,{size:41,ink:p.mark});
  restBar(ctx,p,q,{y:267,h:42});
}
const walk=track([0,2],[9,4],[14,6],[24,6]);
function back({ctx,p,m}){
  const x=m.at(walk);
  const {horn:body}=horn(ctx,p,m.reduced?0:m.t,{x,scale:108,pitch:-.3,cut:true});
  const V=body.section(x-1).V;
  box(ctx,197,271,484,98,"#0b2132e6",17);
  label(ctx,"V(R) = π (1 − 1/R)",438,299,{color:p.ink,face:"Fraunces",size:30});
  label(ctx,"Bis hier ≈ "+decimal(V,3)+"    ·    Rest ≈ "+decimal(Math.PI/x,3),438,343,{color:p.other,size:24});
}
sequence([
  {paint:cut,paper:"night",lines:[
    [0,"Wo schneiden wir einen Trichter ab, der kein Ende hat? Zunächst an einer Stelle, die wir erreichen können. Sie heißt R."],
    [8,"Wir messen von 1 bis zum Schnitt. Alles dahinter lassen wir weg. Auch für ein größeres R beginnen wir wieder bei 1."],
    [16,"Wir betrachten zwei Größen. Unter dem Profil liegt eine ebene Fläche. Der rotierte Körper besteht aus Querschnitten mit der Fläche π mal dem Quadrat des Radius."]
  ]},
  {paint:define,paper:"linen",lines:[
    [25,"Sei f auf jedem [1, R] stetig. Nenne den Wert des Integrals von 1 bis R kurz F(R). Er hängt von der Grenze R ab."],
    [32,"Nun lassen wir R ohne obere Schranke wachsen. Genau diesen Grenzübergang bezeichnet das Integral mit dem Unendlichzeichen."],
    [41,"Wir nennen das uneigentliche Integral konvergent, wenn der Grenzwert existiert und endlich ist. Unendlich ist hier keine einzusetzende Zahl."]
  ]},
  {paint:frame=>drawArea(frame,false),paper:"meadow",lines:[
    [51,"Beginnen wir beim Radius selbst. Die Kurve fällt, doch die Fläche wächst mit jedem zusätzlichen Streifen."],
    [60,"Auf dem Weg von zwei zu vier halbiert sich die Höhe am rechten Rand. Dafür ist der neue Abschnitt doppelt so breit wie der erste."],
    [69,"Und zwischen vier und acht? Die Streifen sehen immer flacher aus. Das allein beantwortet die Frage nach der Gesamtfläche noch nicht."]
  ]},
  {paint:frame=>derive(frame,false),paper:"clay",lines:[
    [78,"Für die ebene Fläche summieren wir den Kehrwert. Alle Stellen sind positiv. Hier gibt es keine Lücke am unteren Rand."],
    [86,"Welche Funktion hat die Ableitung eins durch x? Auf diesem Intervall können wir den natürlichen Logarithmus verwenden."],
    [95,"Bei eins ist der Logarithmus null. Übrig bleibt ln R. Selbst eine sehr hohe Schranke M wird übertroffen. Wähle dazu R größer als e hoch M."],
    [104,"Damit wächst die Fläche unbegrenzt. Das erste uneigentliche Integral divergiert gegen plus unendlich."]
  ]},
  {paint:frame=>drawArea(frame,true),paper:"tide",lines:[
    [113,"Für das Volumen quadrieren wir den Radius. Den konstanten Faktor π lassen wir noch beiseite. Die zweite Kurve startet ebenfalls bei eins."],
    [122,"Bis zwei sammelt sich eine halbe Flächeneinheit. Bei vier sind es insgesamt drei Viertel."],
    [131,"Bis acht erreichen wir sieben Achtel. Liegt die Grenze wirklich bei eins oder wird sie nur sehr spät überschritten?"]
  ]},
  {paint:frame=>derive(frame,true),paper:"linen",lines:[
    [140,"Schreibe den Kehrwert des Quadrats als x hoch minus zwei. Beim Integrieren steigt der Exponent um eins."],
    [148,"Teile durch den neuen Exponenten minus eins. Prüfe durch Ableiten. Aus minus eins durch x entsteht plus eins durch x²."],
    [157,"Beim Einsetzen der unteren Grenze wird minus eins abgezogen. Es bleibt eins minus eins durch R. Dieser Wert ist immer kleiner als eins."]
  ]},
  {paint:blocks,paper:"night",lines:[
    [167,"Vergleiche die Abschnitte von a bis 2a. Jede Säule zeigt den ganzen Flächenzuwachs. Der Maßstab ist für alle gleich."],
    [175,"Oben liefert die Differenz ln(2a) minus ln a immer ln 2. Die Beiträge bleiben gleich groß."],
    [183,"Unten liefert die Differenz 1/a minus 1/(2a) nur noch 1/(2a). Die Beiträge halbieren sich. Du erkennst die geometrische Reihe wieder."]
  ]},
  {paint:rest,paper:"meadow",lines:[
    [193,"Für jede reelle Grenze R, auch zwischen den Verdopplungen, kennen wir den Abstand zu eins genau. Der helle Rest rechts ist eins durch R."],
    [202,"Wenn der Rest kleiner als ein Hundertstel werden soll, reicht R gleich hundert noch nicht. Dort ist er genau ein Hundertstel."],
    [213,"Jede Grenze größer als hundert genügt. Allgemein reicht für jede positive Fehlerschranke ε die Bedingung R größer als eins durch ε. Damit ist der Grenzwert eins bewiesen."]
  ]},
  {paint:back,paper:"night",lines:[
    [226,"Für den Trichter setzen wir π wieder ein. Vom Anfang bis R beträgt das Volumen π mal die gesamte Klammer, in Volumeneinheiten."],
    [235,"Der Rest π durch R wird beliebig klein. Das Volumen nähert sich π. Die ebene Fläche unter dem Profil bleibt trotzdem unbegrenzt."]
  ]}
],{cover:8});
