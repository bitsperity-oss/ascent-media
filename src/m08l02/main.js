import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { oakTank,supplyPipe } from "../../shared/math/material/oak-tank.js";
import { box,line,label,dot } from "../../shared/math/view/draw.js";
import { trough } from "../../shared/math/view/trough.js";
const options={cm:"5 cm",supply:"2 l/min",volume:"10 l"};
const draw=oakTank(132,193);
function gauges({ctx,p,model}){
  supplyPipe(ctx,[[0,38],[220,38],[220,103]]);
  draw(ctx,{x:250,y:338,fill:.1355,stream:1,time:.4});
  const names=["Zufluss","Vorrat","Wasserstand"];
  const keys=["inlet","stock","level"];
  [[220,77],[218,326],[302,312]].forEach(([x,y],i)=>{
    const yy=[68,334,195][i];
    const color=i===0?p.other:i===1?p.ink:p.mark;
    line(ctx,[[x,y],[410,y],[449,yy]],p.paper,5);
    line(ctx,[[x,y],[410,y],[449,yy]],color,2.7);
    dot(ctx,x,y,6,p.glow,p.ink);
    box(ctx,447,yy-49,255,98,p.paper,15,color);
    label(ctx,names[i],575,yy-18,{size:23,color});
    label(ctx,options[model.values[keys[i]]]??"?",575,yy+19,{size:30,color,weight:600});
  });
}
function vessels({ctx,p}){
  for(const [i,w] of [20,50].entries()){
    const x=i?394:113;
    trough(ctx,p,{x,y:297,scale:6,length:w,depth:20,height:30,level:5,dimensions:false,
      ticks:[[0,null],[30,5],[90,15],[150,25]],unit:"cm"});
    label(ctx,i?"B · 10 dm²":"A · 4 dm²",x+w*3,348,{size:27,color:p.ink});
  }
}
exercise({decoration:false,lead:"Eine Momentaufnahme am Fass. Die Leitung ist offen. Die drei Werte lauten 2 l/min, 10 l und 5 cm.",
 steps:[
 {tag:"Einheiten",title:"Welche Größe wird gemessen?",question:"Ordne jeder Anzeige den passenden Messwert zu. Die Skizze übernimmt deine Wahl.",
  paint:gauges,paper:"tide",alt:"Eine Leitung führt Wasser zum Fass. Ein Sichtfenster zeigt den Vorrat. Daneben sitzt eine Messlatte.",
  fields:[choice("inlet","Zufluss",options,"supply",{wrong:"Gesucht ist eine Menge je Zeiteinheit. Achte auf das Wort pro."}),
    choice("stock","Vorrat",options,"volume",{wrong:"Wie viel ist jetzt im Fass? Hier wird ein Volumen gemessen."}),
    choice("level","Wasserstand",options,"cm",{wrong:"Die Messlatte gibt einen Abstand vom Boden an."})],
  hint:"Der Zufluss hat die Einheit Liter pro Minute. Zur Messlatte passt eine Längeneinheit.",
  solution:"2 l/min kommen an. Im Fass sind gerade 10 l. Die Wasseroberfläche liegt 5 cm über dem Boden. Aus dem Zufluss allein folgt nicht, wann der erste Tropfen ankam."},
 {tag:"Gegenbeispiel",title:"Beide Marken stehen bei 5 cm",
  question:"Zwei weitere Kästen haben senkrechte Wände. A hat 4 dm² Bodenfläche, B hat 10 dm². Bestimme den Vorrat in beiden und beurteile die Aussage „5 cm bedeuten immer 10 l“.",
  paint:vessels,paper:"meadow",alt:"Zwei unterschiedlich breite Kästen mit gleicher Wasserhöhe von 5 cm. Boden A hat 4 dm² und Boden B 10 dm².",
  fields:[number("a","Kasten A",2,{unit:"l",wrong:"Wandle die Höhe zuerst in dm um. 1 dm³ entspricht 1 l."}),
    number("b","Kasten B",5,{unit:"l",wrong:"Die Höhe von 5 cm entspricht 0,5 dm. Multipliziere sie mit der Bodenfläche."}),
    choice("why","Was zeigen die Messungen?",{yes:"Die Höhe bestimmt den Vorrat immer eindeutig.",rate:"Zur Höhe fehlt noch der Zufluss pro Minute.",shape:"Die Gefäßform bestimmt, wie viel Wasser unter der Marke liegt."},"shape",
      {wrong:"Vergleiche, wie viele Liter in jedem Kasten unter derselben 5-cm-Marke liegen."})],
  hint:"Eine Schicht der Höhe 0,5 dm hat bei doppelter Grundfläche auch den doppelten Inhalt.",
  solution:"A enthält 4 · 0,5 = 2 dm³, also 2 l. B enthält 10 · 0,5 = 5 dm³, also 5 l. Beide haben denselben Pegel und unterschiedliche Vorräte."}],
 ending:"Bei senkrechten Wänden reicht die Grundfläche zusammen mit der Höhe. Bei einem bauchigen Fass musst du wissen, wie sich der Querschnitt mit der Höhe verändert."});
