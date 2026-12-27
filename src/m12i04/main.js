import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { rad,deg,polar } from "../../shared/math/models/geometry.js";
import { smallerAngle } from "../../shared/math/models/space-angles.js";
import { spacePlane } from "../../shared/math/models/space-plane.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { group,line,arrow,label,dot } from "../../shared/math/view/draw.js";
import { wedge } from "../../shared/math/view/angles.js";
import { notation,frac,root } from "../../shared/math/view/notation.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { arrayMath,col } from "../../shared/math/view/array-math.js";
import { dihedral } from "../../shared/math/view/dihedral.js";
import { inclination } from "../../shared/math/view/inclination.js";
import { decimal } from "../../shared/math/view/plot.js";

const A=[1,1,0],B=[-1,0,1],theta=smallerAngle(A,B);
const O=[0,0,0],beam=inclination(spaceLine(O,[3,0,4]),spacePlane([0,0,1,0]),O);
const degrees=a=>decimal(deg(a),1)+"°";
const rows=items=>({ctx,p,m})=>mathLines(ctx,p,m,items,{size:35});
function crossing({ctx,p,m}){
  const center=[217,196],a=theta.full,P=polar(center,187,0),Q=polar(center,177,-a),R=polar(center,177,Math.PI-a);
  const k=m.range(7,11);
  line(ctx,[polar(center,180,Math.PI),P],p.other,3);
  line(ctx,[Q,R],p.mark,3);
  arrow(ctx,center,P,p.other,5,16);
  group(ctx,{opacity:1-k},()=>{
    arrow(ctx,center,Q,p.mark,5,16);
    wedge(ctx,p,P,center,Q,{r:89,ink:p.mark,text:degrees(a),offset:36});
  });
  group(ctx,{opacity:k},()=>{
    arrow(ctx,center,R,p.mark,5,16);
    wedge(ctx,p,P,center,R,{r:93,text:degrees(theta.angle),offset:37});
  });
  dot(ctx,...center,6,p.ink);
  arrayMath(ctx,p,["u =",col(A)],579,94,{size:37,height:140});
  arrayMath(ctx,p,[k<.5?"v =":"−v =",col(k<.5?B:B.map(x=>-x),{ink:p.mark})],579,286,{size:37,height:140});
}
const fold=track([0,rad(34)],[8,rad(63)],[15,rad(63)],[26,rad(47)],[34,rad(67)]);
function panels({ctx,p,m}){
  const turn=m.range(3,10),r=m.at(fold);
  dihedral(ctx,p,r,{turn,normals:m.range(10,14),arcs:[m.range(5,9),m.range(16,20)]});
}
function incline({ctx,p,m}){
  const k=m.range(2,13);
  const c=beam.view({yaw:-.55*(1-k),pitch:.41*(1-k),center:[225,286],unit:86});
  beam.paint(ctx,p,c,{r:3.24,drop:m.range(9,14),showA:m.range(12,16),showB:m.range(18,21),
    radii:[1.24,1.98],offset:.36,ink:p.mark});
  group(ctx,{opacity:m.range(16,20)},()=>{
    notation(ctx,p,"α + β = 90°",607,105,{size:32,width:271});
    label(ctx,"α zur Ebene",607,177,{color:p.mark,size:24});
    label(ctx,"β zur Normalen",607,222,{color:p.other,size:24});
  });
}
function measure({ctx,p,m}){
  beam.paint(ctx,p,beam.view({center:[134,310],unit:89}),{drop:1,ink:p.mark,behind:.52,radii:[1.04,1.72]});
  for(const [i,t] of ["u = (3 | 0 | 4)","n = (0 | 0 | 1)","β ≈ "+degrees(beam.q.complement),"α ≈ "+degrees(beam.q.angle)].entries())
    group(ctx,{opacity:i<2?1:m.range(6*i-6,6*i-4)},()=>notation(ctx,p,t,562,69+82*i,{size:32,ink:i<2?p.ink:i===2?p.other:p.mark}));
}
function limits({ctx,p,m}){
  const s=m.range(4,13),angle=s*Math.PI/2;
  const P=[203,289],Q=polar(P,226,-angle);
  line(ctx,[[59,289],[509,289]],p.other,5.2);
  arrow(ctx,P,[203,37],p.ink,3.8,13,[7,6]);
  arrow(ctx,P,Q,p.mark,5.1,14);
  if(angle)wedge(ctx,p,[455,289],P,Q,{r:87,text:"α",ink:p.mark});
  if(angle!==Math.PI/2)wedge(ctx,p,Q,P,[203,37],{r:142,text:"β",ink:p.other});
  notation(ctx,p,"α = "+degrees(angle),587,129,{size:34,ink:p.mark});
  notation(ctx,p,"β = "+degrees(Math.PI/2-angle),587,213,{size:34,ink:p.other});
}
sequence([
  {paint:crossing,paper:"linen",lines:[
    [0,"Zwei Wege kreuzen sich. Zeige mit je einem Pfeil entlang der Wege. Je nachdem, wie du die Pfeile auswählst, erhältst du hier hundertzwanzig oder sechzig Grad."],
    [8,"Drehe nur den zweiten Pfeil um. Die Geraden bleiben dieselben. Als Winkel der Geraden verwenden wir den kleineren Winkel, hier sechzig Grad."],
    [16,"Für den Winkel zweier gerichteter Vektoren wäre diese Umkehr eine echte Änderung. Bei Geraden wollen wir beide Orientierungen gleich behandeln."]
  ]},
  {paint:rows([[0,["cos φ =",frac("u · v","|u| |v|")],"gerichtete Pfeile"],
    [7,["cos α =",frac("|u · v|","|u| |v|")],"Geraden"],
    [15,["cos α =",frac("|−1|",[root(2),"·",root(2)]),"=",frac(1,2)]]]),paper:"tide",lines:[
    [25,"Beim Skalarprodukt gibt das Vorzeichen Auskunft darüber, ob der Winkel spitz oder stumpf ist. Der Kosinus eines stumpfen Winkels ist negativ."],
    [33,"Der Gegenpfeil wechselt das Vorzeichen. Mit dem Betrag im Zähler treffen wir immer den Winkel zwischen null und neunzig Grad."],
    [41,"Hier ist das Skalarprodukt minus eins und beide Längen sind Wurzel zwei. Der Betrag führt zum Kosinus ein halb, also sechzig Grad."],
    [49,"Auch bei windschiefen Geraden können wir den Winkel der Richtungen messen. Dazu tragen wir die Richtungsvektoren am selben Punkt an."]
  ]},
  {paint:panels,paper:"night",lines:[
    [58,"Zweiter Fall. Zwei Ebenen treffen sich wie die Seiten eines aufgeschlagenen Buchs. Die gemeinsame Kante ist die Schnittgerade."],
    [66,"Blicke entlang dieser Kante. Im Querschnitt siehst du zwei Geraden. Ihr kleinerer Winkel ist der Schnittwinkel der Ebenen."],
    [74,"Zu jeder Spur zeichnen wir eine Senkrechte. Sie liegt im Querschnitt und steht damit auch auf der Buchkante senkrecht. So erhalten wir zwei Normalen."],
    [82,"Beide Spurrichtungen drehen sich um neunzig Grad im selben Sinn. Das erhält den Winkel. Daher reichen die Normalen zum Messen."]
  ]},
  {paint:rows([[0,["cos α =",frac("|n · m|","|n| |m|")],"Ebenen"],
    [8,"n · m = 0   ⇒   α = 90°"],[15,"m = k n,   k ≠ 0   ⇒   α = 0°"]]),paper:"linen",lines:[
    [91,"Setze die beiden Normalen in die Formel für den kleineren Winkel ein. Der Betrag macht das Ergebnis wieder unabhängig von der Wahl der Pfeilrichtungen."],
    [99,"Stehen die Normalen senkrecht aufeinander, schneiden sich auch die Ebenen rechtwinklig."],
    [107,"Bei parallelen Normalen ist der Richtungswinkel null. Ob die Ebenen zusammenfallen oder voneinander getrennt sind, entscheidet eine zusätzliche Punktprobe."]
  ]},
  {paint:incline,paper:"dusk",lines:[
    [116,"Dritter Fall. Eine Gerade trifft eine Ebene. Wir schauen seitlich auf den Schnitt durch die Gerade und die Normale."],
    [124,"Fälle von der Pfeilspitze das Lot auf die Ebene. Der Pfeil zum Lotfuß ist die Projektion der Richtung auf die Ebene."],
    [132,"Der Winkel zwischen der Geraden und ihrer Projektion ist der gesuchte Schnittwinkel α. Das Skalarprodukt mit der Normalen liefert aber den Winkel β."],
    [140,"Beide Winkel teilen sich einen rechten Winkel. Ziehe β von neunzig Grad ab, um α zu erhalten."]
  ]},
  {paint:rows([[0,["cos β =",frac("|u · n|","|u| |n|")]], [7,"α = 90° − β"],
    [14,["sin α = cos β =",frac("|u · n|","|u| |n|")]]]),paper:"clay",lines:[
    [149,"Schreibe die bekannte Formel mit der Geradenrichtung u und der Normalen n auf. Links steht der Kosinus von β."],
    [157,"Im rechtwinkligen Dreieck ist die Ankathete von β die Gegenkathete von α. Die Hypotenuse bleibt dieselbe."],
    [165,"Der Kosinus von β ist also genau der Sinus von α. Den Schnittwinkel kannst du direkt mit dem Arkussinus berechnen."]
  ]},
  {paint:measure,paper:"meadow",lines:[
    [174,"Ein Pfeil geht drei nach rechts und vier nach oben. Die Ebene ist waagerecht. Eine Normale ist der Einheitsvektor in z-Richtung."],
    [182,"Das Skalarprodukt ist vier, die Pfeillänge fünf. Der Arkuskosinus von vier Fünfteln liefert rund sechsunddreißig Komma neun Grad zur Normalen."],
    [190,"Zur Ebene sind es damit rund dreiundfünfzig Komma eins Grad. Der Arkussinus von vier Fünfteln bestätigt diesen Wert."]
  ]},
  {paint:limits,paper:"night",lines:[
    [199,"Prüfe die Grenzfälle. Bei einer zur Ebene parallelen Richtung ist das Skalarprodukt mit n null. Der Winkel zur Ebene beträgt null Grad."],
    [207,"Steht der Pfeil dagegen entlang der Normalen, beträgt der Winkel zur Ebene neunzig Grad. Die Projektion schrumpft zum Nullvektor. Die Sinusformel gilt weiter."],
    [215,"Frage vor jeder Rechnung, welche zwei Objekte den gesuchten Winkel bilden. Erst dann entscheidest du, ob du den Winkel zur Normalen noch ergänzen musst."]
  ]}
],{cover:79});
