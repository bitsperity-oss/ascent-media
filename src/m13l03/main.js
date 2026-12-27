import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { linearStaff } from "../../shared/math/tasks/linear-staff.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { cuboidTank } from "../../shared/math/models/catchment.js";
import { trough } from "../../shared/math/view/trough.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { label } from "../../shared/math/view/draw.js";
import { frac } from "../../shared/math/view/notation.js";

const tank=cuboidTank(40,30),rim=tank.volume(10),target=tank.level(5);
const diagram={x:125,y:300,scale:10,length:40,depth:30,height:10};
const scale=linearStaff({height:10,capacity:12,target:5,parts:6,minStep:2,maxStep:6,startStep:3,startMark:18,
  alt:"Links eine Zentimeterskala am Becken, daneben ein Griff für die Marke von 5 Litern. Der rechte Griff verändert die Abstände auf der Literskala. Die dickeren Striche markieren je drei Liter."});
const layer=reveal({paper:"tide",duration:2.5,
  alt:"Rechteckiger Boden mit 40 cm Länge und 30 cm Tiefe. Die Messlatte am Rand reicht von 0 bis 10 cm.",
  explain:"Über der Grundfläche liegt eine Schicht von einem Zentimeter Höhe. Zehn solcher Schichten passen ins Becken.",
  paint({ctx,p,m,model}){
    trough(ctx,p,{...diagram,level:model.show?m.range(0,2):0});
    label(ctx,model.show?"Eine Schicht von 1 cm Höhe":"Innenmaße am waagerechten Boden",380,53,
      {size:29,color:p.ink,face:"Fraunces"});
  }});
exercise({decoration:false,lead:"Das Becken hat senkrechte Wände. Innen ist es 40 cm lang, 30 cm tief und 10 cm hoch. Die Messlatte beginnt auf Bodenhöhe. Für den nächsten Versuch wollen wir genau 5 l einfüllen.",
  steps:[{tag:"Schicht",title:"Wie viel steckt in einem Zentimeter?",
    question:"Berechne die Grundfläche A, das Volumen einer 1 cm hohen Schicht in Litern und den gesamten Inhalt bis zum Rand.",
    widget:layer,
    fields:[number("area","Grundfläche A",tank.base,{unit:"cm²",wrong:"Multipliziere nur die beiden Seitenlängen am Boden."}),
      number("one","Volumen bei 1 cm",tank.volume(1),{unit:"l",wrong:"1 Liter entspricht 1 000 cm³. Teile das Schichtvolumen in cm³ durch 1 000."}),
      number("max","Inhalt bis zum Rand",rim,{unit:"l",wrong:"Wie viele gleich hohe Zentimeterschichten passen übereinander?"})],
    hint:"Die Grundfläche ist waagerecht. Du kannst sie bis zum Rand parallel verschieben, ohne dass sich ihr Flächeninhalt ändert.",
    solution:"40 · 30 = 1 200 cm² als Grundfläche. Ein Zentimeter Höhe ergibt 1 200 cm³ = 1,2 l. Zehn Zentimeter ergeben 12 l. Damit bringen hier alle weiteren Zentimeter jeweils 1,2 l."},
  {tag:"Umkehrung",title:"Und wie hoch steht ein Liter?",
    question:"Gib den Inhalt V in Litern als Term in h für die Höhe 0 ≤ h ≤ 10 in cm an. Kehre die Zuordnung für genau einen Liter um. Rechne auch die Zielhöhe für fünf Liter ohne Rundung aus.",
    alt:"Die Höhe h wird mit einem konstanten Faktor zum Volumen. Welcher Faktor führt vom Volumen zurück?",
    paper:"meadow",paint({ctx,p,m,model}){
      mathLines(ctx,p,m,[[0,"h in cm    →    V in l"],[0,"1 cm    →    1,2 l"],
        [0,model.done?[frac("5","6"),"cm    →    1 l"]:"? cm    →    1 l"],
        [0,model.done?[frac("25","6"),"cm    →    5 l"]:"? cm    →    5 l"]],{size:35});
    },
    fields:[term("V","V(h)","h","6h/5",{wrong:"Für h = 0 muss der Inhalt null sein, für h = 1 genau 1,2 l."}),
      number("space","Höhenabstand pro Liter",tank.level(1),{unit:"cm/l",wrong:"Teile 1 l durch 1,2 l/cm. Der Bruch darf stehen bleiben."}),
      number("h","Höhe bei genau 5 l",target,{unit:"cm",wrong:"Multipliziere den exakten Abstand pro Liter mit 5. Verwende einen Bruch."})],
    hint:"1,2 ist 6/5. Den Kehrwert erhältst du, indem du Zähler und Nenner vertauschst.",
    solution:"V(h) = 1,2h = 6h/5. Also h = 5V/6. Ein Liter entspricht 5/6 cm. Fünf Liter stehen bei 25/6 cm, ein Sechstel über vier Zentimetern."},
  {tag:"Messlatte",title:"Richte die beiden Skalen ein",
    question:"Stelle rechts mit der 12-l-Marke den Abstand pro Liter so ein, dass die Skala den Rand trifft. Ziehe links die Zielmarke für 5 l an die richtige Stelle. Die Regler zählen Sechstelzentimeter. Berechne zur Kontrolle den noch freien Platz in Litern.",
    widget:scale.widget,validate:scale.validate,
    fields:[number("remain","Freier Platz",rim.sub(5),{unit:"l",wrong:"Ziehe den gefüllten Teil vom Fassungsvermögen ab."})],
    hint:"Am Rand müssen zwölf gleiche Abstände zusammen 10 cm ergeben. Links zählst du fünf dieser Abstände von unten.",
    solution:"Abstände von 5/6 cm führen rechts genau bis 12 · 5/6 = 10 cm. Die linke Marke sitzt bei 25/6 cm. Dann sind 12 − 5 = 7 l frei."},
  {tag:"Rundung",title:"Wie groß ist der Rundungsfehler?",
    question:"Jemand setzt die Marke bei 4,2 cm. Wie viele Milliliter sind das mehr oder weniger als 5 l? Gib die Abweichung mit Vorzeichen an. Warum sind gleiche Literabstände hier erlaubt?",
    paper:"linen",alt:"Eine Marke bei 4,2 cm liegt sehr nahe an der richtigen Höhe. Ihr Unterschied ist im Gesamtbild kaum auflösbar.",
    paint({ctx,p}){
      trough(ctx,p,{...diagram,level:target.number(),mark:4.2});
      label(ctx,"Marke bei 4,2 cm   ·   Wasser bei 25/6 cm",380,54,{size:27,color:p.ink});
    },
    fields:[number("delta","Volumen an der Marke minus 5 l",tank.volume(4.2).sub(5).mul(1000),{unit:"ml",wrong:"Rechne erst 1 200 cm² mal 4,2 cm. Ein Kubikzentimeter entspricht einem Milliliter."}),
      choice("when","Gleiche Höhen bedeuten gleiche Volumenzuwächse, weil …",{level:"Wasser überall gleich schwer ist.",sides:"jede waagerechte Schicht gleich viel Grundfläche hat.",any:"jedes Gefäß oben einen offenen Rand hat."},"sides",
      {wrong:"Vergleiche gleich dicke Schichten in einer Kegelspitze und im Quader."})],
    hint:"Ein Schritt von 0,1 cm hätte hier 120 ml. Deine Abweichung ist nur ein Teil dieses Schritts.",
    solution:"4,2 cm ergeben 5 040 cm³. Die Abweichung beträgt +40 ml, bei nur 1/30 cm oder rund 0,33 mm Höhenfehler. Für einen Kegel würde die Gleichteilung scheitern, weil sein Querschnitt mit der Höhe wächst."}]
});
