import { exercise } from "../../shared/math/tasks/exercise.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { circleBounds } from "../../shared/math/models/circle-bounds.js";
import { stepCircle } from "../../shared/math/view/circle-step.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label,line } from "../../shared/math/view/draw.js";

const rows=[6,12,24].map(n=>circleBounds(n));
function build({n,inside,outside},i){
  const closed=180/n;
  const length=(id,title,side,wrong)=>measured(id,title,side.perimeter,{tolerance:.000501,wrong});
  const format=a=>decimal(a/2)+"°";
  return {tag:n+"-Eck",title:["Eine Runde mit sechs Seiten","Halbiere den Winkel","Noch einmal doppelt so viele Seiten"][i],
    question:"Wähle α so, dass "+n+" Schritte von je 2α genau eine Runde ergeben. Berechne dann beide Umfänge im Gradmodus. Gib den Term oder einen auf drei Nachkommastellen gerundeten Wert ein."+(i===0?" Die Schreibweise für einen Sinus ist etwa sin(45°).":""),
    widget:adjust({paper:["linen","meadow","tide"][i],
      controls:[{key:"a",label:"Halbwinkel α",min:4,max:[80,60,30][i],start:[40,45,20][i],format}],
      alt:"Kreis mit einer Schrittlänge von zweimal α. Der Außenzaun erscheint, sobald der innere genau eine Runde schließt.",
      describe:({a})=>n+" Schritte von je "+a+" Grad, zusammen "+a*n+" Grad.",
      paint({ctx,p,model}){stepCircle(ctx,p,n,model.positions.a/2,{show:!i||model.assisted||model.done});}}),
    validate({a}){if(a===undefined||a!==closed*2)return "Für genau einen Umlauf muss "+n+" · 2α = 360° gelten. Verändere den Halbwinkel.";},
    fields:[length("inside","Innerer Umfang",inside,"Der Radius ist im inneren Dreieck die Hypotenuse. Nutze 2 · "+n+" · sin(α)."),
      length("outside","Äußerer Umfang",outside,"Der Radius ist außen die Ankathete. Verwende 2 · "+n+" · tan(α).")],
    hint:"α = 180° / "+n+" = "+decimal(closed)+"°. Der Einheitskreis hat r = 1. Multipliziere die ganze Seitenlänge mit der Eckenzahl.",
    solution:"α = "+decimal(closed)+"°. Innen ergibt 2 · "+n+" · sin(α) gerundet "+decimal(inside.perimeter,3)+", außen liefert 2 · "+n+" · tan(α) gerundet "+decimal(outside.perimeter,3)+". Die Lücke beträgt noch etwa "+decimal(outside.perimeter-inside.perimeter,3)+"."};
}
exercise({decoration:false,lead:"Wir messen den Einheitskreis mit zwei regelmäßigen Vielecken. Innen liegen die Ecken auf dem Kreis. Außen berühren alle Seiten den Kreis.",
  steps:[...rows.map(build),{tag:"Vergleich",title:"Welche Grenzen sind sicher?",question:"Die Tafel zeigt gerundete Umfangswerte. Rechne für das 24-Eck mit ungerundeten Werten weiter. Welche Aussage zu π kannst du aus diesen beiden Schranken allein ableiten?",
    paper:"linen",alt:"Für 24 Seiten sind die Umfänge ungefähr 6,265257 und 6,319320. Ihre Differenz ist rund 0,054063.",
    paint({ctx,p}){
      for(const [i,t] of ["n","innen ≈","außen ≈","Lücke ≈"].entries())label(ctx,t,[68,235,444,648][i],61,{size:27,color:p.ink});
      line(ctx,[[38,101],[727,101]],p.grid,2);
      for(const [j,{n,inside,outside,gap}] of rows.entries()){
        const y=150+j*90;
        for(const [i,t] of [n,inside.perimeter,outside.perimeter,gap].entries()){
          label(ctx,decimal(t,6),[68,235,444,648][i],y,{size:27,color:[p.ink,p.mark,p.other,p.ink][i]});
        }
      }
    },
    fields:[choice("pi","Das folgt aus den Schranken",{twice:"6,26 < π < 6,32",narrow:"3,14 < π < 3,15",sure:"3,13 < π < 3,16"},"sure",{wrong:"Teile beide Umfänge durch den Durchmesser 2. Die sichere untere Schranke darfst du abrunden, die obere aufrunden."}),
      choice("care","Warum nicht einfach den Mittelwert als exakte Zahl nehmen?",{same:"Weil die Umfänge verschiedene Einheiten haben.",distance:"Weil wir nicht wissen, ob beide Abstände zum Kreisumfang gleich groß sind.",outer:"Weil der äußere Zaun schon genau so lang wie der Kreis ist."},"distance",{wrong:"Beide Zäune messen eine Länge. Zwischen den Grenzen bleibt noch ein ganzer Bereich möglicher Werte."})],
    hint:"Der halbe Innenumfang liegt bei rund 3,13263. Der halbe Außenumfang liegt knapp unter 3,16. Eine wahre Aussage kann genauer sein, als diese Messung nachweist.",
    solution:"Für 24 Ecken liefern die exakten Ausdrücke gerundet 3,132629 und 3,159660 als Näherungen an die Schranken. Also ist 3,13 < π < 3,16 gesichert. Die engere Angabe 3,14 < π < 3,15 ist zwar wahr, folgt aber noch nicht aus diesem Messpaar."}]});
