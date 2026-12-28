import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { signBracket } from "../../shared/math/tasks/sign-bracket.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { plane } from "../../shared/math/models/plane.js";
import { bisection } from "../../shared/math/models/bisection.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { hyperbola } from "../../shared/math/view/reciprocal.js";
import { bracket } from "../../shared/math/view/bracket.js";
import { curve } from "../../shared/math/view/plot.js";
import { dot,label } from "../../shared/math/view/draw.js";
import { notation,pow } from "../../shared/math/view/notation.js";

const g=plane([-1,1],[-3.5,3.5],[84,46,592,258]),f=schoolPolynomial("x³+x−1");
const lens=plane([0,1],[-1.2,1.2],[88,43,580,256]);
const segment=signBracket({f,g:lens,axes:{dx:.1,dy:.5}});
const step=bisection(f.exact,.6,.7).halve();
const once=reveal({paper:"meadow",duration:3.4,alt:"Koordinatensystem von 0 bis 1. Zwei verschiedene Stellen u und v liegen beide auf der Höhe 0.",
  explain:({done})=>done?"Rechts von der Nullstelle ist jeder Wert größer als 0, links jeder kleiner. Ein zweiter Treffer ist ausgeschlossen.":"Nimm an, u und v wären beide Nullstellen. Verträgt sich das mit u < v?",
  paint({ctx,p,m,model}){
    coordinateWindow(ctx,p,lens,{dx:.2,dy:.5});
    if(model.done){
      curve(ctx,lens,f.value,p.other,{end:m.range(.2,2.6),width:5});
      dot(ctx,...lens.point(.6823,0),10,p.mark,p.paper,3);
      label(ctx,"steigt überall, trifft die 0 genau einmal",380,367,{size:26,color:p.ink});
      return;
    }
    for(const [x,n] of [[.45,"u"],[.83,"v"]]){
      dot(ctx,...lens.point(x,0),10,p.mark,p.paper,3);
      const [a,b]=lens.point(x,0);
      label(ctx,n,a,b-30,{size:33,face:"Fraunces",color:p.mark,halo:p.paper});
    }
    label(ctx,"Können beide auf Höhe 0 liegen?",380,367,{size:26,color:p.ink});
  }});
exercise({decoration:false,
  lead:"Im Intervall [−1, 1] liefern r(x) = 1/x und f(x) = x³ + x − 1 jeweils links einen negativen und rechts einen positiven Wert. Eine Messsoftware meldet zwei Nullstellen, je eine pro Regel.",
  steps:[{tag:"Voraussetzung",title:"Welche Meldung ist haltbar?",question:"Berechne die linken Randwerte. Beide rechten Werte sind 1. Für welche Funktion sichert der Zwischenwertsatz eine Nullstelle?",
    widget:reveal({paper:"linen",alt:"r(x) = 1/x und f(x) = x³ + x − 1. Bei x = 1 haben beide den Wert 1.",
      explain:"Die Hyperbel hat zwei getrennte Äste. Der Polynomgraph geht ohne Unterbrechung von (−1 | −3) zu (1 | 1).",
      paint({ctx,p,m,model}){
        coordinateWindow(ctx,p,g,{dx:.5});
        if(model.show){
          const u=m.range(0,3);
          hyperbola(ctx,p,g,reciprocal(1),{left:u,right:u,ink:p.mark,startNear:false});
          curve(ctx,g,f.value,p.other,{end:-1+2*u,width:4.7});
        }
        for(const [x,y] of [[-1,-1],[-1,-3],[1,1]])dot(ctx,...g.point(x,y),8,p.glow,p.ink,2.4);
        label(ctx,"r(x) = 1/x",199,367,{color:p.mark,size:26});
        label(ctx,"f(x) = x³ + x − 1",543,367,{color:p.other,size:26});
      }}),
    fields:[number("r","r(−1)",-1,{wrong:"Eins durch eine negative Zahl ist negativ."}),
      number("f","f(−1)",-3,{wrong:"Setze −1 in Klammern und berechne zuerst die dritte Potenz."}),
      choice("applies","Garantie",{both:"Für beide, die Randzeichen reichen.",only:"Nur für f. Polynome sind stetig. Bei r fehlt die Stelle 0.",r:"Nur für r, weil die Randwerte genau entgegengesetzt sind."},"only",{wrong:"Prüfe zuerst, ob jede Funktion im gesamten geschlossenen Intervall definiert und stetig ist."})],
    hint:"Welche Zahl zwischen den Endpunkten ist als Nenner verboten? Ein Bruch hat nur bei Zähler null und Nenner ungleich null den Wert null.",
    solution:"r(−1) = −1 und f(−1) = −3. Bei r liegt ein Pol im Inneren, 1/x ist nirgends null. Das Polynom f ist als Summe und Produkt stetiger Funktionen stetig. Weil −3 < 0 < 1, trifft f im Inneren mindestens einmal die Null."},
    {tag:"Einschließen",title:"Zwischen zwei Zehnteln",question:"Hier ist f(x) = x³ + x − 1 für 0 ≤ x ≤ 1. Stelle zwei benachbarte Zehntel a < b mit entgegengesetzten Vorzeichen der Funktionswerte ein. Gib die Werte exakt an.",
      ...segment,
      hint:"Die Grenzen müssen genau 0,1 auseinanderliegen. Setze jede Grenze einzeln in x³ + x − 1 ein. Auch die Rechnung selbst ist eine gültige Eingabe.",
      solution:"f(0,6) = 0,216 + 0,6 − 1 = −0,184. f(0,7) = 0,343 + 0,7 − 1 = 0,043. Weil f auch auf diesem Teilintervall stetig ist, liegt eine Nullstelle strikt zwischen 0,6 und 0,7."},
    {tag:"Halbieren",title:"Den Suchbereich verkleinern",question:"Halbiere das Intervall von 0,6 bis 0,7 für f(x) = x³ + x − 1 einmal. Berechne die Mitte und ihren Funktionswert. Welche Hälfte behält entgegengesetzte Randzeichen?",
      paper:"tide",alt:"Ein Zahlenstrahl von 0,6 bis 0,7. Links ist f negativ, rechts positiv.",
      paint({ctx,p,model}){
        bracket(ctx,p,{start:.6,end:.7,lo:model.done?step.next.a.x.number():.6,hi:.7,
          probe:model.done?undefined:.65,probeLabel:"?",y:160});
        notation(ctx,p,["f(x) =",pow("x",3),"+ x − 1"],380,316,{size:41});
      },
      fields:[number("mid","Mitte m",step.test.x,{wrong:"Bilde das arithmetische Mittel der beiden Grenzen."}),
        number("image","f(m)",step.test.y,{wrong:"Rechne ohne Zwischenrundung. Du kannst einen Term mit der dritten Potenz eingeben."}),
        choice("half","Neuer Bereich",{left:"Von 0,6 bis m.",right:"Von m bis 0,7.",hit:"Nur der Mittelpunkt, denn eine Nullstelle liegt stets genau in der Mitte."},"right",{wrong:"Welcher der beiden Ränder hat ein anderes Vorzeichen als die Mitte?"})],
      hint:"Eine negative Mitte ersetzt hier den negativen Rand. Bei einem exakten Treffer wäre das Verfahren fertig.",
      solution:"m = 0,65 ergibt f(m) = −0,075375. Rechts bei 0,7 bleibt der Wert positiv. Die neue Breite ist 0,05. Jede weitere Halbierung mit Vorzeichenkontrolle engt die Lage weiter ein oder trifft die Nullstelle."},
    {tag:"Rückmeldung",title:"Mindestens eine oder genau eine?",widget:once,question:"Die Software soll zusätzlich die Eindeutigkeit für f prüfen. Für u < v gilt u³ < v³. Welche Begründung darf in den Bericht?",
      fields:[choice("unique","Begründung",{
        change:"Entgegengesetzte Vorzeichen beweisen grundsätzlich genau eine Nullstelle.",
        close:"Das letzte Intervall ist so klein, dass zwei Nullstellen keinen Platz hätten.",
        grow:"Für u < v ist u³ + u − 1 < v³ + v − 1. Der streng wachsende Graph kann die Höhe 0 höchstens einmal erreichen."},"grow",{wrong:"Ein Intervall positiver Breite enthält unendlich viele Stellen. Suche eine Eigenschaft, die eine Wiederholung der Höhe 0 ausschließt."})],
      hint:"Der Zwischenwertsatz sichert die Existenz. Eine Eigenschaft der Zuordnung x ↦ x³ + x − 1 sichert unabhängig davon die Eindeutigkeit.",
      solution:"Genau eine der beiden Meldungen stimmt. Stetigkeit und verschiedene Randzeichen sichern bei f mindestens eine Nullstelle, strenge Monotonie höchstens eine. Der Vorzeichenwechsel bei r führt über die Polstelle und liefert überhaupt keine Nullstelle."}
  ]
});
