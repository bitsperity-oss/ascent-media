import { sequence } from "../../shared/math/stage/sequence.js";
import { localFrame,closeUp } from "../../shared/math/models/close-up.js";
import { compassLines } from "../../shared/math/view/local-frame.js";
import { gravel } from "../../shared/math/material/gravel.js";
import { slopeTriangle,ramp } from "../../shared/math/view/trig.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { notation,frac,sub } from "../../shared/math/view/notation.js";
import { group,box,line,label,arrow,dot } from "../../shared/math/view/draw.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { track } from "../../shared/math/core/motion.js";
import { rightMark } from "../../shared/math/view/angles.js";

const g=closeUp([0,0],40,[0,0,760,400]),level=x=>.75*x-.05*x*x;
const land=gravel(g,{value:level},{level:-2.3});
const a=localFrame([0,0],.75),mT=sub("m","T"),mN=sub("m","N");
function slope({ctx,p,m}){
  land(ctx,m.reduced?0:m.t);
  box(ctx,0,0,760,400,"#091d2430");
  const x=380,y=200;
  line(ctx,[[x,y],[x,y-145]],p.ink,3,[7,7]);
  const u=m.range(4,11);
  const tip=g.point(...a.point(0,3.55));
  const phi=Math.atan2(tip[1]-y,tip[0]-x)+Math.PI/2;
  group(ctx,{x,y,angle:phi*u},()=>{
    box(ctx,-8,-142,16,142,"#ffdf95",3,"#2a2519");
    for(let i=1;i<7;i++)line(ctx,[[-7,-20*i],[3,-20*i]],"#5c3522",2);
  });
  const done=m.range(13,19);
  if(done>0){
    compassLines(ctx,p,g,a,{tangent:.14*done,normal:0,ink:p.other});
    if(done===1)rightMark(ctx,p,g.point(...a.point(1)),[x,y],tip,{size:23});
  }
}
function graph({ctx,p,m}){
  const grid=closeUp([0,0],40,[60,42,640,300]);
  coordinateWindow(ctx,p,grid,{dx:2,dy:1});
  curve(ctx,grid,level,p.ink,{width:3.4});
  compassLines(ctx,p,grid,a,{normal:0,angle:m.t>11});
  group(ctx,{opacity:m.range(4,8)},()=>{
    const O=grid.point(0,0),A=grid.point(4,0),B=grid.point(4,3);
    arrow(ctx,O,A,p.other,4.2);arrow(ctx,A,B,p.mark,4.2);
    label(ctx,"4",A[0]-71,O[1]+24,{color:p.other,size:26});
    label(ctx,"3",A[0]+22,B[1]+57,{color:p.mark,size:26});
  });
}
function triangle({ctx,p,m}){
  slopeTriangle(ctx,p,ramp(52,300,4,3,77),{base:"4",height:"3",radius:64,angleSize:31,offset:28});
  const rows=[[["tan α =",frac(3,4)]],[["m = 0,75"]],[["α ≈ 36,87°"]]];
  rows.forEach(([row],i)=>group(ctx,{opacity:i?m.stagger(i-1,9,7,2):1},()=>{
    notation(ctx,p,row,567,85+114*i,{size:38,width:300,ink:i===2?p.mark:p.ink});
  }));
}
function rotate({ctx,p,m}){
  const t=m.range(8,15);
  const h=closeUp([0,0],32,[54,20,652,316]);
  compassLines(ctx,p,h,a,{normal:t,length:5});
  const point=(u,v)=>h.point(...a.point(u,v));
  const [x,y]=point(5,0);
  label(ctx,"(4 | 3)",x+63,y,{color:p.other,size:26});
  group(ctx,{opacity:m.range(15,18)},()=>{
    const [u,v]=point(0,5);
    label(ctx,"(−3 | 4)",u-73,v+4,{color:p.mark,size:26});
    line(ctx,[[u,v],[u,178],[380,178],[x,178],[x,y]],p.ink,2,[6,6]);
  });
  label(ctx,t===1?"(4, 3)   →   (−3, 4)":"Vierteldrehung um den Berührpunkt",380,369,{color:p.ink,size:28});
}
function derive({ctx,p,m}){
  mathLines(ctx,p,m,[
    [0,[mT,"=",frac(3,4),",",mN,"=",frac(4,"−3")]],
    [9,["(1, m)  →  (−m, 1)"]],
    [18,[mN,"= −",frac(1,"m")],"m ≠ 0"],
    [27,[mT,"·",mN,"= −1"],"beide endlich"]
  ]);
}
function changing({ctx,p,m}){
  const grid=closeUp([2,1],36,[53,38,406,302]);
  const k=Math.round(m.at(track([0,.75],[6,.75],[16,0],[28,0],[37,-.5]))*100)/100;
  const local=localFrame([2,1],k);
  coordinateWindow(ctx,p,grid,{dx:2,dy:2});
  curve(ctx,grid,x=>local.tangent(x)-.19*(x-2)**2,p.ink,{width:2.9});
  compassLines(ctx,p,grid,local,{angle:Math.abs(k)>.48});
  const captions=["Tangente","m = "+decimal(k),"Normale",k===0?"x = 2":
    "m "+(Math.abs(local.normalSlope*100-Math.round(local.normalSlope*100))<1e-8?"= ":"≈ ")+decimal(local.normalSlope,2)];
  captions.forEach((s,i)=>label(ctx,s,604,[77,132,232,287][i],{color:i<2?p.other:p.mark,size:30,max:216,weight:i%2?500:600}));
}
function end({ctx,p,m}){
  land(ctx,m.reduced?0:m.t);
  box(ctx,0,0,760,400,"#091d2455");
  compassLines(ctx,p,g,a,{normal:1,tangent:.16,length:3.55,accent:"#ffdf95",width:5});
  box(ctx,482,292,252,76,"#122a29ed",11);
  label(ctx,"m = ¾    ·    mₙ = −4/3",608,330,{color:p.ink,size:24,max:230});
}
sequence([
 {paper:"night",paint:slope,lines:[
   [0,"Am Hang über der Kiesbank soll ein Stab genau senkrecht zur Wegoberfläche stehen. Eine lotrechte Stange zeigt nach oben. Passt das schon?"],
   [8,"Wir kippen den Stab bergab, bis er mit der örtlichen Richtung des Hangs einen rechten Winkel bildet."],
   [16,"Diese örtliche Richtung liefert die Tangente. Die dazu senkrechte Gerade durch denselben Punkt heißt Normale."]
 ]},
 {paper:"linen",paint:graph,lines:[
   [25,"Im Profil ist die gekrümmte Linie der Hang. Die Gerade durch den gewählten Punkt hat dort dieselbe Steigung."],
   [34,"Auf der Geraden gehen wir vier Einheiten nach rechts und drei nach oben. Die beiden Achsen haben denselben Maßstab. So stimmt auch der gezeichnete Winkel."],
   [44,"Wir messen den Steigungswinkel von der positiven waagerechten Richtung aus. Gegen den Uhrzeigersinn zählen wir positiv. Hier wählen wir Winkel zwischen minus und plus neunzig Grad."]
 ]},
 {paper:"tide",paint:triangle,lines:[
   [55,"Am Steigungsdreieck ist der Tangens des Winkels die Gegenkathete durch die Ankathete. Also drei durch vier."],
   [64,"Genau dieser Quotient ist die Steigung. Tangens ist die Winkelfunktion. Tangente heißt die Gerade, deren Steigung wir gerade messen."],
   [73,"Mit dem Arkustangens im Gradmaß folgen rund 36,87 Grad. Eine Steigung von 75 Prozent bedeutet also keine 75 Grad."],
   [82,"Bei einer fallenden Geraden ist die Höhenänderung nach rechts negativ. Unser Winkel wird dann ebenfalls negativ."]
 ]},
 {paper:"night",paint:rotate,lines:[
   [91,"Ein Pfeil längs der Tangente hat die Komponenten vier nach rechts und drei nach oben. Sein Start ist der Berührpunkt."],
   [99,"Drehe den Pfeil um neunzig Grad gegen den Uhrzeigersinn. Der Schritt nach rechts wird zu einem Schritt nach oben."],
   [108,"Der ursprüngliche Schritt nach oben wird zu einem Schritt nach links. So entstehen minus drei in der Waagerechten und vier in der Senkrechten."],
   [117,"Der gedrehte Pfeil hat dieselbe Länge und liegt auf der Normalen. Wir brauchen nur das Verhältnis seiner beiden Komponenten."]
 ]},
 {paper:"linen",paint:derive,lines:[
   [126,"Die Normalensteigung beträgt vier durch minus drei. Der Bruch ist der negative Kehrwert der Tangentensteigung."],
   [135,"Allgemein gehen wir für eine Steigung m eine Einheit nach rechts und m Einheiten in der Höhe. Die Drehung macht daraus minus m und eins."],
   [144,"Teile die neue Höhenänderung eins durch die neue waagerechte Änderung minus m. Das ist nur bei m ungleich null erlaubt."],
   [153,"Sind beide Steigungen endlich, beträgt ihr Produkt minus eins. Das ist zugleich eine Probe für senkrechte Geraden im gleich skalierten Achsenkreuz."]
 ]},
 {paper:"meadow",paint:changing,lines:[
   [163,"Im nächsten Profil liegt der Berührpunkt bei zwei und eins. Die Tangente wird flacher, ihre Normale immer steiler."],
   [173,"Sobald die Tangente waagerecht liegt, zeigt der gedrehte Richtungspfeil genau senkrecht. Seine waagerechte Änderung ist null."],
   [182,"Die Normale hat jetzt keine endliche Steigung. Alle ihre Punkte haben dieselbe erste Koordinate. Die Gleichung lautet x gleich zwei."],
   [192,"Kippt die Tangente weiter nach unten, hat sie negative Steigung. Die Normale steigt nun nach rechts."]
 ]},
 {paper:"night",paint:end,lines:[
   [200,"Zurück am Hang. Der Stab folgt der Normalen, die zur örtlichen Tangente gehört."]
 ]}
],{cover:20});
