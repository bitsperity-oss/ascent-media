import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,term } from "../../shared/math/tasks/answer.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { pebble } from "../../shared/math/material/stone.js";
import { label,arrow,line,box } from "../../shared/math/view/draw.js";

function stones({ctx,p,model}){
  const chain=model.values.chain??[];
  const more=chain.includes("new")||model.done;
  arrow(ctx,[49,225],[714,225],p.ink,3.8,14);
  for(let i=0;i<7;i++){
    const x=89+94*i;
    line(ctx,[[x,217],[x,235]],p.ink,2);
    if(i%2!==0||(i===6&&!more))continue;
    pebble(ctx,i*7+6,x,163,58);
    label(ctx,["m − 4","m − 2","m","m + 2"][i/2],x,273,{size:31,color:p.ink});
  }
  box(ctx,409,52,115,41,p.ink,10);
  label(ctx,"größte?",466,73,{size:24,color:p.paper});
  if(more)label(ctx,"m + 2 > m",380,351,{size:33,color:p.mark});
}
exercise({decoration:false,
  lead:"Jede gerade ganze Zahl hat die Form 2k mit k ∈ ℤ. Auf einem gezeichneten Zahlenstrahl ist immer nur ein Ausschnitt sichtbar.",
  steps:[
    {title:"Eine Zahl hinter dem Rand",tag:"Bausteine",
      question:"Nimm für einen Moment an, m sei die größte gerade ganze Zahl. Was ist an m + 1 unbrauchbar? Schreibe m + 2 als 2 mal einen Term in k und trage nur diesen Term ein.",
      paper:"tide",alt:"Gerade Zahlen m − 4, m − 2 und m. Der Zahlenstrahl reicht weiter nach rechts.",paint:stones,
      fields:[choice("odd","m + 1",{same:"Die Zahl ist genauso groß wie m.",no:"Sie ist größer, aber ungerade.",works:"Sie ist gerade, weil m gerade ist."},"no",{wrong:"Zwei aufeinanderfolgende ganze Zahlen haben verschiedene Parität."}),
        term("index","m + 2 = 2 · (…)","k","k+1",{wrong:"Setze m = 2k ein und klammere aus 2k + 2 den Faktor 2 aus."})],
      hint:"Die neue Zahl muss zwei Bedingungen zugleich erfüllen. Sie soll größer als m und durch zwei teilbar sein.",
      solution:"m + 1 ist ungerade. Für m + 2 gilt 2k + 2 = 2(k + 1). Weil k + 1 eine ganze Zahl ist, ist m + 2 gerade. Dass sie größer als m ist, folgt aus 2 > 0."},
    illustrated(proof({title:"Die Annahme zerbricht",tag:"Widerspruch",
      question:"Beweise durch Widerspruch, dass es keine größte gerade ganze Zahl gibt. Ordne die passenden Karten oder formuliere deinen eigenen Weg. Begründe beide Eigenschaften deiner neuen Zahl.",
      cards:{
        conflict:{text:"Eine größere gerade Zahl widerspricht der angenommenen Größteneigenschaft von m.",needs:["larger","even"],early:"Zeige zuerst, dass derselbe Kandidat größer und gerade ist."},
        index:{text:"Weil m gerade ist, gibt es k ∈ ℤ mit m = 2k.",needs:["start"]},
        wrong:{text:"m + 1 ist größer. Das allein widerlegt die Annahme.",error:"m + 1 ist ungerade. Die Annahme betrifft nur gerade ganze Zahlen."},
        larger:{text:"Wegen 2 > 0 ist m + 2 größer als m.",needs:["new"]},
        start:{text:"Angenommen, m sei die größte gerade ganze Zahl."},
        new:{text:"Betrachte die ganze Zahl m + 2.",needs:["start"]},
        end:{text:"Also gibt es keine größte gerade ganze Zahl.",needs:["conflict"]},
        even:{text:"m + 2 = 2(k + 1) ist gerade, denn k + 1 ist ganz.",needs:["index","new"]}
      },
      hint:"Beginne mit der Gegenannahme. Führe erst dann einen neuen Kandidaten ein. Die Begründungen für größer und gerade dürfen die Plätze tauschen.",
      solution:"Angenommen, m ist die größte gerade ganze Zahl. Dann m = 2k für ein ganzes k. Nun ist m + 2 = 2(k + 1) wieder gerade und wegen 2 > 0 größer als m. Das widerspricht der Annahme. Eine größte gerade ganze Zahl gibt es also nicht.",
      criteria:["Ich nehme eine größte gerade ganze Zahl an.","Ich konstruiere eine größere Zahl und beweise auch ihre Geradheit.","Ich benenne den Widerspruch und verwerfe die Annahme."]}),
      {paint:stones,paper:"tide",alt:"Ein gerader Stein m am vermeintlichen Ende. Die Konstruktion fügt einen Stein rechts davon hinzu."})
  ]
});
