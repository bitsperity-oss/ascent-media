import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { counterexample } from "../../shared/math/tasks/counterexample.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { fraction } from "../../shared/math/view/algebra.js";
import { label,box,line,dot } from "../../shared/math/view/draw.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { hyperbola } from "../../shared/math/view/reciprocal.js";
import { plane } from "../../shared/math/models/plane.js";

const trial=counterexample({actual:x=>x.n?x.add(3).div(x):undefined,claim:()=>3,
  inputLabel:"Dein x",outputLabel:"Tatsächlicher Wert des Bruchs",
  outside:"Null war ausgeschlossen. Ein Gegenbeispiel muss die Voraussetzungen erfüllen.",
  agree:"Hier hat der Bruch tatsächlich den Wert 3. Merke dir diese Zahl und suche zum Widerlegen eine andere.",
  wrong:"Addiere zuerst 3 zu deiner Zahl. Teile danach die ganze Summe durch deine Zahl. Brüche sind erlaubt."});
const g=plane([-4,6],[-4,6],[59,42,405,317]),f=reciprocal(3,0,1);
exercise({decoration:false,lead:"Ben behauptet, er könne bei (x + 3)/x die beiden x wegkürzen. Also müsse für jedes x ≠ 0 genau 3 herauskommen.",
  steps:[
    {tag:"Widerlegen",title:"Ein einziger Gegenfall genügt",
      question:"Wähle eine erlaubte Zahl, für die Ben unrecht hat. Berechne den Wert des Bruchs bei deiner Zahl exakt. Erkläre den Fehler.",
      paper:"linen",alt:"Im Zähler steht die Summe x + 3, im Nenner steht x. Behaupteter Wert 3.",
      paint({ctx,p,model}){
        fraction(ctx,"x + 3","x",248,116,p,43);
        label(ctx,"?   3",479,115,{size:47,color:p.mark});
        const w=trial.read(model.values);
        box(ctx,78,228,604,119,p.soft,14);
        if(!w||!w.allowed){
          label(ctx,w?"0 ist ausgeschlossen":"x ≠ 0",380,287,{size:36,color:p.ink});return;
        }
        const num=String(w.x).replace("-","−");
        label(ctx,"x = "+num,225,288,{size:31,color:p.ink,max:247});
        const show=model.done||model.last?.pending===1;
        const text=show?String(w.image)+(w.different?" ≠ 3":" = 3"):"Wert gesucht";
        label(ctx,text,517,288,{size:32,color:p.other,max:252});
      },
      fields:[...trial.fields,choice("why","Wo liegt der Fehler?",{all:"Kürzen ist bei Unbekannten immer verboten.",part:"Oben ist x nur ein Summand. Der ganze Zähler muss durch x geteilt werden.",ok:"Man muss zuerst die 3 mit x kürzen."},"part",
        {wrong:"Bei 3x/x könnte man für x ≠ 0 den ganzen Faktor x kürzen. Welche Rechenart verbindet hier x und 3?"})],
      hint:"Die Zahl 1 ist erlaubt. Berechne den Bruch bei dieser Eingabe und vergleiche mit 3.",
      solution:"Zum Beispiel ergibt x = 1 den Wert (1 + 3)/1 = 4. Das genügt gegen die Behauptung „für jedes x“. Das x ist im Zähler ein Summand. Die Division betrifft beide Summanden."},
    {tag:"Ausnahme",title:"Wann passt die Drei trotzdem?",
      question:"Für welches x ≠ 0 gilt (x + 3)/x = 3? Löse die Gleichung. Gib anschließend den Zähler für diese Eingabe und die Zahl der Schnittpunkte mit y = 3 an.",
      widget:reveal({paper:"tide",alt:"Gesucht ist der Schnittpunkt des Graphen y = (x + 3)/x mit der Geraden y = 3.",
        explain:"Die Hyperbel y = 1 + 3/x trifft die Gerade der Höhe 3 bei x gleich eineinhalb.",
        paint({ctx,p,m,model}){
          coordinateWindow(ctx,p,g);
          line(ctx,[g.point(-4,3),g.point(6,3)],p.mark,4,[10,7]);
          hyperbola(ctx,p,g,f,{left:m.range(0,2.4),right:m.range(0,2.4)});
          if(model.show&&m.t>=2.4)dot(ctx,...g.point(1.5,3),9,p.glow,p.ink,3);
          label(ctx,"y = 3",618,108,{size:34,color:p.mark});
          fraction(ctx,"x + 3","x",618,218,p,34);
          label(ctx,model.show?"= 1 + 3/x":"x ≠ 0",618,313,{size:31,color:p.other});
        }}),
      fields:[number("special","Einzige Eingabe","3/2",{wrong:"Multipliziere beide Seiten mit x. Es entsteht x + 3 = 3x."}),
        number("top","Zähler in der Probe","9/2",{wrong:"Bilde x + 3 mit deinem Lösungswert."}),
        number("hits","Schnittpunkte",1,{wrong:"Nach dem Multiplizieren mit x entsteht eine lineare Gleichung. Wie viele verschiedene Lösungen besitzt sie?"})],
      hint:"Bringe alle x auf die rechte Seite. Du erhältst 3 = 2x. Überprüfe den Wert am ursprünglichen Bruch.",
      solution:"x + 3 = 3x liefert 3 = 2x, also x = 3/2. Der Zähler ist 9/2. Der Quotient (9/2)/(3/2) ergibt 3. Es gibt genau einen Schnittpunkt (1,5 | 3)."}],
  ending:"Das Aufteilen ist erlaubt. Für x ≠ 0 gilt (x + 3)/x = x/x + 3/x = 1 + 3/x. Die Drei ist ein besonderer Wert dieser Funktion."});
