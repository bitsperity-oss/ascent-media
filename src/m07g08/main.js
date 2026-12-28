import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { blocks } from "../../shared/math/view/layers.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";
import { gradient } from "../../shared/math/view/surface.js";

const mist=landscape();
function draw({ctx,m,p,model}){
  mist(ctx,760,400,"lake",32);
  box(ctx,0,0,760,400,"#ecf6ead1");
  const point=blocks(ctx,p,{x:176,y:315,cell:45,a:5,b:3,c:4,highlight:0,gap:.26*m.range(.3,1.9)});
  const [x,y]=point(0,0,4+.78*m.range(.3,1.9));
  group(ctx,{opacity:1-m.range(0,2.4)},()=>{
    box(ctx,0,0,760,277,gradient(ctx.createLinearGradient(0,32,0,277),"#eef2dc","#e6efebf5","#e7f2e100"));
  });
  line(ctx,[[x-25,315],[x-44,315],[x-44,y],[x-25,y]],p.mark,3);
  label(ctx,"h",x-66,(315+y)/2,{size:35,color:p.mark,face:"Fraunces"});
  label(ctx,"V = G · h",586,65,{size:40,color:p.ink,face:"Fraunces"});
  label(ctx,"G",288,359,{size:33,color:p.ink});
  label(ctx,model.done?"h = V / G":"h = ?",596,295,{size:35,color:p.mark});
}
const prism=reveal({paper:"tide",paint:draw,alt:"Ein gerades Prisma mit Grundflächeninhalt G und senkrechter Höhe h. Die obere Kante ist verdeckt.",
  explain:"Vier Schichten mit derselben Grundfläche lassen sich abheben. Der Grundflächeninhalt ist der Faktor neben der Höhe."});
exercise({decoration:false,lead:"Ein gerader Speicher hat überall denselben waagerechten Querschnitt. Sein Volumen V ist Grundflächeninhalt G mal Höhe h.",
 steps:[
  {title:"Die Höhe freilegen",tag:"Umstellen",question:"Stelle V = G · h nach h um. Benutze die Großbuchstaben V und G. Welche Bedingung muss der Grundflächeninhalt eines räumlichen Prismas erfüllen?",
    widget:prism,fields:[
      expression("formula","Formel für die Höhe","V/G",{subject:"h",symbols:["V","G"],nonzero:["G"],prefix:"h =",
       wrong:"Welchen Faktor neben h musst du durch Teilen entfernen? Multipliziere deinen Term zur Probe mit G."}),
      choice("when","Für den echten Speicher",{a:"G ≥ 0 einschließlich null",b:"G > 0",c:"G darf negativ sein."},"b",
       {wrong:"Ein Grundflächeninhalt mit null Quadratmetern lässt keinen räumlichen Speicher entstehen."})],
    hint:"Teile beide Seiten durch den Faktor, der neben h steht. Der Schrägstrich / bezeichnet die Division.",
    solution:"Für das Prisma ist G > 0. Beide Seiten durch G teilen ergibt V/G = h. Als Rechenschritt wäre eine Division durch jede Zahl außer null möglich."},
  {title:"Eine Zahl mit Länge",tag:"Probe",question:"Der Grundflächeninhalt beträgt 15 m², das Volumen 60 m³. Berechne die Höhe. Wie lautet die Einheit? Setze die Höhe wieder ein.",
   paper:"meadow",alt:"Quader mit fünf mal drei Einheitsquadraten je Schicht.",
   paint({ctx,p,model}){
     blocks(ctx,p,{x:156,y:301,cell:43,a:5,b:3,c:model.done?4:1,gap:.23,highlight:0});
     label(ctx,"15 m²",278,355,{size:33,color:p.ink});
     label(ctx,"60 m³",581,170,{size:43,color:p.mark,face:"Fraunces"});
   },fields:[number("h","Maßzahl der Höhe",4,{wrong:"Wie viele Schichten von je 15 m³ ergeben 60 m³?"}),
     choice("unit","m³ geteilt durch m²",{m2:"m²",m:"m",one:"keine Einheit"},"m",{wrong:"Kürze von den drei Längenfaktoren im Zähler zwei gegen den Nenner."}),
     number("probe","Volumen zur Probe",60,{unit:"m³",wrong:"Multipliziere die gefundene Höhe mit dem Grundflächeninhalt."})],
   solution:"60 m³ : 15 m² = 4 m. Die Probe 15 m² · 4 m = 60 m³ liefert das gegebene Volumen."},
  {title:"Wenn das Bild verschwindet",tag:"Grenze",question:"Betrachte nur die Gleichung. Setze V = 0 und G = 0. Was folgt für h? Was wäre anders bei V = 60 und G = 0? Begründe, warum die Formel für die Höhe hier nicht hilft.",
   fields:[
     choice("zero","0 = 0 · h",{z:"Nur h = 0 passt.",all:"Jedes h in der Grundmenge passt.",no:"Es gibt keine Lösung."},"all",
       {wrong:"Prüfe 0 · 1 und 0 · 8. Könnte ein anderer Wert daran etwas ändern?"}),
     choice("nonzero","60 = 0 · h",{a:"Jede Zahl passt.",b:"Es gibt keine Lösung."},"b",{wrong:"Kann ein Produkt mit dem Faktor null den Wert 60 annehmen?"}),
     writing("argument","Deine Begründung")],
   solution:"0 · h ist für jede Zahl null. Aus 0 = 0 · h lässt sich daher keine bestimmte Höhe ablesen. 60 = 0 · h ist ein Widerspruch. In beiden Fällen wäre die Division durch G eine Division durch null. Der Sonderfall ist ein Rechenmodell und beschreibt keinen räumlichen Speicher.",
   criteria:["Ich unterscheide unbestimmt viele passende Zahlen von keiner Lösung.","Ich erkläre den verbotenen Divisionsschritt.","Ich trenne den Sonderfall vom realen Körper."]}]});
