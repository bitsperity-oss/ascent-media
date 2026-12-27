import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { elementaryTerm } from "../../shared/math/tasks/elementary.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { growth } from "../../shared/math/models/evolution.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { solutionPath } from "../../shared/math/view/directions.js";
import { line,label,dot } from "../../shared/math/view/draw.js";

const check=(id,name,expected,wrong)=>elementaryTerm(id,name,expected,{variable:"t",wrong});
function scene(start,k,above){
  const M=growth("limited",k,50),g=plane([0,16],above?[40,100]:[0,60],[84,59,583,251]);
  return reveal({alt:above?"B′ ist ein Viertel von 50 − B. Anfangswert 98.":"Vorschlag B(t) = 50 minus 40 mal e hoch minus 0,2t.",
    explain:above?"Die Kurve sinkt von oben auf 50 zu.":"Die Kurve steigt von unten auf 50 zu.",
    duration:3.3,paper:"meadow",paint({ctx,p,m,model}){
      if(!model.show){
        notation(ctx,p,["B′ = "+(above?"0,25":"0,2")+" · (50 − B)"],380,88,{size:41,ink:p.other});
        notation(ctx,p,["B(0) = "+start],380,184,{size:37});
        notation(ctx,p,above?["B(t) = ?"]:["B(t) = 50 − 40",pow("e","−0,2t")],380,300,{size:40,ink:p.mark});
        return;
      }
      chart(ctx,p,g,{dx:4,dy:10,xTitle:"t",yTitle:"B"});
      line(ctx,[g.point(0,50),g.point(16,50)],p.ink,2.4,[8,7]);
      const end=16*m.range(0,3.2);
      solutionPath(ctx,p,g,M,start,{end,ink:p.other,tip:false});
      line(ctx,[g.point(end,50),g.point(end,M.at(start,end))],p.mark,5);
      dot(ctx,...g.point(end,M.at(start,end)),6.7,p.glow,p.ink,2);
      label(ctx,"L(t) = 50 − B(t)",355,363,{size:28,color:p.mark});
    }});
}
shortTest({decoration:false,lead:"Für t ≥ 0 gilt B′ = 0,2(50 − B), B(0) = 10. Prüfe den Vorschlag B(t) = 50 − 40e^(−0,2t).",
  steps:[{title:"Zwei Seiten einer Gleichung",widget:scene(10,.2,false),
    question:"Werte den Vorschlag bei null aus. Bestimme seine Ableitung und die verbleibende Lücke L(t). Prüfe damit die rechte Seite 0,2 L(t) für alle t. Schreibe Exponenten in Klammern.",
    fields:[number("first","Startwert des Vorschlags",10,{wrong:"Bei t = 0 ist e hoch null gleich eins."}),
      check("slope","B′(t)","8exp(-t/5)","Leite mit der Kettenregel ab. Die innere Ableitung ist negativ."),
      check("gap","L(t) = 50 − B(t)","40exp(-t/5)","Ziehe den ganzen Klammerausdruck von 50 ab."),
      choice("test","Vergleich und Folgerung",{meet:"Die Gleichung stimmt, und bei t = 5 schließt sich die Lücke ganz.",
        no:"Die Gleichung stimmt nur bei t = 0, weil der Exponent danach negativ ist.",
        yes:"Die Ableitung ist genau 0,2 L. Die Lücke ist bei jeder endlichen Zeit positiv und fällt gegen null."},"yes",
        {wrong:"Ein negativer Exponent macht den Exponentialwert kleiner als eins. Kann er ihn auf null setzen?"})],
    hint:"Prüfe zuerst den Start. Leite separat ab. Vereinfache dann die rechte Seite mit der angegebenen Funktion. Vergleiche die Terme, ohne t durch einen einzelnen Wert zu ersetzen.",
    solution:"B(0) = 50 − 40 = 10. Die Kettenregel liefert B′(t) = 8e^(−0,2t). Die Lücke 40e^(−0,2t) ergibt nach Multiplikation mit 0,2 genau die Ableitung. Sie bleibt positiv und nimmt streng gegen null ab. Der Bestand erreicht 50 nie in endlicher Zeit."}]},
  {title:"Oberhalb des Ziels",widget:scene(98,.25,true),
    question:"Nun gilt B′ = 0,25(50 − B) mit B(0) = 98. Bestimme B(t), die Anfangsrate und den Faktor, mit dem sich der Betrag der Lücke in vier Zeiteinheiten ändert. Gib den Faktor exakt als Term mit e an.",
    fields:[check("path","B(t)","50+48e^(-t/4)","Setze B(t) = 50 + c · e^(−0,25t). Welches Vorzeichen hat c?"),
      number("rate","B′(0)",-12,{wrong:"Setze 98 in die Bilanz ein. Hier liegt der Anfangswert über dem Ziel."}),
      check("factor","Faktor für |L|","exp(-1)","Bilde den Quotienten der Beträge bei t + 4 und t. Das Ergebnis enthält kein t mehr."),
      choice("side","Verlauf",{under:"Er fällt durch 50 hindurch und steigt später wieder an.",
        above:"Er fällt streng und bleibt für jede endliche Zeit über 50.",
        away:"Eine negative Lücke bewirkt unbegrenzte Abnahme."},"above",
        {wrong:"Das Vorzeichen des anfänglichen Abstands bleibt unter Multiplikation mit einem positiven Faktor erhalten."})],
    hint:"Die vorzeichenbehaftete Lücke startet bei −48. Ihr Betrag startet bei 48. Beide erhalten über jedes Intervall der Länge vier denselben Faktor.",
    solution:"L(t) = −48e^(−0,25t), also B(t) = 50 + 48e^(−0,25t). Die Anfangsrate beträgt −12. In vier Zeiteinheiten schrumpft der Betrag der Lücke um den Faktor e^(−1) = 1/e. Er bleibt positiv, der Bestand bleibt über 50."});
