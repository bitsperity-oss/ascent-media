import { sequence } from "../../shared/math/stage/sequence.js";
import { group,dot,line,label,arrow,box,trace } from "../../shared/math/view/draw.js";
import { fraction } from "../../shared/math/view/algebra.js";
import { proofLines } from "../../shared/math/view/reason.js";
import { plane } from "../../shared/math/models/plane.js";
import { lineThrough,slopeForm,solvePair } from "../../shared/math/models/system.js";
import { coordinateWindow,pairPlot,straight,lineKey } from "../../shared/math/view/system.js";
import { decimal } from "../../shared/math/view/plot.js";
import { track,linear } from "../../shared/math/core/motion.js";
const a=[-1,2],b=[3,8],first=lineThrough(a,b),second=[1,1,6];
const {m:slope,offset}=slopeForm(first),answer=solvePair(first,second);
const g=plane([-3,5],[-1,9],[57,46,360,306]);
const point=(ctx,p,pos)=>dot(ctx,...g.point(...pos),8,p.glow,p.ink,2.4);
function find({ctx,p,m}){
  coordinateWindow(ctx,p,g);
  const A=g.point(...a),B=g.point(...b),C=g.point(b[0],a[1]);
  const points=[A,B],texts=["P (−1 | 2)","Q (3 | 8)"];
  for(const [i,t] of texts.entries()){
    group(ctx,{opacity:m.range(i*4-1,i*4+1)},()=>{
      label(ctx,t,608,49+i*44,{size:31,color:p.ink});
      label(ctx,t[0],points[i][0]+(i?24:-24),points[i][1]-22,{size:24,color:p.ink});
    });
  }
  const u=m.range(9,14),v=m.range(19,24);
  arrow(ctx,A,[A[0]+u*(C[0]-A[0]),C[1]],p.mark,4,13);
  arrow(ctx,C,[C[0],C[1]+v*(B[1]-C[1])],p.mark,4,13);
  group(ctx,{opacity:u},()=>label(ctx,"3 − (−1) = 4",608,156,{size:29,color:p.mark}));
  group(ctx,{opacity:v},()=>label(ctx,"8 − 2 = 6",608,201,{size:29,color:p.mark}));
  const k=m.range(26,32);
  line(ctx,trace([A,B],k),p.other,4.8);
  group(ctx,{opacity:k},()=>{
    label(ctx,"m =",525,285,{size:32,color:p.ink});
    fraction(ctx,6,4,599,285,p,32);
    label(ctx,"= "+decimal(slope.number()),681,285,{size:31,color:p.ink});
  });
  group(ctx,{opacity:m.range(36,41)},()=>label(ctx,"−6 / (−4) = 1,5",608,364,{size:26,color:p.other}));
  point(ctx,p,a);
  group(ctx,{opacity:m.range(3,5)},()=>point(ctx,p,b));
}
function intercept({ctx,p,m}){
  coordinateWindow(ctx,p,g);
  straight(ctx,g,first,p.other);
  point(ctx,p,a);point(ctx,p,b);
  const c=[0,offset.number()],s=m.range(2,8);
  const start=g.point(...a),end=g.point(...c);
  group(ctx,{opacity:s},()=>{
    line(ctx,[start,g.point(0,2),end],p.mark,3,[4,5]);
    dot(ctx,...end,8,p.mark,p.ink,2.2);
  });
  const steps=[[-2,"y = 1,5x + b"],[7,"2 = 1,5 · (−1) + b"],[14,"2 = −1,5 + b"],[21,"2 + 1,5 = b"],[28,"b = 3,5"]];
  proofLines(ctx,p,m,steps,{top:47,left:481,right:745,size:28,gap:58});
  group(ctx,{opacity:m.range(35,37)},()=>label(ctx,"1,5 · 3 + 3,5 = 8",605,353,{color:p.other,size:27}));
}
const scan=track([0,0],[7,0],[14,2,linear],[21,2],[28,1,linear]);
function common({ctx,p,m}){
  coordinateWindow(ctx,p,g);
  const x=Math.round(100*m.at(scan))/100,u=1.5*x+3.5,v=6-x;
  pairPlot(ctx,p,g,first,second,{progress:m.range(0,4)});
  lineKey(ctx,p,477,59,"y = 1,5x + 3,5","y = 6 − x",{span:260,size:27});
  group(ctx,{opacity:m.range(3,5)},()=>{
    line(ctx,[g.point(x,-1),g.point(x,9)],p.ink,2,[7,7]);
    for(const [y,c] of [[u,p.other],[v,p.mark]])dot(ctx,...g.point(x,y),8,c,p.paper,2.4);
    if(u===v)point(ctx,p,[x,u]);
    box(ctx,481,174,254,179,p.soft,17);
    label(ctx,"x = "+decimal(x,2),608,206,{size:31,color:p.ink});
    if(Number.isInteger(x)){
      label(ctx,"y₁ = "+decimal(u),608,265,{color:p.other,size:29});
      label(ctx,"y₂ = "+decimal(v),608,313,{color:p.mark,size:29});
    }else{
      label(ctx,"zwei Höhen",608,282,{color:p.ink,size:27});
    }
  });
}
function verify({ctx,p,m}){
  const k=m.range(0,2);
  coordinateWindow(ctx,p,g);
  pairPlot(ctx,p,g,first,second,{solution:answer,show:k});
  const x=answer.x.number(),y=answer.y.number();
  line(ctx,[g.point(x,0),g.point(x,y),g.point(0,y)],p.ink,2.6,[5,6]);
  label(ctx,"S",g.x(x)+4,g.y(y)-28,{size:27,color:p.ink});
  label(ctx,"S (1 | 5)",609,58,{color:p.ink,size:38,face:"Fraunces"});
  for(const [i,t] of ["1,5 · 1 + 3,5","= 5","6 − 1","= 5"].entries()){
    const k=m.range([2,5,11,14][i],[4,7,13,16][i]);
    group(ctx,{opacity:k},()=>label(ctx,t,608,130+i*48,{size:33,color:i<2?p.other:p.mark}));
  }
  group(ctx,{opacity:m.range(19,23)},()=>label(ctx,"L = {(1 | 5)}",608,353,{color:p.ink,size:30}));
}
function solve({ctx,p,m}){
  proofLines(ctx,p,m,[
    [-2,"1,5x + 3,5 = 6 − x","gleiches y"],
    [7,"2,5x + 3,5 = 6","beidseits + x"],
    [14,"2,5x = 2,5","beidseits − 3,5"],
    [21,"x = 1","beidseits : 2,5"],
    [28,"y = 6 − 1 = 5","zweite Regel"]
  ],{size:37,top:50});
}
sequence([
 {paper:"linen",paint:find,lines:[
  [0,"Zwei Punkte liegen auf derselben Geraden. Der erste hat die Koordinaten minus eins und zwei."],
  [5,"Beim zweiten ist x gleich drei und y gleich acht."],
  [10,"Vom ersten x zum zweiten geht es über die Null. Drei minus minus eins sind vier Schritte nach rechts.","Δx = 3 − (−1)"],
  [19,"Von der Höhe zwei geht es sechs Schritte nach oben. Das ist die Änderung von y.","Δy = 8 − 2"],
  [27,"Sechs nach oben für vier nach rechts. Auf einen Schritt nach rechts kommen eineinhalb nach oben.","m = Δy / Δx"],
  [36,"Auf dem Rückweg wechseln beide Differenzen das Vorzeichen. Der Quotient bleibt gleich. Die Reihenfolge muss oben und unten dieselbe sein."]
 ]},
 {paper:"tide",paint:intercept,lines:[
  [46,"Wir kennen die Steigung. Wo schneidet die Gerade die y-Achse? Von P aus geht es einen Schritt nach rechts."],
  [53,"Wir könnten eineinhalb hochzählen. Rechnen wir es nach. Für P setzen wir x gleich minus eins und y gleich zwei."],
  [60,"Der erste Term ist negativ. Zur unbekannten Höhe b kommt bei x gleich minus eins ein Beitrag von minus eineinhalb."],
  [67,"Um b zu finden, addieren wir links und rechts eineinhalb."],
  [74,"An der senkrechten Achse ist x gleich null. Hier lesen wir dreieinhalb ab.","y = 1,5x + 3,5"],
  [81,"Die zweite Messstelle ist unsere Probe. Für x gleich drei entsteht genau die Höhe acht."]
 ]},
 {paper:"meadow",paint:common,lines:[
  [89,"Eine zweite Regel zeichnet eine fallende Gerade. Wir suchen alle Paare, die beide Regeln gleichzeitig erfüllen."],
  [96,"Bewege in Gedanken eine senkrechte Leselinie. An jeder Stelle trifft sie beide Graphen."],
  [103,"Bei x gleich zwei erhalten wir zwei verschiedene Höhen. Keiner der beiden Punkte erfüllt beide Gleichungen."],
  [110,"Zurück nach links. Die durchgezogene Linie wird niedriger, die gestrichelte höher. Wo gibt es nur noch eine Höhe?"],
  [117,"Bei eins lesen wir zweimal fünf ab. Hier fallen die zwei Treffer der Leselinie auf denselben Punkt."],
  [125,"Ein Gleichungssystem verbindet Bedingungen mit einem Und. Die Zeichnung gibt uns eine Vermutung. Rechnen wir nach."]
 ]},
 {paper:"linen",paint:solve,lines:[
  [134,"Weil im Schnittpunkt beide Höhen denselben Wert y haben, sind die Ausdrücke dafür gleich."],
  [141,"Auf beiden Seiten kommt x dazu. Auf der rechten Seite hebt es das negative x auf."],
  [148,"Auf beiden Seiten dreieinhalb abziehen. Alle Terme mit x sind jetzt links, die Zahl steht rechts."],
  [155,"Teilen durch zweieinhalb ergibt eins. Jeder Schritt lässt sich umkehren. Es gibt keine zweite Lösung für x."],
  [162,"Jetzt die andere Koordinate. Die zweite Regel liefert fünf. Würde die erste Regel das auch tun?"]
 ]},
 {paper:"tide",paint:verify,lines:[
  [170,"Wir prüfen den Punkt direkt. In der ersten Gleichung ergibt eineinhalb mal eins plus dreieinhalb genau fünf."],
  [181,"In der zweiten Gleichung ergeben sechs minus eins ebenfalls fünf. Beide Bedingungen sind am selben Punkt erfüllt."],
  [190,"Die Lösungsmenge enthält genau ein geordnetes Paar. Die erste Zahl gehört zu x, die zweite zu y."],
  [198,"Eine Gerade steigt, die andere fällt. Hinter ihrem Schnittpunkt wächst der Abstand wieder."]
 ]}
],{cover:120});
