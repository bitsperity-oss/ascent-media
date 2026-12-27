import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,term } from "../../shared/math/tasks/answer.js";
import { elementaryTerm } from "../../shared/math/tasks/elementary.js";
import { rationalTerm } from "../../shared/math/tasks/quotient.js";
import { collection } from "../../shared/math/tasks/collection.js";
import { notation,pow,frac,tint } from "../../shared/math/view/notation.js";
import { label,box,line } from "../../shared/math/view/draw.js";

const factors=[
  ["left","f′ erster Faktor 2x","2x",75,120,105],["sin","f′ Sinus","sin(3x+1)",245,120,190],
  ["angle","f′ Faktor 3","3",435,120,92],["square","f′ Quadrat","x²",546,120,96],["cos","f′ Kosinus","cos(3x+1)",676,120,145],
  ["minus","g′ Faktor minus fünf","−5",147,305,144],["base","g′ Faktor 2x","2x",349,305,143],
  ["inv","g′ Kehrwert",frac(1,"(1+x²)²"),589,305,224]
];
exercise({decoration:false,lead:"Zwei Ableitungen auf ℝ. Verwende x, ^ für Potenzen und Klammern um Funktionsargumente. Winkel im Bogenmaß.",
  steps:[{tag:"Produkt",title:"Der Winkel ändert sich mit",question:"f(x) = x² · sin(3x+1). Gib zuerst die Ableitung des gesamten Sinusfaktors an. Leite dann das Produkt ab.",
    paper:"meadow",alt:"Zwei Faktoren. Im Sinus steht der innere Ausdruck 3x+1.",
    paint({ctx,p}){
      notation(ctx,p,["f(x) =",pow("x",2),"·","sin(",tint("3x+1",p.mark),")"],380,135,{size:56,width:677});
      line(ctx,[[288,187],[288,237],[471,237]],p.ink,2.4);
      label(ctx,"zwei Faktoren",380,280,{size:29,color:p.ink});
    },
    fields:[elementaryTerm("inner","Ableitung von sin(3x+1)","3cos(3x+1)",{wrong:"Die Ableitung von sin ist cos. Wie schnell ändert sich das ganze Argument?"}),
      elementaryTerm("f","f′(x)","2x*sin(3x+1)+3x^2*cos(3x+1)",{wrong:"Leite je einen Faktor ab und lasse den anderen unverändert stehen. Im zweiten Summanden bleibt das ganze x² erhalten."})],
    hint:"Schreibe u = x² und v = sin(3x+1). Zuerst v′ mit der Kettenregel, dann u′v + uv′.",
    solution:"Der Winkel hat Ableitung 3. Daher ist v′(x) = 3cos(3x+1). Die Produktregel liefert f′(x) = 2x · sin(3x+1) + 3x² · cos(3x+1)."},
    {tag:"Quotient",title:"Eine veränderliche Basis im Nenner",question:"g(x) = 5/(1+x²). Leite die innere Funktion v(x) = 1+x² und dann g ab. Schreibe g′ als einen Bruch. Setze mehrteilige Zähler und Nenner in Klammern.",
      alt:"Der Zähler ist konstant fünf. Der Nenner 1+x² variiert mit x.",paper:"tide",
      paint({ctx,p}){
        notation(ctx,p,["g(x) =",frac(5,tint("1+x²",p.mark))],380,152,{size:70,width:630});
        label(ctx,"v(x) = 1 + x²",380,306,{size:32,color:p.mark});
      },
      fields:[term("in","v′(x)","x","2x",{wrong:"Die Eins fällt weg. Was ist die Ableitung des Quadrats?"}),
        rationalTerm("g","g′(x)","-10x/(1+x²)^2",{wrong:"Setze bei der Quotientenregel für die Ableitung des Zählers null ein. Beachte das Minus und das Quadrat des ganzen Nenners."}),
        choice("domain","Definitionsbereich der Ableitung",{pos:"Nur x > 0, da im Nenner ein Quadrat steht.",all:"Ganz ℝ, da 1 + x² ≥ 1.",except:"Alle x außer −1 und 1."},"all",{wrong:"Kann die Summe aus 1 und einem reellen Quadrat null werden?"})],
      hint:"Die Ableitung von 5/v nach v ist −5/v². Berücksichtige zusätzlich die Änderung von v.",
      solution:"v′(x) = 2x. Daher g′(x) = −5 · 2x/(1+x²)² = −10x/(1+x²)². Weder der alte noch der neue Nenner hat eine reelle Nullstelle."},
    {tag:"Markieren",title:"Wo wirkt die Kettenregel?",question:"Markiere in jeder Zeile genau den Faktor, der vom Ableiten des inneren Ausdrucks kommt. Oben ist das Argument des Sinus gemeint, unten der Ausdruck im Nenner. Weshalb hat 2x oben eine andere Aufgabe?",
      widget:collection({items:factors,label:"Faktoren in beiden Ableitungen",name:r=>r[1],paper:"linen",
        position:r=>({x:r[3],y:r[4],w:r[5],h:112}),
        summary:list=>list.length+" markiert",
        paint({ctx,p,model}){
          label(ctx,"f′(x)",69,31,{size:30,color:p.ink});
          label(ctx,"g′(x)",69,218,{size:30,color:p.ink});
          for(const row of factors){
            const [,,expr,x,y,w]=row,selected=model.selected.includes(row);
            box(ctx,x-w/2,y-54,w,108,selected?p.other:p.grid,13,selected?p.ink:p.other);
            notation(ctx,p,expr,x,y,{size:34,width:w-14,height:93,ink:selected?p.paper:p.ink});
            if(selected)line(ctx,[[x-16,y+39],[x+16,y+39]],p.glow,4);
          }
          for(const [x,y,t] of [[139,120,"·"],[365,120,"+"],[489,120,"·"],[599,120,"·"],[248,305,"·"],[450,305,"·"]])
            label(ctx,t,x,y,{size:25,color:p.ink});
        }}),
      validate:v=>v.picked?.length===2&&["angle","base"].every(k=>v.picked.some(r=>r[0]===k))?null:
        "Ordne zu. Welcher Faktor stammt aus (3x+1)′, welcher aus (1+x²)′? Markiere nur diese beiden.",
      fields:[choice("why","2x in f′",{same:"Es stammt dort aus der Ableitung des Winkels.",factor:"Es ist die Ableitung des ersten Produktfaktors x²."},"factor",{wrong:"Sieh nach, wo im ursprünglichen Produkt überhaupt ein Quadrat vorkam."})],
      hint:"Derselbe Ausdruck kann aus verschiedenen Regeln stammen. Schau auf den Rechenweg, der ihn erzeugt.",
      solution:"Oben ist 3 die Ableitung von 3x+1. Das 2x im ersten Summanden entsteht durch die Produktregel aus x². Unten ist dagegen 2x die innere Ableitung von 1+x². Der Faktor −5 und das Quadrat im Nenner stammen von der äußeren Regel."}
  ]});
