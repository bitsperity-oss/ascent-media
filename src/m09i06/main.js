import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { notation,pow,parens,frac } from "../../shared/math/view/notation.js";
import { sumSign } from "../../shared/math/view/sum.js";
import { hazelnut,seedBox } from "../../shared/math/material/nut.js";
import { label } from "../../shared/math/view/draw.js";
import { geometric } from "../../shared/math/models/series.js";
import { Fraction } from "../../shared/math/core/numbers.js";

const harvest=geometric(40,new Fraction(1,2),1);
function crates({ctx,p,model}){
  for(let i=0;i<4;i++){
    const x=202+i%2*354,y=96+Math.floor(i/2)*164;
    seedBox(ctx,x-147,y-69,215,132);
    const value=harvest.term(i+1).number();
    if(i===0||model.done){
      for(let j=0;j<value/5;j++)hazelnut(ctx,x-112+j%4*48,y-27+Math.floor(j/4)*51,26,i*13+j);
    }else label(ctx,"?",x-40,y,{size:43,color:"#fff2d6",halo:"#542d14",haloWidth:7});
    label(ctx,"Jahr "+(i+1),x+117,y,{size:24,color:p.ink});
  }
  hazelnut(ctx,207,362,26,4);
  label(ctx,"Ein Zeichen steht für 5 kg",414,362,{color:p.ink,size:27});
}
exercise({decoration:false,lead:"Im ersten Jahr ernten wir 40 kg Haselnüsse. In unserem Modell bringt jedes weitere Jahr genau die Hälfte der vorigen Ernte. Wir addieren die Massen bei der Ernte.",
 steps:[{tag:"Vorrat",title:"Wie voll werden die Kisten?",question:"Berechne die drei weiteren Ernten und die Masse aller vier zusammen.",
  paint:crates,paper:"linen",alt:"Vier Kisten, eine je Jahr. In der ersten stehen acht Nusssymbole für insgesamt 40 kg.",
  fields:[...[2,3,4].map(i=>number("y"+i,"Jahr "+i,harvest.term(i),{unit:"kg",wrong:"Teile das Ergebnis des vorigen Jahres durch zwei."})),
    number("total","Alle vier Ernten",harvest.sum(4),{unit:"kg",wrong:"Addiere genau vier Werte, den Startwert eingeschlossen."})],
  hint:"Ein Nusssymbol bedeutet fünf Kilogramm. Auf acht Zeichen folgen vier, dann zwei und zuletzt eines.",
  solution:"40 kg + 20 kg + 10 kg + 5 kg = 75 kg. Die letzte Ernte trägt 5 kg dazu bei."},
 {tag:"Sigma",title:"Welche Summe passt?",question:"Wir starten im ersten Erntejahr mit k = 0. Ergänze A, q und die obere Grenze m im Bild. Welcher Exponent steht dann bei der letzten Ernte?",
  paper:"meadow",alt:"Summe von k = 0 bis m über A mal q hoch k.",
  paint({ctx,p,model}){
    const read=(id,symbol)=>model.values[id]?.trim().slice(0,12)||symbol;
    const a=read("start","A"),b=read("q","q");
    sumSign(ctx,p,"k = 0",read("upper","m"),[parens(a),"·",pow(parens(b),"k")],380,154,{size:62,width:644,height:239});
    notation(ctx,p,model.done?"40 + 20 + 10 + 5":"Ernte 1   +   …   +   Ernte 4",380,336,{size:33,ink:p.other});
  },
  fields:[number("start","A · Startwert",40,{unit:"kg",wrong:"Der erste Faktor q⁰ ist 1. Was muss dann davor stehen?"}),
    number("q","q · Faktor","1/2",{wrong:"Teile die zweite Ernte durch die erste."}),
    number("upper","m · Letzter Exponent",3,{wrong:"Vier Werte, erster Index null. Zähle die Übergänge."})],
  hint:"In Erntejahr 1 wurde noch kein einziges Mal halbiert. Die vierte Ernte folgt nach drei Halbierungen.",
  solution:"Summiere 40 · (1/2)ᵏ für k von 0 bis 3. Der letzte Summand ist 40 · 1/8 = 5."},
 {tag:"Kontrolle",title:"Noch einmal ohne Einzeladdition",question:"Berechne den Faktor der gesamten Summe gegenüber der ersten Ernte. Warum taucht in der direkten Summenformel die vierte Potenz auf?",
  paper:"tide",alt:"Formel für n Ernten mit erstem Glied 40 und Faktor ein Halb.",
  paint({ctx,p}){notation(ctx,p,["S","=",40,"·",frac(["1 −",pow(parens(frac(1,2)),"n")],["1 −",frac(1,2)])],380,197,{size:65,height:290});},
  fields:[number("factor","S geteilt durch 40 kg","15/8",{wrong:"(1 − 1/16) durch (1 − 1/2). Kürze zum Schluss."}),
    choice("shift","Warum hoch 4?",{last:"Der letzte Summand enthält die vierte Potenz.",shift:"Der letzte Summand enthält die dritte Potenz. Die verschobene Kopie endet bei der vierten.",power:"Der Index beginnt hier bei 1."},"shift",{wrong:"Denke an das Subtrahieren von qS und an dessen letzten Eintrag."})],
  hint:"In der Formel bezeichnet n die Zahl der Glieder. Das letzte q³ der ersten Zeile wandert zu q⁴.",
  solution:"Der Faktor ist (1 − 1/16)/(1 − 1/2) = 15/8. Die Ernten summieren sich auf 40 kg · 15/8 = 75 kg. Der obere Index 3 zählt eine Halbierung weniger als der Exponent der Summenformel."}]});
