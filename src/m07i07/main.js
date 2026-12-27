import { exercise } from "../../shared/math/tasks/exercise.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { commitment } from "../../shared/math/tasks/commitment.js";
import { board } from "../../shared/math/tasks/board.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { vertex,straight } from "../../shared/math/view/construction.js";
import { spokes } from "../../shared/math/view/loci.js";
import { label,polygon,dot,box } from "../../shared/math/view/draw.js";
import { wedge } from "../../shared/math/view/angles.js";
import { corner,deg } from "../../shared/math/models/geometry.js";
import { checkCenter } from "../../shared/math/models/triangle-center.js";
import { circumcircle } from "../../shared/math/models/loci.js";
import { decimal } from "../../shared/math/view/plot.js";

const raw=({x=0,h=6})=>[[-5,0],[5,0],[x,h]];
const angle=pos=>{
  const [a,b,c]=raw(pos);
  return deg(corner(a,c,b).size);
};
const chart=([x,y])=>[380+40*x,337-y*40];
function fit(pos){
  const triangle=raw(pos);
  const {center:[x,y],radius}=circumcircle(...triangle);
  const [A,B,C]=triangle.map(([u,v])=>[380+(u-x)*164/radius,200-(v-y)*164/radius]);
  return {A,B,C};
}
const first=handles({paper:"clay",alt:"A und B liegen links und rechts von der Mitte. Verschiebe C waagerecht und in der Höhe.",
  controls:[{key:"h",label:"Höhe",min:2,max:7,start:6},{key:"x",label:"Versatz",min:-3,max:3,start:0}],
  points:pos=>[{at:chart(raw(pos)[2]),pick:(u,v)=>({x:(u-380)/40,h:(337-v)/40})}],
  describe:pos=>"Winkel bei C etwa "+decimal(angle(pos),1)+" Grad.",
  paint({ctx,p,model}){
    const pos=model.positions,[A,B,C]=raw(pos).map(chart);
    polygon(ctx,[A,B,C],p.paper,p.ink,3.8);
    wedge(ctx,p,A,C,B,{ink:p.mark,r:48});
    vertex(ctx,p,A,"A",{offset:[-26,15]});vertex(ctx,p,B,"B",{offset:[26,15]});
    dot(ctx,...C,20,p.mark,p.paper,2);
    label(ctx,"C",...C,{size:25,color:p.paper});
    label(ctx,"∠ ACB",111,77,{size:27,color:p.ink});
    label(ctx,decimal(angle(pos),1)+"°",111,127,{size:37,color:p.mark,face:"Fraunces"});
  }});
const instrument=commitment({first,accept:pos=>{
  const gamma=angle(pos);
  if(gamma<=90+1e-8)return Math.abs(gamma-90)<1e-8?"Genau 90°. Öffne den Winkel noch etwas.":"Der Winkel ist noch spitz. Wie verändert sich die Öffnung, wenn C der Grundseite näher kommt?";
  return fit(pos);
},fix:"Dreieck übernehmen",second:base=>board({
  base,operations:["line","angle","mid","cross","circle"],paper:"tide",
  alt:"Dein Dreieck nach einer maßstäblichen Verkleinerung. Konstruiere seinen Umkreis.",
  offsets:{A:[-32,3],B:[32,3],C:[0,-23]},
  overlay({ctx,p,record}){
    if(!record.done)return;
    const {center}=checkCenter(base,record.values.steps);
    box(ctx,0,base.A[1],760,400-base.A[1],p.other+"15");
    straight(ctx,base.A,base.B,p.ink,{dash:[],width:2});
    spokes(ctx,p,center,Object.values(base),{disk:1});
  }
})});
exercise({decoration:false,lead:"Ziehe C so, dass der Winkel dort stumpf wird. Übernimm dein Beispiel. Das Zeichenbrett passt die Größe an, alle Winkel bleiben gleich.",
 steps:[{title:"Ein Gegenbeispiel bauen",widget:instrument,
   question:"Konstruiere den Umkreismittelpunkt mit zwei Hilfslinien. Schneide sie und zeichne den Kreis durch eine Ecke. Nenne seinen Mittelpunkt im Beweis M.",
   fields:[choice("equal","Warum gilt MA = MB = MC?",{
     distance:"M ist gleich weit von den Seiten entfernt.",
     pair:"Jede Mittelsenkrechte liefert ein Paar gleicher Eckabstände. Die Paare teilen einen Abstand.",
     area:"M teilt das Dreieck in gleich große Flächen."},"pair",{wrong:"Auf welchen Linien müssen alle Orte mit zwei gleichen Eckabständen liegen?"}),
    choice("outside","Was belegt die Außenlage für dein Beispiel?",{
      b:"M liegt näher an B als an A.",
      d:"M liegt neben einer Hilfslinie.",
      a:"M und C liegen auf verschiedenen Seiten der Geraden AB. Das ganze Dreieck liegt auf der Seite von C oder auf AB."},"a",
     {wrong:"Verlängere AB in beide Richtungen. In welcher der beiden Halbebenen kann ein Punkt im Dreieck liegen?"})],
   validate:({example,steps})=>{
     if(!example)return "Wähle zuerst ein stumpfwinkliges Dreieck und übernimm es auf das Brett.";
     const {issue,where}=checkCenter(example,steps??[],{circle:true});
     if(issue)return issue;
     if(where!=="outside")return "Die Mitte liegt noch auf oder innerhalb des Dreiecks.";
   },
   hint:"Wähle für den Anfang Höhe 3 und Versatz 1. Konstruiere dann die Mittelsenkrechten von AB und BC. Schau von C aus über die Linie AB.",
   solution:"M gehört zu zwei Mittelsenkrechten. Damit sind MA, MB und MC gleich lang. Der ganze Dreiecksbereich liegt auf der C-Seite von AB einschließlich des Rands. M liegt auf der anderen Seite und damit außerhalb."}],
 ending:"Ein einziges Gegenbeispiel genügt, um die Vermutung „Der Brunnen liegt immer innerhalb des Dreiecks“ zu widerlegen."});
