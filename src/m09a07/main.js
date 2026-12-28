import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { ropeField } from "../../shared/math/scenes/rope.js";
import { label,box } from "../../shared/math/view/draw.js";
const field=ropeField();
const posts=ropeField({span:12,length:13,seed:41});
const second=reveal({paper:"night",duration:4,alt:"Ein loses Seil von 13 m hängt zwischen zwei Pfosten im Abstand von 12 m.",
  explain:({done})=>done?"Eine Hälfte misst 6,5 m, ihre waagerechte Strecke 6 m. Die Höhe beträgt 2,5 m.":"Die Mitte teilt den Abstand der Pfosten in zweimal 6 m. Wie lang ist dann eine Seilhälfte?",
  paint({ctx,p,m,model}){
    const u=model.show?m.range(.1,2.4):0,v=model.show?m.range(2.4,3.2):0;
    posts(ctx,p,{lift:u,baseLine:1,altitude:v,diagram:v});
    if(v<1){
      label(ctx,"Abstand 12 m",380,177,{size:29,color:p.ink});
      return;
    }
    for(const i of [-1,1]){
      label(ctx,"6 m",380+165*i,236,{size:30,color:p.ink});
      label(ctx,model.done?"6,5 m":"?",380+186*i,112,{size:30,color:p.mark});
    }
    label(ctx,model.done?"2,5 m":"h",model.done?380:404,model.done?262:150,{size:30,color:p.ink});
  }});
shortTest({decoration:false,lead:"Ein Seil von 10,2 m hängt zwischen gleich hohen Befestigungen im Abstand von 10 m. Wir ziehen die Mitte senkrecht hoch. Das Seil ist undehnbar. Im gespannten Zustand behandeln wir beide Hälften als gerade Strecken.",
 steps:[
 {tag:"Modell",title:"Bevor du quadrierst",question:"Gesucht ist die maximale Höhe der Seilmitte über den Befestigungen. Nenne die beiden bekannten Längen in einem der rechtwinkligen Teildreiecke.",
  widget:reveal({paper:"night",duration:4.7,alt:"Das Seil hängt lose durch. Der rote Ring sitzt genau in der Mitte.",
    explain:"Das Lot teilt die waagerechte Strecke in zweimal 5 m. Die beiden gespannten Seilhälften messen je 5,1 m.",
    paint({ctx,p,m}){
      field(ctx,p,{lift:m.range(.1,2.7),baseLine:1,altitude:m.range(2.7,3.8),diagram:m.range(1,4),dimensions:m.t>=4});
    }}),
  fields:[number("base","Waagerechte Kathete",5,{unit:"m",wrong:"Die Mittelsenkrechte halbiert den waagerechten Abstand der Befestigungen."}),
    number("rope","Hypotenuse","5,1",{unit:"m",wrong:"Die Hypotenuse ist eine gespannte Hälfte des ganzen Seils."})],
  hint:"Der Ring ist von den beiden Enden gleich weit entfernt. Halbiere die beiden gesamten Längen vor dem Quadrieren.",
  solution:"Die waagerechte Kathete hat Länge 10 : 2 = 5 m. Die Hypotenuse ist 10,2 : 2 = 5,1 m lang."},
 {tag:"Höhe",title:"Wie groß ist die gewonnene Höhe?",
  question:"Berechne h², gib h exakt mit √ oder sqrt an und runde dann auf drei Nachkommastellen in Metern.",
  paper:"night",paint({ctx,p,model}){
    field(ctx,p,{lift:1,baseLine:1,altitude:1,diagram:1,dimensions:true});
    if(model.done){
      box(ctx,225,279,310,64,"#183736",12);
      label(ctx,"h ≈ 1,005 m",380,311,{size:35,color:p.ink});
    }
  },alt:"Eine Seilhälfte ist 5,1 m lang. Die waagerechte Kathete ist 5 m lang. Gesucht ist die senkrechte Kathete h.",
  fields:[number("square","Quadrat h²","1,01",{unit:"m²",wrong:"Rechne 5,1² − 5². Der Unterschied der Quadrate ist größer als das Quadrat der Differenz."}),
    radical("exact","Höhe h exakt",1,new Fraction(101,100),{simplify:false,unit:"m",placeholder:"sqrt(…)",wrong:"Ziehe die positive Quadratwurzel aus dem Unterschied der Quadrate. Ein gerundeter Wert reicht hier noch nicht."}),
    number("rounded","Höhe h gerundet","1,005",{unit:"m",wrong:"√1,01 liegt knapp unter 1,005. Prüfe die vierte Nachkommastelle."}),
    choice("metre","Reicht es für einen Meter?",{yes:"Ja, schon das exakte Höhenquadrat ist größer als 1 m².",no:"Nein, die gesamte Längenreserve beträgt nur 0,2 m."},"yes",
      {wrong:"Vergleiche das Quadrat der gesuchten positiven Höhe mit dem Quadrat von 1 m."})],
  hint:"Pythagoras liefert 5² + h² = 5,1². Vergleiche die Quadrate vor dem Runden.",
  solution:"h² = 26,01 − 25 = 1,01 m². Die positive Höhe ist √1,01 m ≈ 1,00498756 m, also 1,005 m auf Millimeter gerundet."}],
 ending:"Die zwanzig zusätzlichen Zentimeter verteilen sich auf die schrägen Strecken. Der Höhengewinn von gut einem Meter wird senkrecht zur Verbindungslinie gemessen."}, {title:"Zwei Pfosten am Waldrand",widget:second,
  question:"Zwischen gleich hohen Pfosten im Abstand 12 m hängt ein Seil der Länge 13 m. Die Seilmitte wird senkrecht über die Mitte zwischen den Befestigungen gehoben, bis beide Hälften straff sind. Wie lang ist eine Hälfte und wie hoch liegt die Mitte dann über der Verbindungslinie?",
  fields:[number("half","Länge einer Seilhälfte","6,5",{unit:"m",wrong:"Halbiere die gesamte Seillänge. Die Seilhälfte ist die Hypotenuse."}),
    number("height","Höhe über der Verbindungslinie","2,5",{unit:"m",wrong:"Die waagerechte Strecke misst sechs Meter. Das Quadrat der Höhe ist 6,5² − 6²."})],
  hint:"Unterscheide die Hälfte des Pfostenabstands von der halben Seillänge. Die Höhe steht auf dem Pfostenabstand senkrecht.",
  solution:"Die Seilhälfte misst 6,5 m. Die Höhe erfüllt h² = 6,5² − 6² = 6,25 in Quadratmetern. Daher liegt die Mitte 2,5 m über der Verbindungslinie."});
