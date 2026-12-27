import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice,number,term } from "../../shared/math/tasks/answer.js";
import { elementaryTerm } from "../../shared/math/tasks/elementary.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { plane } from "../../shared/math/models/plane.js";
import { exponential } from "../../shared/math/models/exp.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { dot } from "../../shared/math/view/draw.js";

function look(a,explain){
  const f=exponential(a,Math.E);
  const g=plane([-3,2],a>0?[-1,4]:[-5,1],[93,49,537,297],true);
  return reveal({paper:a>0?"meadow":"tide",alt:"Im Koordinatensystem ist der Startpunkt (0 | "+a+") markiert.",explain,
    paint({ctx,p,m,model}){
      coordinateWindow(ctx,p,g,{size:20});
      if(model.show){
        slopeLine(ctx,p,g,[0,a],a,{progress:m.range(0,1.3),dash:[7,7]});
        const r=m.range(.8,3);
        expGraph(ctx,p,g,f,{from:-3*r,to:2*r,ink:p.other});
      }
      dot(ctx,...g.point(0,a),9,p.glow,p.ink,2.7);
    }});
}
shortTest({decoration:false,lead:"Eine Funktion f auf ℝ erfüllt f(0) = 1 und an jeder Stelle f′(x) = f(x).",
  steps:[{title:"Eine Kurve und ihre Gerade",question:"Gib die Steigung bei null, die Tangente dort und einen passenden Funktionsterm an. Benutze ^ für Potenzen. Warum erfüllt die Gerade allein die Aufgabe nicht?",
    widget:look(1,"Die Gerade y = 1 + x liegt bei null an der Kurve e hoch x an. Links und rechts trennen sich die Graphen."),
    fields:[number("m","f′(0)",1,{wrong:"Setze x = 0 direkt in die angegebene Gleichung ein."}),
      term("line","Tangente T(x)","x","1+x",{wrong:"Der Achsenabschnitt ist die Starthöhe. Addiere Steigung mal x."}),
      elementaryTerm("f","f(x)","e^x",{placeholder:"Funktion von x",wrong:"Welche Exponentialfunktion zur Basis b hat Startsteigung eins und behält beim Ableiten ihren Term?"}),
      choice("test","Prüfe T bei x = 1",{pass:"Die Tangente hat überall ihre Höhe als Steigung.",different:"T(1) = 2, aber T′(1) = 1.",zero:"T(1) = 0, denn ihre Steigung ist konstant."},"different",{wrong:"Setze 1 getrennt in den Geradenterm und seine Ableitung ein."})],
    hint:"Eine Exponentialfunktion mit Basis b hat bei null den Wert eins. Welche dieser Basen hat zusätzlich den Ableitungsfaktor eins?",
    solution:"f′(0) = 1. Die Tangente T(x) = 1 + x schafft T′(x) = T(x) nur bei null. f(x) = eˣ erfüllt e⁰ = 1 und (eˣ)′ = eˣ auf ganz ℝ. Mit der Quotientenregel aus 12B lässt sich auch die Eindeutigkeit zeigen. Für jede Lösung ist (f/eˣ)′ überall null, also ist der Quotient konstant. Bei null ist er eins."}]},
  {title:"Eine Kurve unter der Achse",question:"Auf ganz ℝ soll g′(x) = g(x) gelten, jetzt mit g(0) = −2. Gib einen passenden Term, die Steigung bei null und die Richtung deiner Kurve an. Nutze ^ für Potenzen.",
    widget:look(-2,"Die Kurve verläuft unterhalb der Achse und fällt. Am Startpunkt ist die Tangente ebenfalls fallend."),
    fields:[elementaryTerm("g","g(x)","-2e^x",{placeholder:"Funktion von x",wrong:"Ein konstanter Faktor vor der natürlichen Exponentialfunktion bleibt beim Ableiten stehen. Wähle ihn passend zum Anfangswert."}),
      number("s","g′(0)",-2,{wrong:"Die Gleichung gilt auch am Startpunkt. Achte auf das Vorzeichen."}),
      choice("dir","Monotonie",{fall:"Die Funktion fällt streng, denn ihr Wert und damit ihre Ableitung sind überall negativ.",rise:"Jede Kurve mit einer e-Potenz steigt streng.",stop:"Bei null wird die Tangente waagerecht."},"fall",{wrong:"Das Vorzeichen vor der stets positiven Potenz entscheidet über das Vorzeichen von g′."})],
    hint:"Multipliziere sowohl die Funktion als auch ihre Ableitung mit demselben konstanten Faktor.",
    solution:"g(x) = −2eˣ liefert g(0) = −2 und g′(x) = −2eˣ = g(x). Die Steigung bei null ist −2. Da eˣ überall positiv ist, ist g′ überall negativ. Der Graph fällt streng."});
