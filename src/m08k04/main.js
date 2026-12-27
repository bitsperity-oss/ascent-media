import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { cylinder,prism,rectangle } from "../../shared/math/models/nets.js";
import { vesselNet,stripLegend } from "../../shared/math/view/nets.js";
import { landscape } from "../../shared/math/material/valley.js";
import { mirrorWater } from "../../shared/math/material/mirror.js";
import { dot,line,label,group,trace,polygon } from "../../shared/math/view/draw.js";
import { orbit,brick } from "../../shared/math/view/solid.js";

const sky=landscape(),water=mirrorWater({bank:288});
const make=(round,t)=>round?cylinder(2,5,t):prism(rectangle(4,3),5,t);
const write=(ctx,p,s,x,y,size=32)=>label(ctx,s,x,y,{color:p.ink,face:"Fraunces",size});
function shore({ctx,m}){
  water(ctx,(g,w,h)=>{
    sky(g,w,h,"dawn",436);
    for(const i of [0,1]){
      const f=1-.46*m.range(10+i*4,17+i*4);
      const net=make(i,f);
      vesselNet(g,net,f,{x:20+364*i,y:38,h:246,w:348,pitch:.32*f,
        yaw:f*(-.48+.38*m.range(0,8)),edge:"#253e37",side:i?"#adcbbd":"#70aba4"});
    }
  },{time:m.reduced?0:m.t});
}
function unwrap(round){
  return ({ctx,p,m})=>{
    const f=m.at(track([0,1],[9,1],[round?27:23,0]));
    const net=make(round,f);
    const c=vesselNet(ctx,net,f,{x:37,y:30,w:655,h:340,yaw:round?-Math.PI*f:-.62*f});
    const first=net.sides[0];
    const seam=round?[net.point(0),net.point(0,5)]:[first.origin,first.vertices[3]];
    if(m.t<16){
      const pts=seam.map(c.project);
      const u=m.range(1,7);
      line(ctx,trace(pts,u),"#fff5b4",7,[8,5]);
      dot(ctx,...pts[0],6,"#fff5b4");
    }
    const a=round?28:24;
    if(f===0)group(ctx,{opacity:m.range(a-1,a+2)},()=>{
      const u=m.range(a,a+12);
      stripLegend(ctx,p,c,net,{parts:round?[]:["4","3","4","3"],height:"h",
        width:round?(m.t<43?"U":"2πr"):null,caps:m.t>a+16?"G":null,progress:u});
      const b=net.sides.at(-1),start=c.project(first.origin),end=c.project(b.vertices[1]);
      dot(ctx,start[0]+u*(end[0]-start[0]),end[1],7,p.mark);
      if(!round&&m.t>=37)write(ctx,p,"4 + 3 + 4 + 3 = 14",493,315,27);
    });
  };
}
function circle({ctx,p,m}){
  const center=[174,193],r=120,half=1.5*Math.PI;
  const at=t=>[center[0]+r*Math.cos(t),center[1]+r*Math.sin(t)];
  const arc=Array.from({length:161},(_,i)=>at(half+2*Math.PI*i/160));
  polygon(ctx,arc,p.glow,p.ink,2);
  const a=m.range(0,7);
  line(ctx,trace(arc,a),p.mark,6);
  dot(ctx,...at(half+2*Math.PI*a),7,p.mark);
  line(ctx,[at(Math.PI),at(0)],p.ink,3);
  dot(ctx,...center,6,p.ink);
  write(ctx,p,"r",114,164);write(ctx,p,"r",234,164);
  group(ctx,{opacity:m.range(1,6)},()=>write(ctx,p,"π = U / (2r)",528,95,37));
  group(ctx,{opacity:m.range(9,13)},()=>write(ctx,p,"U = 2πr",528,196,39));
  group(ctx,{opacity:m.range(18,23)},()=>write(ctx,p,"G = πr²",528,297,39));
}
function compare({ctx,p,m}){
  const t=m.at(track([0,0],[8,0],[22,1]));
  for(let i=0;i<2;i++){
    const net=make(i,t);
    const c=vesselNet(ctx,net,t,{x:16+i*373,y:56,w:348,h:238});
    if(t===0)stripLegend(ctx,p,c,net,{height:null,width:"M",caps:"G"});
  }
  write(ctx,p,"O = M + 2G",380,350,39);
}
function layers({ctx,p,m}){
  const c=orbit({target:[2,1.5,2.5],center:[223,199],scale:47,yaw:-.59,pitch:.44});
  const t=m.range(3,14),h=1+t*4;
  for(let i=0;i<h;i++){
    brick(ctx,c,[0,0,i],[4,3,Math.min(1,h-i)],{colors:["#508a8b","#7dbfb5","#e5b66e"],width:1.9});
  }
  write(ctx,p,"G = 12 cm²",567,105);
  group(ctx,{opacity:m.range(11,14)},()=>write(ctx,p,"h = 5 cm",567,180));
  group(ctx,{opacity:m.range(16,19)},()=>write(ctx,p,"V = 60 cm³",567,255,37));
}
sequence([
 {paper:"night",paint:shore,lines:[
  [0,"Am See stehen zwei Gefäße. Wie viel dünnes Blech steckt in ihren Wänden? Wir lassen Nähte und Materialstärke weg."],
  [8,"Bei jedem Behälter sind die Flächen oben und unten deckungsgleich und parallel. Dazwischen liegt der Mantel."],
  [16,"Wir lösen die Ränder der Deckflächen und öffnen den Mantel an einer Linie von unten nach oben. Beobachte seine Höhe."]
 ]},
 {paper:"linen",paint:unwrap(false),lines:[
  [25,"Ein gerades Prisma mit rechteckigem Boden ist ein Quader. Seine vier Seitenkanten stehen senkrecht zur Grundfläche."],
  [33,"Schneide an der hellen Kante auf und klappe die vier Wände nebeneinander. Kein Rechteck ändert seine Maße."],
  [41,"Jede Wand besitzt dieselbe Höhe h. Die vier Rechtecke bilden deshalb einen einzigen geraden Streifen."],
  [49,"Spure den unteren Rand nach. Die kurzen und langen Stücke sind die Kanten der Grundfläche."],
  [57,"Vier, drei, vier und drei Zentimeter ergeben zusammen vierzehn Zentimeter. Dieser Weg um den Boden heißt Grundumfang U."],
  [65,"Auch bei einem geraden Prisma mit anderer Vieleckform reiht sich pro Grundkante ein Rechteck der Höhe h an.","M = U · h"],
  [74,"Der Boden und der Deckel sind gleich groß. Der Buchstabe G steht für den Flächeninhalt eines davon.","O = U · h + 2G"]
 ]},
 {paper:"meadow",paint:circle,lines:[
  [83,"Beim Zylinder ist die Grundfläche eine Kreisscheibe. Der Durchmesser ist doppelt so groß wie der Radius r."],
  [91,"Alle Kreise sind ähnlich. Umfang und Durchmesser wachsen im selben Verhältnis. Ihr Quotient heißt Pi.","π ≈ 3,14159"],
  [100,"Löse das Verhältnis nach U auf. Der Umfang ist Pi mal Durchmesser. Für die Fläche verwenden wir hier die Kreisformel.","U = 2πr   und   G = πr²"],
  [109,"Warum auch in der Flächenformel Pi steckt, untersuchen wir in Klasse 9 mit immer feineren Vielecken. Behalte hier die verschiedenen Einheiten im Blick."]
 ]},
 {paper:"tide",paint:unwrap(true),lines:[
  [118,"Bei einem geraden Zylinder gibt es keine Ecke. Wähle eine Linie parallel zur Achse als Naht. Sie ist genau h lang."],
  [127,"Löse das Blech an dieser Naht. Die beiden Kreisscheiben klappen weg. Der Mantel verliert seine Krümmung."],
  [136,"Wir strecken das Material dabei nirgends. Jede senkrechte Linie bleibt h lang."],
  [145,"Die bisher runde Unterkante liegt flach und gerade vor uns. Verfolge sie von einem Nahtende bis zum anderen."],
  [154,"Die Breite des Rechtecks ist ein ganzer Kreisumfang. Wer den Durchmesser verwendet, kommt nur etwa ein Drittel des Weges weit."],
  [162,"Multipliziere diese Breite mit der Höhe. Dazu kommen zwei Kreisscheiben mit je dem Inhalt G.","M = 2πrh   und   O = 2πrh + 2πr²"]
 ]},
 {paper:"linen",paint:compare,lines:[
  [172,"Zwei unterschiedliche Netze, dieselbe Rechnung. Ein Streifen als Mantel und zwei gleiche Flächen zum Schließen."],
  [180,"Schließe jede Naht in Gedanken. Welche Ränder treffen dort aufeinander? Welche Fläche fehlt bei einem oben offenen Gefäß?"],
  [189,"Ein Behälter ohne Deckel braucht nur eine Grundfläche und den Mantel. Für den geschlossenen rechnen wir beide Grundflächen mit.","O = M + 2G"]
 ]},
 {paper:"tide",paint:layers,lines:[
  [197,"Und was passt hinein? Eine einen Zentimeter hohe Schicht über zwölf Quadratzentimetern enthält zwölf Kubikzentimeter."],
  [205,"Jeder Schnitt parallel zum Boden ist gleich groß. Fünf gleiche Schichten füllen den Quader genau aus.","12 cm² · 5 cm = 60 cm³"],
  [213,"Auch beim geraden Zylinder bleibt der Querschnitt gleich. Grundfläche mal Höhe gibt das Volumen.","V = G · h"]
 ]}
],{cover:20});
