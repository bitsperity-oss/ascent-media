import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { quadratic } from "../../shared/math/models/quadratic.js";
import { plane } from "../../shared/math/models/plane.js";
import { waterLevel,levelKey } from "../../shared/math/view/water-level.js";
import { label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const g=plane([-2,4],[-3,5],[64,43,407,310]);
const f=quadratic(1,-2,0);
function forecast({ctx,p,m,model}){
  const c=model.show?-2+m.range(.6,2.1)+4*m.range(4,6):null;
  const xs=waterLevel(ctx,p,g,f,c,{time:m.t});
  label(ctx,"y = x² − 2x",623,107,{size:31,color:p.mark});
  if(model.show)levelKey(ctx,p,c,623,191,{count:xs.length});
  else for(const [i,t] of ["−2","−1","3"].entries())
    label(ctx,"c = "+t,621,181+54*i,{size:31,color:p.other});
}
exercise({decoration:false,lead:"Eine Rinne hat den Querschnitt y = x² − 2x. Wir denken uns die waagerechte Linie y = c auch unter dem Boden der Rinne.",
 steps:[{tag:"Vorhersage",title:"Wie oft trifft die Linie die Rinne?",question:"Gib für jede Höhe die Zahl der verschiedenen gemeinsamen Punkte an. Auch ein bloßes Berühren zählt.",
  widget:reveal({paint:forecast,paper:"tide",duration:7.6,alt:"Eine nach oben geöffnete Parabel. Die Formel ist y = x² − 2x.",
    explain:"Die Linie steigt von −2 über −1 bis 3. Zuerst bleibt sie unter der Rinne, dann berührt sie den Boden, zuletzt trifft sie beide Ufer."}),
  fields:[number("low","Bei c = −2",0,{wrong:"Liegt der tiefste Punkt noch über dieser Höhe?"}),
    number("at","Bei c = −1",1,{wrong:"Zähle einen Punkt nur einmal, auch wenn dort beide Äste zusammenlaufen."}),
    number("high","Bei c = 3",2,{wrong:"Verfolge die Linie auf beiden Seiten des Scheitels."})],
  hint:"Schreibe x² − 2x als (x − 1)² − 1. Wie klein kann ein Quadrat sein?",
  solution:"Unter dem Scheitel gibt es keinen gemeinsamen Punkt. Bei c = −1 gibt es genau einen. Bei c = 3 sind die beiden Ufer zwei Einheiten links und rechts der Symmetrieachse."},
 {tag:"Grenzfall",title:"Finde den ersten Kontakt",question:"Ziehe die Pegellinie bis zur ersten Berührung von unten. Gib ihre x-Stelle an. Warum kann es bei dieser Höhe nur einen Punkt geben?",
  widget:handles({paper:"linen",axes:"y",alt:"Pegel in Zehntelschritten am Querschnitt.",
    controls:[{key:"h",label:"Pegel c",min:-25,max:40,start:-25,format:n=>decimal(n/10)}],
    describe:({h})=>"Die Höhe "+decimal(h/10)+" hat "+f.intersections(h/10).length+" gemeinsame Punkte mit der Parabel.",
    points:({h})=>[{at:g.point(g.x1,h/10),pick:(x,y)=>({h:g.model(x,y)[1]*10})}],
    paint({ctx,p,model}){
      const c=model.positions.h/10;
      const xs=waterLevel(ctx,p,g,f,c,{grip:true,axis:model.done});
      levelKey(ctx,p,c,625,150,{count:xs.length});
    }}),
  validate({h=-25}){if(h!==-10)return h< -10?"Die Linie verläuft noch unter dem Boden.":"Die beiden Ufer sind noch getrennt. Senke den Pegel.";},
  fields:[number("x","x-Stelle der Berührung",1,{wrong:"Suche die Mitte zwischen den Nullstellen 0 und 2."}),
    choice("why","Genau ein Punkt, weil …",{center:"… jede waagerechte Gerade eine Parabel nur einmal treffen kann.",
      square:"… (x − 1)² nur für x = 1 seinen kleinsten Wert null hat.",
      zero:"… die Rinne nur eine Nullstelle hat."},"square",{wrong:"Eine waagerechte Gerade trifft oft beide Äste. Was erzwingt (x − 1)² = 0?"})],
  hint:"Am tiefsten Punkt ist (x − 1)² = 0. Den Pegel liest du aus (x − 1)² − 1 ab.",
  solution:"Die Berührung liegt bei (1 | −1). Für jede Höhe c > −1 hat (x − 1)² = c + 1 zwei reelle Lösungen. Unterhalb wäre das Quadrat negativ."}]});
