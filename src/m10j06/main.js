import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { notation,pow,parens } from "../../shared/math/view/notation.js";
import { box,label } from "../../shared/math/view/draw.js";
import { ceramic } from "../../shared/math/material/mosaic.js";

function groups({ctx,p,model}){
  for(let k=0;k<4;k++){
    const x=52+(k%2)*166,y=38+Math.floor(k/2)*166;
    box(ctx,x-4,y-4,152,152,p.soft,6,p.ink);
    for(let i=0;i<16;i++){
      const a=x+i%4*36,b=y+Math.floor(i/4)*36;
      if(i===15&&k===3)continue;
      ceramic(ctx,[[a,b],[a+36,b],[a+36,b+36],[a,b+36]],{mode:i===15?"amber":"blue",shadow:0,seam:1});
    }
  }
  notation(ctx,p,[pow(4,3),"− 1 = 63"],554,91,{width:320,size:37});
  notation(ctx,p,["4 ·",parens([pow(4,2),"− 1"])],554,198,{size:35});
  label(ctx,model.done?"+ 3":"+ ?",554,279,{color:p.mark,size:43});
}
exercise({decoration:false,
  lead:"Zeige durch vollständige Induktion, dass für alle ganzen n ≥ 1 die Zahl 4ⁿ − 1 durch 3 teilbar ist.",
  steps:[
    {tag:"Entdecken",title:"Der Sprung von 15 auf 63",question:"Berechne den Startwert 4¹ − 1. Im Bild sind vier 4-mal-4-Blöcke. Der letzte hat eine Lücke. Jeder Block enthält 15 blaue Steine. Wie viele zusätzliche Steine bilden den Rest nach Abzug der vier blauen Gruppen?",
      paper:"linen",paint:groups,alt:"Von insgesamt vier Blöcken mit je 16 Plätzen ist der letzte Platz frei. Jeder Block hat 15 blaue Steine. Weitere Steine sind ocker.",
      fields:[number("base","Wert beim Induktionsanfang",3,{wrong:"4 hoch 1 ist 4. Ziehe 1 ab."}),
        number("extra","Übrig nach vier Gruppen von 15",3,{wrong:"Rechne 63 − 4 · 15. Es geht um die zusätzlichen Steine, nicht um den Divisionsrest bei Division durch 3."}),
        choice("enough","Ist damit die Aussage für alle n bewiesen?",{yes:"Ja, die ersten Fälle lassen keine Ausnahme zu.",no:"Nein. Der Schritt muss für ein beliebiges n funktionieren."},"no",{wrong:"In der Zeichnung kommt nur ein bestimmter Übergang vor."})],
      hint:"Die vier Gruppen enthalten zusammen 60 blaue Steine. Vier volle Blöcke hätten 64 Plätze.",
      solution:"Beim Start ist 4 − 1 = 3 durch 3 teilbar. Im Bild gilt 63 = 4 · 15 + 3. Auch die drei zusätzlichen Steine bilden eine Dreiergruppe. Der Rest bei Division durch 3 ist also null."},
    {tag:"Umformen",title:"Das alte Stück sichtbar machen",
      question:"Ergänze die Identität für alle n. Wenn 4ⁿ − 1 = 3k gilt, welcher ganzzahlige Faktor steht dann im nächsten Fall hinter der 3? Gib ihn als Term in k ein.",
      paper:"meadow",alt:"4 hoch n plus eins im Exponenten, minus eins. Gesucht ist ein konstanter Zusatz zu viermal der alten Differenz.",
      paint({ctx,p,model}){
        notation(ctx,p,[pow(4,"n + 1"),"− 1 = 4 ·",pow(4,"n"),"− 1"],380,85,{size:45});
        notation(ctx,p,["= 4 ·",parens([pow(4,"n"),"− 1"]),"+",model.done?"3":"?"],380,200,{size:45});
        notation(ctx,p,["= 3 ·",parens(model.done?"4k + 1":"…")],380,314,{ink:p.mark,size:42});
      },
      fields:[number("c","Konstanter Zusatz",3,{wrong:"Beim Ausmultiplizieren entsteht −4. Was musst du addieren, um −1 zu erhalten?"}),
        term("q","Neuer Faktor bei 3","k","4*k+1",{wrong:"Ersetze 4ⁿ − 1 durch 3k. Klammere in 4 · 3k + 3 die 3 aus."})],
      hint:"Vergleiche 4 · 4ⁿ − 1 mit 4 · 4ⁿ − 4. Der Unterschied enthält kein n mehr.",
      solution:"4ⁿ⁺¹ − 1 = 4(4ⁿ − 1) + 3. Wenn der Klammerinhalt 3k ist, ergibt das 12k + 3 = 3(4k + 1). Mit k ist auch 4k + 1 ganz."},
    proof({tag:"Beweis",title:"Alle positiven Exponenten",question:"Begründe Anfang, Übergang und Schluss. Zeige ausdrücklich, was die Annahme liefert und weshalb der zusätzliche Summand die Teilbarkeit erhält.",
      cards:{
        split:{text:"4ⁿ⁺¹ − 1 = 4(4ⁿ − 1) + 3.",needs:["assume"]},
        loop:{text:"Auch 4ⁿ⁺¹ − 1 ist nach Annahme durch 3 teilbar.",error:"Das ist das Ziel. Die Annahme gilt nur für den Exponenten n."},
        start:{text:"Bei n = 1 ist 4¹ − 1 = 3 durch 3 teilbar."},
        replace:{text:"Mit der Annahme ist das 4 · 3k + 3. Beide Summanden sind Vielfache von 3.",needs:["split"]},
        assume:{text:"Für beliebiges festes ganzes n ≥ 1 sei 4ⁿ − 1 = 3k mit k ∈ ℤ."},
        final:{text:"Aus Anfang und Schritt folgt die Teilbarkeit für alle ganzen n ≥ 1.",needs:["start","step"]},
        step:{text:"3(4k + 1) mit ganzem 4k + 1 beweist die Behauptung für n + 1.",needs:["replace"]},
        wrong:{text:"4ⁿ⁺¹ − 1 = 4(4ⁿ − 1).",error:"Rechts entsteht beim Ausmultiplizieren −4. Die Korrektur fehlt."}
      },
      hint:"Schreibe zuerst, was du für ein festes n annehmen darfst. Zeige danach die Zerlegung der nächsten Differenz.",
      solution:"4¹ − 1 = 3 liefert den Anfang. Sei für ein beliebiges ganzes n ≥ 1 die Differenz 4ⁿ − 1 = 3k mit k ∈ ℤ. Dann ist 4ⁿ⁺¹ − 1 = 4(4ⁿ − 1) + 3 = 4 · 3k + 3 = 3(4k + 1). Der Faktor ist ganz. Damit folgt die Aussage für n + 1 und durch Induktion für alle ganzen n ≥ 1.",
      criteria:["Mein Anfang prüft n = 1.","Meine Annahme betrifft genau n und einen ganzzahligen Faktor.","Ich begründe die Zerlegung und beide Vielfachen von 3.","Ich schließe vom allgemeinen Schritt und dem Anfang auf alle ganzen n ≥ 1."]})
  ]
});
