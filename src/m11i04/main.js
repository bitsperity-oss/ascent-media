import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { exactRoot } from "../../shared/math/tasks/surd.js";
import { readSurd } from "../../shared/math/core/surd.js";
import { token } from "../../shared/math/material/coin.js";
import { boards } from "../../shared/math/material/jetty.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { histRange } from "../../shared/math/tasks/hist-range.js";
import { unitBins } from "../../shared/math/models/histogram.js";
import { histogram,histScale } from "../../shared/math/view/histogram.js";
import { spread } from "../../shared/math/view/spread.js";
import { line,dot,label,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const law=binomialLaw(12,.5),g=histScale(12,{max:.3,view:[85,82,621,215]});
const table=boards(760,400,{seed:909}),bars=unitBins(law.groups.map(b=>b.mass));
function marks({ctx,p,model}){
  histogram(ctx,p,g,bars);
  const items=[["low","L",p.other],["mean","μ",p.ink],["high","R",p.mark]];
  for(const [i,[key,text,color]] of items.entries()){
    if(!model.values[key]?.trim())continue;
    let t;
    try{
      const r=readSurd(model.values[key]||"");
      t=r.a.number()+r.sign*Math.sqrt(r.square.number());
    }catch{continue;}
    if(!Number.isFinite(t))continue;
    if(t>=g.x0&&t<=g.x1){
      line(ctx,[[g.x(t),g.y(0)],[g.x(t),60]],color,3,[7,5]);
      dot(ctx,g.x(t),60,9,color,p.paper,2);
    }
    label(ctx,text+" ≈ "+decimal(t,3),146+242*i,368,{color,size:26,max:212});
  }
}
exercise({lead:"Zwölf unabhängige Würfe einer fairen Münze. X zählt, wie oft Kopf fällt.",steps:[
  {tag:"Maße",title:"Was ist für die Reihe typisch?",question:"Berechne alle drei Kenngrößen für X. Die Abbildung zeigt eine einzelne Reihe. Für die Wurzel geht auch sqrt(…).",
    paper:"night",alt:"Eine mögliche Folge mit achtmal Kopf und viermal Zahl.",
    paint({ctx}){
      table(ctx);
      box(ctx,0,0,760,400,"#26150869");
      for(const [i,s] of [..."KKZKKZZKKKZK"].entries())
        token(ctx,95+114*(i%6),111+125*Math.floor(i/6),47,{text:s,silver:s==="Z"});
      label(ctx,"Eine mögliche Folge",380,344,{color:"#fff5d5",size:33,face:"Fraunces"});
    },
    fields:[number("mu","Erwartungswert μ",6,{wrong:"Eine Reihe ist eine Beobachtung. Nutze die Chance je Wurf für das langfristige Mittel."}),
      number("variance","Varianz",3,{wrong:"Jeder Wurf trägt p · (1 − p) bei."}),
      exactRoot("sd","Standardabweichung σ, exakt","√3",{wrong:"Quadriere deinen Abstand. Das Ergebnis muss gleich der Varianz sein."})],
    hint:"Jeder Wurf hat die Trefferchance 1/2. Unabhängigkeit erlaubt es, die zwölf Varianzen zu addieren.",
    solution:"μ = 12 · 1/2 = 6. Die Varianz ist 12 · 1/2 · 1/2 = 3. Erst ihre Wurzel √3 ≈ 1,732 ist ein Abstand auf der Kopfzahlachse."},
  {tag:"Band",title:"Drei Marken im Histogramm",question:"Trage den Mittelpunkt und die zwei Grenzen im Abstand σ als exakte Terme ein. Die Linien folgen deinen Eingaben.",
    paper:"tide",paint:marks,alt:"Kopfzahl von null bis zwölf. Die eingegebenen Positionen erscheinen als gestrichelte Linien.",
    fields:[number("mean","Mitte μ",6),exactRoot("low","Linke Grenze L","6-√3",{wrong:"Gehe von der Mitte um eine Standardabweichung nach links."}),
      exactRoot("high","Rechte Grenze R","6+√3",{wrong:"Die Varianz 3 ist ein Quadrat. Nutze für den Weg nach rechts die Länge seiner Seite."})],
    hint:"Das Intervall ist [μ − σ, μ + σ]. Lass die Wurzel stehen.",
    solution:"6 − √3 ≈ 4,268 und 6 + √3 ≈ 7,732. Das Band reicht auf beiden Seiten gleich weit."},
  {tag:"Ereignis",title:"Gehört die Vier dazu?",question:"Wähle mit den beiden Griffen die kleinste und größte Kopfzahl im Band. Für 4, 5 und 6 Köpfe gibt es 495, 792 und 924 Folgen. Nutze die Symmetrie und gib die Chance als Bruch an.",
    widget:histRange(law,{low:{key:"a",label:"Erste Kopfzahl",start:2},high:{key:"b",label:"Letzte Kopfzahl",start:10},max:.3,
      alt:"Kopfzahlen von 0 bis 12. Das Band reicht von etwa 4,268 bis etwa 7,732. Wähle die ganzen Werte.",
      after({ctx,p},grid){spread(ctx,p,grid,6,law.sd,{y:77,caption:false});}}),
    validate:({a,b})=>a!==5||b!==7?"Prüfe für jede Säule ihre Mitte. Ein kleiner Teil der Fläche im Band reicht nicht.":null,
    fields:[number("mass","Chance für das Band",String(law.through(7).sub(law.through(4))),{wrong:"Alle 2¹² Folgen sind gleich wahrscheinlich. Siebenmal Kopf kommt so oft vor wie fünfmal Kopf."})],
    hint:"Vom linken Rand aus musst du zur nächsten ganzen Zahl aufrücken, vom rechten Rand aus zurückgehen.",
    solution:"Nur 5, 6 und 7 gehören dazu. Ihre Chance ist (792 + 924 + 792) / 4096 = 627/1024 ≈ 61,23 %. Ein σ-Band umfasst je nach Verteilung unterschiedlich viel Wahrscheinlichkeit."}
]});
