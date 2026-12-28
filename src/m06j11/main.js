import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { aquarium } from "../../shared/math/models/aquarium.js";
import { waterCase } from "../../shared/math/scenes/water-case.js";
import { unitYard } from "../../shared/math/scenes/unit-yard.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { group } from "../../shared/math/view/draw.js";

const {stage,guide,note}=unitYard(213);
const pour=new Fraction(3,2);
function test(w,d,h){
  const tank=aquarium(w,d,h,.5),level=tank.level(pour);
  const fraction=level.div(h).number();
  const dims=w+" cm × "+d+" cm × "+h+" cm";
  return {widget:reveal({duration:5.7,requireAnswer:true,
    alt:"Oben offener Quader. Länge, Breite, Höhe innen. "+dims+". Eingegossen werden 1,5 Liter.",
    explain:tank.litres.number()+" Liter fassen alle Schichten zusammen. 1,5 Liter reichen "+level.number()+" Zentimeter hoch.",
    paint({ctx,m,model}){
      stage(ctx);
      const t=model.show?m.range(.48,4.32):0;
      waterCase(ctx,tank,{x:234,y:161,fraction:t*fraction,unit:w===20?13.7:11.75,
        ripple:m.reduced?0:m.t,measure:!model.show||t<.12?"inside":false,marks:true});
      guide(ctx,"Innenmaße",570,68,{max:258,color:"#ffcb64"});
      for(const [i,n] of [w,d,h].entries())
        guide(ctx,["Länge","Breite","Höhe"][i]+"  "+n+" cm",570,131+53*i,{size:31,max:262});
      if(t===1)group(ctx,{opacity:m.range(4.32,5.25)},()=>guide(ctx,
        "Voll · "+tank.litres.number()+" l",570,292,{size:31,max:251,color:"#aaf3e4"}));
      note(ctx,t===1?"1,5 l · "+level.number()+" cm Wasserhöhe":"Wie hoch stehen 1,5 l?");
    }}),
    fields:[
      number("layer","Volumen bei 1 cm Höhe",tank.floor.toString(),{unit:"cm³",wrong:"Länge und Breite gehören zum Boden. Multipliziere seine Fläche mit 1 cm."}),
      number("capacity","Bis zum Rand",tank.litres.toString(),{unit:"l",wrong:"Berechne zuerst das Volumen in Kubikzentimetern. 1000 cm³ entsprechen einem Liter."}),
      number("height","Wasserhöhe bei 1,5 l",level.toString(),{unit:"cm",wrong:"Verteile 1500 cm³ auf die Bodenfläche. Wie viele Schichten zu je einem Zentimeter Höhe passen in diese Menge?"})
    ]};
}
shortTest({decoration:false,steps:[
  {title:"Der Behälter im unteren Fach",
    question:"Ein oben offener Behälter misst innen 20 cm mal 15 cm am Boden und 10 cm in der Höhe. Wie viele Liter passen bis zum Rand hinein? Wie hoch stehen 1,5 l?",
    ...test(20,15,10),
    hint:"Wie viel fasst eine Schicht von einem Zentimeter Höhe? Vergleiche die 1,5 l mit dem gesamten Inhalt.",
    solution:"20 cm · 15 cm · 1 cm = 300 cm³ je Schicht. Zehn Schichten sind 3000 cm³, also 3 l. 1,5 l sind die Hälfte. Auf dem gleich breiten Boden ist die halbe Höhe 5 cm."}
]},{
  title:"Der schmalere Behälter",
  question:"Im zweiten Fach steht ein anderer Behälter. Sein Boden misst innen 25 cm mal 10 cm. Die Innenhöhe beträgt 16 cm. Wie viele Liter passen hinein? Bestimme wieder den Wasserstand für 1,5 l.",
  ...test(25,10,16),
  hint:"Die Grundfläche hat sich geändert. Berechne neu, wie viele Kubikzentimeter zu einem Zentimeter Höhe gehören.",
  solution:"Eine Schicht fasst 250 cm³. 16 Schichten ergeben 4000 cm³, also 4 l. 1500 cm³ : 250 cm² = 6 cm. Dieselbe Menge Wasser steht höher, weil diese Bodenfläche kleiner ist."
});
