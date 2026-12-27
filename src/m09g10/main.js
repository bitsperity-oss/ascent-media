import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { revolution } from "../../shared/math/models/revolution.js";
import { meshLayer } from "../../shared/math/view/mesh-buffer.js";
import { turned,clay } from "../../shared/math/view/turned.js";
import { orbit } from "../../shared/math/view/solid.js";
import { label } from "../../shared/math/view/draw.js";

const render=meshLayer([26,23,708,322],1.3);
shortTest({decoration:false,lead:"Ein gerader Zylinder und ein gerader Kegel haben denselben Grundflächeninhalt G und dieselbe Höhe h. Haben sie damit auch dasselbe Volumen?",
 steps:[{title:"Ganze Körper und einzelne Schnitte",question:"Gib das Verhältnis Kegelvolumen zu Zylindervolumen an. Vergleiche dann die Schnittflächen des Kegels mit G, einmal auf halber Höhe und einmal im Abstand uh von der Spitze. Welche Begründung passt?",
   paper:"linen",alt:"Zylinder und Kegel stehen auf gleich großen Kreisen und haben dieselbe senkrechte Höhe.",
   paint({ctx,p}){
     const c=orbit({yaw:0,pitch:.42,center:[380,171],scale:107,target:[0,0,.92]});
     render(ctx,c,mesh=>{
       for(const [i,t] of ["cylinder","cone"].entries())turned(mesh,revolution(t,1,1.84),{
         origin:[i?1.7:-1.7,0,0],material:clay(i?[231,162,94]:[106,178,154])});
     });
     for(const x of [198,562])label(ctx,"G",x,353,{size:31,color:p.ink});
   },
   fields:[number("share","V Kegel geteilt durch V Zylinder","1/3",{wrong:"Vergleiche Gh/3 mit Gh. Auf halber Höhe liegt ein anderes Flächenverhältnis vor."}),
     number("half","Schnittfläche geteilt durch G auf halber Höhe","1/4",{wrong:"Der Radius halbiert sich. Wie verändert sich dann πr²?"}),
     expression("general","Schnittfläche in u und G","u²G",{symbols:["u","G"],wrong:"Strecke alle Radien mit u. Die Fläche ändert sich in zwei Richtungen."}),
     choice("proof","Was begründet das Kegelvolumen?",{cyl:"Die Schnitte von Zylinder und Kegel sind überall gleich groß.",one:"Ein einziger Schnitt durch die Mitte legt das ganze Volumen fest.",pyr:"Bei gleichem G und h stimmen Kegel und Pyramide in jeder parallelen Schnittfläche dem Inhalt nach überein."},"pyr",{wrong:"Vergleiche über alle Höhen mit einem Körper, dessen Volumen bekannt ist. Beim Zylinder haben alle parallelen Schnitte den Inhalt G."})],
   hint:"Vergleiche den Kegel mit einer Pyramide. Wie groß ist der Querschnitt auf halber Höhe und in beliebiger Höhe?",
   solution:"Nein. Der Kegel fasst ein Drittel des Zylindervolumens. Bei halber Höhe hat er den Schnittinhalt G/4. Allgemein haben Kegel und Pyramide im Abstand uh von der Spitze den Inhalt u²G. Cavalieri überträgt das Volumen Gh/3 von der Pyramide."}]},
 {title:"Eine Spitze außerhalb der Mitte",question:"Eine schräge Pyramide hat G = 54 cm² und eine senkrechte Höhe von 9 cm. Wir schneiden 3 cm über dem Boden parallel zur Grundfläche. Wie groß ist dieser Schnitt? Welches Volumen hat die kleine Pyramide oberhalb der Schnittebene?",
  fields:[number("u","Höhenanteil ab Spitze","2/3",{wrong:"Die drei Zentimeter sind vom Boden aus gemessen. Wie viel bleibt bis zur Spitze?"}),
    number("face","Inhalt der Schnittfläche",24,{unit:"cm²",wrong:"Multipliziere G mit dem Quadrat des Anteils ab der Spitze."}),
    number("V","Volumen der oberen Pyramide",48,{unit:"cm³",wrong:"Die obere Pyramide hat die Schnittfläche als Grundfläche und 6 cm Höhe. Denke an den Faktor 1/3."})],
  hint:"Von der Spitze bis zur Schnittfläche sind es 6 von 9 cm. Die seitliche Verschiebung der Spitze beeinflusst die Inhalte nicht.",
  solution:"Der Höhenanteil ist 6/9 = 2/3. Die Schnittfläche hat den Inhalt 54 · (2/3)² cm² = 24 cm². Oberhalb bleiben 24 · 6/3 cm³ = 48 cm³."});
