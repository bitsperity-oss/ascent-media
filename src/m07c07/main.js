import { exercise } from "../../shared/math/tasks/exercise.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { baseline,walk,signed } from "../../shared/math/view/walk.js";
import { label,dot,line } from "../../shared/math/view/draw.js";

function pair(ctx,p,a,b,show) {
  const at=baseline(ctx,p,{from:-6,to:6,y:200});
  if(show){
    walk(ctx,p,at,{a:0,b:a,y:200,lane:109,text:"|a| = "+Math.abs(a),color:p.mark});
    walk(ctx,p,at,{a:0,b,y:200,lane:306,text:"|b| = "+Math.abs(b),color:p.other});
  }else{
    line(ctx,[[at(a),133],[at(a),200]],p.mark,3);
    line(ctx,[[at(b),252],[at(b),307]],p.other,3);
    dot(ctx,at(a),200,12,null,p.mark,3);
    dot(ctx,at(b),200,7,p.other);
    label(ctx,"a",at(a),109,{color:p.mark,size:43,face:"Fraunces"});
    label(ctx,"b",at(b),330,{color:p.other,size:43,face:"Fraunces"});
  }
}
const controls=adjust({controls:[
  {key:"a",label:"Zahl a",min:-6,max:6,start:4,format:signed},
  {key:"b",label:"Zahl b",min:-6,max:6,start:2,format:signed}],
  alt:"Zahlengerade von minus sechs bis plus sechs.",
  describe:({a,b})=>"a liegt bei "+signed(a)+", b bei "+signed(b)+".",
  paint:({ctx,p,model})=>pair(ctx,p,model.positions.a,model.positions.b,model.done||model.assisted),
  paper:"meadow"});
exercise({decoration:false,lead:"Behauptung · Hat a den größeren Betrag, dann ist a größer als b.",
 steps:[{title:"Finde ein Gegenpaar",tag:"Ausprobieren",question:"Stelle a und b so ein, dass die Voraussetzung |a| > |b| erfüllt ist, aber die Behauptung scheitert. Gib auch an, um wie viele Schritte a weiter von null entfernt ist.",
   widget:controls,validate:({a=4,b=2})=>{
     if(Math.abs(a)<=Math.abs(b))return "Die Voraussetzung fehlt. Die Strecke von null zu a muss länger sein als die Strecke von null zu b.";
     if(a>b)return "Hier stimmt die Folgerung a > b. Auf welcher Seite der Null könnte a weit weg und dennoch die kleinere Zahl sein?";
   },
   fields:[number("difference","Unterschied der Beträge",0,{check:(s,v)=>{
     const n=Math.abs(v.a??4)-Math.abs(v.b??2);
     return polynomial(s)[0].equals(n)||"Vergleiche die beiden Entfernungen zur Null. Gesucht ist |a| − |b|.";
   }})],
   hint:"Gib a ein negatives Vorzeichen und einen langen Weg zur Null. Setze b näher an die Null.",
   solution:"Beispielsweise haben −5 und 2 die Beträge 5 und 2. Die erste Strecke ist um drei länger. Trotzdem steht −5 links von 2, also ist −5 kleiner. Ein solches Paar widerlegt die Aussage."},
  {title:"Wann passt die Regel?",tag:"Eingrenzen",question:"−4 und +4 haben denselben Abstand zu null. Welche Information geht beim Betrag verloren?",
   paint:({ctx,p})=>pair(ctx,p,-4,4,true),paper:"tide",alt:"Minus vier und plus vier sind jeweils vier Schritte von null entfernt, auf verschiedenen Seiten.",
   fields:[choice("side","Beim Betrag verliert man …",{size:"die Entfernung zur Null.",sign:"die Seite, auf der eine von null verschiedene Zahl liegt."},"sign",{wrong:"Du kannst am Betrag ablesen, wie viele Schritte es zur Null sind."}),
     choice("domain","Wann folgt aus |a| > |b| sicher a > b?",{negative:"Beide Zahlen sind negativ.",positive:"Beide Zahlen sind größer oder gleich null.",any:"Die Zahlen haben verschiedene Vorzeichen."},"positive",{wrong:"Prüfe −5 und −2 sowie −5 und 2. Wo liegt jeweils die größere Zahl?"})],
   hint:"Nichtnegative Zahlen sind gleich ihrem Betrag.",
   solution:"Rechts von null und bei null bleiben die Zahlen beim Bilden des Betrags gleich. Für a und b ab null bedeutet |a| > |b| daher genau a > b."}],
 ending:"Auf der negativen Seite kehrt sich die Ordnung um. Je weiter links, desto größer ist der Betrag und desto kleiner ist die Zahl."});
