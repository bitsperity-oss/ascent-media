import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { uphillGraph,trail } from "../../shared/math/scenes/lantern.js";
import { line,group,dot } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";
exercise({decoration:false,lead:"Ein Weg steigt von 0 auf 80 m an und fällt dann auf 0 m zurück. Jede Stelle ist durch die Weglänge ab dem Start bezeichnet. Eine Funktion gibt für jede erlaubte Eingabe genau einen Wert zurück.",
 steps:[{tag:"Richtung prüfen",title:"Was folgt aus 40 Metern Höhe?",
   question:"An welchen zwei Wegstellen erreicht die Laterne genau 40 m Höhe? Gib zuerst die frühere, dann die spätere Stelle an. Wähle die eindeutige Zuordnung.",
   widget:reveal({paper:"tide",duration:4.6,
     alt:"Höhe über der Weglänge. Die Kurve führt von (0 | 0) über (100 | 40) zum höchsten Punkt (200 | 80), dann über (300 | 40) zum Endpunkt (400 | 0).",
     explain:"Eine senkrechte Linie schneidet die Kurve je einmal. Die Waagerechte bei 40 m Höhe schneidet sie bei 100 und 300 m Weg.",
     paint({ctx,p,m,model}){
       const show=model.show;
       const g=uphillGraph(ctx,p,{at:[],x:74,y:62,w:626,h:250,size:25});
       if(!show)return;
       const t=m.range(0,2.1);
       const s=mix(0,400,t);
       group(ctx,{opacity:1-m.range(2,2.5)},()=>{
         line(ctx,[g.point(s,0),g.point(s,80)],p.mark,3);
         dot(ctx,...g.point(s,trail.height(s)),8,p.mark,p.ink);
       });
       const v=m.range(2.3,4);
       line(ctx,[g.point(0,40),g.point(400*v,40)],p.mark,3.8);
       for(const x of [100,300])if(v>=x/400){
         line(ctx,[g.point(x,0),g.point(x,40)],p.ink,2.3,[7,7]);
         dot(ctx,...g.point(x,40),8,p.glow,p.ink,2);
       }
     }}),
   fields:[number("first","Auf dem Hinaufweg",100,{unit:"m",wrong:"Lies unten auf der waagerechten Wegachse ab. Der Gipfel liegt bei 200 m Weg."}),
     number("last","Auf dem Hinabweg",300,{unit:"m",wrong:"Suche den Schnittpunkt rechts vom Gipfel. Der Wegzähler läuft weiter."}),
     choice("function","Welche Vorschrift ist für den ganzen Weg eine Funktion?",{
       original:"Weglänge ab dem Start → Höhe",
       inverse:"Höhe → Weglänge ab dem Start",
       both:"Beide Vorschriften"},"original",{wrong:"Nimm einmal 40 m Höhe als Eingabe. Kannst du ohne weitere Angabe genau eine Wegstelle auswählen?"})],
   hint:"Fahre bei 40 m waagerecht bis zu den beiden Schnittpunkten. Vergleiche das mit einer senkrechten Linie bei einer festen Wegstelle.",
   solution:"Bei 100 m und bei 300 m Weg ist die Höhe 40 m. Zu jeder Wegstelle gehört genau eine Höhe. Umgekehrt hätte die Eingabe 40 zwei Ausgaben. Der Weg ist als Eingabe von 0 bis 400 m erlaubt, die Höhen reichen von 0 bis 80 m."}],
 ending:"Beschränken wir uns auf den streng ansteigenden Weg bis zum Gipfel, finden wir zu jeder Höhe zwischen 0 und 80 m auch rückwärts genau eine Stelle."});
