import { exercise } from "../../shared/math/tasks/exercise.js";
import { excluded } from "../../shared/math/tasks/excluded.js";
import { solutionSet } from "../../shared/math/tasks/sets.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { notation,frac,pow } from "../../shared/math/view/notation.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { plane } from "../../shared/math/models/plane.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { hyperbola } from "../../shared/math/view/reciprocal.js";
import { curve,numberLine } from "../../shared/math/view/plot.js";
import { coordinateWindow,straight } from "../../shared/math/view/system.js";

const A=[frac(6,"x − 2"),"=","x − 1"],B=[frac(8,pow("x",2)),"=",2];
const picture=(second=false)=>reveal({paper:second?"meadow":"tide",
  alt:second?"8 durch x² ist gleich 2.":"6 durch (x − 2) ist gleich x − 1.",
  explain:second?"Der Graph von 8/x² trifft y = 2 bei −2 und 2.":"Die beiden Graphen treffen sich in (−1 | −2) und (4 | 3).",
  paint({ctx,p,m,model}){
    if(!model.show){notation(ctx,p,second?B:A,380,195,{size:74});return;}
    const g=second?plane([-4,4],[-1,8],[66,51,611,292]):plane([-3,6],[-6,6],[66,51,611,292]);
    coordinateWindow(ctx,p,g,{dy:2});
    const k=m.range(.1,2.1);
    if(second){
      for(const sign of [-1,1])curve(ctx,g,x=>8/(x*x),p.other,{width:5,start:sign===1?1:-4,end:sign===1?4:-1});
    }else hyperbola(ctx,p,g,reciprocal(6,2));
    straight(ctx,g,second?[0,1,2]:[1,-1,1],p.mark,{progress:k,dash:[14,8]});
    for(const x of second?[-2,2]:[-1,4]){
      const q=g.point(x,second?2:x-1);
      const t=m.range(2.1,3.2);
      if(t>0){line(ctx,[q,g.point(x,0)],p.ink,2,[7,6]);dot(ctx,...q,9*t,p.glow,p.ink,3);}
    }
  }});
exercise({decoration:false,lead:"Wir rechnen in den reellen Zahlen. Gib jede Lösungsmenge vollständig an. Trenne die Werte mit einem Strichpunkt, etwa {1; 6}.",
 steps:[{tag:"Gültigkeit",title:"Wo ist die Rechnung gesperrt?",question:"Gib pro Gleichung alle ausgeschlossenen Zahlen an. Warum ist danach die Multiplikation mit dem jeweiligen Nenner umkehrbar?",
  paper:"linen",alt:"A ist 6/(x − 2) = x − 1. B ist 8/x² = 2.",
  paint({ctx,p,model}){
    for(const [i,t] of [A,B].entries()){
      const y=77+i*192;
      label(ctx,i?"B":"A",86,y,{size:35,color:p.other});
      notation(ctx,p,t,380,y,{size:46});
      const u=numberLine(ctx,-3,5,111,y+57,545,p,{size:22});
      if(model.done)dot(ctx,u(i?0:2),y+57,9,p.paper,p.mark,4);
    }
  },
  fields:[excluded("a","A · ausgeschlossen",[2],{wrong:"Setze den Nenner x − 2 gleich null, nicht die rechte Seite."}),
    excluded("b","B · ausgeschlossen",[0],{wrong:"Nur eine reelle Zahl hat das Quadrat null."}),
    choice("why","Rückweg",{pos:"Beide Nenner sind dann immer positiv.",nz:"Durch jeden verbleibenden Nenner darf ich teilen.",one:"Beide Nenner sind dann 1."},"nz",{wrong:"Auch durch einen negativen Wert kann man teilen. Welche Zahl schließt das Teilen aus?"})],
  hint:"x − 2 = 0 und x² = 0 sind die beiden Sperren. Prüfe jede nur für ihre eigene Gleichung.",
  solution:"Für A ist 2 ausgeschlossen, für B die 0. Bei allen übrigen x ist die Multiplikation mit dem eigenen Nenner durch Division rückgängig zu machen."},
 {tag:"Linearer Nenner",title:"A · Welches Produkt entsteht?",question:"Löse 6/(x − 2) = x − 1. Bringe alles in die Form x² + bx + c = 0. Prüfe für die kleinere Lösung den Funktionswert beider Seiten.",
  widget:picture(),fields:[number("b","b",-3,{wrong:"Multipliziere (x − 2)(x − 1) aus und fasse die beiden gemischten Terme zusammen."}),
    number("c","c",-4,{wrong:"Aus dem Produkt kommt +2. Ziehe 6 ab."}),
    solutionSet("x","Lösungsmenge A",[-1,4],{domain:"R",wrong:"Suche zwei Zahlen mit Summe 3 und Produkt −4. Auch negative Nenner sind erlaubt."}),
    number("y","Gemeinsamer Wert für das kleinere x",-2,{wrong:"Der Funktionswert ist x − 1. Setze das kleinere x ein."})],
  hint:"Nach der Multiplikation gilt 6 = (x − 2)(x − 1). Setze beide Kandidaten zur Probe in die Ausgangsgleichung ein.",
  solution:"x² − 3x − 4 = (x + 1)(x − 4) = 0. Beide Stellen sind erlaubt. Für −1 ergeben beide Seiten −2, für 4 ergeben sie 3. L = {−1; 4}."},
 {tag:"Quadratischer Nenner",title:"B · Ein anderer Ausschluss",question:"Löse 8/x² = 2. Welche Zahl muss x² sein? Entscheide dann erneut, welche Lösungen hier erlaubt sind.",
  widget:picture(true),fields:[number("square","x²",4,{wrong:"Nach Multiplikation mit x² gilt 8 = 2x²."}),
    solutionSet("x","Lösungsmenge B",[-2,2],{domain:"R",wrong:"Für B ist nur null gesperrt. Welche Gegenzahlen haben dasselbe Quadrat?"}),
    choice("reason","Gehört die 2 zur Lösung?",{no:"Nein, in A wurde sie ausgeschlossen.",yes:"Ja, der Nenner in B wird 4."},"yes",{wrong:"Die erste Gleichung hat einen anderen Nenner. Prüfe die zweite direkt."})],
  hint:"x² = 4 hat zwei Lösungen. Beachte den Unterschied zwischen der Zahl √4 und allen x mit x² = 4.",
  solution:"8 = 2x² ergibt x² = 4. Für x = −2 und x = 2 wird der Nenner 4. Beide Male gilt 8/4 = 2. Damit ist L = {−2; 2}."}]});
