import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { polygon,line,group } from "../../shared/math/view/draw.js";
import { rightMark,parallelMark } from "../../shared/math/view/angles.js";
import { sweep,vertex } from "../../shared/math/view/construction.js";
import { diameter } from "../../shared/math/models/thales.js";
import { rotate } from "../../shared/math/models/geometry.js";

const A=[230,295],B=[530,105],C=[230,105];
const {O:M,r}=diameter(A,B);
function figure({ctx,p,m,model},finish=false){
  const u=finish?1:m.range(0,2.4),v=finish?1:m.range(2.4,3.8);
  const turn=rotate(M,u*Math.PI),D=turn(C);
  polygon(ctx,[A,C,B],p.soft,p.ink,3.4);
  rightMark(ctx,p,A,C,B,{ink:p.mark});
  if(u>0){
    const tri=[A,C,B].map(turn);
    group(ctx,{opacity:.19},()=>polygon(ctx,tri,p.other));
    line(ctx,[...tri,tri[0]],p.other,3.5);
    rightMark(ctx,p,...tri,{ink:p.other});
  }
  if(v){
    group(ctx,{opacity:v},()=>{
      line(ctx,[C,D],p.mark,3);
      for(const [a,b,n] of [[C,A,1],[B,D,1],[C,B,2],[A,D,2]])parallelMark(ctx,a,b,p.ink,{count:n,size:9});
      vertex(ctx,p,D,"D",{offset:[22,16]});
    });
  }
  if(finish)sweep(ctx,p,M,r,1,{color:p.mark});
  for(const [i,pt] of [A,B,C,M].entries())vertex(ctx,p,pt,"ABCM"[i],{offset:[[-25,12],[25,-12],[-25,-12],[0,30]][i],halo:p.paper});
}
const fold=reveal({paint:figure,paper:"tide",duration:4,
  alt:"Rechter Winkel bei C, M in der Mitte der Hypotenuse AB. C liegt links oben, A links unten und B rechts oben.",
  explain:"Die Drehung um M tauscht A und B, C wird zur vierten Ecke D. Gleiche Pfeile markieren parallele Seiten."});
exercise({decoration:false,lead:"Diesmal kennen wir nur den rechten Winkel bei C. Gibt es einen Kreis durch A, B und C mit Durchmesser AB?",
 steps:[{tag:"Vorhersage",title:"Eine zweite Hälfte",question:"M halbiert die Hypotenuse AB. Wir drehen eine Kopie des Dreiecks um M durch 180°. Was geschieht?",
   widget:fold,fields:[choice("move","Die Punkte nach der Drehung",{
    same:"A und B bleiben fest. C spiegelt sich an AB.",
    swap:"A und B tauschen die Plätze. C wandert auf die andere Seite von M zum Punkt D mit MD = MC.",
    corner:"C bleibt fest, weil der Winkel dort 90° misst."},"swap",{wrong:"Nur der Drehpunkt bleibt fest. Verfolge erst A auf der Geraden durch A und M."})],
   hint:"Der Drehpunkt liegt genau in der Mitte zwischen einem Punkt und seinem Bild.",
   solution:"Bei einer halben Drehung ist M die Mitte jeder Verbindung von Original und Bild. So entstehen die Diagonalen AB und CD."},
  proof({tag:"Umkehrung",title:"Vom Rechteck zum Radius",question:"Begründe für ein beliebiges rechtwinkliges Dreieck, warum M von A, B und C gleich weit entfernt ist.",
    cards:{
      rect:{text:"Das Parallelogramm ACBD hat bei C einen rechten Winkel. Also ist es ein Rechteck.",needs:["turn"]},
      circle:{text:"Weil C auf dem Thaleskreis liegt, ist der Winkel bei C ein rechter.",error:"Das würde den Kreis voraussetzen. Gerade die Lage von C auf diesem Kreis sollst du herleiten."},
      equal:{text:"Spiegelung an der Mittellinie parallel zu AC tauscht die Diagonalen des Rechtecks. Also ist AB = CD.",needs:["rect"]},
      half:{text:"M halbiert AB und CD. Ihre gleich langen Hälften liefern MA = MB = MC. Also liegt C auf dem Kreis über AB.",needs:["equal"]},
      turn:{text:"Die halbe Drehung um M bringt A auf B, B auf A und C auf D. Die Bildseiten BD und AD sind parallel zu AC und BC."}},
    hint:"Die Drehung sichert die gemeinsame Mitte. Erst die Form des Vierecks begründet die gleiche Länge beider Diagonalen.",
    solution:"Die Drehung ergänzt das Dreieck zum Parallelogramm, wegen des rechten Winkels sogar zum Rechteck. Spiegeln an seiner Mittellinie vertauscht AB und CD. Beide sind gleich lang und werden von M halbiert. Also ist MC = MA = MB.",
    criteria:["Ich begründe, warum ein Rechteck entsteht.","Ich begründe die Gleichheit der Diagonalen unabhängig vom Thaleskreis.","Ich folgere die Gleichheit der Radien aus den halben Diagonalen."]}),
  {tag:"Folgerung",title:"Eine andere Segelform",question:"Die Hypotenuse bleibt 10 m lang, der rechte Winkel bleibt erhalten. Der Mast führt von M zur Ecke C. Was passiert mit seiner Länge, wenn das Segel schmaler wird?",
   paint:s=>figure(s,true),paper:"linen",alt:"Das fertige Rechteck mit den beiden Diagonalen und dem Kreis um M durch alle vier Ecken.",
   fields:[choice("length","Länge MC",{up:"Sie wächst.",same:"Sie bleibt bei 5 m.",less:"Sie schrumpft."},"same",{wrong:"Der Radius des Kreises ist die Hälfte der festen Hypotenuse."})],
   solution:"MC ist stets die Hälfte von 10 m. Die Lage kann sich ändern, der Abstand zum Mittelpunkt bleibt gleich."}]});
