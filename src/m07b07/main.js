import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { beaker } from "../../shared/math/view/amount.js";
import { line,arrow,label } from "../../shared/math/view/draw.js";
import { glass } from "../../shared/math/view/vessel.js";
import { vessel } from "../../shared/math/models/water.js";

function jug({ctx,p,model}){
  const y=beaker(ctx,p,{x:292,y:351,w:218,unit:300,capacity:1,parts:5,markers:[],volume:.6});
  line(ctx,[[398,y(.6)],[505,y(.6)]],p.ink,3);
  label(ctx,"450 ml",596,y(.6),{size:37,color:p.ink,face:"Fraunces"});
  label(ctx,"⅗",111,y(.6),{size:45,color:p.ink});
  label(ctx,model.done?"750 ml":"?",584,y(1),{size:38,color:p.mark});
  line(ctx,[[411,y(1)],[501,y(1)]],p.mark,2,[6,6]);
  if(model.assisted||model.done)for(let i=0;i<5;i++){
    label(ctx,i+1,289,y((i+.5)/5),{size:31,color:p.ink});
    line(ctx,[[183,y(i/5)],[401,y(i/5)]],p.ink,1.8,[4,5]);
  }
}
const lost=pointer({label:"Neue Marke",vertical:true,pick:(x,y)=>x>=176&&x<550?(350-y)/20:null,min:0,max:15,start:9,paper:"tide",
  alt:"Fünfzehn Teilstrecken entsprechen zusammen 750 ml. Die alte Marke liegt am neunten Strich.",
  describe:i=>i+" von 15 Teilstrecken",paint({ctx,p,model}){
    const y=beaker(ctx,p,{x:307,y:350,w:225,unit:300,capacity:1,parts:15,markers:[],volume:.6});
    const v=y(model.pos/15);
    line(ctx,[[176,y(.6)],[430,y(.6)]],p.other,3);
    label(ctx,"450 ml",107,y(.6),{size:30,color:p.other});
    line(ctx,[[422,y(1)],[517,y(1)]],p.ink,2,[6,6]);
    label(ctx,"750 ml",602,y(1),{size:30,color:p.ink});
    arrow(ctx,[528,v],[423,v],p.mark,4,14);
    line(ctx,[[230,v],[421,v]],p.mark,3);
    label(ctx,model.done?"500 ml":"?",573,v>92?v:v+37,{size:31,color:p.mark});
    if(model.assisted||model.done)for(const d of [1/3,2/3])line(ctx,[[191,y(d)],[417,y(d)]],p.mark,2,[5,6]);
  }});
const sample=vessel("cone",138,267);
function taper({ctx,p,model}){
  const y=333-267*2/3;
  glass(ctx,{model:sample,x:369,y:333,height:267,volume:model.done?sample.capacity*8/27:0,tick:178});
  label(ctx,"⅔ der Höhe",603,y,{color:p.mark,size:30});
  if(model.done) {
    line(ctx,[[278,y],[461,y]],p.mark,4);
    label(ctx,"weniger als ⅔ des Inhalts",383,375,{size:25,color:p.ink});
  }
}
exercise({decoration:false,lead:"Eine gerade Kanne hat von unten bis oben dieselbe Querschnittsfläche.",
  steps:[{tag:"Rekonstruieren",title:"Der einzige erhaltene Strich",question:"450 ml füllen genau 3/5 der Kanne. Wie viel umfasst ein Fünftel? Wie viel passt hinein, wenn die Kanne voll ist?",
    paint:jug,paper:"linen",alt:"Eine gleichmäßige Skala mit fünf Abschnitten. Der dritte Strich bedeutet 450 ml.",
    fields:[number("fifth","Ein Fünftel",150,{unit:"ml",wrong:"Die 450 ml reichen bis zum dritten Strich. Verteile sie auf drei Abschnitte."}),
      number("full","Volle Kanne",750,{unit:"ml",wrong:"Der erste Strich steht für ein Fünftel. Gehe fünf solche Schritte."})],
    hint:"450 ml sind schon drei Fünftel. Teile durch drei und anschließend brauchst du das Fünffache.",
    solution:"450 ml ÷ 3 = 150 ml. Das ist ein Fünftel. Fünf solche Mengen ergeben 5 · 150 ml = 750 ml."},
    {tag:"Markieren",title:"Ein neuer Strich",question:"Teile die ganze Kanne in 15 gleiche Abschnitte. Schiebe die Marke im Glas oder mit dem Regler auf 2/3 der Kanne und trage die Menge ein.",
     widget:lost,validate:v=>v.position===10?null:"Die alte Marke steht für 9/15. Wie viele von 15 Abschnitten sind zwei Drittel?",
     fields:[number("mark","Menge am Strich",500,{unit:"ml",wrong:"Nimm zwei Drittel der vollen 750 ml. Die 450 ml sind nur ein Teil dieses Ganzen."})],
     hint:"Fünf Abschnitte ergeben ein Drittel. Jeder Abschnitt umfasst 750 ml ÷ 15.",
     solution:"2/3 = 10/15. Zehn Abschnitte zu je 50 ml sind 500 ml. Das ist genau ein Strich mehr als 450 ml."},
    {tag:"Prüfen",title:"Ein Trichter mit Boden",question:"Ein anderer Behälter läuft nach unten spitz zu. Du markierst zwei Drittel seiner Höhe. Ist das auch die Marke für zwei Drittel seines Inhalts?",
     paint:taper,paper:"tide",alt:"Kegelförmiges Gefäß mit der Spitze nach unten und einer Marke auf zwei Dritteln seiner Höhe.",
     fields:[choice("shape","Was gilt am Strich?",{less:"Weniger als zwei Drittel. Die unteren Schichten sind schmaler.",same:"Genau zwei Drittel. Die Höhe genügt.",more:"Mehr als zwei Drittel. Unten sammelt sich alles."},"less",{wrong:"Vergleiche gleich hohe, dünne Schichten am Boden und am oberen Rand. Wo passt mehr hinein?"})],
     hint:"Das obere Höhendrittel ist durchgehend breiter als die beiden unteren Höhendrittel.",
     solution:"Gleiche Höhenzuwächse fassen hier verschieden viel. Im breiten oberen Drittel steckt mehr als ein Drittel des Volumens. Unter der Marke ist also weniger als zwei Drittel."}],
  ending:"Die zuverlässige Methode ist Abmessen. Fülle zwei Drittel der bekannten Gesamtmenge ein und markiere den tatsächlichen Wasserstand."});
