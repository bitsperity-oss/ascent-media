import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { elementaryTerm } from "../../shared/math/tasks/elementary.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { plane } from "../../shared/math/models/plane.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { slopeLine } from "../../shared/math/view/rates.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { arrow,label,dot,line } from "../../shared/math/view/draw.js";

function look(a,b,spot,explain){
  const g=plane([-.5,2.5],[-1,2],[49,47,322,290],true);
  const v=x=>Math.exp(-b*x),f=x=>(x+a)*v(x);
  const add=v(spot),subtract=-b*f(spot),unit=111/Math.max(add,-subtract);
  return reveal({paper:"tide",duration:3.2,alt:"Der Graph mit einer Marke an der gefragten Stelle. Die beiden Beiträge zur Steigung bleiben bis zur Rechnung abgedeckt.",
    explain,paint({ctx,p,m,model}){
      coordinateWindow(ctx,p,g,{dx:.5,dy:.5,size:19});
      curve(ctx,g,f,p.other,{width:4});
      if(model.show)slopeLine(ctx,p,g,[spot,f(spot)],add+subtract,{progress:m.range(1.7,3),width:3.5,dash:[7,6]});
      dot(ctx,...g.point(spot,f(spot)),8,p.glow,p.ink,2.6);
      for(const [j,z] of [add,subtract].entries()){
        const y=114+j*160,ink=j?p.other:p.mark;
        line(ctx,[[573,y-24],[573,y+21]],p.ink,2.1,[7,6]);
        label(ctx,j?"u · v′":"u′ · v",573,y-63,{size:31,color:ink});
        if(model.show)arrow(ctx,[573,y],[573+z*unit*m.range(j,j+1.1),y],ink,7,17);
        label(ctx,model.show?"≈ "+decimal(z,4):"?",573,y+45,{size:25,color:p.ink});
      }
    }});
}
shortTest({decoration:false,lead:"f(x) = x · e^(−x) auf ℝ. Betrachte die Stelle x = 1. Schreibe Potenzen mit ^ und setze Exponenten in Klammern.",
  steps:[{title:"Steigung bei eins",question:"Gib f′(x) und die momentane Rate bei 1 an. Wie tragen die Faktoren u(x) = x und v(x) = e^(−x) zum Ergebnis bei?",
    widget:look(0,1,1,"Die Steigungsbeiträge 1/e und −1/e heben sich auf. Die Tangente verläuft waagerecht."),
    fields:[elementaryTerm("d","f′(x)","(1-x)e^(-x)",{wrong:"Differenziere einmal x und einmal die Exponentialfunktion. Die innere Ableitung von −x ist −1."}),
      number("value","f′(1)",0,{wrong:"Setze 1 in beide Beiträge ein. Wie groß ist ihre Summe?"}),
      choice("test","Beiträge bei 1",{stop:"Beide Faktoren haben dort einzeln Steigung null.",cancel:"u′v = 1/e und uv′ = −1/e. Die beiden Beiträge gleichen sich aus.",same:"Die Beiträge haben dasselbe Vorzeichen."},"cancel",{wrong:"u wächst, während v fällt. Prüfe für beide Produkte Vorzeichen und Betrag."})],
    hint:"Halte bei der Produktregel für jeden der beiden Beiträge einen Faktor fest. Klammere anschließend e^(−x) aus.",
    solution:"f′(x) = e^(−x) − x · e^(−x) = (1−x)e^(−x). Bei 1 ist die Steigung null. Der Faktor 1−x wechselt von plus nach minus. Der Exponentialfaktor bleibt positiv. Daher erreicht f hier ein Maximum mit f(1) = 1/e."}]},
  {title:"Eine andere Kopplung",question:"Für g(x) = (x+1) · e^(−2x) auf ℝ bestimme g′(x), die Steigung bei null und die Stelle der waagerechten Tangente. Verwende ^ und Klammern um den Exponenten.",
    widget:look(1,2,0,"Bei null heben sich die Beiträge 1 und −2 nicht auf. Die Steigung ist −1."),
    fields:[elementaryTerm("second","g′(x)","(-1-2x)*e^(-2x)",{wrong:"Die Ableitung der inneren Funktion ist −2. Multipliziere damit den unveränderten Faktor x+1 im zweiten Beitrag."}),
      number("at","g′(0)",-1,{wrong:"Bei x = 0 ist e^(−2x) = 1. Addiere die beiden Beiträge."}),
      number("flat","Stelle x mit g′(x) = 0","-1/2",{wrong:"Der Exponentialfaktor ist positiv. Welcher lineare Faktor muss null werden?"})],
    hint:"Ausklammern ergibt vor dem Exponentialfaktor die Differenz 1 − 2(x+1).",
    solution:"g′(x) = e^(−2x) − 2(x+1)e^(−2x) = (−1−2x)e^(−2x). Bei null ist die Steigung 1 − 2 = −1. Nur bei x = −1/2 verschwindet sie."});
