import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { compareTriangle,canvasTriangle,triangleMeasures } from "../../shared/math/view/similarity.js";
import { reflect } from "../../shared/math/models/geometry.js";
import { paperFold } from "../../shared/math/view/fold.js";
import { line,group,label } from "../../shared/math/view/draw.js";
import { circles } from "../../shared/math/models/loci.js";
const seam=[[380,18],[380,362]],first=canvasTriangle(95,286,54);
const show=[1,1,1],lengths=[4,5,3],image=first.map(reflect(...seam));
function offer(short){
  const a=canvasTriangle(83,284,36),b=canvasTriangle(382,284,72);
  if(short)b[2]=circles(b[0],216,b[1],324).points[0];
  return {paper:short?"clay":"tide",alt:"Links Seitenlängen 3, 4 und 5. Rechts 6, 8 und "+(short?9:10)+".",
    paint({ctx,p,model}){
      compareTriangle(ctx,p,a,{show,lengths});
      compareTriangle(ctx,p,b,{oceanBlue:true,show,lengths:[8,short?9:10,6]});
      if(model.done)label(ctx,short?"9 : 5 = 1,8 ≠ 2":"6 : 3 = 8 : 4 = 10 : 5",380,358,{size:31,color:p.ink});
    }};
}
exercise({decoration:false,lead:"Ein Segel misst an den Kanten 3 m, 4 m und 5 m. Zwei Boote brauchen Ersatz. Alle Angaben sind in Metern.",
  steps:[{tag:"Rückseite",title:"Passt der gespiegelte Zuschnitt?",question:"Das Segel darf umgedreht werden. Beurteile Form und Größe.",
    widget:reveal({paper:"linen",alt:"Links das Original mit 3, 4 und 5 Metern, rechts sein Spiegelbild.",
      explain:"Die Spiegelung klappt exakt auf das ursprüngliche Dreieck.",
      paint({ctx,p,m}){
        line(ctx,seam,p.ink,2,[7,7]);
        compareTriangle(ctx,p,first);
        const u=m.range(0,2.4);
        paperFold(ctx,...seam,u,()=>{
          compareTriangle(ctx,p,image,{show:u?[]:show,lengths,oceanBlue:true,cloth:.58});
        },{lift:[0,.16]});
        triangleMeasures(ctx,p,first,lengths,show);
        group(ctx,{opacity:m.range(2.4,3)},()=>label(ctx,"k = 1",555,200,{size:38,color:p.other}));
      }}),
    fields:[choice("mirror","Das Spiegelbild ist …",{
      only:"ähnlich, aber wegen der Richtung nicht kongruent.",
      same:"kongruent und damit auch ähnlich. Spiegeln erhält alle Abstände.",
      bigger:"größer, weil die lange Kante nach links weist."},"same",{wrong:"Beim Umdrehen ändert sich die Orientierung. Prüfe, ob sich dabei eine Naht verlängert."})],
    solution:"Das Spiegelbild passt nach dem Umklappen genau auf das ursprüngliche Segel. Bei gleichem Maßstab 1 sind die Dreiecke kongruent und ähnlich."},
  {tag:"Großsegel",title:"Das zweite Boot",question:"Ist ein Segel mit Kanten 6 m, 8 m, 10 m ein maßstäblich vergrößerter Ersatz? Vergleiche groß mit klein.",
    ...offer(false),fields:[number("scale","Faktor der Seitenlängen",2,{wrong:"Teile jede neue Länge durch die entsprechende alte."}),
      choice("scaled","Dein Urteil",{
        both:"Kongruent, weil alle Winkel gleich bleiben.",
        similar:"Ähnlich und größer. Alle drei Verhältnisse sind gleich, aber größer als eins.",
        no:"Die unterschiedlichen Längen schließen Ähnlichkeit aus."},"similar",{wrong:"Deckungsgleichheit verlangt gleiche Längen. Was ist für Ähnlichkeit erforderlich?"})],
    solution:"6/3, 8/4 und 10/5 sind alle 2. Die Segel sind ähnlich und das zweite ist doppelt so lang an jeder Kante. Kongruenz scheidet aus."},
  {tag:"Maßfehler",title:"Eine Kante zu kurz",question:"Das letzte Angebot nennt 6 m, 8 m und 9 m. Prüfe, ob der Faktor der längsten Seiten zu den anderen Seiten passt.",
    ...offer(true),
    fields:[number("ratio","Verhältnis der längsten Seiten",1.8,{wrong:"Die längste Kante des Originals misst 5 m. Wie lang ist die längste der Lieferung?"}),
      choice("verdict","Urteil",{fit:"Zwei gleiche Verhältnisse reichen hier.",off:"Die Form hat sich geändert. Es fehlt ein gemeinsamer Streckfaktor."},"off",
        {wrong:"Vergleiche das Verhältnis der längsten Seiten mit 6/3."})],
    solution:"9/5 = 1,8 weicht von 6/3 = 8/4 = 2 ab. Auch ein anderes Zuordnen hilft nicht. Bei einer Streckung bleibt die längste Seite die längste."}]});
