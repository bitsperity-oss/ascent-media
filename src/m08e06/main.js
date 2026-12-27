import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { excluded } from "../../shared/math/tasks/excluded.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow,straight } from "../../shared/math/view/system.js";
import { dot,label,line } from "../../shared/math/view/draw.js";
import { slat } from "../../shared/math/material/slat.js";

const g=plane([-3,5],[-2,6],[59,43,370,310]);
shortTest({decoration:false,lead:"Eine Mitschülerin ersetzt (x² − 1)/(x − 1) durch x + 1 und lässt alle reellen Zahlen zu.",
  steps:[{title:"Welche Einschränkung fehlt?",
    question:"Welche Eingabe war ursprünglich verboten? Gib den gemeinsamen Faktor in der Form x − … an. Welche Höhe hätte der fehlende Punkt bei der neuen Regel?",
    widget:reveal({paper:"linen",alt:"Im Zähler steht x² − 1 und im Nenner x − 1. Im Vorschlag steht x + 1.",
      explain:"Die Stelle x = 1 ist am Punkt (1 | 2) durch einen offenen Ring markiert.",
      paint({ctx,p,m,model}){
        if(!model.show){
          slat(ctx,244,105,"x² − 1",{w:282,h:94,size:48,pin:true});
          line(ctx,[[86,193],[408,193]],p.ink,5);
          slat(ctx,244,272,"x − 1",{w:282,h:94,size:48,pin:true});
          label(ctx,"?",467,192,{color:p.mark,size:57});
          label(ctx,"x + 1",613,192,{color:p.ink,size:46,face:"Fraunces"});
          return;
        }
        coordinateWindow(ctx,p,g);
        straight(ctx,g,[1,-1,-1],p.other,{progress:m.range(.1,2.2)});
        dot(ctx,...g.point(1,2),10,p.paper,p.other,3.8);
        label(ctx,"(x − 1)(x + 1)",612,144,{color:p.ink,size:31});
        line(ctx,[[490,178],[733,178]],p.ink,2.8);
        label(ctx,"x − 1",612,212,{color:p.mark,size:31});
        label(ctx,"x ≠ 1",612,304,{color:p.mark,size:32});
      }}),
    fields:[excluded("forbid","Ausgeschlossene Zahl",[1],{wrong:"Prüfe, wann x − 1 zu null wird."}),
      term("factor","Gekürzter Faktor","x","x-1",{wrong:"Nutze x² − 1 = (x − 1)(x + 1). Welcher Faktor steht auch unten?"}),
      number("height","Höhe der Ergänzung",2,{wrong:"Setze die verbotene Zahl nur in die neue Regel x + 1 ein."}),
      choice("claim","Gilt die Ersetzung auf ganz ℝ?",{yes:"Ja, die Faktoren sind gleich.",no:"Nein. Die neue Regel ergänzt bei unbeschränkter Eingabe einen Punkt.",opposite:"Nein. Auch bei x = −1 müsste eine Lücke bleiben."},"no",{wrong:"Bei −1 ist der Nenner −2. Die Einschränkung ergibt sich nur aus dem Nenner."})],
    hint:"Welche Zahl durfte ursprünglich nie eingesetzt werden? Das Kürzen teilt durch den gemeinsamen Faktor und verlangt, dass er nicht null ist.",
    solution:"Der Zähler zerfällt in (x − 1)(x + 1). Für x ≠ 1 dürfen wir durch x − 1 teilen. Der Bruch stimmt dort mit x + 1 überein. Bei x = 1 ist er undefiniert, die neue Regel liefert dagegen 2."}],
  ending:"Mit der Bedingung x ≠ 1 ist die Ersetzung gültig. Ohne diese Bedingung käme der Punkt (1 | 2) hinzu."}, {title:"Ein Loch links vom Ursprung",
  question:"Vergleiche (x² − 9)/(x + 3) mit der gekürzten Regel. Welche Eingabe muss ausgeschlossen bleiben? Gib den vereinfachten Term und die fehlende Höhe im Graphen an.",
  fields:[number("hole","Ausgeschlossene Stelle",-3,{wrong:"Löse x + 3 = 0. Die Stelle bleibt auch nach dem Kürzen ausgeschlossen."}),
    term("reduced","Gekürzter Term","x","x-3",{wrong:"Faktorisiere x² − 9 als Differenz zweier Quadrate. Welcher Faktor bleibt nach dem Kürzen?"}),
    number("height","Höhe der Lücke",-6,{wrong:"Setze die ausgeschlossene Stelle nur in die vereinfachte Regel ein. Sie gibt die Höhe der Lücke an."})],
  hint:"x² − 9 ist (x + 3)(x − 3). Die ursprüngliche Regel verlangt einen Nenner ungleich null.",
  solution:"Für x ≠ −3 bleibt x − 3 übrig. Die ungekürzte Funktion hat bei (−3 | −6) eine Lücke, denn der ursprüngliche Nenner ist dort null."});
