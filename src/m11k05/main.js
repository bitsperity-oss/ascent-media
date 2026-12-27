import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { stock } from "../../shared/math/models/stock.js";
import { strips } from "../../shared/math/models/strips.js";
import { sampleBars } from "../../shared/math/view/sample-bars.js";
import { beaker } from "../../shared/math/view/amount.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { plane } from "../../shared/math/models/plane.js";
import { arrow,label,line,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { linear } from "../../shared/math/core/motion.js";

const plan=[[2,3],[3,-2]],day=stock(8,plan,{max:16}),small=stock(8,plan,{max:12});
const rate=plane([0,5],[-3,4],[72,66,368,250]),data=strips(t=>t<2?3:-2,[0,2,5]);
const q=(id,name,n,wrong)=>number(id,name,n,{unit:"l",wrong});
function scene(model,cap){
  return ({ctx,p,m,model:{show}})=>{
    const t=show?5*m.range(.1,5.6,linear):0,state=model.at(t);
    coordinateWindow(ctx,p,rate,{xTitle:"min",yTitle:"l/min"});
    sampleBars(ctx,p,rate,data.cells);
    if(show){
      line(ctx,[rate.point(t,-3),rate.point(t,4)],p.ink,2.4,[5,6]);
      for(const row of data.cells)
        line(ctx,[rate.point(row.a,row.height),rate.point(Math.max(row.a,Math.min(row.b,t)),row.height)],row.height>0?p.other:p.mark,6);
      if(t<5)dot(ctx,...rate.point(t,t<2?3:-2),6,p.glow,p.ink,2);
    }
    const levels=beaker(ctx,p,{x:605,y:315,w:128,capacity:cap,volume:state.value,unit:16,markers:cap===12?[0,4,8,12]:[0,4,8,12,16],parts:1,tickRight:true,size:21});
    line(ctx,[[522,levels(8)],[681,levels(8)]],p.ink,2.3,[5,5]);
    if(t>0&&t<5){
      const inwards=t<2;
      arrow(ctx,inwards?[516,92]:[521,225],inwards?[516,165]:[521,285],inwards?p.other:p.mark,5,16);
    }
    if(cap===12&&state.overflow>0)
      label(ctx,"Überlauf  "+decimal(state.overflow,1)+" l",602,67,{color:p.mark,size:24,max:266});
    label(ctx,"Bestand    "+decimal(state.value,1)+" l",602,360,{size:26,color:p.ink});
  };
}
exercise({lead:"Zu Beginn sind 8 l im Becken. Zwei Minuten fließen je 3 l zu. Danach fließen drei Minuten lang je 2 l ab.",steps:[
  {tag:"Vorhersage",title:"Was meldet der Zähler?",question:"Das Becken fasst 16 l. Gib die Bilanz mit Vorzeichen und den Endbestand an. Ein Zähler zählt jeden Liter in beiden Richtungen positiv. Welchen gesamten Durchsatz zeigt er?",
    widget:reveal({paint:scene(day,16),paper:"tide",duration:6.4,alt:"Raten über der Zeit. Erst plus drei, dann minus zwei Liter pro Minute. Start bei acht Litern.",
      explain:"Die Wasserhöhe steigt von 8 auf 14 Liter und kehrt zu 8 Litern zurück."}),
    fields:[q("net","Bilanz",day.at(5).change,"Der Abfluss trägt mit negativem Vorzeichen zur Bilanz bei."),
      q("end","Endbestand",day.at(5).value,"Addiere die Bilanz zum Bestand vor dem Einschalten."),
      q("total","Gesamter Durchsatz",day.at(5).total,"Beim Durchsatz zählt der Betrag jedes Beitrags. Auch Wasser, das hinausfließt, bewegt sich.")],
    hint:"Multipliziere in jedem Abschnitt Dauer und Rate. Für die Bilanz ziehe die abgeflossene Menge ab. Für den Zähler addiere beide Mengen.",
    solution:"2 · 3 l = 6 l hinein und 3 · 2 l = 6 l hinaus. Bilanz 6 − 6 = 0 l. Endbestand 8 + 0 = 8 l. Durchsatz 6 + 6 = 12 l. Gleicher Anfangs- und Endstand verraten also wenig über die Bewegung dazwischen."},
  {tag:"Modellgrenze",title:"Ein kleineres Becken",question:"Gleicher Pumpenplan, gleicher Anfangsstand, jetzt passen nur 12 l hinein. Überschuss läuft sofort über und geht verloren. Welche Änderung beobachtest du am Ende?",
    widget:reveal({paint:scene(small,12),paper:"linen",duration:6.4,alt:"Das Becken reicht nur noch bis 12 l. Die Pumpe fördert weiter.",
      explain:"Zunächst sind vier Liter frei. Zwei Liter laufen über. Vom vollen Becken fließen sechs Liter ab."}),
    fields:[q("lost","Übergelaufene Menge",small.at(5).overflow,"Wie viel Platz war vor dem ersten Zufluss frei?"),
      q("end","Endbestand",small.at(5).value,"Ziehe die sechs abfließenden Liter vom größten tatsächlich erreichten Bestand ab."),
      q("delta","Änderung gegenüber dem Start",small.at(5).change,"Subtrahiere die acht Liter vom Endbestand."),
      choice("extra","Weshalb reicht der gezeichnete Graph allein nicht mehr?",{start:"Das kleine Becken muss anfangs leer gewesen sein.",loss:"Zum Pumpenplan kommt der Überlauf als weiterer Abfluss hinzu.",reverse:"Abflüsse bekommen jetzt ein positives Vorzeichen."},"loss",{wrong:"Der Graph zeigt den Pumpenplan. Welchen zusätzlichen Weg nimmt ein Teil des Wassers?"})],
    hint:"Rechne erst bis Minute zwei und prüfe dort die Grenze. Übergelaufenes Wasser kommt beim Abpumpen nicht zurück.",
    solution:"8 + 6 = 14 l wären nötig. Es bleiben nur 12 l im Becken, 2 l laufen über. Von 12 l gehen nochmals 6 l ab. Der Endbestand ist 6 l. Die tatsächliche Änderung beträgt 6 − 8 = −2 l."}
]});
