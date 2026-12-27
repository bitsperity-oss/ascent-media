import { exercise } from "../../shared/math/tasks/exercise.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { normal } from "../../shared/math/models/normal.js";
import { plane } from "../../shared/math/models/plane.js";
import { densityFrame,densityRegion } from "../../shared/math/view/density-chart.js";
import { histogram,histScale } from "../../shared/math/view/histogram.js";
import { unitBins } from "../../shared/math/models/histogram.js";
import { brassRule } from "../../shared/math/material/brass-rule.js";
import { token } from "../../shared/math/material/coin.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { binomialIdentity } from "../../shared/math/view/binomial.js";
import { notation,pow } from "../../shared/math/view/notation.js";

const law=binomialLaw(10,.5),bins=unitBins(law.groups.map(g=>g.mass)),N=normal(5,1);
const bars=histScale(10,{max:.29,view:[76,59,619,99]});
const planeY=plane([-.5,10.5],[0,.46],[76,244,619,89]);
const ruler=brassRule(2,8);
function contrast({ctx,p,m,model}){
  const k=model.open?m.range(0,1.1):0;
  group(ctx,{opacity:1-k},()=>{
    for(let i=0;i<10;i++)token(ctx,67+i*69,88,30,{text:"?",silver:i%2});
    label(ctx,"X = 5 ?",380,166,{color:p.ink,size:32});
    box(ctx,68,227,624,131,p.grid,19);
    line(ctx,[[124,289],[636,289]],p.other,3.8);
    line(ctx,[[380,250],[380,301]],p.mark,4);
    label(ctx,"Y = 5 mm ?",380,330,{color:p.ink,size:30});
  });
  group(ctx,{opacity:k},()=>{
    histogram(ctx,p,bars,bins,{step:.1,yTitle:"Wahrscheinlichkeit für k Köpfe",size:21,focus:b=>b.i===5});
    densityFrame(ctx,p,planeY,{unit:"mm",title:"Dichte des Messfehlers in 1/mm",dx:1,dy:.2,size:21});
    densityRegion(ctx,p,planeY,N,5,5);
  });
}
exercise({decoration:false,lead:"X zählt Kopf bei zehn unabhängigen Würfen einer fairen Münze. Der ungerundete Messfehler Y eines verstellten Geräts ist im Modell normalverteilt mit μ = 5 mm und σ = 1 mm.",
  steps:[
    {tag:"Urteil",title:"Zweimal genau fünf",question:"Ein Schüler meint, die Fünf sei in beiden Modellen der wahrscheinlichste einzelne Wert. Welche Aussage trifft zu und was entscheidet den Vergleich?",
      ...sealed({alt:"Bei den Münzen ist nach fünf Köpfen gefragt, beim Gerät nach einem Punkt auf der Skala.",
        explain:"Oben steht bei fünf ein ganzer Balken, unten markiert der senkrechte Strich nur einen einzelnen Punkt auf der Achse.",paper:"meadow",paint:contrast}),
      fields:[choice("claim","Vergleich der Punktwahrscheinlichkeiten",{equal:"Beide sind gleich groß, weil fünf jeweils in der Mitte liegt.",coin:"Genau fünf Köpfe ist wahrscheinlicher.",error:"Der Messfehler genau fünf ist wahrscheinlicher, weil die Dichte dort besonders hoch ist."},"coin",
          {wrong:"Kann die Höhe der Dichte allein eine Wahrscheinlichkeit angeben?"}),
        choice("why","Grund",{axis:"Die Einheit Millimeter macht die Chance kleiner.",area:"Eine Trefferzahl trägt eigene Wahrscheinlichkeit. Eine Messmarke hat im Dichtemodell Breite null.",fair:"Jede Zahl von null bis zehn ist bei einer fairen Münze gleich wahrscheinlich."},"area",
          {wrong:"Wie erhält man aus einem Bereich unter der Dichte eine Wahrscheinlichkeit?"})],
      hint:"Die Münze liefert ganze Trefferzahlen. Beim zweiten Modell kann ein beliebig schmales Intervall um fünf betrachtet werden.",
      solution:"Die Gegenüberstellung zeigt einen einzelnen ganzen Balken für X und einen Strich ohne Breite für Y. Die Dichte hat ihr Maximum bei 5 mm. Die Wahrscheinlichkeit jedes einzelnen Messwertes ist trotzdem null."},
    {tag:"Rechnung",title:"Zähle die passenden Folgen",question:"Wie viele gleich wahrscheinliche Folgen gibt es? Wie viele davon enthalten fünfmal Kopf? Gib beide gesuchten Wahrscheinlichkeiten als exakte Anteile an.",
      paper:"linen",alt:"Zehn über fünf zählt die Platzwahlen für die Köpfe. Die Zahl der möglichen Folgen ist zwei hoch zehn.",
      paint({ctx,p,model}){
        binomialIdentity(ctx,p,380,109,10,5,model.done?"252":"?",{size:52,width:375});
        notation(ctx,p,["P(X = 5) =",model.done?"252":"?","/",pow(2,10)],380,277,{size:41});
      },
      fields:[number("total","Alle Folgen",1024,{wrong:"Jeder Wurf hat zwei mögliche Ausgänge. Verdopple die Anzahl zehnmal."}),
        number("hits","Folgen mit fünf Köpfen",252,{wrong:"Berechne 10 · 9 · 8 · 7 · 6 geteilt durch 5 · 4 · 3 · 2 · 1."}),
        number("px","P(X = 5)",String(law.groups[5].mass),{wrong:"Teile die Zahl der passenden Folgen durch die Zahl aller Folgen."}),
        number("py","P(Y = 5 mm)",0,{wrong:"Das Integral über ein Intervall mit zwei gleichen Grenzen ist null."})],
      hint:"Zähle beim ersten Modell die möglichen Platzwahlen. Für das zweite ist die Größe der Dichte an der Spitze nicht erforderlich.",
      solution:"Es gibt 2¹⁰ = 1024 Folgen, davon 252 mit fünf Köpfen. P(X = 5) = 252/1024 = 63/256. P(Y = 5 mm) = 0. Das schließt die Position im Modell nicht aus."},
    {tag:"Anzeige",title:"Das Display springt auf 5 mm",question:"Das Gerät rundet jetzt auf ganze Millimeter, am halben Schritt zur größeren Zahl. Zwischen welchen Grenzen erscheint die Anzeige 5? Gehört die obere Grenze dazu?",
      widget:reveal({paper:"night",alt:"Ein Zeiger bei 5,2 mm und ein Bildschirm mit der Anzeige 5 mm.",
        explain:"Jetzt ist der gesamte Rundungsbereich markiert. Er hat positive Breite.",
        paint({ctx,m,model}){
          const a=model.show?m.range(0,1.8):0;
          ruler.paint(ctx,380,205,5.2,{caption:"Zeiger bei 5,2 mm",readout:"5 mm",lo:5-.5*a,hi:5+.5*a});
        }}),
      fields:[number("low","Untere Grenze","4,5",{unit:"mm",wrong:"Welcher Wert liegt genau in der Mitte zwischen vier und fünf?"}),
        number("high","Obere Grenze","5,5",{unit:"mm",wrong:"Wann wechselt die Anzeige von fünf auf sechs?"}),
        choice("bound","Obere Grenze und Wahrscheinlichkeit",{yes:"Die Grenze gehört dazu. Die Wahrscheinlichkeit bleibt null.",open:"Die Grenze gehört nicht dazu. Die Fläche zwischen den Grenzen ist positiv.",single:"Nur 5,0 mm führt zur Anzeige 5."},"open",
          {wrong:"Runde den halben Schritt nach oben. Was zeigt das Gerät bei 5,5 mm an?"})],
      hint:"Die Anzeige bündelt viele verschiedene Positionen. Betrachte die Mittelpunkte zu beiden Nachbarn.",
      solution:"Die Anzeige 5 mm gehört zum Bereich 4,5 ≤ Y < 5,5 in Millimetern. Das ist ein ganzer Millimeter Breite in einem Bereich mit positiver Dichte. Deshalb hat diese Anzeige positive Wahrscheinlichkeit. Die Zuordnung der einzelnen Endpunkte ändert den Flächenwert nicht."}
  ]});
