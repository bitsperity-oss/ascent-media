import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { point,coordinates } from "../../shared/math/tasks/coordinates.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { plane } from "../../shared/math/models/plane.js";
import { exponential } from "../../shared/math/models/exp.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { line,label } from "../../shared/math/view/draw.js";

const f=exponential(1,Math.E),g=plane([-3,3],[-3,3],[197,35,327,327],true);
exercise({decoration:false,
  lead:"Im Netz sind die Kurve von eˣ und ihr Spiegelbild an der gestrichelten Diagonalen eingezeichnet. Eine Achse wird geschnitten, an die andere nähert sich der jeweilige Graph immer weiter an.",
  steps:[{tag:"Zuordnen",title:"Setze beide Achsenpunkte",question:"Markiere P auf dem Graphen von eˣ und Q auf dem Graphen von ln x. Beide Punkte sollen auf einer Koordinatenachse liegen. Tippe ins Netz oder gib die Koordinaten ein. Welche Achse gehört jeweils zur Asymptote?",
    widget:coordinates({grid:g,axes:{size:19},alt:"Eine Kurve liegt oberhalb der x-Achse, ihr Spiegelbild rechts der y-Achse. Die Spiegelachse ist y = x.",
      targets:[{id:"first",name:"P",offset:[-23,-13]},{id:"second",name:"Q",offset:[20,24]}],
      underlay({ctx,p}){
        line(ctx,[g.point(-3,-3),g.point(3,3)],p.ink,2.4,[7,6]);
        for(const inverse of [false,true])expGraph(ctx,p,g,f,{inverse,ink:inverse?p.other:p.mark,width:5});
        label(ctx,"y = x",603,42,{size:26,color:p.ink});
      }}),
    fields:[point("first","P auf eˣ",[0,1],{wrong:(_,j)=>j?"Welchen Wert hat e hoch null?":"eˣ ist immer positiv. Welche Koordinate muss auf der verbleibenden Achse null sein?"}),
      point("second","Q auf ln x",[1,0],{wrong:"Spiegle P an der Diagonalen, indem du seine Koordinaten vertauschst."}),
      choice("limit","Asymptoten",{swap:"eˣ hat x = 0, ln x hat y = 0.",correct:"eˣ hat y = 0, ln x hat x = 0.",none:"Beide haben y = x."},"correct",{wrong:"Verfolge eˣ weit nach links. Beim Spiegeln wird die waagerechte Achse zur senkrechten."})],
    hint:"e⁰ = 1. Mit welchem Exponenten wird e hoch diesem Exponenten gleich eins?",
    solution:"P = (0 | 1) und Q = (1 | 0). Für x → −∞ nähert sich eˣ der x-Achse y = 0. Für x → 0 von rechts fällt ln x ohne Grenze an der y-Achse x = 0."},
    proof({tag:"Widerlegen",title:"Ein Punkt an der falschen Stelle",question:"Eine Schülerin schlägt vor, ln 0 = 0 festzulegen. Begründe, warum kein reeller Wert die Umkehrbeziehung an dieser Stelle fortsetzt und warum auch keine stetige Ergänzung möglich ist.",
      cards:{
        limit:{text:"Die Eingaben e⁻ⁿ gehen gegen 0, die Ausgaben −n haben keinen endlichen Grenzwert.",needs:["sequence"]},
        positive:{text:"Für jedes reelle t ist eᵗ positiv, auch bei negativen Exponenten."},
        off:{text:"e⁰ ist null und daher ist ln 0 = 0.",error:"Bei Exponent null hat eine positive Basis den Potenzwert eins. Prüfe e⁰."},
        output:{text:"Ein Umkehrwert t für 0 müsste eᵗ = 0 erfüllen. Das ist unmöglich.",needs:["positive"]},
        sequence:{text:"Mit n = 1, 2, … sind e⁻ⁿ positive Eingaben. Für sie gilt ln(e⁻ⁿ) = −n.",needs:["positive"]},
        finish:{text:"Kein einzelner Punkt bei 0 kann die Umkehrung oder die Stetigkeit herstellen.",needs:["output","limit"]},
        hole:{text:"Jede Definitionslücke lässt sich durch einen passenden Punkt stetig schließen.",error:"Bei einer hebbaren Lücke brauchen wir einen endlichen Grenzwert."}
      },
      criteria:["Ich habe die Gleichung für einen möglichen Umkehrwert erklärt.","Ich habe positive Eingaben genannt, die sich null nähern.","Ihre Ausgaben schließen jeden endlichen Grenzwert aus."],
      hint:"Die Frage nach einem Urbild betrifft die Wertemenge von eˣ. Für Stetigkeit genügt eine einzige Folge von Gegenbeispielen.",
      solution:"Die Exponentialfunktion nimmt null nie an. Mit ln 0 = 0 müsste sogar e⁰ = 0 gelten, doch e⁰ = 1. Außerdem gehen die positiven Zahlen 1/eⁿ gegen null, während ihre Logarithmen −n gegen −∞ gehen. Kein reeller Funktionswert kann dazu stetig passen."})
  ]});
