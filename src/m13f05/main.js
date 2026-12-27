import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { brassBand } from "../../shared/math/tasks/brass-band.js";
import { meanProcedure } from "../../shared/math/models/mean-interval.js";
import { normal } from "../../shared/math/models/normal.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { bell } from "../../shared/math/view/bell.js";
import { group,label,line } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const plan=meanProcedure(16,2,{z:1.96}),point=plan.estimate(12);
const ruler=brassBand({min:1000,max:1400,unit:" °C",center:12,low:{key:"a",label:"Untere Grenze a",start:1050},
  high:{key:"b",label:"Obere Grenze b",start:1350},caption:"Gemessenes Mittel   ·   12 °C",
  alt:"Skala von 10 bis 14 Grad mit festem Zeiger bei 12. Zwei bewegliche Marken begrenzen das Intervall."});
const target=[point.lo,point.hi].map(x=>Math.round(x*100));
function check(v){
  const [a,b]=ruler.read(v);
  if(a>b)return "Die untere Grenze liegt über der oberen. Bringe a nach links und b nach rechts.";
  if(a>1200||b<1200)return "Die beobachtete Mitte muss zwischen deinen Grenzen liegen.";
  if(a+b!==2400)return "Die Mitte deiner Marken ist "+decimal((a+b)/200,3)+" °C. Gleiche die Abstände zum Zeiger an.";
  if(a!==target[0]||b!==target[1])return "Deine Halbbreite beträgt "+decimal((b-a)/200)+" °C. Vergleiche sie mit dem Standardfehler mal 1,96.";
}
const g=plane([5,19],[0,.88],[80,57,615,218]),single=normal(12,2),mean=normal(12,plan.se);
const chartView=reveal({paper:"linen",duration:3.3,alt:"Von 11,02 bis 12,98 Grad reicht eine Markierung auf der Temperaturskala.",
  explain:"Bei beispielhaftem μ gleich 12 ist die Verteilung einzelner Messungen viel breiter als die der Mittelwerte.",
  paint({ctx,p,m,model}){
    chart(ctx,p,g,{dx:2,dy:.2,size:21,xTitle:"Wert in °C",yTitle:"Dichte in 1/°C"});
    for(const x of target)line(ctx,[g.point(x/100,0),g.point(x/100,.88)],p.mark,2.4,[4,6]);
    if(model.show){
      for(const [i,X] of [mean,single].entries())group(ctx,{opacity:m.stagger(i,1.3,0,1.3)},()=>{
        const color=i?p.mark:p.other;
        bell(ctx,p,g,X,{lo:point.lo,hi:point.hi,ink:color,hatch:!i});
        label(ctx,i?"Einzelwert":"Mittel aus 16",677,87+i*39,{size:23,align:"right",color,weight:600});
      });
    }
    label(ctx,model.show?"Modellvergleich für μ = 12 °C":"Marken bei 11,02 und 12,98 °C",380,365,{size:26,color:p.ink});
  }});
const other=meanProcedure(4,2,{z:1.96}),interval=other.estimate(12.5);
const second=brassBand({min:1000,max:1500,unit:" °C",center:12.5,
  low:{key:"a",label:"Untere Grenze a",start:1152},high:{key:"b",label:"Obere Grenze b",start:1348},
  caption:"Neue Reihe   ·   Mittel 12,5 °C",alt:"Zwei Marken, ein fester Mittelwert 12,5. Die Startwerte verwenden die alte Breite."});
exercise({decoration:false,lead:"Wir nehmen unabhängige Messungen aus derselben Normalverteilung mit bekanntem σ = 2 °C an. Verwende für 95 % den gerundeten Faktor 1,96.",
  steps:[{tag:"Konstruktion",title:"Um zwölf Grad",
    question:"16 Messungen ergeben im Mittel 12 °C. Berechne Standardfehler und Halbbreite für μ. Ziehe a und b auf die Grenzen des Konfidenzintervalls. Mit + und − stellst du Hundertstel ein.",
    widget:ruler.widget,validate:check,
    fields:[number("se","Standardfehler",plan.se,{unit:"°C",wrong:"Teile die Einzelstreuung durch die Wurzel der Anzahl."}),
      number("half","Halbbreite",plan.half,{unit:"°C",wrong:"Mit welchem Faktor gehst du vom Standardfehler zur halben Breite?"})],
    hint:"Wurzel aus 16 ist vier. Rechne erst in eine Richtung ab dem Mittelwert und spiegle dann den Abstand.",
    solution:"Der Standardfehler ist 2/√16 = 0,5 °C. Die Halbbreite beträgt 1,96 · 0,5 = 0,98 °C. Wir erhalten 12 − 0,98 = 11,02 und 12 + 0,98 = 12,98. Beide Grenzen gehören dazu."},
    {tag:"Prüfung",title:"Was wurde eingegrenzt?",
      question:"„Die nächste Einzelmessung liegt mit 95 % Wahrscheinlichkeit zwischen 11,02 und 12,98 °C.“ Prüfe die Aussage und bestimme die gesamte Breite des berechneten Intervalls.",
      widget:chartView,fields:[
        number("width","Gesamte Breite",plan.width,{unit:"°C",wrong:"Bilde die Differenz der oberen und der unteren Grenze."}),
        choice("goal","Urteil",{one:"Ja, denn beim nächsten Ablesen verwenden wir denselben Sensor.",
          fixed:"Ja, denn nach der Messung verteilen sich die möglichen Werte für μ gleichmäßig im Intervall.",
          model:"Nein. Das Verfahren grenzt μ ein. Ein Einzelwert streut mit σ, der Mittelwert nur mit σ/√16."},"model",
          {wrong:"Wie groß wäre die Streuung einer einzelnen Ablesung bei μ = 12 im Vergleich zur Streuung des Mittels?"})],
      hint:"Die Grenzen stammen aus Mittelwerten ganzer Messreihen. Vergleiche die Streuungen von X und X quer.",
      solution:"Die Breite ist 1,96 °C. Das Konfidenzverfahren zielt auf μ. Selbst wenn μ genau 12 wäre, würde die Spanne für Einzelwerte nur ±0,49 Einzelstandardabweichungen abdecken, also rund 38 % der Fläche."},
    {tag:"Umbau",title:"Ein kürzerer Versuch",
      question:"Vier neue Messungen ergeben im Mittel 12,5 °C. σ und Niveau bleiben gleich. Korrigiere beide Marken. Gib an, mit welchem Faktor sich die gesamte Breite gegenüber dem ersten Versuch ändert und warum.",
      widget:second.widget,validate:v=>{
        const [a,b]=second.read(v);
        if(a+b!==2500)return "Die neue Mitte ist 12,5 °C. Prüfe den Abstand jeder Marke einzeln.";
        if(a!==Math.round(interval.lo*100)||b!==Math.round(interval.hi*100))return "Die Mitte stimmt. Wie wirkt sich die kleinere Wurzel im Nenner auf den Standardfehler aus?";
      },
      fields:[number("factor","Neue Breite durch alte Breite",2,{wrong:"Vergleiche √16 und √4 im Nenner."}),
        choice("reason","Grund",{change:"Das neue Mittel ist höher. Der Betrag der Messwerte bestimmt die Breite.",
          variance:"Die Varianz des Mittelwerts ist viermal so groß. Sein Standardfehler ist deshalb doppelt so groß.",
          error:"Die Einzelstreuung hat sich beim Kürzen der Reihe verdoppelt."},"variance",
          {wrong:"Welche Größe geht als σ²/n in die Rechnung ein?"})],
      hint:"Für n = 4 ist der Standardfehler ein Grad. Die neue Mitte liegt am Zeiger.",
      solution:"Bei vier Messungen ist der Standardfehler 2/2 = 1 °C. 12,5 ± 1,96 ergibt 10,54 bis 14,46 °C. Das ist eine Breite von 3,92 °C statt 1,96 °C. Das höhere Mittel verschiebt die Mitte. Die kleinere Anzahl verdoppelt die Breite."}
  ]});
