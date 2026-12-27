import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { bins } from "../../shared/math/tasks/bins.js";
import { faces,laplace,series } from "../../shared/math/models/outcomes.js";
import { die } from "../../shared/math/material/die.js";
import { label,box } from "../../shared/math/view/draw.js";
import { throws,trialPath,counter } from "../../shared/math/view/trials.js";

const event=n=>n<=5;
const expected=laplace(faces,event);
const classify=bins({items:faces,groups:{e:"E",g:"G"},paper:"dusk",title:"Augenzahlen aufteilen",height:277,
  alt:"Sechs Würfelseiten. E steht für höchstens fünf, G für das Gegenereignis.",
  describe:values=>"E enthält "+(faces.filter(n=>values[n]==="e").join(", ")||"noch nichts")+
    ". G enthält "+(faces.filter(n=>values[n]==="g").join(", ")||"noch nichts")+".",
  paint({ctx,p,model}){
    for(const n of faces){
      const k=model.assigned[n],x=76+121*(n-1);
      const ink=k==="e"?p.other:k==="g"?p.mark:p.ink;
      die(ctx,n,x,108,43,{tone:k==="e"?"blue":k==="g"?"red":"ivory"});
      box(ctx,x-38,173,76,57,p.soft,12,ink);
      label(ctx,k?k.toUpperCase():"?",x,200,{color:ink,size:34});
    }
  }});
let sample;
const simulate=()=>sample??=series({n:60,seed:162,test:event}).samples;

exercise({decoration:false,lead:"Ein fairer Würfel. Das Ereignis E lautet „höchstens fünf Augen“. G ist sein Gegenereignis. Entscheide vor der Auswertung, was zu welchem Ereignis gehört.",
 steps:[{tag:"Vorhersage",title:"Welche Seite fehlt?",widget:classify,
   question:"Ordne jede Zahl genau einmal zu. Drücke bei jeder Zahl auf E oder G. Trage beide Wahrscheinlichkeiten als Bruch ein.",
   fields:[number("p","P(E)",expected.probability.toString(),{wrong:"Zähle alle zu E gehörenden Seiten und teile durch sechs."}),
    number("q","P(G)","1/6",{wrong:"E und G decken zusammen alle Seiten ab. Ihre Wahrscheinlichkeiten addieren sich zu eins."})],
   validate:({bins={}})=>{
     if(faces.some(n=>!bins[n]))return "Eine oder mehrere Augenzahlen sind noch offen. Prüfe jede Möglichkeit.";
     if(bins[5]!=="e")return "„Höchstens fünf“ schließt die Fünf ein. „Weniger als fünf“ würde sie ausschließen.";
     if(faces.some(n=>bins[n]!== (event(n)?"e":"g")))return "Zu G gehören nur Zahlen, die größer als fünf sind.";
   },
   hint:"Schreibe alle Zahlen auf, die kleiner als fünf oder gleich fünf sind.",
   solution:"E = {1, 2, 3, 4, 5}, G = {6}. Bei sechs gleich wahrscheinlichen Ergebnissen gilt P(E) = 5/6 und P(G) = 1/6."},
  {tag:"12 Würfe",title:"Trifft die Serie genau den Bruch?",paper:"linen",
   get alt(){return "Simulierte Würfe. "+simulate().slice(0,12).map(s=>s.draw).join(", ")+".";},
   question:"Die Simulation liefert zwölf unabhängige Würfe. Die Treffer für E sind blau und unterstrichen. Wie oft trat E auf? Wie groß ist die relative Häufigkeit von G?",
   paint({ctx,p}){
     throws(ctx,p,simulate().slice(0,12),{x:109,y:100,step:108,r:39});
     label(ctx,"Blaue Würfel   ·   E",380,333,{color:p.other,size:31});
   },
   fields:[number("hits","Treffer von E",9,{wrong:"Lass nur die Sechsen beim Zählen weg."}),
    number("share","Anteil G als Bruch","1/4",{wrong:"Teile die beobachtete Anzahl der Sechsen durch die Zahl der Versuche."})],
   solution:"Wir beobachten 9 Treffer von E und 3 Sechsen. Der Anteil von G ist 3/12 = 1/4. Das ist mehr als die Modellchance 1/6."},
  {tag:"60 Würfe",title:"Schwanken erlaubt?",paper:"night",
   alt:"Nach sechzig simulierten Würfen liegt die relative Häufigkeit von E bei 46/60. Die gestrichelte Modelllinie liegt bei 5/6.",
   paint({ctx,p}){
     trialPath(ctx,p,simulate(),60,5/6,{marks:[12,30,60]});
     label(ctx,"E   ·   Modell 5/6",380,29,{color:p.mark,size:26});
     counter(ctx,p,simulate()[59]);
   },
   question:"Nach sechzig Würfen sind 46 Treffer für E eingetreten. Was lässt sich aus der Abweichung vom Modell schließen?",
   fields:[choice("forecast","Dein Urteil",{
    proof:"46 statt 50 beweist, dass der Würfel unfair ist.",
    catch:"Die nächsten vier Würfe müssen E treffen.",
    varies:"46 ist auch bei einem fairen Würfel möglich. Der nächste Wurf hat im Modell weiterhin die Chance 5/6 für E."},"varies",
     {wrong:"Ein Erwartungswert gibt keine feste Zahl von Treffern in jeder Serie vor."})],
   solution:"60 · 5/6 = 50 ist ein Wert für den Durchschnitt vieler solcher Serien. Einzelne Serien können darunter oder darüber liegen. Ein unabhängiger Wurf gleicht keinen Rückstand aus."}]});
