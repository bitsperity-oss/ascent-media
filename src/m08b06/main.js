import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { label,box,line } from "../../shared/math/view/draw.js";
import { arraySquare } from "../../shared/math/scenes/square.js";

function near(n,b,tag){
  const k=n-b,value=k*k;
  const u=280/n;
  return {tag,title:k+"² aus "+n+"²",
    question:"Beginne mit "+n+"². Entferne oben und rechts je einen Streifen der Breite "+b+". Rechne im Kopf. Wie viel ziehst du zunächst insgesamt ab, was addierst du zurück und was bleibt?",
    paper:"meadow",alt:"Links ist die gesamte Fläche zu sehen. Rechts ein vergrößerter Ausschnitt der oberen rechten Ecke.",
    paint({ctx,p,model}){
      arraySquare(ctx,p,k,b,{x:46,y:63,unit:u});
      label(ctx,n,186,35,{size:31,color:p.ink});
      const w=5*u;
      box(ctx,326-w,63,w,w,null,1,p.mark);
      for(const [from,to] of [[[326,63],[437,69]],[[326,63+w],[437,322]]])
        line(ctx,[from,to],p.mark,1.8,[7,5]);
      arraySquare(ctx,p,5-b,b,{x:437,y:69,unit:50.6,grid:1});
      box(ctx,437,69,253,253,null,0,p.mark);
      label(ctx,"5 × 5 im Detail",563,39,{size:24,color:p.mark});
      if(model.done)label(ctx,n*n+" − "+2*n*b+" + "+b*b+" = "+value,380,372,{size:32,color:p.ink,face:"Fraunces"});
    },
    fields:[number("remove","Beide vollen Streifen",2*n*b,{wrong:"Rechne zweimal Länge mal Breite."}),
      number("add","Korrektur",b*b,{wrong:"Die Eckfläche hat dieselbe Länge und Breite. Zähle die Kästchen rechts oben."}),
      number("result",k+"²",value,{wrong:"Gehe vom vollen Quadrat aus. Ziehe beide Streifen ab und ergänze die Ecke einmal."})],
    hint:"Welche Ecke wurde zweimal abgezogen? Jede ihrer Seiten misst "+b+" Längeneinheiten.",
    solution:"("+n+" − "+b+")² = "+n+"² − 2 · "+n+" · "+b+" + "+b+"² = "+n*n+" − "+2*n*b+" + "+b*b+" = "+value+"."};
}
exercise({decoration:false,lead:"Das Bild vergrößert die letzten fünf Zeilen und Spalten des Quadrats.",
 steps:[near(50,1,"Erster Versuch"),near(30,2,"Neuer Rand")],
 ending:"Die Korrektur wächst mit dem Quadrat der Breite. Ein doppelt breiter Streifen macht die gemeinsame Ecke viermal so groß."});
