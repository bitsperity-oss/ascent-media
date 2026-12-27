import { sequence } from "../../shared/math/stage/sequence.js";
import { group,dot,line,label,polygon } from "../../shared/math/view/draw.js";
import { sweep,vertex,area,measure } from "../../shared/math/view/construction.js";
import { wedge } from "../../shared/math/view/angles.js";
import { polar,rad,fold,crossing } from "../../shared/math/models/geometry.js";
import { circles,lineCircle } from "../../shared/math/models/loci.js";
import { track } from "../../shared/math/core/motion.js";
import { interpolate } from "../../shared/math/models/plane.js";
import { decimal } from "../../shared/math/view/plot.js";

const tag=(ctx,p,t,x=68,y=43)=>label(ctx,t,x,y,{size:31,face:"Fraunces",color:p.ink});
const base=m=>m.at(track([0,7],[59,7],[64,9],[72,9],[76,10],[82,10],[89,7]));
function sides({ctx,p,m}){
  const c=base(m),u=34,A=[380-u*c/2,200],B=[380+u*c/2,200];
  const [C,D]=circles(A,4*u,B,5*u).points;
  const shown=m.range(28,33);
  tag(ctx,p,"SSS");
  sweep(ctx,p,A,4*u,m.range(6,16),{start:-Math.PI*.34});
  sweep(ctx,p,B,5*u,m.range(18,28),{start:-2.57,color:p.other});
  measure(ctx,p,A,B,"",{ink:p.ink,t:m.range(0,5)});
  label(ctx,"AB = "+decimal(c,1)+" cm",380,34,{size:25,color:p.ink});
  vertex(ctx,p,A,"A",{offset:[-21,23]});vertex(ctx,p,B,"B",{offset:[22,23]});
  if(m.t>6)label(ctx,"4 cm",A[0]-75,A[1]-59,{color:p.mark,size:26});
  if(m.t>18)label(ctx,"5 cm",B[0]+87,B[1]-59,{color:p.other,size:26});
  if(!C)return;
  if(!D){dot(ctx,...C,7,p.ink);return;}
  group(ctx,{opacity:shown},()=>{
    if(m.t<56||m.t>89)vertex(ctx,p,C,"C",{offset:[0,-26]});
    else dot(ctx,...C,6,p.ink);
    area(ctx,p,[A,B,C]);
    line(ctx,[A,C,B],p.ink,3);
  });
  const a=m.range(38,42)*(1-m.range(53,57));
  group(ctx,{opacity:a},()=>{
    const E=fold(A,B,m.range(46,53)*Math.PI)(D).slice(0,2);
    polygon(ctx,[A,E,B],p.other+"32",p.other,3);
    dot(ctx,...E,6,p.other);
  });
}
function hinge({ctx,p,m}){
  const A=[178,321],B=[574,321],C=polar(A,264,-rad(60));
  tag(ctx,p,"SWS",85);
  measure(ctx,p,A,B,"6 cm",{t:m.range(0,4)});
  const ray=polar(A,330,-rad(60));
  line(ctx,[A,interpolate(A,ray,m.range(5,11))],p.ink,2,[7,6]);
  wedge(ctx,p,B,A,C,{text:"60°",r:59,t:m.range(5,11)});
  sweep(ctx,p,A,264,m.range(12,18),{span:-rad(78),color:p.other});
  measure(ctx,p,A,C,"4 cm",{t:m.range(15,19),offset:-39,ink:p.other});
  measure(ctx,p,B,C,"",{t:m.range(20,25),ink:p.ink});
  area(ctx,p,[A,B,C],.16*m.range(24,28));
  vertex(ctx,p,A,"A",{offset:[-23,20]});vertex(ctx,p,B,"B",{offset:[23,20]});
  if(m.t>=19)vertex(ctx,p,C,"C",{offset:[22,-18]});
}
function beams({ctx,p,m}){
  const A=[190,320],B=[570,320],U=polar(A,395,-rad(50)),V=polar(B,395,-rad(130));
  const C=crossing(A,U,B,V);
  const a=m.range(4,11),b=m.range(12,19);
  tag(ctx,p,"WSW",85);
  measure(ctx,p,A,B,"6 cm",{t:m.range(0,4),ink:p.ink});
  line(ctx,[A,interpolate(A,U,a)],p.mark,3);
  line(ctx,[B,interpolate(B,V,b)],p.other,3);
  wedge(ctx,p,B,A,U,{text:"50°",t:a,r:58});
  wedge(ctx,p,A,B,V,{text:"50°",t:b,r:58,ink:p.other});
  vertex(ctx,p,A,"A",{offset:[-24,20]});vertex(ctx,p,B,"B",{offset:[24,20]});
  area(ctx,p,[A,B,C],.19*m.range(20,24));
  if(b===1){
    vertex(ctx,p,C,"C",{offset:[0,-35]});
    wedge(ctx,p,A,C,B,{text:"80°",r:47,ink:p.ink,t:m.range(24,28)});
  }
}
function ambiguous({ctx,p,m}){
  const u=42,A=[105,315],C=polar(A,6*u,-rad(30)),R=[726,315];
  const r=m.at(track([0,4],[32,4],[39,7]));
  const options=lineCircle(A,R,C,r*u,{ray:true});
  tag(ctx,p,m.t<39?"SSW ?":"SsW",84);
  measure(ctx,p,A,C,"6 cm",{ink:p.ink,offset:-25,t:m.range(0,5)});
  line(ctx,[A,interpolate(A,R,m.range(5,9))],p.ink,2.2);
  wedge(ctx,p,C,A,R,{text:"30°",t:m.range(5,9),r:67,offset:31});
  sweep(ctx,p,C,u*r,m.range(11,19),{start:-.45,span:3.74,color:p.other});
  vertex(ctx,p,C,"C",{offset:[2,-25]});vertex(ctx,p,A,"A",{offset:[-20,21]});
  if(m.t>=11)label(ctx,"a = "+decimal(r,1)+" cm",612,53,{color:p.other,size:29});
  options.forEach((B,i)=>{
    const a=m.stagger(i,4,19,3);
    group(ctx,{opacity:a},()=>{
      area(ctx,p,[A,B,C],.15,i?p.other:p.mark);
      line(ctx,[C,B],p.other,3.8);
      vertex(ctx,p,B,options.length===1?"B":i?"B₂":"B₁",{offset:[0,28]});
    });
  });
}
sequence([
 {paper:"linen",paint:sides,lines:[
   [0,"Lege A und B sieben Zentimeter auseinander. Die dritte Ecke C kennst du noch nicht.","AB = 7 cm"],
   [6,"C soll vier Zentimeter von A entfernt sein. Der Zirkel speichert diesen Abstand."],
   [13,"Jeder Punkt auf der Kreislinie erfüllt die erste Bedingung.","AC = 4 cm"],
   [19,"Von B verlangen wir fünf Zentimeter Abstand. Ein zweiter Kreis kommt dazu.","BC = 5 cm"],
   [28,"Die Ecke muss beide Bedingungen erfüllen. An einem Schnittpunkt schließt sich das Dreieck."],
   [37,"Es gibt noch einen zweiten Schnittpunkt unter der Grundseite. Ist das eine andere Form?"],
   [45,"Klappe die untere Lösung um AB. Sie passt genau auf die obere. Beide sind kongruent."],
   [53,"Sind alle drei Seiten gegeben, ist ein mögliches Dreieck bis auf Kongruenz festgelegt.","SSS · Seite, Seite, Seite"],
   [59,"Was passiert, wenn wir die längste Seite bis auf neun Zentimeter strecken?"],
   [65,"Die Kreise berühren sich. Die drei Punkte liegen auf einer Geraden. Das Dreieck hätte keine Fläche.","4 + 5 = 9"],
   [73,"Bei zehn Zentimetern bleibt sogar eine Lücke. Die beiden kürzeren Seiten reichen nicht bis zueinander.","4 + 5 < 10"],
   [82,"Sortiere die positiven Längen. Zwei kürzere Seiten zusammen müssen die längste übertreffen.","kurz + mittel > lang"],
   [89,"Das genügt auch. Die Kreise erreichen einander und keiner kann den anderen ganz enthalten, denn der Abstand der Zentren übertrifft die Differenz der Radien."]
 ]},
 {paper:"tide",paint:hinge,lines:[
   [98,"Jetzt gib nur zwei Seiten vor. Ihr gemeinsamer Endpunkt ist das Gelenk.","SWS · Seite, Winkel, Seite"],
   [104,"Der eingeschlossene Winkel fixiert die Richtung der zweiten Seite. Unsere Wahl ist 60°."],
   [111,"Trage auf dem Strahl genau vier Zentimeter ab. Vom Gelenk aus gibt es dort nur eine passende Stelle."],
   [118,"Verbinde die beiden freien Enden. Auf der anderen Seite der Grundlinie entstünde wieder das Spiegelbild."]
 ]},
 {paper:"clay",paint:beams,lines:[
   [127,"Eine Seite kann auch zwischen zwei gegebenen Winkeln liegen.","WSW · Winkel, Seite, Winkel"],
   [133,"Trage an A einen Winkel von 50° an."],
   [140,"Von B aus zeigt der zweite Strahl auf derselben Seite der Grundlinie nach innen."],
   [147,"Die beiden Strahlen treffen sich genau einmal. Dafür müssen die positiven Winkel zusammen kleiner als 180° sein."],
   [153,"Den dritten Winkel kennst du dadurch schon. Auch bei zwei Winkeln und einer anderen gegebenen Seite hilft die Winkelsumme.","180° − 50° − 50° = 80°"]
 ]},
 {paper:"night",paint:ambiguous,lines:[
   [163,"Eine letzte Versuchung. Zwei Seiten sind bekannt, doch der Winkel liegt gegenüber einer davon.","AC = b = 6 cm"],
   [169,"Zeichne den Strahl für B unter 30° zur Strecke AC. Die Länge AB ist noch offen."],
   [175,"Die Seite gegenüber von A soll vier Zentimeter lang sein. Ziehe einen Kreis um C.","BC = a = 4 cm"],
   [183,"Der erste Schnittpunkt liegt nah bei A. Von ihm aus ist C genau vier Zentimeter entfernt."],
   [189,"Der zweite passt ebenfalls. Die Grundseiten sind unterschiedlich lang. Hier gibt es zwei verschiedene Formen."],
   [196,"Verlängere die Seite gegenüber dem Winkel auf sieben Zentimeter. Was wird aus der näheren Lösung?"],
   [203,"A liegt jetzt innerhalb des Kreises. Ein Strahl aus dem Inneren kann die Kreislinie nur einmal verlassen."],
   [211,"Damit genügt der Winkel gegenüber der längeren der beiden gegebenen Seiten. Das große S bezeichnet diese längere Seite.","SsW · a > b, α gegenüber a"],
   [221,"Bei einer kürzeren Gegenseite musst du genauer hinsehen. Je nach Radius gibt es zwei Treffer, eine Berührung oder gar keinen."],
   [231,"Frage bei jeder Konstruktion, wo die fehlende Ecke liegen darf. Zähle dann, welche Lagen wirklich verschiedene Dreiecke ergeben.","SSS    ·    SWS    ·    WSW    ·    SsW"]
 ]}
],{cover:41});
