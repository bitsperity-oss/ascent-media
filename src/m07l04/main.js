import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label,arrow,line,box } from "../../shared/math/view/draw.js";
import { beaker } from "../../shared/math/view/amount.js";
import { catchment } from "../../shared/math/models/catchment.js";

const gross=[2,4].map(area=>catchment({depth:5,area}).gross.number());
function roofs(loss){
  return reveal({paper:loss?"clay":"tide",duration:3.6,
   alt:"Links eine waagerechte Fläche aus zwei Quadratmetern, rechts aus vier. Auf beide fallen 5 mm.",
   explain:loss?"Von 10 und 20 Litern bleiben nach je 2 l Verlust 8 und 18 l.":"Zwei Quadratmeter fangen 10 l auf, vier Quadratmeter 20 l.",
   paint({ctx,p,m,model}){
     [2,4].forEach((area,i)=>{
       const x=i?535:170;
       const t=m.range(.7,2.4),v=gross[i]*t-loss*m.range(2.4,3.55);
       for(let j=0;j<area;j++){
         const u=x-area*38+j*76;
         box(ctx,u,64,76,76,p.soft,2,p.ink);
         label(ctx,"1 m²",u+38,102,{size:23,color:p.ink});
         arrow(ctx,[u+38,12],[u+38,54],p.other,2.7,13);
       }
       if(!model.show)label(ctx,i?"Dach B":"Dach A",x,201,{color:p.ink,size:30,face:"Fraunces"});
       else{
         beaker(ctx,p,{x,y:342,w:172,unit:7.8,volume:v,capacity:22,scale:false});
         if(loss)line(ctx,[[x-82,342-gross[i]*7.8],[x+82,342-gross[i]*7.8]],p.mark,3,[9,5]);
         if(m.t>3.54)label(ctx,v+" l",x,373,{size:26,color:p.ink});
       }
     });
   }});
}
exercise({decoration:false,lead:"Zwei waagerechte Dächer A und B haben 2 m² und 4 m² Fläche. Überall fallen im selben Zeitraum 5 mm Regen. Beide Fässer sind groß genug.",
 steps:[{tag:"Vorhersage",widget:roofs(0),title:"Was folgt aus doppelter Fläche?",
   question:"Zunächst nehmen wir vollständiges Auffangen an. Wie groß ist das Verhältnis der Wassermenge von B zur Menge von A? Welche allgemeinere Bedingung lässt den Faktor bestehen?",
   fields:[number("k","Faktor B zu A",2,{wrong:"Jeder Quadratmeter sammelt dieselbe Menge. Teile die Fläche von B durch die von A."}),
     choice("condition","Damit B weiterhin doppelt so viel liefert, genügt",{
       number:"Beide verlieren dieselbe feste Anzahl Liter, größer als null.",
       rate:"Beide leiten denselben positiven Anteil des jeweiligen Regens ins Fass.",
       vessel:"Beide Fässer haben dieselbe Farbe und Form."},"rate",
       {wrong:"Verdoppelt sich die verlorene Menge ebenfalls, wenn die Fläche doppelt so groß wird?"})],
   hint:"Rechne für 5 l je Quadratmeter. Wiederhole die Rechnung danach bei 80 % Ausbeute an beiden Dächern.",
   solution:"10 l und 20 l ergeben den Faktor 2. Werden beide Mengen mit demselben positiven Faktor multipliziert, kürzt er sich im Verhältnis heraus. Auch 8 l und 16 l bei jeweils 80 % liefern den Faktor 2."},
  {tag:"Gegenfall",widget:roofs(2),title:"Beide Rinnen halten 2 Liter zurück",
   question:"Jetzt bleibt in jeder Leitung eine feste Menge von 2 l zurück. Wie viel kommt an und wie groß ist der neue Faktor B zu A?",
   fields:[number("a","A",8,{unit:"l"}),number("b","B",18,{unit:"l"}),
    number("factor","Neuer Faktor","9/4",{wrong:"Teile das neue Ergebnis für B durch das neue Ergebnis für A."})],
   hint:"Ziehe erst von jeder ursprünglichen Menge 2 l ab, bevor du teilst.",
   solution:"A liefert 10 − 2 = 8 l, B liefert 20 − 2 = 18 l. Das Verhältnis ist 18/8 = 2,25. Hier verschwindet ein Fünftel bei A und nur ein Zehntel bei B."}],
 ending:"Die gleiche Regenhöhe verbindet Fläche und Bruttomenge proportional. Für den Zulauf ins Fass musst du zusätzlich die Sammelverluste kennen."});
