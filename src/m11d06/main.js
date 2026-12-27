import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { trigTerm } from "../../shared/math/tasks/trig-sum.js";
import { piTerm } from "../../shared/math/tasks/pi.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { waveWindow } from "../../shared/math/view/wave.js";
import { plane } from "../../shared/math/models/plane.js";
import { curve } from "../../shared/math/view/plot.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { slopeLine } from "../../shared/math/view/rates.js";

const u=Math.PI/2;
const f=x=>4*x**3-2*x*x+Math.sin(x),g=x=>3*Math.cos(x);
exercise({decoration:false,
  lead:"Gegeben sind f(x) = 4x³ − 2x² + sin x und g(x) = 3 cos x im Bogenmaß. Schreibe Potenzen mit ^ oder Hochzahlen, für die Kreisfunktionen etwa sin(x).",
  steps:[{tag:"Terme",title:"Änderungen zusammenfügen",question:"Gib die beiden vollständigen Ableitungsterme in x ein. Verschaffe dir vor dem Ausrechnen Klarheit über die Vorzeichen.",
    paper:"linen",alt:"f besteht aus einer dritten und einer zweiten Potenz und dem Sinus. g ist der dreifache Kosinus.",
    paint({ctx,p,model}){
      for(const [j,rule] of [["f(x) = 4",pow("x",3),"− 2",pow("x",2),"+ sin x"],"g(x) = 3 cos x"].entries()){
        const color=j?p.other:p.mark,y=76+197*j;
        notation(ctx,p,rule,380,y,{size:47,width:682,ink:color});
        notation(ctx,p,j?(model.done?"g′(x) = −3 sin x":"g′(x) = ?"):(model.done?"f′(x) = 12x² − 4x + cos x":"f′(x) = ?"),380,y+66,{size:36});
      }
      line(ctx,[[36,200],[724,200]],p.grid,2);
    },
    fields:[trigTerm("f","f′(x)","12x²-4x+cos(x)",{wrong:"Multipliziere jeden Potenzfaktor mit seiner Hochzahl, senke die Hochzahl um eins und prüfe die Ableitung des Sinus."}),
      trigTerm("g","g′(x)","-3sin(x)",{wrong:"Beim Kosinus nimmt die Höhe direkt nach null ab. Prüfe das Vorzeichen vor dem Sinus."})],
    hint:"Zerlege die Summe. Die äußeren Zahlen 4, −2 und 3 sind konstante Faktoren. Schreibe für jeden Summanden einzeln auf, was sich ändert.",
    solution:"4·3x² − 2·2x + cos x ergibt f′(x) = 12x² − 4x + cos x. Für g′(x) ergibt sich 3·(−sin x) = −3 sin x."},
    {tag:"Einsetzen",title:"Zwei Stellen, vier Steigungen",question:"Setze 0 und π/2 jeweils in beide Ableitungen ein. Lass π exakt stehen, etwa als pi. Bei welchem Graphen ist die Tangente an einer der beiden Stellen waagerecht?",
      ...ledger({caption:"Steigungen im Bogenmaß",columns:["x","f′(x)","g′(x)"],rows:[
        ["0",number("f0","f′(0)",1,{wrong:"Bei 0 verschwinden beide Potenzterme. Welchen Wert hat der Kosinus dort?"}),number("g0","g′(0)",0,{wrong:"Multipliziere den Sinus von null mit −3."})],
        ["π/2",piTerm("fu","f′(π/2)","3π²-2π",{wrong:"Setze bei 12x² den ganzen Bruch in Klammern. Der quadratische Nenner ist vier. Der Kosinus fällt weg."}),
          number("gu","g′(π/2)",-3,{wrong:"Der Sinus steht an dieser Stelle auf seinem höchsten Wert. Beachte den negativen Faktor."})]
      ],visual:{paper:"tide",height:235,alt:"Einsetzen in die beiden Terme 12x² minus 4x plus cos x sowie minus 3 sin x.",
        paint({ctx,p}){
          notation(ctx,p,["f′(x) = 12",pow("x",2),"− 4x + cos x"],380,74,{size:43,width:692,ink:p.mark});
          notation(ctx,p,"g′(x) = −3 sin x",380,166,{size:43,ink:p.other});
        }}}),
      fields:[choice("flat","Waagerechte Tangente",{a:"Bei f an der Stelle 0",b:"Bei g an der Stelle 0",c:"Bei g an der Stelle π/2"},"b",{wrong:"Suche eine Null unter den Steigungswerten in deiner Tabelle."})],
      hint:"Die Wertepaare (sin x | cos x) lauten (0 | 1) und (1 | 0). Nutze sie in den Ableitungstermen.",
      solution:"Bei null haben wir f′(0) = 1 und g′(0) = 0. Bei π/2 gilt f′ = 12·π²/4 − 4·π/2 + 0 = 3π² − 2π und g′ = −3. Die Tangente an g ist bei 0 waagerecht."},
    {tag:"Deutung",title:"Unterwegs durch null",question:"Welches Verhalten zeigen beide Graphen bei x = π/2? Deute insbesondere die Nullstelle von g. Die Abbildung zeigt dort nach deiner Lösung beide Tangenten.",
      paper:"linen",alt:"Graphen von f und g, mit senkrechter Markierung bei π/2.",
      paint({ctx,p,model}){
        const grid=plane([-u/2,1.5*u],[-5,14],[68,63,618,257]);
        waveWindow(ctx,p,grid,{dx:u/2,dy:3,size:22});
        line(ctx,[grid.point(u,-5),grid.point(u,14)],p.ink,1.7,[5,6]);
        for(const [fn,s,name,x,ink] of [[f,3*Math.PI**2-2*Math.PI,"f",241,p.mark],[g,-3,"g",511,p.other]]){
          label(ctx,name+"(x)",x,30,{size:28,color:ink,face:"Fraunces"});
          curve(ctx,grid,fn,ink,{width:5.3});
          if(model.done)slopeLine(ctx,p,grid,[u,fn(u)],s,{ink,dash:[11,6],width:3.1});
          dot(ctx,...grid.point(u,fn(u)),7,p.glow,p.ink,2.1);
        }
      },
      fields:[choice("why","Situation bei π/2",{same:"Beide Tangenten steigen, weil π/2 positiv ist.",pass:"f steigt und g fällt durch die Nulllinie. Die Tangente an g hat die Steigung −3.",hold:"f steigt und g hat hier eine waagerechte Tangente, weil g hier null ist."},"pass",{wrong:"g(π/2) gibt die Höhe an. Welche deiner beiden anderen Zahlen ist für die Richtung zuständig?"})],
      hint:"Fasse 3π² − 2π als Produkt π·(3π − 2) auf. Beide Faktoren sind positiv.",
      solution:"f hat die positive Steigung π(3π − 2). Der Graph von g durchläuft die Höhe null mit negativer Steigung −3. Die waagerechte Tangente von g liegt bei x = 0 auf der Höhe 3."}
  ]});
