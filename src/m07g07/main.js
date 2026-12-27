import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { ray } from "../../shared/math/tasks/ray.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { linear } from "../../shared/math/models/linear.js";
import { solutionRange } from "../../shared/math/models/interval.js";
import { span } from "../../shared/math/view/interval.js";
import { baseline } from "../../shared/math/view/walk.js";
import { label,dot,group,line } from "../../shared/math/view/draw.js";

function trial({formula,eq,text,min,max,probe,step,paper}){
  const u=eq.solution.bound.number();
  return reveal({paper,alt:formula+". Die Achse reicht von "+min+" bis "+max+".",
    explain:text+" Prüfe den Randwert und den benachbarten Wert durch Einsetzen.",
    paint({ctx,p,m,model}){
      label(ctx,formula,380,62,{color:p.ink,size:48,face:"Fraunces"});
      const at=baseline(ctx,p,{from:min,to:max,y:270});
      group(ctx,{opacity:m.range(0,1.3)},()=>{
        label(ctx,step,380,147,{size:35,color:p.other});
      });
      if(model.done){
        span(ctx,p,solutionRange(eq.solution),{at,y:270,min,max});
        label(ctx,"x "+eq.solution.op+" "+u,380,355,{color:p.mark,size:34});
      }else if(model.show){
        for(const [j,n] of [u,probe].entries())group(ctx,{opacity:m.stagger(j,.65,1,.6)},()=>{
          line(ctx,[[at(n),209],[at(n),270]],p.other,2,[5,6]);
          dot(ctx,at(n),209,8,p.other);
        });
      }
    }});
}
const a=linear("12-2x","≥","4"),b=linear("2-3x","<","8");
exercise({lead:"Schreibe x allein auf eine Seite. Du kannst ≤ als <= und ≥ als >= eingeben.",decoration:false,
 steps:[
  {tag:"Grenze",title:"12 − 2x ≥ 4",question:"Für welche x stimmt die Aussage? Trage die Ungleichung für alle Lösungen ein und berechne den Wert der linken Seite an der Grenze und beim nächsten ganzen Wert rechts davon.",
   widget:trial({formula:"12 − 2x ≥ 4",step:"−2x ≥ −8",eq:a,text:"Ziehe zuerst zwölf ab.",min:-2,max:8,probe:5,paper:"tide"}),
   fields:[ray("range","Lösungen",a.solution,{wrongSide:"Beim Teilen durch −2 kehrt sich das Zeichen um. Vergleiche die Werte auf beiden Seiten der Grenze."}),
     number("limit","Linke Seite an der Grenze",4,{wrong:"Am Rand gilt Gleichheit. Setze den Grenzwert in 12 − 2x ein."}),
     number("next","Linke Seite einen Schritt rechts",2,{wrong:"Erhöht sich x um eins, sinkt der linke Term um zwei."})],
   hint:"Wie verändert sich die Reihenfolge zweier Zahlen, wenn du beide am Nullpunkt spiegelst?",
   solution:"Nach Abzug von 12 gilt −2x ≥ −8. Teile durch −2 und drehe das Zeichen um. x ≤ 4. Bei 4 ergibt sich 4 ≥ 4, bei 5 nur 2. Die Grenze gehört dazu."},
  {tag:"Neu",title:"2 − 3x < 8",question:"Jetzt soll die linke Seite echt kleiner sein. Gib die Lösungsmenge wieder als Ungleichung an. Berechne zur Probe den linken Wert bei x = −1.",
   widget:trial({formula:"2 − 3x < 8",step:"−3x < 6",eq:b,text:"Der erste Schritt ist das Abziehen von zwei.",min:-6,max:4,probe:-1,paper:"night"}),
   fields:[ray("range","Lösungen",b.solution),number("test","Wert bei x = −1",5,{wrong:"−3 · (−1) ist positiv. Addiere die zwei."})],
   solution:"−3x < 6 führt auf x > −2. Bei −2 ergibt sich 8, damit ist der Rand ausgeschlossen. Bei −1 erhältst du 5 < 8."}]});
