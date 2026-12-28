import { sequence } from "../../shared/math/stage/sequence.js";
import { dock } from "../../shared/math/scenes/dock.js";
import { quadrant } from "../../shared/math/material/quadrant.js";
import { ramp,slopeTriangle } from "../../shared/math/view/trig.js";
import { incline } from "../../shared/math/models/trig.js";
import { rad } from "../../shared/math/models/geometry.js";
import { track } from "../../shared/math/core/motion.js";
import { line,box,label,arrow,group,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const bridge=dock(5,2);
const target=incline(5,2).angle;
const text=(ctx,s,x,y,color,size=33)=>label(ctx,s,x,y,{color,size,face:"Fraunces"});
function bank({ctx,p,m,index}){
  bridge(ctx,p,m.t,{angle:index===3?"?":"α"});
  group(ctx,{opacity:m.range(7,11)},()=>{
    box(ctx,48,31,266,61,"#102d2b",14);
    text(ctx,index<2?"tan α = 2/5":"tan α = 0,4",181,62,p.ink);
  });
}
function sweep({ctx,p,m}){
  const a=m.at(track([0,8],[9,38],[13,38],[22,14],[30,target],[37,target]));
  const h=5*Math.tan(rad(a));
  // Even the steepest ray has a visible endpoint. Both ramps share a scale.
  const shape=rise=>ramp(117,326,5,rise,75);
  const {A,B,C}=shape(2);
  line(ctx,[A,B,C],p.other,3,[9,8]);
  slopeTriangle(ctx,p,shape(h),{base:"5 m",height:decimal(h,2)+" m",angle:"",radius:40,heightOffset:19});
  line(ctx,[[92,B[1]],B],p.other,2,[7,7]);
  label(ctx,"2 m",55,B[1],{size:25,color:p.other});
  dot(ctx,...B,7,p.other,p.paper,2);
  text(ctx,"α ≈ "+decimal(a,1)+"°",229,62,p.ink,36);
  text(ctx,"tan α ≈ "+decimal(h/5,3),227,108,p.mark);
}
function dial({ctx,p,m,index}){
  const a=m.at(track([0,20],[10,20],[13,22],[19,22],[22,21.8],[36,21.8]));
  quadrant(ctx,[94,335],258,a,{reference:target});
  text(ctx,"Grad · DEG",567,65,p.ink);
  line(ctx,[[436,109],[698,109]],"#dfbc72",2);
  text(ctx,decimal(a,2)+"°",567,162,"#ffdd8a",52);
  text(ctx,"tan α ≈ "+Math.tan(rad(a)).toFixed(4).replace(".",","),567,241,p.ink,32);
  box(ctx,441,302,252,58,"#14302d",10,"#9aa897");
  text(ctx,index>=2?"Ziel 0,4":a<target?"unter 0,4":"über 0,4",567,332,p.ink,28);
}
function inverse({ctx,p,m}){
  const left=158,right=592;
  for(const [x,s] of [[left,"21,801…°"],[right,"0,4"]]){
    box(ctx,x-114,137,228,109,p.soft,18,p.ink);
    text(ctx,s,x,191,p.ink,40);
  }
  for(const [i,s] of ["tan","arctan"].entries()){
    const k=m.stagger(i,7,0,3),y=i?275:106;
    const start=i?right:left,end=i?left:right;
    const x=start+(end-start)*k;
    arrow(ctx,[start,y],[x,y],i?p.other:p.mark,4,16);
    group(ctx,{opacity:k},()=>text(ctx,s,375,i?321:61,i?p.other:p.mark,39));
  }
}
function check({ctx,p,m}){
  const b=m.at(track([0,18],[6,target]));
  slopeTriangle(ctx,p,ramp(78,297,5,5*Math.tan(rad(b)),86),{base:"5 m",height:decimal(5*Math.tan(rad(b)),3)+" m",angle:"",heightOffset:19});
  text(ctx,"5 · tan("+decimal(b,1)+"°) ≈ "+decimal(5*Math.tan(rad(Number(b.toFixed(1)))),3),380,63,p.ink,38);
  group(ctx,{opacity:m.range(9,12)},()=>text(ctx,"21,8°",191,202,p.mark,31));
}
sequence([
 {paper:"night",paint:bank,lines:[
   [0,"Eine Rampe über dem Wasser. Ihr oberes Ende liegt zwei Meter höher und fünf Meter weiter rechts. Wie steil ist sie?"],
   [8,"Wir kennen die Katheten zum Winkel α. Die Höhe geteilt durch die waagerechte Strecke ergibt seinen Tangens.","tan α = 2 m / 5 m"],
   [16,"Der Quotient 0,4 bedeutet vierzig Zentimeter Höhengewinn pro waagerechtem Meter. Das sind vierzig Prozent Steigung.","2/5 = 0,4 = 40 %"],
   [24,"Das ist ein Verhältnis zweier Längen. Wie finden wir dazu eine Zahl in Grad?"]
 ]},
 {paper:"tide",paint:sweep,lines:[
   [31,"Wir halten die waagerechte Strecke fest und drehen den Strahl am Fußpunkt. Die gestrichelte Linie markiert zwei Meter Höhe."],
   [40,"Je größer der spitze Winkel, desto höher trifft der Strahl die Senkrechte. Derselbe Nenner, größerer Zähler. Der Tangens steigt."],
   [49,"Drehen wir den Strahl zurück, fällt der Treffpunkt. Bei genau einem spitzen Winkel erreichen wir die vorgegebene Höhe."],
   [58,"Dort trifft der Strahl das Ende der Rampe. Der gesuchte Winkel liegt etwas über zwanzig Grad."]
 ]},
 {paper:"night",paint:dial,lines:[
   [66,"Unser Winkelmesser zeigt Grad. Wir beginnen bei zwanzig. Der Tangens ist rund 0,364. Die Rampe wäre zu flach."],
   [77,"Zwei Grad weiter ergibt sich bereits mehr als 0,4. Wir haben die Lösung zwischen zwanzig und zweiundzwanzig Grad eingegrenzt."],
   [88,"Bei 21,8 Grad stimmt das Verhältnis auf vier Nachkommastellen. Genauer als mit dem Zeiger geht es mit einer Umkehrfunktion.","tan(21,8°) ≈ 0,4000"]
 ]},
 {paper:"linen",paint:inverse,lines:[
   [99,"Vorwärts nimmt der Tangens einen Winkel und gibt uns die Steigung. Diese Richtung kennen wir."],
   [106,"Auf dem Rückweg suchen wir zu einer positiven Steigung den passenden spitzen Winkel. Die Funktion heißt Arkustangens.","α = arctan(0,4)"],
   [115,"Auf manchen Tasten steht tan⁻¹. Hier bedeutet das Umkehrfunktion. Für den Kehrwert des Tangens müssten wir eins durch den Tangens teilen."],
   [124,"Für die Antwort in Grad wählst du den Gradmodus DEG. Im Bogenmaß RAD würde derselbe Winkel als etwa 0,381 erscheinen.","arctan(0,4) ≈ 21,8014°"]
 ]},
 {paper:"meadow",paint:check,lines:[
   [133,"Probe am Steg. Multipliziere die fünf waagerechten Meter mit dem Tangens des gefundenen Winkels."],
   [141,"Du erhältst wieder ungefähr zwei Meter. Die kleine Abweichung kommt vom Runden des Winkels. Runde deshalb möglichst erst am Ende.","5 m · tan(21,8°) ≈ 2 m"]
 ]}
],{cover:94});
