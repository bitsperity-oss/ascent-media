import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { vessel } from "../../shared/math/models/water.js";
import { oakTank,supplyPipe } from "../../shared/math/material/oak-tank.js";
import { pondBench } from "../../shared/math/scenes/pond-bench.js";
import { glass } from "../../shared/math/view/vessel.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";
import { pow,parens,frac } from "../../shared/math/view/notation.js";
import { line,box,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const r=Math.sqrt(500/Math.PI),oak=oakTank(14*r,252),bench=pondBench();
const cylinder=vessel("cylinder",r,18),cone=vessel("cone",r,18);
function tank({ctx,p,m,model}){
  const k=model.show?m.range(0,3):0,h=cylinder.level(2000+3000*k);
  bench(ctx,p,m.reduced?0:m.t);
  oak(ctx,{x:239,y:333,fill:h/18,stream:+(k>0&&k<1),band:k,ticks:Array.from({length:19},(_,i)=>[14*i,i%2?null:i])});
  supplyPipe(ctx,[[-10,22],[239-.23*14*r,22],[239-.23*14*r,39]]);
  box(ctx,448,55,286,275,"#112f29ed",17,"#d1ba87");
  label(ctx,"Querschnitt",591,94,{size:25,color:"#fff2da"});
  label(ctx,"500 cm²",591,141,{size:41,face:"Fraunces",color:"#ffca75"});
  line(ctx,[[479,180],[704,180]],"#f2ebb180",2);
  label(ctx,"Wasserhöhe",591,220,{size:25,color:"#fff2da"});
  label(ctx,decimal(h,1)+" cm",591,273,{size:41,face:"Fraunces",color:"#ffca75"});
}
function shape({ctx,p,m,model}){
  const v=3000*(model.show?m.range(0,3):0);
  for(const [x,body,name] of [[191,cylinder,"Zylinder"],[569,cone,"Kegel"]]){
    glass(ctx,{model:body,x,y:284,volume:v,height:214});
    label(ctx,name,x,25,{size:27,color:p.ink});
    const text=model.show?decimal(body.level(v),2)+" cm":"?";
    label(ctx,text,x,349,{size:34,color:p.ink,face:"Fraunces"});
  }
}
function section({ctx,p}){
  integralLine(ctx,p,["A(z) =",500,"·",pow(parens(frac("z",18)),2)],380,94,{size:49,height:155});
  integralLine(ctx,p,["V(h) =",integral(0,"h","A(z)","z",p.other)],380,282,{size:49,height:175});
}
exercise({lead:"Am Ufer wird Wasser in Gefäße gefüllt. Rechne mit den Innenmaßen. Alle Höhen werden senkrecht vom tiefsten Punkt aus gemessen. Die Wasseroberfläche ist waagerecht.",decoration:false,
  steps:[{tag:"Umrechnen",title:"Drei Liter in den Eichtank",
    question:"Der zylindrische Tank hat 500 cm² Grundfläche, 18 cm Innenhöhe und einen Wasserstand von 4 cm. Drei Liter kommen hinzu. Stelle die Zunahme h der Höhe in cm als Term aus dem zusätzlichen Volumen V in cm³ und der Fläche A in cm² dar. Rechne den Fall aus.",
    widget:reveal({paint:tank,paper:"meadow",duration:3,alt:"Gerader Tank aus Holz mit Zentimeterskala. Der Wasserstand ist anfangs vier Zentimeter.",
      explain:"Die Skala steigt um sechs Teilstriche von vier auf zehn Zentimeter."}),
    fields:[number("cube","Zusatzvolumen V",3000,{unit:"cm³",wrong:"Ein Liter ist ein Kubikdezimeter. In jede Richtung passen zehn Zentimeter."}),
      expression("rise","h aus V und A","V/A",{symbols:["V","A"],nonzero:["A"],subject:"h",wrong:"Multipliziere deine gesuchte Höhe mit der konstanten Fläche. Das muss V ergeben."}),
      number("change","Höhenzuwachs",6,{unit:"cm",wrong:"Verwende für das zusätzliche Volumen Kubikzentimeter."}),
      number("final","Neuer Stand",10,{unit:"cm",wrong:"Der Tank war bereits vier Zentimeter hoch gefüllt."})],
    hint:"Die neue Schicht ist ein Zylinder. Ihr Volumen ist Fläche mal Schichtdicke. 1 dm³ = (10 cm)³.",
    solution:"3 l = 3000 cm³. Aus V = A · h folgt h = V/A = 3000 cm³ / 500 cm² = 6 cm. Der Stand steigt von 4 auf 10 cm. Das bleibt unter dem Rand bei 18 cm."},
  {tag:"Vergleichen",title:"Gleicher Rand, andere Form",
    question:"Jetzt sind beide Gefäße leer. Beide sind 18 cm hoch und die Öffnung misst jeweils 500 cm². Rechts steht ein Kegel mit der Spitze nach unten. Wie viel fasst er? Bis zu welcher Höhe reichen je 3 l in den beiden Gefäßen? Begründe den Unterschied.",
    widget:reveal({paint:shape,duration:3,paper:"linen",alt:"Links ein Zylinder, rechts ein Kegel mit der Spitze nach unten. Höhe und Öffnung beider Gläser sind gleich.",
      explain:"Das Wasser reicht im Zylinder sechs Zentimeter hoch, im Kegel bis zur Öffnung bei achtzehn Zentimetern."}),
    fields:[number("capacity","Kegelvolumen",3000,{unit:"cm³",wrong:"Für den Kegel gilt ein Drittel der Öffnungsfläche mal der ganzen Höhe."}),
      number("straight","Höhe im Zylinder",6,{unit:"cm",wrong:"Beide Gefäße waren diesmal leer."}),
      number("tip","Höhe im Kegel",18,{unit:"cm",wrong:"Wie verhält sich die eingefüllte Menge zum gesamten Kegelvolumen?"}),
      choice("why","Die einfache Umrechnung gelingt beim Zylinder, weil …",{base:"beide Gefäße gleich hoch sind.",same:"jede waagerechte Schicht dieselbe Fläche hat.",glass:"nur beim Zylinder die Oberfläche waagerecht liegt."},"same",
        {wrong:"Vergleiche die Flächen nahe der Spitze und nahe dem oberen Rand."})],
    hint:"Ein Kegel benötigt genau ein Drittel der Füllung des zugehörigen Zylinders. Berechne zunächst beide Gesamtvolumina.",
    solution:"Voll fasst der Zylinder 500 · 18 = 9000 cm³, der Kegel 3000 cm³. Drei Liter füllen den Zylinder 6 cm hoch und den Kegel 18 cm. Beim Kegel wächst die Schichtfläche von null bis 500 cm². Die Randfläche allein ersetzt diese Veränderung nicht."},
  {tag:"Schichten",title:"Die Hälfte der Höhe",
    question:"Im Kegel ist der Radius in Höhe z um den Faktor z/18 gegenüber dem Randradius verkleinert. Welche Fläche hat der Schnitt bei 9 cm? Integriere A(z) von 0 bis h zu V(h) in cm³. Wie viele Milliliter Wasser braucht es bis zur halben Höhe?",
    paint:section,paper:"tide",alt:"A von z ist fünfhundert mal das Quadrat von z durch achtzehn. Integriert wird von null bis h.",
    fields:[number("area","Querschnitt bei 9 cm",125,{unit:"cm²",wrong:"Halber Radius bedeutet ein Viertel der Kreisfläche."}),
      term("V","V(h)","h","500h^3/972",{wrong:"Integriere z² zu z³/3. Der Faktor 500/18² bleibt erhalten. Der leere Kegel hat Volumen null."}),
      number("half","Bis zur halben Höhe",375,{unit:"ml",wrong:"Setze h = 9 ein. Ein Kubikzentimeter ist ein Milliliter."})],
    hint:"Für die Fläche zählt der Längenfaktor im Quadrat, für ähnliche Körper im Volumen in der dritten Potenz.",
    solution:"A(9) = 500/4 = 125 cm². V(h) = 500h³/(3 · 18²) = 3000(h/18)³. Bei h = 9 sind das 3000/8 = 375 cm³ = 375 ml. Für eine neue Schicht von a bis b ist V(b) − V(a) das Integral der Querschnittsfläche A(z) von a bis b."}]});
