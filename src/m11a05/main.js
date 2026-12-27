import { sequence } from "../../shared/math/stage/sequence.js";
import { tolerance } from "../../shared/math/view/tolerance.js";
import { limitPlot } from "../../shared/math/view/limits.js";
import { notation,frac,sub } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { band,inverseTail } from "../../shared/math/models/limits.js";
import { plane } from "../../shared/math/models/plane.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label,arrow,group } from "../../shared/math/view/draw.js";
import { ribbon } from "../../shared/math/material/ribbon.js";

const value=n=>new Q(3,n).add(2);
function jaws({ctx,p,m,index}){
  const n=[4,6,7,7,13][index],epsilon=Math.round(50-25*m.range(26,32))/100;
  const a=value(n),b=band(2,epsilon);
  tolerance(ctx,p,b,{reading:a,from:1,to:3,step:.25,caption:"n = "+n+"         ε = "+decimal(epsilon,2),
    footer:"Abstand  3/"+n+(b.side(a)?"   ·   außerhalb":"   ·   im offenen Band")});
}
function dots({ctx,p,m}){
  const e=Math.round(100-50*m.range(7,11)-25*m.range(17,21))/100;
  const b=band(2,e),N=Number(inverseTail(3,b.r));
  limitPlot(ctx,p,plane([0,18],[.75,4],[69,53,636,253]),{value,from:2,band:b,entry:N,
    axes:{dx:1,dy:.5,xTitle:"n",yTitle:"aₙ"},focus:m.t>25?13:null,
    title:"ε = "+decimal(e,2)+"     ·     erster sicherer Index N = "+N});
}
function rules({ctx,p,m,index}){
  const rows=[["ε > 0","wird vorgegeben"],["N ≥ 1","darf von ε abhängen"],["n ≥ N","ist frei wählbar"]];
  for(const [i,[what,why]] of rows.entries()){
    const x=135+245*i;
    group(ctx,{opacity:i?m.stagger(i-1,10,9,2):1},()=>{
      ribbon(ctx,x,147,what,{w:193,h:91,size:41,tint:i===1?"#ffdc88":"#e6eed9"});
      label(ctx,why,x,237,{color:p.ink,size:24,max:226});
      if(i)arrow(ctx,[x-143,147],[x-101,147],p.mark,3);
    });
  }
  label(ctx,"Wer wählt wann?",380,46,{size:31,color:p.ink,face:"Fraunces"});
  if(index>=3)notation(ctx,p,["|",sub("a","n"),"− 2 | < ε"],380,328,{size:44,ink:p.other});
}
function argument({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["|",sub("a","n"),"− 2 |","=",frac(3,"n")],"n ≥ 1"],
    [10,[frac(3,"n"),"< ε   ⇔   n >",frac(3,"ε")],"ε > 0"],
    [20,["N =", "⌊",frac(3,"ε"),"⌋ + 1"],"ganzer Index"],
    [31,["n ≥ N ⇒",frac(3,"n"),"≤",frac(3,"N"),"< ε"],"ganzer Rest"]
  ]);
}
function reverse({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,["∃ N", "∀ ε > 0", "∀ n ≥ N", ":", "|",sub("a","n"),"− 2 | < ε"]],
    [9,["n = N",",","ε =",frac(3,"2N")]],
    [18,["|",sub("a","N"),"− 2 |","=",frac(3,"N"),"=", "2ε > ε"]]
  ]);
}
function end({ctx,p,m}){
  const n=30+Math.round(m.range(3,10));
  tolerance(ctx,p,band(2,.1),{from:1.85,to:2.15,step:.05,reading:value(n),
    caption:"ε = 0,1        N = 31        n = "+n,
    footer:n===30?"3/30 = 0,1      ·      Rand":"3/31 < 0,1      ·      und alle späteren"});
}
sequence([
 {paper:"linen",paint:jaws,lines:[
  [0,"Unser Zeiger steht bei zwei plus drei durch n. Erlaubt ist eine Abweichung von weniger als einem halben Schritt von der Zwei. Bei n gleich vier ist sie noch zu groß.","aₙ = 2 + 3/n     für n ≥ 1"],
  [10,"Bei n gleich sechs berührt der Zeiger den rechten Rand. Drei Sechstel sind genau ein Halb. Die Öffnung ist ein offenes Intervall."],
  [18,"Beim nächsten Index passt der Wert hinein. Drei Siebtel sind weniger als ein Halb. Für alle größeren Indizes nimmt der Abstand weiter ab."],
  [27,"Die Lehre wird enger. Bei einem Viertel Toleranz reicht derselbe Index sieben nicht mehr aus."],
  [36,"Zwölf trifft jetzt den Rand. Dreizehn liegt erstmals im Inneren. Das Band bestimmt, ab wann wir sicher sind."]
 ]},
 {paper:"tide",paint:dots,lines:[
  [45,"Stelle die Messungen ab dem zweiten Schritt nebeneinander. Die erlaubte Abweichung in jede Richtung heißt Epsilon. Hier beträgt sie zunächst eins."],
  [53,"Halbiere Epsilon. Der Startindex N springt von vier auf sieben. Nur Punkte innerhalb des offenen Bandes sind gefüllt."],
  [63,"Halbiere noch einmal. Jetzt beginnt der ganze sichere Abschnitt bei dreizehn."],
  [71,"Der Pfeil reicht gedanklich über den Bildrand hinaus. Auch ab vierzehn, hundert oder einer Million wäre das Versprechen erfüllt."]
 ]},
 {paper:"night",paint:rules,lines:[
  [80,"Zuerst darf jemand jede positive Toleranz vorgeben. Selbst eine Zahl mit tausend Nullen nach dem Komma vor der ersten Eins ist erlaubt."],
  [90,"Dann dürfen wir eine passende natürliche Zahl N nennen. Sie darf sich mit dem verlangten Abstand ändern."],
  [100,"Jetzt wählt die andere Person irgendeinen Index n ab unserem N. Sie darf gerade den ersten oder einen beliebig späten nehmen."],
  [110,"Immer muss der Abstand zur Zwei kleiner als Epsilon sein. Gelingt das für jede positive Vorgabe, konvergiert die Folge gegen zwei."]
 ]},
 {paper:"linen",paint:argument,lines:[
  [120,"Zeige das Versprechen mit Buchstaben. Der Betrag ist der Abstand, gleichgültig auf welcher Seite der Zwei man steht. Hier ist drei durch n positiv."],
  [130,"Multipliziere die Ungleichung mit dem positiven n und teile durch das positive Epsilon. Beide Male bleibt die Richtung erhalten."],
  [140,"Wähle die größte ganze Zahl, die höchstens drei durch Epsilon ist, und addiere eins. Auch bei ganzzahligem Quotienten ist N damit strikt größer."],
  [151,"Für jeden Index ab N ist der Bruch höchstens drei durch N. Erst die letzte Ungleichung ist strikt. Damit sind alle späteren Werte erfasst."],
  [160,"Das Zeichen ∀ heißt für jedes, ∃ heißt es gibt. Lies die Reihenfolge von links nach rechts.","∀ ε > 0   ∃ N ≥ 1   ∀ n ≥ N   |aₙ − 2| < ε"]
 ]},
 {paper:"clay",paint:reverse,lines:[
  [169,"Vertausche die ersten beiden Zeichen. Nun müssten wir einen einzigen Startindex nennen, bevor die Toleranz feststeht. Kann das hier funktionieren?"],
  [178,"Nimm genau diesen Startindex als Test. Wähle als Toleranz die Hälfte seines Abstands zur Zwei. Das ist eine erlaubte positive Zahl."],
  [187,"Der erste zu prüfende Abstand ist schon doppelt so groß wie erlaubt. Die vertauschte Aussage würde verlangen, dass die Folge ab N exakt zwei ist."]
 ]},
 {paper:"meadow",paint:end,lines:[
  [197,"Zurück an der Lehre. Erst jetzt erfahren wir die Toleranz, ein Zehntel. Dreißig genügt noch nicht."],
  [206,"Wir nennen einunddreißig. Wer danach auch immer einen Index ab einunddreißig wählt, trifft das Innere der Öffnung."]
 ]}
],{cover:20});
