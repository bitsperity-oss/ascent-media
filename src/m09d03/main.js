import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { arrow,label,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const g=plane([-6,7],[-5,5],[67,52,625,293],true);
const original=vertexForm(1,0,0),goal=vertexForm(-2,3,1);
const S=[0,0],P=[1,1];
const factor=i=>i>=0?i+1:i;
const read=({h=0,k=0,a=0})=>vertexForm(factor(a),h,k);
const describe=v=>{
  const f=read(v);
  return "Seitlich "+decimal(f.h)+", Faktor in y-Richtung "+decimal(f.a)+", anschließend vertikal um "+decimal(f.k)+".";
};
function reference(ctx,p,marks=true){
  parabola(ctx,p,g,original,{ink:p.other,dash:[8,7],width:3.3});
  if(marks)for(const [q,n] of [[S,"S"],[P,"P"]]){
    const [x,y]=g.point(...q);dot(ctx,x,y,6,p.other);
    label(ctx,n,x+(n==="S"?-24:24),y+(n==="S"?21:-17),{size:23,color:p.other});
  }
}
function graph({ctx,p,model}){
  const f=read(model.positions);
  coordinateWindow(ctx,p,g);
  reference(ctx,p);
  parabola(ctx,p,g,f,{vertex:true,axis:true});
  label(ctx,"h = "+decimal(f.h),94,93,{size:27,color:p.ink});
  label(ctx,"a = "+decimal(f.a),94,145,{size:27,color:p.mark});
  label(ctx,"k = "+decimal(f.k),94,197,{size:27,color:p.ink});
}
exercise({decoration:false,lead:"Aus y = x² soll y = −2(x − 3)² + 1 werden. Die gestrichelte Kurve zeigt den Start.",
 steps:[
 {tag:"Formen",title:"Stelle die drei Parameter ein",question:"Wir schreiben y = a(x − h)² + k. Stelle die Zielparabel ein und wähle das passende Protokoll. Die Skala für a überspringt null, denn sonst entstünde eine Gerade.",
  widget:adjust({paper:"linen",paint:graph,describe,alt:"Der Graph der Normalparabel und ein veränderbarer Graph mit eingezeichnetem Scheitel.",
    controls:[{key:"h",label:"Seitlich h",min:-4,max:4},{key:"a",label:"Faktor a",min:-3,max:2,format:i=>decimal(factor(i))},{key:"k",label:"Höhe k",min:-3,max:3}]}),
  validate(v){
    const f=read(v);
    if(f.h!==goal.h)return "Wo wird x − 3 gleich null? Dort liegt die Symmetrieachse.";
    if(f.a!==goal.a)return "Die Parabel öffnet sich nach unten. Ein Schritt neben der Achse fällt sie um zwei Einheiten.";
    if(f.k!==goal.k)return "An der Symmetrieachse verschwindet die Klammer. Welcher y-Wert bleibt dann übrig?";
  },
  fields:[choice("log","Ein passender Weg von y = x²",{
    left:"3 nach links, alle y-Werte mit −2 multiplizieren, 1 nach oben.",
    late:"3 nach rechts, 1 nach oben, dann alle y-Werte mit −2 multiplizieren.",
    right:"3 nach rechts, in y-Richtung um Faktor 2 strecken, an der x-Achse spiegeln, 1 nach oben."},"right",
    {wrong:"Achte auf die Reihenfolge. Die Eins steht außerhalb der Multiplikation mit −2. Die Spiegelung erfolgt an der x-Achse."})],
  hint:"x − h wird bei x = h null. Der Faktor a wirkt nur auf das Quadrat. Danach wird k addiert.",
  solution:"h = 3, a = −2, k = 1. Das Minus spiegelt an der x-Achse, der Betrag 2 verdoppelt vor der Verschiebung die Abstände zur x-Achse."},
 {tag:"Spuren",title:"Wohin wandern die Punkte?",question:"Übertrage S(0 | 0) und P(1 | 1) von der gestrichelten auf die neue Parabel. Markiere S′ und P′ im Raster oder trage x | y ein. Erkläre die Reihenfolge am Punkt P.",
  widget:coordinates({grid:g,paper:"meadow",targets:[{id:"s",name:"S′",offset:[16,-20]},{id:"p",name:"P′",offset:[27,-8]}],
    landmarks:[{at:S,name:"S",r:6,offset:[-24,21]},{at:P,name:"P",r:6,offset:[24,-17]}],
    alt:"Startpunkte S(0 | 0) und P(1 | 1). Die Zielkurve ist y = −2(x − 3)² + 1.",
    underlay({ctx,p,model}){
      reference(ctx,p,false);parabola(ctx,p,g,goal);
      if(model.done)for(const q of [S,P])arrow(ctx,g.point(...q),g.point(...goal.transform(q)),p.ink,2.4,11,[6,6]);
    }}),
  fields:[point("s","Bild des Scheitels S′",goal.transform(S),{wrong:"Der Scheitel verschiebt sich um drei nach rechts und um eins nach oben."}),
    point("p","Bild von P, also P′",goal.transform(P),{wrong:"P liegt rechts vom Scheitel. Addiere 3 zur x-Koordinate und berechne −2 · 1 + 1."}),
    choice("order","Wenn P zuerst um 1 nach oben wandert und erst danach der Faktor −2 wirkt, welcher y-Wert entsteht?",{minus:"−1",other:"−4",zero:"0"},"other",
      {wrong:"Erst nach oben ergibt 1 + 1. Multipliziere diese ganze Summe mit −2."})],
  hint:"Für unseren Weg gilt (x | y) → (x + 3 | −2y + 1). Das ist etwas anderes als −2(y + 1).",
  solution:"S′ liegt bei (3 | 1), P′ bei (4 | −1). Wenn wir zuerst 1 zur Höhe addieren, wird diese 1 ebenfalls mit −2 multipliziert. Dann ergibt sich −2(1 + 1) = −4."}],
 ending:"Allgemein übernimmt der Punkt (x | y) der Normalparabel die neuen Koordinaten (x + h | a · y + k). Eine einzige Regel bewegt jeden Punkt."});
