import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { twoTrials } from "../../shared/math/models/distribution.js";
import { seedLaw } from "../../shared/math/scenes/germination.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { seedbed } from "../../shared/math/material/seedbed.js";
import { box,dot,label,line } from "../../shared/math/view/draw.js";
const trials=twoTrials(.8),diagram=seedLaw(trials);
const feedback=[
  "Kein Samen keimt. Multipliziere beide Gegenwahrscheinlichkeiten und rechne in Prozent um.",
  "Beachte beide Plätze. Nur links und nur rechts liefern je einen Beitrag.",
  "Beide müssen keimen. Multipliziere die Keimchancen."
];
const beds=["seed","green"].map((mode,j)=>seedbed(2,1,()=>mode,{seed:391+j,side:92}));
const shared=reveal({paper:"tide",duration:3,alt:"Eine Wasserleitung versorgt zwei Samen. Sie läuft oder sie fällt aus.",
  explain:({done})=>done?"Läuft die Beregnung, keimen beide. Fällt sie aus, keimt keiner. Einen einzelnen Keimling gibt es nie.":"Beide Samen hängen an derselben Leitung. Es gibt nur zwei Fälle.",
  paint({ctx,p,m,model}){
    for(const [j,y] of [292,108].entries()){
      const on=j===1,ink=on?p.other:p.mark,u=model.show?m.range(.3+j*.5,1.5+j*.5):0;
      line(ctx,[[92,200],[270,y]],p.grid,9);
      if(u)line(ctx,[[92,200],[92+178*u,200+(y-200)*u]],ink,9);
      label(ctx,on?"läuft":"fällt aus",345,y-23,{size:28,color:ink});
      label(ctx,on?"80 %":"20 %",345,y+17,{size:32,color:p.ink});
      if(model.done){
        ctx.save();ctx.translate(436,y-46);beds[j].draw(ctx);ctx.restore();
        label(ctx,on?"X = 2":"X = 0",688,y,{size:31,color:ink});
      }else{
        box(ctx,436,y-46,184,92,p.soft,8,p.grid);
        label(ctx,"?",528,y,{size:42,color:p.ink});
      }
    }
    dot(ctx,92,200,24,p.other,p.paper,4);
  }});
exercise({decoration:false,
  lead:"Im Modell keimt jeder der beiden Samen bis zum siebten Tag mit 80 % Wahrscheinlichkeit, unabhängig vom anderen. X zählt die Keimlinge.",
  steps:[
    {tag:"Verteilung",title:"Drei Säulen für vier Pfade",question:"Gib alle Wahrscheinlichkeiten in Prozent an. Wie groß ist P(X ≥ 1)? Nutze Zahlen oder Rechenterme ohne Prozentzeichen.",
      ...ledger({caption:"Wahrscheinlichkeit nach Anzahl",columns:["x",0,1,2],rows:[
        ["P in %",...trials.law.atoms.map(({p},i)=>number("p"+i,"Für x = "+i,String(p.mul(100)),{wrong:feedback[i]}))]
      ],visual:{paper:"meadow",alt:"Vier Keimmuster. Beide bleiben zu, nur rechts keimt, nur links keimt oder beide keimen. Die drei Säulen beginnen bei null.",
        paint({ctx,p,model}){
          diagram(ctx,p,{showMass:model.done,progress:Array(4).fill(model.done?1:0),totals:model.done});
        }}}),
      fields:[number("any","Mindestens ein Keimling",96,{unit:"%",wrong:"Gibt es auch bei zwei Keimlingen mindestens einen? Betrachte das Gegenereignis."})],
      hint:"Die vier Pfade haben Faktoren 0,2 oder 0,8 an jedem der beiden Plätze. Addiere die Produkte mit derselben Anzahl. Multipliziere jeden Anteil mit 100.",
      solution:"Die vier Produkte sind 0,04, 0,16, 0,16 und 0,64. Das ergibt 4 %, 32 % und 64 %. Zusammen sind das 100 %. Mindestens einer bedeutet einer oder beide. 32 % + 64 % = 96 %, auch 100 % − 4 %."},
    {tag:"Modellgrenze",title:"Die Beregnung fällt gemeinsam aus",widget:shared,question:"In einer anderen Anlage funktioniert die Beregnung mit 80 % Wahrscheinlichkeit. Dann keimen beide Samen sicher. Bei Ausfall keimt keiner. Welche Wahrscheinlichkeit hat jeder Samen einzeln und was wird aus P(X ≥ 1)?",
      fields:[number("seed","Ein einzelner fest gewählter Platz",80,{unit:"%",wrong:"Auf diesem Platz keimt der Samen genau dann, wenn die Beregnung läuft."}),
        number("any","Mindestens einer",80,{unit:"%",wrong:"Welche Ausgänge sind hier überhaupt möglich?"}),
        choice("coupling","Warum änderte sich der Wert?",{same:"Jeder Samen hat jetzt eine andere Einzelchance.",linked:"Beide Erfolge hängen am selben Ereignis. Ein einzelner Keimling ist unmöglich.",sum:"Die beiden Wahrscheinlichkeiten müssen immer addiert werden."},"linked",{wrong:"Wenn der linke Samen keimt, welche Chance hat dann der rechte?"})],
      hint:"Zeichne nur zwei Zweige für die Bewässerung. Trage ein, wie viele Keimlinge an jedem Ende stehen.",
      solution:"Beide Plätze haben weiter 80 % Einzelchance. Jetzt gilt P(X = 0) = 20 %, P(X = 1) = 0 und P(X = 2) = 80 %. Bei einem Erfolg links ist der rechte sicher. Ohne Unabhängigkeit darf man die Einzelchancen hier nicht multiplizieren."}
  ]
});
