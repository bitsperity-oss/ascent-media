import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { revolution } from "../../shared/math/models/revolution.js";
import { meshLayer } from "../../shared/math/view/mesh-buffer.js";
import { turned,clay } from "../../shared/math/view/turned.js";
import { orbit } from "../../shared/math/view/solid.js";
import { group,label,line,polygon } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const render=meshLayer([26,23,708,322],1.3);
const oblique=reveal({paper:"meadow",duration:3,alt:"Eine schräge Pyramide mit einem Schnitt drei Zentimeter über dem Boden.",
  explain:({done})=>done?"Der Schnitt hat 24 cm², die kleine Pyramide darüber 48 cm³.":"Miss von der Spitze aus. Neun Zentimeter weniger drei: Wie viel bleibt?",
  paint({ctx,p,m,model}){
    const base=[[70,322],[250,346],[346,300],[166,276]],tip=[392,54],u=2/3;
    const cut=base.map(([x,y])=>[tip[0]+(x-tip[0])*u,tip[1]+(y-tip[1])*u]);
    const lift=model.done?12*m.range(.2,1.8):0,up=([x,y])=>[x,y-lift];
    polygon(ctx,base,p.soft,p.ink,2.4);
    for(const i of [0,1,2,3])line(ctx,[base[i],cut[i]],p.ink,i===3?2:3,i===3?[7,7]:[]);
    polygon(ctx,cut,p.glow+"66",p.mark,3);
    group(ctx,{opacity:model.done?.55:.28},()=>{
      polygon(ctx,[cut[0],cut[1],tip].map(up),p.other);
      polygon(ctx,[cut[1],cut[2],tip].map(up),p.other);
    });
    for(const i of [0,1,2,3])line(ctx,[up(cut[i]),up(tip)],p.ink,i===3?2:3,i===3?[7,7]:[]);
    label(ctx,"G = 54 cm²",206,374,{size:26,color:p.ink});
    const at=h=>314-h*(314-tip[1])/9;
    line(ctx,[[452,at(0)],[452,at(9)]],p.ink,2.5);
    for(const h of [0,3,9])line(ctx,[[443,at(h)],[461,at(h)]],p.ink,2.5);
    label(ctx,"3 cm",497,at(1.5),{size:27,color:p.ink});
    label(ctx,model.show?"6 cm":"?",497,at(6),{size:27,color:p.mark});
    label(ctx,"Höhe 9 cm",636,78,{size:27,color:p.ink});
    if(model.done){
      label(ctx,"Schnitt 24 cm²",636,at(3),{size:27,color:p.mark});
      label(ctx,"oben 48 cm³",636,at(6),{size:27,color:p.other});
    }
  }});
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
 {title:"Eine Spitze außerhalb der Mitte",widget:oblique,question:"Eine schräge Pyramide hat G = 54 cm² und eine senkrechte Höhe von 9 cm. Wir schneiden 3 cm über dem Boden parallel zur Grundfläche. Wie groß ist dieser Schnitt? Welches Volumen hat die kleine Pyramide oberhalb der Schnittebene?",
  fields:[number("u","Höhenanteil ab Spitze","2/3",{wrong:"Die drei Zentimeter sind vom Boden aus gemessen. Wie viel bleibt bis zur Spitze?"}),
    number("face","Inhalt der Schnittfläche",24,{unit:"cm²",wrong:"Multipliziere G mit dem Quadrat des Anteils ab der Spitze."}),
    number("V","Volumen der oberen Pyramide",48,{unit:"cm³",wrong:"Die obere Pyramide hat die Schnittfläche als Grundfläche und 6 cm Höhe. Denke an den Faktor 1/3."})],
  hint:"Von der Spitze bis zur Schnittfläche sind es 6 von 9 cm. Die seitliche Verschiebung der Spitze beeinflusst die Inhalte nicht.",
  solution:"Der Höhenanteil ist 6/9 = 2/3. Die Schnittfläche hat den Inhalt 54 · (2/3)² cm² = 24 cm². Oberhalb bleiben 24 · 6/3 cm³ = 48 cm³."});
