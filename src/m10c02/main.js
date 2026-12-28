import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { wave,piLabel } from "../../shared/math/models/wave.js";
import { unitCircle,orbitPoint,wavePlot,waveWindow } from "../../shared/math/view/wave.js";
import { plane } from "../../shared/math/models/plane.js";
import { tau } from "../../shared/math/models/rotation.js";
import { wrapRadius } from "../../shared/math/models/sector.js";
import { hemp } from "../../shared/math/material/hemp.js";
import { millwheel } from "../../shared/math/material/wheel.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { notation,pow,frac } from "../../shared/math/view/notation.js";

const wheel=millwheel(),c=[184,194],r=138,pi=Math.PI;
const angleLabel=x=>Math.abs(6*x/pi-Math.round(6*x/pi))<1e-8?"x = "+piLabel(x):"x ≈ "+decimal(x,2);
const sin=wave(),cos=wave(1,1,-pi/2);
function origin({ctx,p,m}){
  const u=m.range(4,11);
  const a=m.at(track([0,0],[12,pi/3,linear],[19,pi/3],[25,0]));
  group(ctx,{opacity:1-u},()=>wheel(ctx,...c,r,a));
  group(ctx,{opacity:u},()=>unitCircle(ctx,p,c,r,a,{sweep:false,side:false,height:false,labels:true}));
  const P=orbitPoint(c,r,a);
  line(ctx,[c,P],p.ink,3.8);dot(ctx,...P,10,p.mark,p.paper,2.4);
  label(ctx,"ein Radius",536,104,{size:35,color:p.mark,face:"Fraunces"});
  notation(ctx,p,["r","=",1],536,199,{size:55});
  group(ctx,{opacity:m.range(20,25)},()=>notation(ctx,p,["P","=","(1 | 0)"],536,294,{size:39,ink:p.other}));
}
function cord({ctx,p,m}){
  const a=m.at(track([0,0],[8,0],[15,1],[25,1],[31,pi/2],[36,pi/2],[40,pi],[43,pi],[49,tau]));
  unitCircle(ctx,p,c,r,a,{side:false,height:false});
  group(ctx,{opacity:1-m.range(20,25)},()=>{
    const k=wrapRadius(c,r,m.range(1,8),m.range(8,15));
    hemp(ctx,k,{width:8,count:45});
    dot(ctx,...k(1),7,p.glow,p.ink,2.1);
  });
  const title=a===1?"x = 1 rad":angleLabel(a)+" rad";
  notation(ctx,p,["x","=",frac("Bogenlänge","Radius")],540,87,{size:34,width:354});
  label(ctx,title,540,214,{size:47,color:p.mark,face:"Fraunces",max:363});
  label(ctx,(Math.abs(a*180/pi-Math.round(a*180/pi))<1e-8?"":"≈ ")+decimal(a*180/pi,1)+"°",540,312,{size:37,color:p.other});
}
function signs({ctx,p,m}){
  const a=m.at(track([0,pi/3],[18,pi/3],[24,pi/2],[31,pi/2],[37,2*pi/3],[42,2*pi/3],[46,4*pi/3],[51,4*pi/3],[56,5*pi/3]));
  unitCircle(ctx,p,c,r,a,{sweep:false});
  const u=Math.cos(a),v=Math.sin(a);
  label(ctx,angleLabel(a),544,56,{size:38,color:p.ink});
  for(const [j,z] of [u,v].entries()){
    const ink=j?p.mark:p.other;
    const eq=Math.abs(Number(z.toFixed(2))-z)<1e-8?" = ":" ≈ ";
    label(ctx,(j?"sin x":"cos x")+eq+decimal(z,2),544,145+j*74,{size:35,color:ink});
  }
  group(ctx,{opacity:m.range(12,18)},()=>notation(ctx,p,[pow("cos",2),"x","+",pow("sin",2),"x","=",1],539,320,{size:33,width:364}));
}
function traceBoth({ctx,p,m}){
  const a=m.at(track([0,0],[7,0],[15,pi/2,linear],[21,pi/2],[29,pi,linear],[36,pi],[45,3*pi/2,linear],[49,3*pi/2],[56,tau,linear],
    [60,tau],[73,tau],[78,0,"cut"],[97,tau,linear]));
  const k=m.range(58,66);
  const center=[153,195],R=112,g=plane([0,tau],[-1.2,1.2],[360,195-R*1.2,350,2.4*R]);
  const P=unitCircle(ctx,p,center,R,a,{side:k>0,height:true,sweep:false});
  waveWindow(ctx,p,g,{size:22});
  wavePlot(ctx,p,g,sin,{to:a});
  const q=g.point(a,sin.value(a));
  // Keep the numeric scale clear between the circle and the graph.
  const link=(from,to,ink,width,dash)=>{
    line(ctx,[from,[g.x(0)-54,from[1]]],ink,width,dash);
    line(ctx,[[g.x(0),to[1]],to],ink,width,dash);
  };
  link(P,q,p.mark,2.2,[5,6]);
  dot(ctx,...q,7,p.mark,p.paper,2.1);
  label(ctx,"sin x",404,25,{size:24,color:p.mark});
  group(ctx,{opacity:k},()=>{
    label(ctx,"cos x",610,25,{size:24,color:p.other});
    const v=orbitPoint(center,R*Math.cos(a),pi/2*m.range(61,70));
    line(ctx,[center,v],p.other,4.7);
    dot(ctx,...v,6,p.other);
    if(m.t<70)return;
    const end=g.point(a,cos.value(a));
    wavePlot(ctx,p,g,cos,{to:m.t>=78?a:0,ink:p.other,dash:[11,6]});
    link(v,end,p.other,2.1,[7,6]);
    dot(ctx,...end,7,p.other,p.paper,2);
  });
}
function repeats({ctx,p,m}){
  const g=plane([-pi,3*pi],[-1.3,1.3],[70,92,620,214]);
  const x=m.at(track([0,0],[3,-pi/3],[4,-pi/3],[8,pi/3],[11,pi/3],[16,4*pi/3],[19,4*pi/3],[24,7*pi/3]));
  waveWindow(ctx,p,g,{dx:pi/2,size:21});
  line(ctx,[g.point(x,-1.3),g.point(x,1.3)],p.ink,2.8);
  const z=m.range(9,11);
  for(const [j,f] of [sin,cos].entries()){
    const ink=j?p.other:p.mark;
    wavePlot(ctx,p,g,f,{ink,dash:j?[10,6]:[],marks:[x]});
    group(ctx,{opacity:z},()=>dot(ctx,...g.point(pi/3,f.value(pi/3)),8,p.paper,ink,3));
    label(ctx,(j?"cos x":"sin x")+" ≈ "+decimal(f.value(x),2),j?604:150,41,{size:27,color:ink});
  }
  label(ctx,angleLabel(x),380,41,{size:28,color:p.ink});
}
sequence([
 {paper:"night",paint:origin,lines:[
   [0,"Wähle einen Zapfen ganz außen am Mühlrad. Er bleibt immer gleich weit von der Achse entfernt."],
   [8,"Nimm die Achse als Ursprung. Ein Radius wird zur Längeneinheit. Was übrig bleibt, ist der Einheitskreis."],
   [17,"Wir beginnen ganz rechts. Dort hat der Punkt die erste Koordinate eins, die zweite null. Positive Winkel drehen gegen den Uhrzeigersinn."]
 ]},
 {paper:"linen",paint:cord,lines:[
   [26,"Wie viel Drehung ist eine Einheit? Lege eine Schnur vom Mittelpunkt bis zum rechten Rand. Sie ist genau einen Radius lang."],
   [34,"Biege diese Schnur am Rand entlang. Der Winkel zwischen Anfang und Ende des Bogens misst jetzt ein Radiant."],
   [42,"Der Winkel im Bogenmaß ist bei positiver Drehung Bogenlänge geteilt durch Radius. Auf dem Einheitskreis ist der Zahlenwert direkt die Bogenlänge.","x = s/r"],
   [51,"Ein Viertel des Kreisumfangs misst π/2 Radien. Deshalb sind neunzig Grad dasselbe wie π/2 im Bogenmaß."],
   [61,"Eine halbe Umdrehung entspricht π, einer ganzen entspricht 2π. Das folgt aus dem Umfang 2πr."],
   [71,"Wir verwenden den Buchstaben x für den Winkel im Bogenmaß. In dieser Schreibweise lassen wir rad meist weg."]
 ]},
 {paper:"tide",paint:signs,lines:[
   [79,"Lies nun den Punkt bei π/3, also sechzig Grad. Der waagerechte Anteil nach rechts ist der Kosinus. Die Höhe über der Achse ist der Sinus."],
   [88,"Im rechtwinkligen Dreieck von Klasse 9 teilen wir Ankathete oder Gegenkathete durch die Hypotenuse. Hier hat die Hypotenuse Länge eins."],
   [96,"Pythagoras verbindet beide Koordinaten. Ihre Quadrate ergeben zusammen eins. In der Schreibweise sin² x wird der Sinuswert quadriert."],
   [104,"Ganz oben ist die erste Koordinate null und die zweite eins. Die Koordinaten bleiben auch dort eindeutig."],
   [111,"Im zweiten Viertel zeigt die waagerechte Projektion nach links. Der Kosinus ist negativ, der Sinus noch positiv."],
   [121,"Links unten sind beide Werte negativ. Es sind vorzeichenbehaftete Koordinaten. Eine geometrische Länge bleibt positiv."],
   [130,"Rechts unten wird der Kosinus wieder positiv. Der Sinus bleibt bis zur waagerechten Achse negativ."]
 ]},
 {paper:"dusk",paint:traceBoth,lines:[
   [139,"Nach rechts tragen wir nun den Winkel statt der Zeit ab. Die Höhe des Zapfens bleibt dieselbe."],
   [146,"Der Sinus beginnt bei null und steigt im ersten Viertel bis eins. Jeder Winkel liefert genau eine Höhe."],
   [155,"Oben ändert sich die Höhe für kleine Drehungen nur wenig. Deshalb flacht die Spur ab."],
   [161,"Drehen wir weiter. Bei π ist der Punkt wieder auf Achsenhöhe. Der Sinus erreicht null."],
   [170,"Diesmal geht es abwärts. Dieselbe Höhe kann zu unterschiedlichen Winkeln gehören."],
   [177,"Unter der Achse wird die Spur negativ. Bei 3π/2 erreicht sie ihren tiefsten Punkt, minus eins."],
   [188,"Nach einer ganzen Umdrehung ist die Anfangslage wieder da. Auch die nächste Runde wird dieselben Höhen schreiben."],
   [197,"Der Kosinus ist am Kreis eine waagerechte Koordinate. Drehe diesen Messpfeil um neunzig Grad nach oben. So lässt sich sein Wert als Höhe eintragen."],
   [207,"Ganz rechts am Kreis ist der Kosinus eins. Wir beginnen die Aufzeichnung beider Werte noch einmal bei null Radiant."],
   [217,"Die durchgezogene Kurve folgt der Höhe. Die gestrichelte folgt der waagerechten Koordinate. Sie erreicht ihren ersten Tiefpunkt schon bei π."],
   [226,"Beide Verläufe bleiben zwischen minus eins und eins. Der Kosinus erreicht einen Hochpunkt eine Vierteldrehung vor dem Sinus."]
 ]},
 {paper:"linen",paint:repeats,lines:[
   [236,"Negative Winkel messen in Gegenrichtung. Beim Spiegeln an der Waagerechten bleibt der Kosinus gleich. Nur der Sinus wechselt sein Vorzeichen."],
   [245,"Vergleiche den markierten Punkt bei π/3 mit dem nach einer halben Umdrehung. Am gegenüberliegenden Punkt wechseln beide Vorzeichen."],
   [254,"Noch eine halbe Runde führt an denselben Ort zurück. Beide Funktionen wiederholen sich nach 2π, für jeden Startwinkel.","sin(x + 2π) = sin x\ncos(x + 2π) = cos x"]
 ]}
],{cover:228});
