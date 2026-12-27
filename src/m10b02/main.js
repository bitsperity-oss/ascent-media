import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { mapping } from "../../shared/math/view/mapping.js";
import { plane } from "../../shared/math/models/plane.js";
import { exponential,logarithm } from "../../shared/math/models/exp.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { expGraph,expPath } from "../../shared/math/view/exp.js";
import { reflectGraph } from "../../shared/math/view/inverse.js";
import { line,group,dot,label } from "../../shared/math/view/draw.js";
import { notation,pow,frac,sub,parens } from "../../shared/math/view/notation.js";
import { decimal } from "../../shared/math/view/plot.js";
import { glow } from "../../shared/math/material/fireflies.js";
import { dyeBowl } from "../../shared/math/material/dye.js";

const log=(base,x)=>[sub("log",base),parens(x)];
const h=plane([-3,5],[-3,5],[51,44,308,308],true);
const grow=exponential(1,2),fade=exponential(1,.5);
function equation(ctx,p,text,y,ink=p.ink,size=34){
  notation(ctx,p,text,563,y,{size,width:345,height:100,ink});
}
function correspondence({ctx,p,m}){
  const reverse=m.t>=15;
  const phase=m.after(reverse?15:0);
  const a=m.t<8?4:m.t<22?1:m.t<29?3:2;
  mapping(ctx,p,{left:["−2","−1","0","1","2"],right:["1/4","1/2","1","2","4"],
    pairs:[0,1,2,3,4].map(i=>[i,i]),x:117,u:383,top:50,bottom:350,w:100,r:27,
    reverse,time:Array.from({length:5},(_,i)=>phase.stagger(i,.4,0,1.3)),accent:[a]});
  const v=["1/4","1/2","1","2","4"][a];
  notation(ctx,p,[pow(2,decimal(a-2)),"=",v],605,119,{size:35,width:250});
  if(reverse)notation(ctx,p,[log(2,v),"=",decimal(a-2)],605,264,{size:33,width:272,ink:p.mark});
}
function fold({ctx,p,m}){
  const t=m.at(track([0,-2],[6,0],[12,1],[19,2],[36,2],[48,-1],[56,0]));
  const turn=m.range(22,31),y=grow.value(t);
  coordinateWindow(ctx,p,h,{size:20});
  reflectGraph(ctx,p,h,expPath(h,grow),[t,y],{phase:turn,axis:m.t>=16,ink:turn===0?p.mark:p.other});
  equation(ctx,p,["y","=",pow(2,"x")],49,p.mark);
  equation(ctx,p,[Number.isInteger(t)?"(":"≈ (",decimal(t,2),"|",decimal(y,2),")"],114,p.mark);
  if(m.t>=16)equation(ctx,p,["y","=","x"],190);
  group(ctx,{opacity:m.range(26,32)},()=>{
    equation(ctx,p,[Number.isInteger(t)?"(":"≈ (",decimal(y,2),"|",decimal(t,2),")"],273,p.other);
    equation(ctx,p,["y","=",log(2,"x")],351,p.other);
  });
}
function inspect({ctx,p,m}){
  const reverse=m.t>=22,f=reverse?fade:grow;
  coordinateWindow(ctx,p,h,{size:20});
  expGraph(ctx,p,h,f,{inverse:true,ink:p.other,marks:[-2,-1,0,1,2]});
  const t=m.at(track([0,2],[7,0],[16,-2.8],[22,-2],[30,0],[39,2.7]));
  const x=f.value(t),point=h.point(x,t);
  line(ctx,[h.point(x,0),point,h.point(0,t)],p.mark,3,[5,6]);
  glow(ctx,...point,29,p.mark);
  dot(ctx,...point,5.6,p.mark,p.ink,1.8);
  equation(ctx,p,["y","=",log(reverse?"0,5":2,"x")],70,p.other);
  equation(ctx,p,["x",Number.isInteger(t)?"=":"≈",decimal(x,3)],172);
  equation(ctx,p,["y",Number.isInteger(t)?"=":"≈",decimal(t,2)],246,p.mark);
  label(ctx,reverse?"fallend":"steigend",559,334,{color:p.ink,size:33,face:"Fraunces"});
}
function conditions({ctx,p,m}){
  const stage=m.t<11?0:m.t<21?1:m.t<31?2:3;
  const texts=[
    [[pow("q","r"),"=","u"],["r","=",log("q","u")]],
    [[pow(1,"r"),"=",1],[pow(1,2),"=",pow(1,3)]],
    [[pow(0,"−1"),"   nicht definiert"], [pow(parens("−2"),frac(1,2)),"∉","ℝ"]],
    [[pow("q","r"),">",0],["u",">",0]]
  ][stage];
  const start=[0,11,21,31][stage];
  for(const [i,t] of texts.entries()){
    group(ctx,{opacity:m.after(start).stagger(i,2.7,0,1.2)},()=>notation(ctx,p,t,380,78+i*119,
      {size:49,width:670,height:104,ink:i?p.mark:p.ink}));
  }
  const clues=["q ≠ 1","q > 0","u > 0"];
  for(const [j,s] of clues.entries()){
    if(stage>=j+1)label(ctx,s,158+j*222,334,{size:34,color:p.ink});
  }
}
function examples({ctx,p,m}){
  const a=m.t<10?0:m.t<20?1:2;
  const [base,u,r]=[[3,9,2],[3,frac(1,9),"−2"],[frac(1,2),frac(1,4),2]][a];
  const phase=m.after(a*10);
  notation(ctx,p,[log(base,u),"=",phase.t<4?"?":r],380,94,{size:57,width:650,height:135});
  group(ctx,{opacity:phase.range(2,5)},()=>{
    notation(ctx,p,[pow(a===2?parens(base):base,r),"=",u],380,271,{size:53,width:650,height:130,ink:p.other});
  });
}
const sample=dyeBowl(730);
function missing({ctx,p,m}){
  const exponent=logarithm(.5,.4),t=2*exponent;
  sample(ctx,175,173,140,.4,{time:m.reduced?0:m.t});
  label(ctx,"40 %",174,357,{size:41,color:p.mark});
  const rows=[[pow(parens("0,5"),frac("t",2)),"=","0,4"],
    [frac("t",2),"=",log("0,5","0,4")],
    ["t","≈",decimal(t,3),"h"],["≈ 2 h 39 min"]];
  for(const [i,y] of [58,168,275,353].entries()){
    group(ctx,{opacity:m.stagger(i,7,0,3)},()=>notation(ctx,p,rows[i],527,y,{size:37,width:376,height:99,ink:i===3?p.mark:p.ink}));
  }
}
sequence([
 {paper:"linen",paint:correspondence,lines:[
  [0,"Die Zeit aus dem Farbstoffbild ist im Exponenten versteckt. Beginnen wir mit der vertrauten Basis zwei. Zwei hoch zwei ergibt vier."],
  [8,"Auch negative Exponenten sind erlaubt. Zwei hoch minus eins ergibt ein Halb. Die linke Seite der Zuordnung enthält Exponenten."],
  [15,"Drehe die Pfeile um. Bei welchem Exponenten ist das Ergebnis ein Halb? Dieser gesuchte Exponent heißt Logarithmus von einem Halb zur Basis zwei."],
  [23,"Die tiefgestellte Zwei ist die Basis. Die Zahl in der Klammer heißt Argument. Das Ergebnis ist ein Exponent."],
  [30,"Die Eins liefert null, denn jede positive Basis hoch null ist eins.","log₂(1) = 0"]
 ]},
 {paper:"night",paint:fold,lines:[
  [38,"Der Lichtpunkt folgt jetzt y = 2ˣ. Nach rechts steigt der Wert, nach links wird er kleiner. Er bleibt positiv."],
  [46,"Jede positive Höhe gehört zu genau einem x. Die Kurve ist streng steigend, stetig und kommt links beliebig nah an null, rechts beliebig hoch."],
  [55,"Der Punkt bei zwei und vier soll rückwärts gelesen werden. Als Scharnier dient die Gerade y = x."],
  [62,"Klappe den Graphen um diese Gerade. Auf beiden Achsen hat eine Einheit genau dieselbe Länge."],
  [70,"Aus dem Punkt (2 | 4) wird (4 | 2). Die Spiegelung tauscht beide Koordinaten."],
  [78,"Verfolge auch negative Exponenten. Der Punkt (−1 | 0,5) liefert (0,5 | −1). Das Argument bleibt positiv."],
  [86,"Der gespiegelte Graph ist der Graph der Umkehrfunktion. Aus jeder ursprünglichen Höhe wird eine neue Eingabe."]
 ]},
 {paper:"tide",paint:inspect,lines:[
  [94,"Jetzt blenden wir die Ausgangskurve aus. Von eins nach rechts ist der Logarithmus zur Basis zwei positiv."],
  [102,"Zwischen null und eins bekommen wir negative Exponenten. Für null selbst gibt es keinen."],
  [110,"Die senkrechte Achse ist eine Asymptote. Ganz dicht daneben gibt es immer noch kleinere positive Argumente."],
  [117,"Wechseln wir zur Basis ein Halb. Eine größere Eingabe liefert jetzt einen kleineren Logarithmus."],
  [126,"Die Potenzfunktion fällt streng. Auch ihre Umkehrfunktion fällt streng. Beide Richtungen bleiben eindeutig."]
 ]},
 {paper:"linen",paint:conditions,lines:[
  [136,"Die beiden Zeilen übersetzen dieselbe Beziehung. Der Logarithmus liefert genau den Exponenten, den die Basis braucht."],
  [147,"Die Basis eins scheidet aus. Jeder Exponent ergäbe eins. Beim Rückwärtslesen fehlte die Eindeutigkeit."],
  [157,"Null hat keinen Kehrwert. Bei einer negativen Basis wäre schon der Exponent ein Halb im Reellen unmöglich. Wir brauchen die Potenz für alle reellen Exponenten."],
  [167,"Das Argument muss positiv sein. Kein endlicher reeller Exponent erzeugt bei dieser Basis null oder eine negative Zahl."],
  [175,"Damit ist alles festgelegt. q ist positiv und verschieden von eins. Das Argument u ist positiv. Das Ergebnis r kann jede reelle Zahl sein."]
 ]},
 {paper:"meadow",paint:examples,lines:[
  [184,"Lies zuerst die Basis. Drei hoch welche Zahl ergibt neun? Zwei. Prüfe jede Antwort mit einer Potenz."],
  [194,"Was ergibt ein Neuntel? Der Kehrwert von drei zum Quadrat. Also ist der Exponent minus zwei."],
  [204,"Und jetzt ein Halb als Basis. Wie oft brauchst du den Faktor ein Halb für ein Viertel? Genau zweimal."]
 ]},
 {paper:"dusk",paint:missing,lines:[
  [214,"Im Bild waren vierzig von hundert übrig. Teilen durch hundert ergibt 0,4. Der Exponent zählt Zweistundenspannen."],
  [222,"Jetzt können wir den Exponenten benennen. Er ist der Logarithmus von 0,4 zur Basis 0,5."],
  [230,"Verdopple das Ergebnis für die Stunden. Der Rechner liefert ungefähr 2,644 Stunden. Der Bruchteil einer Stunde entspricht rund 39 Minuten."],
  [240,"Die Probe mit der ungerundeten Zeit ergibt 40 %. Unser Foto liegt wie erwartet zwischen zwei und vier Stunden."]
 ]}
],{cover:73});
