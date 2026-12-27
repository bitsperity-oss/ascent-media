import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { segment } from "../../shared/math/tasks/segment.js";
import { interval } from "../../shared/math/models/interval.js";
import { parens,notation } from "../../shared/math/view/notation.js";
import { label,line } from "../../shared/math/view/draw.js";

const limits=segment({min:-1,max:6,from:0,to:5,expected:interval(2,3,{left:false,right:false}),
  paper:"linen",alt:"Eine Zahlengerade von −1 bis 6. Die veränderbaren Grenzen heißen A und B.",
  wrongLeft:"Setze A an die kleinere der beiden Stellen, an denen das Produkt null wird.",
  wrongRight:"Setze B an die größere der beiden Stellen, an denen das Produkt null wird.",
  leftHint:"An der linken Nullstelle ergibt sich null. Ist null kleiner als null?",
  rightHint:"Gilt das strenge Kleinerzeichen bei null?",
  paint({ctx,p,model}){
    notation(ctx,p,["x² − 5x + 6","<",0],380,54);
    if(model.done||model.assisted){
      notation(ctx,p,[parens("x − 2"),parens("x − 3"),"<",0],380,132,{size:41,ink:p.other});
    }
    line(ctx,[[59,194],[700,194]],p.grid,2);
  }});
shortTest({decoration:false,lead:"Für welche reellen x gilt x² − 5x + 6 < 0?",
 steps:[{...limits,title:"Welche Strecke ist die Lösung?",question:"Markiere erst die beiden Nullstellen mit A und B. Lege fest, ob die Randpunkte dazugehören. Begründe anschließend den Verlauf dazwischen.",
   fields:[...limits.fields,choice("why","Warum ist das Produkt im Inneren negativ?",{
     both:"Beide Faktoren sind dort negativ.",
     opposite:"x − 2 ist positiv und x − 3 negativ.",
     reverse:"x − 2 ist negativ und x − 3 positiv."},"opposite",
    {wrong:"Teste x = 2,5. Welche Klammer ist dort positiv? Kann sich ihr Vorzeichen ohne Nullstelle ändern?"})],
   hint:"Markiere zuerst, wo ein Faktor null ist. Betrachte (x − 2)(x − 3).",
   solution:"2 < x < 3. Nur dort haben (x − 2) und (x − 3) verschiedene Vorzeichen. Links sind beide negativ, rechts beide positiv. An den Grenzen ist das Produkt null."}]},
 {title:"Was ändert das Gleichheitszeichen?",question:"Löse jetzt x² − 3x − 4 ≤ 0. Gib beide Intervallgrenzen an und entscheide, ob sie zur Lösung gehören. Prüfe den Bereich außerhalb des Intervalls.",
   paper:"meadow",alt:"Eine neue Ungleichung mit dem Zeichen kleiner oder gleich.",
   paint({ctx,p}){notation(ctx,p,["x² − 3x − 4","≤",0],380,148,{size:56});label(ctx,"x ∈ ℝ",380,265,{size:36,color:p.other});},
   fields:[number("lo","Linke Grenze",-1,{wrong:"Suche zwei Zahlen mit Summe 3 und Produkt −4. Die kleinere ist negativ."}),
     number("hi","Rechte Grenze",4,{wrong:"Die größere Nullstelle liegt rechts von 3. Setze zur Probe ein."}),
     choice("ends","Welche Grenzen gehören dazu?",{no:"Keine.",left:"Nur die linke.",yes:"Beide."},"yes",{wrong:"Prüfe das Zeichen ≤ für den Wert null."}),
     choice("outside","Was gilt links und rechts außerhalb?",{negative:"Das Produkt ist negativ.",same:"Die Faktoren haben jeweils dasselbe Vorzeichen. Das Produkt ist positiv.",zero:"Das Produkt ist null."},"same",{wrong:"Prüfe die Faktoren x + 1 und x − 4 einmal weit links und einmal weit rechts."})],
   hint:"x² − 3x − 4 = (x + 1)(x − 4). Untersuche das Vorzeichen der beiden Faktoren.",
   solution:"−1 ≤ x ≤ 4. Im Inneren sind die Vorzeichen verschieden. Bei −1 oder 4 verschwindet jeweils ein Faktor und Gleichheit ist diesmal erlaubt. Außerhalb sind beide Faktoren positiv oder beide negativ. Ihr Produkt ist dort positiv."});
