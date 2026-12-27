import { sequence } from "../../shared/math/stage/sequence.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { group,dot,line,label } from "../../shared/math/view/draw.js";
import { lineCircle } from "../../shared/math/models/loci.js";
import { lilyPond } from "../../shared/math/material/jetty.js";
import { skiff } from "../../shared/math/material/skiff.js";
import { straight,vertex,measure } from "../../shared/math/view/construction.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { tangents } from "../../shared/math/view/tangents.js";
const water=lilyPond(12),island=[376,234],radius=124;
const height=track([0,47],[7,47],[8,176],[15,176],[17,110]);
const pass=track([0,-30],[7,784,linear],[8,-35,"cut"],[15,784,linear],[17,-26,"cut"],[29,792,linear]);
function boat({ctx,m}){
  const y=m.at(height),a=[0,y],b=[760,y];
  water(ctx,m.reduced?0:m.t);
  dot(ctx,...island,radius,"#cbe68240","#dbf599",3);
  dot(ctx,...island,6,"#dbf599");
  line(ctx,[a,b],"#ffe1a0",3);
  const hits=lineCircle(a,b,island,radius);
  for(const q of hits)dot(ctx,...q,9,"#fbd678","#553828",2.5);
  skiff(ctx,[m.reduced?208:m.at(pass),y],{scale:1.15,t:m.reduced?0:m.t});
  label(ctx,["Passante","Tangente","Sekante"][hits.length],376,273,{color:"#fff9d6",size:33,face:"Fraunces"});
}
const shift=track([0,175],[19,175],[29,84]);
function mirror({ctx,p,m}){
  const y=m.at(shift),M=[380,217],F=[380,y],a=[92,y],b=[665,y];
  const pair=lineCircle(a,b,M,133);
  dot(ctx,...M,133,p.soft+"60",p.ink,3.8);
  line(ctx,[a,b],p.mark,4.4);
  label(ctx,"g",682,y-22,{size:31,color:p.mark});
  straight(ctx,F,M,p.other,{t:m.range(3,8),length:345});
  if(m.t>=8)rightMark(ctx,p,b,F,M,{ink:p.other,size:21,weight:3.4});
  for(const [i,t] of pair.entries()){
    if(i===1&&!m.range(10,15))continue;
    group(ctx,{opacity:i?m.range(10,15):1},()=>{
      measure(ctx,p,M,t,"",{ink:p.ink,n:pair.length===2?1:0});
      vertex(ctx,p,t,i?"T′":"T",{offset:[i?22:-22,-26],ink:p.mark,r:7});
    });
  }
  vertex(ctx,p,M,"M",{offset:[-22,22]});
  if(pair.length===2&&m.t>=8)vertex(ctx,p,F,"F",{offset:[23,-25],ink:p.other});
  else if(pair.length===1)label(ctx,"T = F",537,335,{size:30,color:p.other});
}
const O=[236,200],P=[548,200];
function construction({ctx,p,m}){
  const s=m.t;
  const guess=1-m.range(20,25);
  const hits=[Math.max(m.range(2,5)*guess,m.range(50,53)),m.range(50,53)];
  const radii=[Math.max(m.range(6,10)*guess,m.range(54,58)),m.range(54,58)];
  const paths=[Math.max(m.range(1,5)*guess,m.range(62,66)),m.range(70,74)];
  const angles=[Math.max(m.range(8,12)*guess,m.range(58,61)),m.range(58,61)];
  tangents(ctx,p,O,142,P,{axis:m.range(13,17),mid:m.range(26,30),helper:m.range(32,43),hits,radii,paths,angles,fade:1-.73*m.range(76,80)});
  if(s>18&&s<30)label(ctx,"MP",456,168,{color:p.ink,size:26});
}
const inward=track([0,548],[3,548],[6,378],[11,378],[14,287]);
function cases({ctx,p,m}){
  const x=m.at(inward);
  if(x>378)tangents(ctx,p,O,142,[x,200],{mid:0,helper:0});
  else {
    dot(ctx,...O,142,p.soft+"55",p.ink,3);
    if(x===378){
      line(ctx,[O,[x,200]],p.ink,3);
      line(ctx,[[x,15],[x,385]],p.mark,4);
      rightMark(ctx,p,O,[x,200],[x,0]);
    }
    vertex(ctx,p,O,"M",{offset:[-24,15]});
    vertex(ctx,p,[x,200],"P",{offset:[26,17]});
  }
  label(ctx,x>378?"2":x===378?"1":"0",664,200,{size:60,color:p.ink,face:"Fraunces"});
}
sequence([
 {paper:"night",paint:boat,lines:[
   [0,"Eine Boje markiert die Mitte einer runden Schutzzone. Schau auf den goldenen Weg der Bootsmitte. Zunächst verfehlt er die Kreislinie ganz."],
   [8,"Die zweite Fahrt schneidet die Grenze zweimal. Diese Gerade heißt Sekante."],
   [17,"Auf der dritten Fahrt fällt der Eintritt mit dem Austritt zusammen. Die Gerade hat genau einen Punkt mit der Kreislinie gemeinsam."],
   [24,"Eine solche Gerade heißt Tangente. Wie findet man den Berührpunkt ohne Probieren?"]
 ]},
 {paper:"linen",paint:mirror,lines:[
   [31,"Wir beginnen mit einem Schnittpunkt T. Durch den Mittelpunkt M legen wir die Senkrechte zur Geraden g. Ihr Fußpunkt heißt F."],
   [40,"Spiegle an dieser Senkrechten. M bleibt fest, also wird der Kreis auf sich abgebildet. Auch die Gerade g bleibt als Ganzes erhalten."],
   [48,"Liegt T neben F, entsteht auf der anderen Seite der Achse ein zweiter Schnittpunkt T′ im selben Abstand von F."],
   [55,"Zum Berühren müssen beide Punkte zusammenfallen. T muss also auf der Spiegelachse liegen."],
   [63,"Damit steht der Radius im Berührpunkt senkrecht auf der Tangente.","MT ⟂ g"],
   [71,"Auch der Rückweg gilt. Wäre neben dem Lotfuß T noch ein zweiter Schnittpunkt da, wäre M von beiden gleich weit entfernt."],
   [80,"Das Lot müsste dann die Verbindung der beiden Punkte halbieren. Es kann nicht zugleich durch ihr Ende T gehen. Also bleibt es bei einem Punkt."]
 ]},
 {paper:"tide",paint:construction,lines:[
   [90,"Jetzt soll die Fahrt durch den Außenpunkt P gehen. Stell dir vor, wir hätten eine passende Gerade mit Berührpunkt T schon gefunden."],
   [97,"Zeichnen wir den Radius MT, entsteht bei T ein rechter Winkel. Der zweite Schenkel führt nach P."],
   [104,"Verbinde M und P. Die neue Strecke ist die Hypotenuse des rechtwinkligen Dreiecks MTP."],
   [111,"Nach der Umkehrung von Thales muss T auf dem Kreis über MP liegen. Das gibt uns eine Konstruktion."],
   [117,"Halbiere MP. Die Mitte H ist der Einstichpunkt für den Zirkel. Der Abstand von H zu M liefert den Radius."],
   [123,"Ziehe den Hilfskreis durch M und P. Achtung, sein Mittelpunkt ist H. Die Mitte des ursprünglichen Kreises ist M."],
   [134,"Der erste Kreis sichert den Abstand zu M. Der zweite sichert den rechten Winkel. Gesucht sind die gemeinsamen Punkte."],
   [141,"Beide Schnittpunkte T und U erfüllen die Abstandsbedingung. Zeichne die Radien zu ihnen."],
   [149,"Nach dem Satz des Thales sind die Winkel MTP und MUP recht. Jetzt benutzen wir die andere Richtung des Satzes."],
   [154,"Die Gerade durch P und T steht senkrecht auf MT. Damit berührt sie den ersten Kreis genau in T."],
   [161,"Durch P und U verläuft die zweite Tangente. Jeder weitere Berührpunkt müsste auf beiden Kreisen liegen. Mehr Schnittpunkte gibt es nicht."]
 ]},
 {paper:"meadow",paint:cases,lines:[
   [171,"Außerhalb des Kreises gibt es zwei Tangenten durch den Punkt P."],
   [177,"Erreicht P die Kreislinie, fallen die beiden Möglichkeiten zusammen. Es bleibt die Senkrechte zum Radius."],
   [184,"Im Inneren geht jede Gerade durch P zweimal über die Grenze. Hier gibt es keine Tangente durch P."]
 ]}
],{cover:165});
