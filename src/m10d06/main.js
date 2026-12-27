import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { notation,pow,parens } from "../../shared/math/view/notation.js";
import { book } from "../../shared/math/view/book.js";
import { decimal } from "../../shared/math/view/plot.js";

function chart(terms,xs,expression,paper){
  const polys=terms.map(t=>schoolPolynomial(t));
  const f=schoolPolynomial(terms.map(t=>"("+t+")").join(""));
  return {paper,alt:"Eine Tabelle mit den Teststellen "+xs.map(x=>decimal(x)).join(", ")+". Nach der Lösung erscheinen die Vorzeichen der beiden Faktoren und des Produkts.",
   paint({ctx,p,model}){
    notation(ctx,p,expression,380,58,{size:41,width:676});
    const rows=[...polys,f].map((poly,i)=>[terms[i]??"Produkt",...xs.map(x=>{
      if(!model.done)return null;
      const n=poly.exact(x).n;
      return n>0n?"+":n<0n?"−":"0";
    })]);
    book(ctx,p,[["Testwert x",...xs.map(x=>decimal(x))],...rows],{
      weights:[2.3,1,1,1,1,1],y:130,h:58,size:32,active:(i,j)=>i===3&&j%2===1&&model.done});
  }};
}
shortTest({decoration:false,lead:"Eine Nullstelle allein verrät noch nicht, ob die Vorzeichen links und rechts von ihr verschieden sind. Trenne bei Bedarf mehrere Zahlen durch ein Semikolon.",
 steps:[{title:"Wo wechselt das Produkt das Vorzeichen?",question:"Untersuche f(x) = (x − 1)²(x + 2). Gib nur die Stellen mit Vorzeichenwechsel an. Wie begründest du deine Entscheidung?",
  ...chart(["(x−1)²","x+2"],[-3,-2,0,1,2],[pow(parens("x − 1"),2),parens("x + 2")],"linen"),
  fields:[solutionSet("change","Stellen mit Vorzeichenwechsel",[-2],{domain:"R",wrong:"Prüfe für jede der beiden Stellen die Faktoren unmittelbar links und rechts. Ein Quadrat kann nicht negativ werden."}),
    choice("why","Begründung",{all:"Jede reelle Nullstelle hat einen Vorzeichenwechsel.",negative:"Nur bei negativen x kann ein Vorzeichenwechsel auftreten.",odd:"x + 2 wechselt bei −2 das Vorzeichen. Das Quadrat bleibt beidseits von 1 positiv."},"odd",
      {wrong:"Entscheidend ist die Vielfachheit der Nullstelle. Überlege, was bei einer geraden Potenz geschieht."})],
  hint:"Kontrolliere die Vorzeichen zum Beispiel an den Stellen −3, 0 und 2. Die dazwischen liegenden Nullstellen teilen die Achse in drei Intervalle.",
  solution:"Nur bei −2 wechselt das Vorzeichen. Links davon ist das Produkt negativ, zwischen −2 und 1 positiv und rechts von 1 ebenfalls positiv. Die doppelte Nullstelle 1 ist eine Berührung."}]},
 {title:"Eine dritte Potenz und ein Minus",question:"Betrachte nun g(x) = −(x + 3)²(x − 2)³. Wo wechselt das Vorzeichen? Gib alle solchen Stellen an und entscheide, in welcher Richtung die Kurve dort durch die Achse geht.",
  ...chart(["−(x+3)²","(x−2)³"],[-4,-3,0,2,3],["−",pow(parens("x + 3"),2),pow(parens("x − 2"),3)],"tide"),
  fields:[solutionSet("turn","Stellen mit Vorzeichenwechsel",[2],{domain:"R",wrong:"Prüfe, welcher der beiden Exponenten ungerade ist."}),
   choice("dir","Durchgang",{fall:"Von plus nach minus. Der äußere Minusfaktor kehrt beide Vorzeichen des Produkts um.",rise:"Von minus nach plus, da die dritte Potenz rechts positiv ist.",none:"Kein Durchgang, denn der Graph ist an beiden Nullstellen flach."},"fall",
    {wrong:"Betrachte den Wert des gesamten Produkts einmal bei 0 und einmal bei 3. Beziehe das Minus vor der Klammer ein."})],
  hint:"Die dritte Potenz wechselt ihr Vorzeichen. Das Quadrat mit dem Minus davor ist außer bei −3 immer negativ.",
  solution:"Bei −3 gibt es eine Berührung. Bei 2 liegt ein Vorzeichenwechsel von plus nach minus vor. Der Faktor −(x + 3)² bleibt dort negativ. Die dritte Potenz wechselt von minus auf plus."});
