import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { histogramEditor } from "../../shared/math/tasks/histogram.js";
import { trayColumns } from "../../shared/math/scenes/tray-columns.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { unitBins,combined } from "../../shared/math/models/histogram.js";
import { histogram,histScale } from "../../shared/math/view/histogram.js";
import { label,box,line } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const law=binomialLaw(3,.5),trays=trayColumns(3);
const bins=unitBins(law.groups.map(g=>g.mass)),merged=combined(bins,1);
const bars=histogramEditor({n:3,parts:8,alt:"Vier aneinandergrenzende Balken der Breite eins mit verstellbaren Höhen in Achteln. Jeder gehört zu einer Keimzahl von null bis drei.",
  after({ctx,p},counts){
    label(ctx,"Fläche  "+counts.reduce((a,b)=>a+b,0)+"/8",590,30,{size:26,color:p.mark});
  }});
const g=histScale(3,{max:.5,view:[80,56,618,236]});
function merge({ctx,p,m,model}){
  const k=m.range(.1,3.8);
  const target=merged[1].height;
  const drawn=bins.map((r,i)=>({...r,height:i?r.height+(target-r.height)*k:r.height}));
  histogram(ctx,p,g,k===1?merged:drawn,{edges:true,xTitle:"",yTitle:"Höhe",step:.125,yLabel:v=>8*v+"/8",
    focus:bin=>bin.i>0});
  if(k<1){
    for(const [i,t] of ["0","1","2","3"].entries())label(ctx,"X = "+t,g.x(i),365,{size:24,color:p.ink});
  }else{
    label(ctx,"X = 0",g.x(0),366,{size:25,color:p.ink});
    label(ctx,"X ≥ 1",g.x(2),366,{size:26,color:p.mark});
  }
  if(model.show&&k===1){
    box(ctx,g.x(2)-122,188,244,64,p.paper,17);
    label(ctx,"3 · 7/24 = 7/8",g.x(2),220,{size:28,color:p.mark});
    line(ctx,[[g.x(.5),g.y(target)],[g.x(3.5),g.y(target)]],p.ink,3);
  }
}
exercise({decoration:false,
  lead:"Drei Samen keimen unabhängig mit Wahrscheinlichkeit 1/2. X ist die Zahl der Keimlinge. Im Histogramm soll die Fläche jeder Säule die Wahrscheinlichkeit des zugehörigen Ereignisses sein.",
  steps:[{tag:"Muster",title:"Acht Beete, vier mögliche Anzahlen",question:"Wie viel Wahrscheinlichkeit trägt ein einzelnes Muster? Wie groß ist die Chance auf genau einen Keimling? Begründe, warum zwei Keimlinge ebenso wahrscheinlich sind.",
    paper:"meadow",paint({ctx,p}){trays.draw(ctx,p,{counts:false});},
    alt:"Die acht Muster stehen nach Keimzahl sortiert. Bei null und drei steht je ein Kasten, bei eins und zwei jeweils drei.",
    fields:[number("weight","Gewicht eines Musters","1/8",{wrong:"Jede der drei unabhängigen Entscheidungen hat Wahrscheinlichkeit 1/2. Multipliziere dreimal."}),
      number("one","P(X = 1)",String(law.groups[1].mass),{wrong:"Zähle die Kästen mit genau einem grünen Platz und addiere deren Gewichte."}),
      choice("equal","Warum gleich?",{equal:"Alle vier Keimzahlen sind gleich wahrscheinlich.",pair:"Tausche in jedem Muster Korn und Pflanze. Das ordnet den Mustern mit einem Treffer genau die mit zwei Treffern zu. Alle wiegen gleich viel.",low:"Weniger Keime bedeuten immer eine kleinere Chance."},"pair",{wrong:"Paare beispielsweise 100 mit 011. Haben sie in diesem Modell dasselbe Gewicht?"})],
    hint:"Die acht Muster wiegen gleich viel. Bei einem Treffer kannst du seinen Platz wählen, bei zwei Treffern den Platz des einzigen ungekeimten Samens.",
    solution:"Jedes Muster wiegt (1/2)³ = 1/8. Die drei möglichen Plätze für den einzigen Treffer ergeben P(X = 1) = 3/8. Die drei Plätze für die einzige Niete ergeben ebenfalls 3/8."},
    {tag:"Histogramm",title:"Baue die Säulen",question:"Ziehe jede Markierung auf die passende Höhe oder nutze die Regler. Jede Klasse ist eine Einheit breit und um die jeweilige ganze Zahl zentriert. Prüfe die Gesamtfläche. Weshalb darfst du hier die Höhen direkt addieren?",
      widget:bars.widget,
      validate:values=>{
        const heights=bars.read(values);
        for(const [i,val] of heights.entries())if(val!==trays.totals[i]){
          const total=heights.reduce((s,x)=>s+x,0);
          return (total===8?"Die Gesamtfläche passt schon. ":"")+"Prüfe X = "+i+". Zu dieser Keimzahl gehören "+trays.totals[i]+" von acht Mustern.";
        }
      },
      fields:[choice("unit","Flächensumme",{width:"Breite eins macht jede Fläche gleich der zugehörigen Höhe.",same:"In jedem Histogramm ist die Höhe schon die Wahrscheinlichkeit.",n:"Es sind immer vier Balken."},"width",{wrong:"Die Rechteckfläche ist Breite mal Höhe. Welche konkrete Breite haben diese Säulen?"})],
      hint:"Die äußeren Klassen haben jeweils genau ein Muster, die inneren je drei. Rechne in Achteln.",
      solution:"Die vier Höhen sind 1/8, 3/8, 3/8 und 1/8. Die Gesamtfläche ist 1·(1 + 3 + 3 + 1)/8 = 1. Die Klassengrenzen liegen bei −0,5, 0,5, 1,5, 2,5 und 3,5. X selbst nimmt nur die ganzen Werte 0 bis 3 an."},
    {tag:"Umpacken",title:"Eine Säule für alle grünen Beete",question:"Fasse X = 1, 2 und 3 zu einer Klasse von 0,5 bis 3,5 zusammen. Gib die gemeinsame Wahrscheinlichkeit und die erforderliche Höhe der breiten Säule an. Nutze exakte Brüche.",
      widget:reveal({paper:"linen",paint:merge,duration:4,alt:"Das fertige Histogramm mit drei hervorgehobenen rechten Säulen. Die Klassenränder liegen auf halben Zahlen.",
        explain:"Die drei rechten Säulen werden zu einem Rechteck der Breite drei und der Höhe sieben Vierundzwanzigstel. Ihre Fläche bleibt sieben Achtel."}),
      fields:[number("mass","Fläche für X ≥ 1","7/8",{wrong:"Lass nur die Säule X = 0 weg."}),
        number("height","Höhe bei Breite drei","7/24",{wrong:"Die Höhe muss, mit drei multipliziert, die Fläche 7/8 ergeben."})],
      hint:"P(X ≥ 1) = 1 − P(X = 0). Teile diese Fläche durch die neue Breite.",
      solution:"Die drei Klassen tragen 3/8 + 3/8 + 1/8 = 7/8. Ihre gemeinsame Höhe muss (7/8)/3 = 7/24 betragen. Die Gesamtfläche bleibt eins. Aus der neuen breiten Säule lassen sich die ursprünglichen drei Einzelwahrscheinlichkeiten nicht mehr ablesen."}
  ]});
