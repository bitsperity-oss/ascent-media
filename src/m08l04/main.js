import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { cuboidTank } from "../../shared/math/models/catchment.js";
import { trough } from "../../shared/math/view/trough.js";
import { label } from "../../shared/math/view/draw.js";
import { linear } from "../../shared/math/core/motion.js";
const y=316,scale=5;
const boxes=[{name:"A",x:153,w:20,G:6},{name:"B",x:511,w:10,G:3}].map(s=>({...s,vessel:cuboidTank(s.w,30)}));
const marks=afterAnswer(handles,{
  duration:3.5,paper:"tide",axes:"y",alt:"Links Kasten A mit 6 dm², rechts B mit 3 dm². Zwei Messlatten von 0 bis 50 cm. Jeder kleine Strich ist 5 cm.",
  controls:boxes.map(({name})=>({key:name,label:"Marke "+name,min:0,max:50,start:10,format:v=>v+" cm"})),
  describe:v=>boxes.map(({name})=>name+" bei "+v[name]+" cm").join(". "),
  points:v=>boxes.map(({name,x})=>({at:[x-8,y-scale*v[name]],pick:(_,z)=>({[name]:(y-z)/scale})})),
  paint({ctx,p,m,model}){
    for(const {x,name,G,w,vessel} of boxes){
      const level=vessel.level(12).number()*m.range(.1,3.4,linear);
      trough(ctx,p,{x,y,scale,depth:30,height:50,length:w,level,dimensions:false,mark:model.positions[name],
        ticks:Array.from({length:11},(_,i)=>[25*i,i&&i%2===0?i*5:null])});
      label(ctx,name+" · "+G+" dm²",x+w*2.5,364,{color:p.ink,size:30});
    }
  }});
function validate(v){
  for(const {name,vessel} of boxes){
    const h=v[name]??10;
    if(vessel.volume(h).equals(12))continue;
    return "Bei deiner Marke in "+name+" lägen "+String(vessel.volume(h).number()).replace(".",",")+" l im Kasten. Rechne die Höhe aus dm in cm um und verschiebe die Marke.";
  }
}
exercise({decoration:false,lead:"Zwei leere, quaderförmige Kästen werden mit je 12 l Wasser gefüllt. Die Grundfläche von A ist 6 dm². B hat nur 3 dm².",
 steps:[{tag:"Konstruktion",title:"Zeichne die Pegel vor dem Füllen ein",
  question:"Berechne die beiden Höhen in dm. Ziehe jede Marke an ihre Stelle in cm oder nutze die Regler. Was bewirkt die halbierte Grundfläche?",
  widget:marks,validate,
  fields:[number("a","Höhe A",2,{unit:"dm",wrong:"Teile 12 dm³ durch 6 dm². Das Ergebnis hat die Einheit dm."}),
    number("b","Höhe B",4,{unit:"dm",wrong:"12 dm³ verteilen sich hier nur auf 3 dm²."}),
    choice("reason","Zusammenhang",{half:"Ein halb so großer Boden ergibt einen halb so hohen Pegel.",
      same:"Bei gleichem Volumen steht das Wasser gleich hoch.",double:"Bei gleichem Volumen kompensiert die doppelte Höhe die halbe Grundfläche."},"double",
      {wrong:"Vergleiche die Produkte aus Grundfläche und Höhe. Beide müssen 12 dm³ ergeben."})],
  hint:"1 l = 1 dm³. Berechne h = V : G und multipliziere die Maßzahl in Dezimetern mit zehn, um die Marke in Zentimetern zu setzen.",
  solution:"Für A ergibt sich 12 : 6 = 2 dm, also 20 cm. Für B ergibt sich 12 : 3 = 4 dm, also 40 cm. Das Wasser endet in beiden Kästen an deiner Marke."}],
 ending:"So erklären sich die Lichtspuren am Gewächshaus. Bei gleicher Wassermenge verhalten sich Höhe und Grundfläche umgekehrt proportional, solange das Gefäß gerade Wände hat."});
