import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { equation } from "../../shared/math/tasks/equation.js";
import { polynomialRate } from "../../shared/math/models/derivative.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { notation,pow,frac,parens } from "../../shared/math/view/notation.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { curve } from "../../shared/math/view/plot.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { dot } from "../../shared/math/view/draw.js";

function sketch(other){
  const a=other?-1:3,f=schoolPolynomial(other?"1-2x²":"x²");
  const rate=polynomialRate(f,a);
  return {paper:other?"tide":"linen",alt:other?"Differenzenquotient von 1 − 2x² bei −1.":"Differenzenquotient von x² bei 3.",
    paint({ctx,p,model}){
      if(!model.done){
        const top=other?["1 − 2",pow(parens("−1 + h"),2),"− (−1)"]:[pow(parens("3 + h"),2),"− 9"];
        notation(ctx,p,["D(h) =",frac(top,"h")],380,154,{size:47,width:673});
        notation(ctx,p,["h ≠ 0"],380,299,{ink:p.other,size:33});return;
      }
      const g=plane(other?[-2.5,1.5]:[0,5],other?[-6,4]:[-3,18],[72,53,600,293]);
      coordinateWindow(ctx,p,g,{dy:other?2:3,dx:other?.5:1});
      curve(ctx,g,f.value,p.other,{width:5});
      slopeLine(ctx,p,g,[a,f.value(a)],rate.slope.number(),{dash:[9,5]});
      dot(ctx,...g.point(a,f.value(a)),8,p.glow,p.ink,2.4);
    }};
}
shortTest({decoration:false,lead:"Ermittle die Steigung aus zwei Messstellen mit Abstand h ≠ 0 und einem anschließenden Grenzübergang. Nutze für Geraden eine Gleichung mit x und y.",
  steps:[{title:"Warum beträgt die Steigung sechs?",question:"Bestimme für f(x) = x² an der Stelle 3 zuerst den gekürzten Differenzenquotienten als Term in h, dann seinen Grenzwert und die Tangentengleichung.",
    ...sketch(false),
    fields:[
      term("rate","Gekürzter Quotient","h","6+h",{wrong:"(3 + h)² enthält den gemischten Term 6h. Ziehe 9 ab und teile alle verbliebenen Summanden durch h."}),
      number("slope","Grenzwert",6,{wrong:"Lass h im gekürzten Ausdruck gegen null gehen."}),
      choice("order","Warum ist der Übergang erlaubt?",{divide:"Der Zähler und der Nenner gehen gegen null, also ist ihr Quotient null.",equal:"Für alle h ≠ 0 gilt die gekürzte Form. Sie hat von beiden Seiten denselben Grenzwert.",plug:"Im ursprünglichen Bruch setze ich direkt h = 0 ein."},"equal",{wrong:"Am Punkt h = 0 ist der Bruch nicht definiert. Welche Werte in der Umgebung legen den Grenzwert fest?"}),
      equation("line","Tangente","y=6x-9",{wrong:"Die Gerade muss durch (3 | 9) gehen. Nutze y − 9 = m(x − 3)."})],
    hint:"Kürze vor dem Grenzübergang. (3 + h)² − 9 = h(6 + h). Ist h = 0 im ursprünglichen Quotienten erlaubt?",
    solution:"Für h ≠ 0 ergibt sich h(6 + h)/h = 6 + h. Der Abstand zur 6 ist |h| und geht gegen null. Darum ist f′(3) = 6. Die Tangente y − 9 = 6(x − 3) hat die Form y = 6x − 9."}]},
  {title:"Eine nach unten geöffnete Parabel",question:"Für g(x) = 1 − 2x² ist die Stelle −1 vorgegeben. Bestimme den gekürzten Quotienten, die Ableitung dort und die Tangentengleichung. Auf welcher Seite ist die Sekantensteigung kleiner als die Tangentensteigung?",
    ...sketch(true),fields:[
      term("q","Quotient für h ≠ 0","h","4-2h",{wrong:"Das Quadrat (−1 + h)² enthält −2h. Multipliziere auch diesen Summanden mit −2."}),
      number("limit","g′(−1)",4,{wrong:"Das Minus vor der zweiten Potenz und die negative Stelle wirken zusammen."}),
      equation("t","Tangente","y=4x+3",{wrong:"Prüfe, ob deine Gerade durch (−1 | −1) geht."}),
      choice("side","Kleinere Sekantensteigung",{left:"Für h < 0.",right:"Für h > 0.",never:"Für keinen Abstand h."},"right",{wrong:"Welches Vorzeichen hat die Differenz zwischen deinem Quotienten und seinem Grenzwert?"})],
    hint:"Berechne g(−1 + h) − g(−1) vollständig, bevor du durch h teilst. Für die Richtung vergleiche dann mit dem Grenzwert.",
    solution:"Aus (4h − 2h²)/h wird 4 − 2h. Der Grenzwert ist 4. Bei h > 0 liegt der Quotient darunter. Die Tangente y + 1 = 4(x + 1) wird zu y = 4x + 3."});
