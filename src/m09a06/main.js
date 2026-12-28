import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { coordinates } from "../../shared/math/tasks/coordinates.js";
import { pair } from "../../shared/math/models/coordinates.js";
import { plane } from "../../shared/math/models/plane.js";
import { line,group,dot } from "../../shared/math/view/draw.js";
import { vertex,measure } from "../../shared/math/view/construction.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { clipped } from "../../shared/math/view/plot.js";

const g=plane([-8,10],[0,10],[60,46,640,300],true);
const A=g.point(-2,1),B=g.point(4,9),routes=[[4,1],[-2,9]];
const locate=(x,y)=>routes.some(([a,b])=>x===a&&y===b);
const check=raw=>{
  const [x,y]=pair(raw);
  if(routes.some(([a,b])=>x.equals(a)&&y.equals(b)))return true;
  return "Wähle die x-Koordinate von einem Uferpunkt und die y-Koordinate vom anderen. So verlaufen die beiden Hilfslinien parallel zu den Achsen.";
};
function brook({ctx,p}){
  clipped(ctx,g,()=>{
    const river=Array.from({length:95},(_,i)=>{
      const x=-9+i*.23;
      return g.point(x,5-.2*x+.52*Math.sin(x*1.1));
    });
    for(const [w,color] of [[85,"#8ebc8846"],[66,"#35939255"],[48,"#31809138"]])line(ctx,river,color,w);
    for(let i=8;i<86;i+=5){
      const offset=11*Math.sin(12*i);
      group(ctx,{y:offset},()=>line(ctx,river.slice(i,i+3),"#e2ffffaa",2.4));
    }
  });
  line(ctx,[A,B],p.ink,3.8,[9,5]);
  vertex(ctx,p,A,"A",{offset:[-24,-18],r:8});
  vertex(ctx,p,B,"B",{offset:[23,-10],r:8});
}
function lines({ctx,p},[q]){
  if(!q||q[0]<g.x0||q[0]>g.x1||q[1]<g.y0||q[1]>g.y1)return;
  const C=g.point(...q);
  if(locate(...q))rightMark(ctx,p,A,C,B,{size:18});
  line(ctx,[A,C,B],p.mark,3.5);
}
exercise({decoration:false,lead:"Eine Karte zeigt zwei Punkte am Bach. A liegt bei (−2 | 1), B bei (4 | 9). Eine Einheit auf jeder Achse steht für einen Meter.",
 steps:[
 {tag:"Karte",title:"Ein Umweg mit nur einer Ecke",question:"Verbinde A und B über einen Hilfspunkt C mit genau einem waagerechten und einem senkrechten Stück. Tippe ins Raster oder schreibe x | y. Gib die Längen der beiden Stücke an.",
  widget:coordinates({grid:g,paper:"meadow",targets:[{id:"corner",name:"C",offset:[23,-18]}],underlay:brook,overlay:lines,
    alt:"Die gestrichelte Luftlinie verläuft von A bei minus zwei und eins nach B bei vier und neun. Ein Rastersprung misst einen Meter."}),
  fields:[{type:"pair",id:"corner",label:"Hilfspunkt C",placeholder:"x | y",check},
    number("x","Waagerechte Länge",6,{unit:"m",wrong:"A liegt links des Ursprungs. Berechne 4 − (−2)."}),
    number("y","Senkrechte Länge",8,{unit:"m",wrong:"A liegt bei y = 1. Ziehe die Anfangshöhe von der Endhöhe ab."})],
  hint:"C kann senkrecht über A oder unter B liegen. Eine der beiden Koordinaten bleibt jeweils gleich.",
  solution:"C(4 | 1) oder C(−2 | 9) liefert ein rechtwinkliges Dreieck. Waagerecht sind es 4 − (−2) = 6 m, senkrecht 9 − 1 = 8 m."},
 {tag:"Luftlinie",title:"Wie weit ist es direkt?",question:"Berechne zuerst das Quadrat des direkten Abstands d. Gib die Länge an und erkläre, was sich bei vertauschter Laufrichtung ändert.",
  paper:"linen",paint({ctx,p}){
    brook({ctx,p});
    const C=g.point(4,1);
    rightMark(ctx,p,A,C,B);
    measure(ctx,p,A,C,"6 m",{offset:-19});measure(ctx,p,C,B,"8 m",{offset:38,halo:p.paper});
    dot(ctx,...C,6,p.mark);
  },alt:"AB ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Katheten 6 m und 8 m.",
  fields:[number("square","Abstandsquadrat d²",100,{unit:"m²",wrong:"Die Katheten sind 6 und 8. Quadriere beide einzeln und addiere."}),
    number("distance","Direkter Abstand d",10,{unit:"m",wrong:"14 m wäre der gesamte Weg über die Ecke. Für die direkte Strecke ziehe die positive Wurzel aus d²."}),
    choice("reverse","Von B nach A",{new:"Die Länge ist jetzt negativ.",same:"Die Differenzen wechseln das Vorzeichen. Ihre Quadrate bleiben gleich.",change:"Die negative x-Koordinate fällt beim Rückweg weg."},"same",{wrong:"Setze −2 − 4 und 1 − 9 ein und quadriere mit Klammern."})],
  hint:"Die Strecke gegenüber dem rechten Winkel verbindet die Uferpunkte direkt. Jede Kathetenlänge ist der Betrag einer Koordinatendifferenz.",
  solution:"d² = 6² + 8² = 100 m², also d = 10 m. Auch (−6)² + (−8)² = 100. Die Strecke bleibt gleich lang."}],
 ending:"Im rechtwinkligen Meterraster gilt allgemein d² = (x₂ − x₁)² + (y₂ − y₁)². Die Länge ist die nichtnegative Wurzel."});
