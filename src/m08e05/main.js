import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { excluded } from "../../shared/math/tasks/excluded.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { fraction } from "../../shared/math/view/algebra.js";
import { label,box,line } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { hyperbola } from "../../shared/math/view/reciprocal.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { plane } from "../../shared/math/models/plane.js";
function sum(ctx,p,y){
  fraction(ctx,"3","x",270,y,p,39);
  label(ctx,"+",380,y,{size:36,color:p.ink});
  fraction(ctx,"2","x",490,y,p,39);
}
function ratio(ctx,p,y){
  fraction(ctx,"12","x − 1",297,y,p,37);
  label(ctx,"=  4",463,y,{color:p.ink,size:40});
}
const g=plane([-3,9],[-8,12],[65,44,599,308]);
const f=reciprocal(12,1);
exercise({decoration:false,lead:"Wir rechnen mit reellen Zahlen. Vor jedem Umformen prüfen wir, für welche Eingaben ein Nenner null würde.",
  steps:[
    {tag:"Sperrwerte",title:"Welche Eingaben sind ausgeschlossen?",
      question:"Gib für jede Aufgabe zuerst die verbotene Zahl an. Die beiden Aufgaben haben verschiedene Nenner.",
      paper:"linen",alt:"A ist die Summe 3/x + 2/x. B ist die Gleichung 12/(x − 1) = 4.",
      paint({ctx,p}){
        sum(ctx,p,106);ratio(ctx,p,293);
        for(const [i,t] of ["A","B"].entries())label(ctx,t,104,106+187*i,{size:42,color:p.mark});
        line(ctx,[[65,201],[695,201]],p.grid,2);
      },
      fields:[excluded("a","A · verbotene Zahl",[0],{wrong:"Beide Brüche in A haben denselben Nenner x."}),
        excluded("b","B · verbotene Zahl",[1],{wrong:"Wann ist die Differenz x − 1 gleich null?"})],
      hint:"Die Zahl oben darf null werden. Entscheidend ist immer die Zahl unter dem Bruchstrich.",
      solution:"Bei A ist der Nenner x, also gilt x ≠ 0. Bei B ist der Nenner x − 1. Hier ist x = 1 verboten."},
    {tag:"Addition",title:"Gleiche Nenner",
      question:"Schreibe 3/x + 2/x als einen Bruch mit unverändertem Nenner. Welchen Wert hat die Summe bei x = −5?",
      paper:"meadow",alt:"Drei durch x plus zwei durch x. Für diese Aufgabe ist x ungleich null.",
      paint({ctx,p,model}){
        sum(ctx,p,116);
        box(ctx,66,214,628,134,p.soft,17);
        label(ctx,"x ≠ 0",226,278,{size:31,color:p.ink});
        fraction(ctx,model.assisted||model.done?"3 + 2":"?",model.assisted||model.done?"x":"?",496,280,p,37);
      },
      fields:[number("top","Zähler",5,{wrong:"Fasse drei und zwei Vielfache von 1/x zusammen."}),
        term("bottom","Nenner","x","x",{wrong:"Die Teile sind schon gleichartig. Ihr Nenner bleibt unverändert."}),
        number("test","Probe bei −5",-1,{wrong:"Setze bei beiden Brüchen die negative Zahl als Nenner ein."})],
      hint:"Die Summe lässt sich auch als 3 · (1/x) + 2 · (1/x) lesen. Klammere den gemeinsamen Faktor aus.",
      solution:"3/x + 2/x ergibt (3 + 2)/x = 5/x. Bei x = −5 sind das −3/5 und −2/5, zusammen −1."},
    {tag:"Gleichung",title:"Ein zulässiger Faktor",
      question:"Löse 12/(x − 1) = 4 mit x ≠ 1. Wähle die richtige Zeile direkt nach dem Multiplizieren beider Seiten mit x − 1. Gib die Lösung und den Nenner bei der Probe an.",
      widget:reveal({paper:"tide",alt:"Die Gleichung 12 geteilt durch die Differenz aus x und 1 ist gleich 4. Die Zeichnung folgt auf deinen Versuch.",
        explain:"Der rechte Hyperbelast trifft die waagerechte Linie der Höhe 4 an der Stelle 4.",
        paint({ctx,p,m,model}){
          if(!model.show){ratio(ctx,p,165);label(ctx,"x ≠ 1",380,310,{color:p.mark,size:33});return;}
          coordinateWindow(ctx,p,g,{dy:4,dx:1});
          hyperbola(ctx,p,g,f,{left:m.range(0,2.4),right:m.range(0,2.4)});
          line(ctx,[g.point(-3,4),g.point(9,4)],p.mark,4,[10,7]);
        }}),
      fields:[choice("line","Nächste Zeile",{loss:"12 = 4x − 1",full:"12 = 4(x − 1)",divide:"12(x − 1) = 4"},"full",{wrong:"Rechts muss die 4 mit dem ganzen Nenner multipliziert werden."}),
        solutionSet("x","Lösungsmenge",[4],{domain:"R",wrong:"Teile 12 durch 4. Welche Differenz x − 1 brauchst du?"}),
        number("den","Nenner in der Probe",3,{wrong:"Setze die Lösung in x − 1 ein."})],
      hint:"Die ausgeschlossene Zahl ist bereits notiert. Für alle übrigen x ist die Multiplikation mit x − 1 umkehrbar.",
      solution:"12 = 4(x − 1) bedeutet x − 1 = 3 und damit x = 4. Der Wert ist erlaubt. Die Probe 12/(4 − 1) = 12/3 = 4 stimmt."},
    {tag:"Kontrolle",title:"Wenn die Rechnung auf die Lücke führt",
      question:"Bei x/(x − 1) = 1/(x − 1) ist wieder x = 1 verboten. Welche Zahl kommt nach dem Beseitigen der Nenner heraus? Gib die endgültige Lösungsmenge an. Du kannst auch „leer“ schreiben.",
      fields:[number("raw","Rechnerischer Kandidat",1),solutionSet("final","Lösungsmenge",[],{domain:"R",wrong:"Der einzige rechnerische Kandidat gehört nicht zum Definitionsbereich."})],
      hint:"Für x ≠ 1 darfst du beide Seiten mit x − 1 multiplizieren. Vergleiche die entstehende Zahl mit dem Sperrwert.",
      solution:"Die Zähler müssten gleich sein. Das führt auf x = 1. Für diesen Wert sind aber beide Nenner null. Die Lösungsmenge ist leer."}],
  ending:"Das Multiplizieren war nur für erlaubte Eingaben umkehrbar. Der Blick auf den ursprünglichen Nenner entscheidet über die Lösungsmenge."});
