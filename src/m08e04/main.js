import { sequence } from "../../shared/math/stage/sequence.js";
import { group,dot,label,line,box } from "../../shared/math/view/draw.js";
import { slat } from "../../shared/math/material/slat.js";
import { linen } from "../../shared/math/material/cloth.js";
import { landscape } from "../../shared/math/material/valley.js";
import { proofLines } from "../../shared/math/view/reason.js";
import { coordinateWindow,straight } from "../../shared/math/view/system.js";
import { plane } from "../../shared/math/models/plane.js";
import { track } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";
import { decimal } from "../../shared/math/view/plot.js";

const sky=landscape(),g=plane([-4,6],[-2,8],[66,51,373,299]);
function room(ctx,m){
  sky(ctx,760,400,"lake",412);
  linen(ctx,760,450,m.reduced?0:m.t,{y:403});
}
function before({ctx,p,m}){
  room(ctx,m);
  const x=m.t<10?"x":m.t<18?"2":"x";
  slat(ctx,380,102,x+"² − 4",{w:309,h:91,size:49,pin:true});
  line(ctx,[[195,182],[565,182]],p.ink,6);
  slat(ctx,380,252,x+" − 2",{w:309,h:91,size:49,seed:327,pin:true});
  group(ctx,{opacity:m.range(4,8)},()=>{
    box(ctx,180,325,400,58,p.paper,17);
    label(ctx,x==="2"?"0 / 0  ·  nicht definiert":"x ≠ 2",380,354,{size:31,color:p.mark});
  });
}
function reduce({ctx,p,m}){
  room(ctx,m);
  const cut=m.range(17,21),fade=1-m.range(24,30),join=m.range(31,37);
  const u=m.range(0,5);
  slat(ctx,380,108,"x² − 4",{w:254,opacity:1-2*u,size:46});
  const style={opacity:fade,cut,size:41,w:209,tint:"#ffd3ad",seed:321};
  group(ctx,{opacity:fade},()=>{
    line(ctx,[[103,178],[657,178]],p.ink,5);
    slat(ctx,mix(380,239,u),246,"(x − 2)",{...style,opacity:1});
  });
  group(ctx,{opacity:Math.max(0,2*u-1)},()=>{
    slat(ctx,239,108,"(x − 2)",style);
    dot(ctx,380,108,5*fade,p.ink);
    slat(ctx,mix(521,380,join),mix(108,167,join),join===1?"x + 2":"(x + 2)",{w:209,size:41,tint:"#c5f2d3"});
  });
  box(ctx,182,324,396,59,p.paper,18);
  label(ctx,"x ≠ 2",380,354,{color:p.mark,size:34});
}
function examples({ctx,p,m}){
  const pos=m.t<13?0:m.t<25?1:2;
  const [x,n,d,q]=[[5,21,3,"7"],[-2,0,-4,"0"],[2,0,0,"nicht definiert"]][pos];
  label(ctx,"x = "+decimal(x),380,47,{size:41,color:p.mark});
  for(const [i,t] of ["ursprünglich","vereinfacht"].entries()){
    label(ctx,t,186+388*i,104,{size:29,color:p.ink});
  }
  slat(ctx,186,174,decimal(n),{w:185,h:65});
  line(ctx,[[70,226],[302,226]],p.ink,4);
  slat(ctx,186,277,decimal(d),{w:185,h:65});
  slat(ctx,568,221,decimal(x)+" + 2",{w:270,h:88});
  group(ctx,{opacity:m.range([1,14,26][pos],[5,18,30][pos])},()=>{
    label(ctx,q,186,359,{size:32,color:p.mark});
    label(ctx,String(x+2),568,359,{size:34,color:p.other});
  });
}
const walk=track([0,0],[6,0],[14,1.5],[20,1.5],[21,3,"cut"],[29,2.5]);
function gap({ctx,p,m}){
  coordinateWindow(ctx,p,g,{dy:2});
  straight(ctx,g,[1,-1,-2],p.other);
  const x=Math.round(100*m.at(walk))/100,y=x+2;
  group(ctx,{opacity:1-m.range(30,33)},()=>{
    line(ctx,[g.point(x,0),g.point(x,y),g.point(0,y)],p.mark,2.2,[4,5]);
    dot(ctx,...g.point(x,y),8,p.mark,p.ink,1.8);
  });
  dot(ctx,...g.point(2,4),8,p.paper,p.other,2.6);
  label(ctx,"y = x + 2",608,78,{size:37,color:p.ink,face:"Fraunces"});
  label(ctx,"x ≠ 2",608,139,{size:32,color:p.mark});
  if(m.t<33){
    label(ctx,"x = "+decimal(x),608,245,{size:30,color:p.other});
    label(ctx,"y = "+decimal(y),608,301,{size:30,color:p.other});
  }else{
    label(ctx,"(2 | 4)",608,245,{size:38,color:p.ink});
    label(ctx,"fehlt",608,306,{size:32,color:p.mark});
  }
}
sequence([
 {paper:"linen",paint:before,lines:[
   [0,"Oben steht x zum Quadrat minus vier, unten x minus zwei. Was dürfen wir vereinfachen?"],
   [6,"Die erste Frage gilt dem Nenner. Für welche Zahl wäre er null?"],
   [11,"Setzen wir zwei ein, erhalten wir oben null und unten null. Null durch null hat keinen definierten Wert."],
   [19,"Denn es gibt keine eindeutige Zahl, die mit null multipliziert null ergibt. Jede Zahl würde diese Bedingung erfüllen."],
   [28,"Die zwei bleibt ausgeschlossen. Nun zur oberen Leiste. Wir dürfen aus einer Differenz keine einzelnen Summanden herauskürzen."]
 ]},
 {paper:"linen",paint:({ctx,p,m})=>proofLines(ctx,p,m,[
   [-1,"x² − 4 = x² − 2²","zwei Quadrate"],
   [7,"(x − 2) · (x + 2)","Produkt prüfen"],
   [15,"= x² + 2x − 2x − 4","ausmultiplizieren"],
   [23,"= x² − 4","Gegenterme"],
   [30,"x² − 4 = (x − 2)(x + 2)","Faktoren"]
 ],{top:46,size:36}),lines:[
   [37,"Die vier ist das Quadrat von zwei. Erkennst du die Differenz zweier Quadrate aus der Flächenzerlegung wieder?"],
   [44,"Eine Vermutung. Die Differenz mal die Summe könnte genau unser Zähler sein. Wir prüfen das."],
   [52,"Jeder Summand der ersten Klammer wird mit jedem der zweiten multipliziert. Das ergibt vier Beiträge."],
   [60,"Plus zwei x und minus zwei x heben sich auf. Übrig bleiben das Quadrat und minus vier."],
   [67,"Damit ist die Zerlegung für jedes reelle x bewiesen. Beim Bruch müssen wir zusätzlich seinen Nenner beachten."]
 ]},
 {paper:"meadow",paint:reduce,lines:[
   [76,"Wir tauschen nur die obere Leiste gegen das Produkt. Der Wert des Zählers ändert sich dabei nicht."],
   [84,"Jetzt steht oben ein ganzer Faktor x minus zwei. Genau dieser Faktor steht auch unten."],
   [93,"Für jede erlaubte Eingabe ist er von null verschieden. Also können wir Zähler und Nenner durch diesen Faktor teilen."],
   [102,"Das ist Kürzen. Der Quotient des Faktors mit sich selbst ist eins. Mit eins multiplizieren lässt den anderen Faktor unverändert."],
   [111,"Es bleibt x plus zwei. Unten steht rechnerisch noch eine eins. Die Bedingung x ungleich zwei gehört weiter dazu."]
 ]},
 {paper:"clay",paint:examples,lines:[
   [120,"Probe bei fünf. Der Zähler ist einundzwanzig. Geteilt durch drei ergibt das sieben. Die kurze Formel ergibt ebenfalls sieben."],
   [133,"Auch minus zwei ist erlaubt. Der Zähler ist null, der Nenner minus vier. Das Ergebnis ist null. Eine Null oben ist möglich."],
   [145,"Bei plus zwei trennen sich die Wege. Der reine Term x plus zwei ergäbe vier. Im alten Bruch ist die Eingabe verboten."],
   [153,"Nur zusammen mit der ursprünglichen Definitionsmenge beschreibt der kürzere Term genau dieselbe Funktion."]
 ]},
 {paper:"tide",paint:gap,lines:[
   [161,"Zeichne die Gerade mit Steigung eins und Achsenabschnitt zwei. Der offene Ring spart den Punkt aus, den der Bruch nicht liefern kann."],
   [169,"Links der Lücke ist bei x gleich eineinhalb die Höhe dreieinhalb. Näher an zwei kommen wir der vier näher."],
   [182,"Rechts der Lücke gehört zu zweieinhalb die Höhe viereinhalb. Auch hier rücken wir an die vier heran."],
   [194,"Man könnte die Lücke mit einem neuen Wert füllen. Das wäre eine Erweiterung der Funktion."]
 ]}
],{cover:89});
