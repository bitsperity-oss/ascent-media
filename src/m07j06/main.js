import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { table } from "../../shared/math/view/table.js";
import { orderedBars } from "../../shared/math/view/ranks.js";
import { label } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { statistics } from "../../shared/math/models/chance.js";

const base=[2,2,3,5,8],changed=[2,2,3,5,80];
function sheet(values,after){
  const stats=statistics(values);
  return {tag:after?"Abschrift":"Original",
    title:after?"Steckt der Fehler in der Mitte?":"Lies das Messprotokoll",
    question:after?"Die Zahl 8 wurde als 80 abgeschrieben. Berechne die drei Kennzahlen erneut. Die Reihe lautet jetzt 2, 2, 3, 5, 80.":"Die geordneten Messwerte lauten 2, 2, 3, 5, 8 mm. Bestimme das arithmetische Mittel, den Median und die Spannweite.",
    fields:[number("mean","Arithmetisches Mittel",stats.mean,{unit:"mm",wrong:"Teile die Summe aller fünf Messwerte durch fünf."}),
      number("median","Median",stats.median,{unit:"mm",wrong:"Auch die beiden Zweien belegen je einen Platz. Welcher Wert hat den dritten Rang?"}),
      number("range","Spannweite",stats.range,{unit:"mm",wrong:"Ziehe den kleinsten vom größten Wert ab."})],
    widget:reveal({paper:after?"night":"meadow",alt:"Messwerte in Millimetern aufsteigend geordnet. "+values.join(", ")+".",
      explain:"Die dritte Säule zeigt die Rangmitte. Der Mittelwert erscheint als gestrichelte Linie.",
      paint({ctx,p,m}){
        const v=values.slice();
        if(after)v[4]=80-72*m.range(0,.78)+72*m.range(1.05,2.4);
        const t=m.range(1.7,3);
        orderedBars(ctx,p,v,{max:after?90:10,step:after?15:2,highlight:t,average:t,tag:false});
        label(ctx,after&&v[4]!==80?"Vergleich   8  ↔  80":"Reihe   "+values.join("  ·  "),380,349,{color:p.ink,size:30});
      }}),
    hint:after?"Die Summe wächst um 80 − 8 = 72. Dadurch wächst der Mittelwert um 72/5. Welcher Wert bleibt auf Rang drei?":"Zwei Kennzahlen brauchen nur einzelne Werte an bestimmten Rängen. Für das Mittel brauchst du alle fünf.",
    solution:after?"92 ÷ 5 = 18,4. Der Median ist weiterhin 3. Die Spannweite ist 80 − 2 = 78. Alle Werte sind in Millimetern.":"20 ÷ 5 = 4. In der Mitte steht 3. Zwischen 2 und 8 liegen 6 mm."};
}
exercise({decoration:false,lead:"Ein Messbuch liegt neben seiner Abschrift. Prüfe zuerst beide Reihen und erkläre anschließend, warum der Fehler zwei Kennzahlen trifft.",
 steps:[sheet(base,false),sheet(changed,true),{
   tag:"Urteil",title:"Ist der Median gegen jeden Fehler geschützt?",
   question:"Erkläre die Wirkung der zusätzlichen Null. Stell dir dann vor, im Original wäre stattdessen aus der 3 eine 30 geworden.",
   paint({ctx,p}){
     label(ctx,"Messbuch und Abschrift",380,52,{color:p.ink,face:"Fraunces",size:35});
     table(ctx,p,[["Original",...base],["Abschrift",...changed]],{y:100,h:83,active:4,key:180,size:34});
     label(ctx,"Neue Vermutung    2  ·  2  ·  30  ·  5  ·  8",380,332,{color:p.mark,size:29});
   },paper:"linen",alt:"Im Paar 2, 2, 3, 5, 8 und 2, 2, 3, 5, 80 liegt der Fehler am letzten Rang.",
   fields:[choice("why","Beim Wechsel von 8 zu 80 gilt",{
     all:"Der Median bleibt bei jedem Fehler gleich.",
     max:"Nur das Maximum wandert. Die Summe und die Spannweite wachsen um 72, der mittlere Wert bleibt am selben Rang.",
     same:"Der Fehler erhöht den Mittelwert um volle 72 mm."},"max",{wrong:"Verteile die zusätzlichen 72 mm auf fünf Werte. Prüfe, welcher Rang überhaupt betroffen ist."}),
     number("new","Median nach dem Wechsel von 3 zu 30",5,{unit:"mm",wrong:"Ordne die neue Reihe zuerst. 30 steht jetzt ganz rechts."})],
   hint:"Der dritte Eintrag beim Abschreiben muss nach dem Sortieren nicht mehr an dritter Stelle stehen.",
   solution:"Der größte Wert wächst um 72 mm. Das Mittel steigt um 14,4 mm und die Spannweite um 72 mm. Die 3 bleibt in der Mitte. Bei 2, 2, 5, 8, 30 rückt dagegen die 5 auf Platz drei."}],
 ending:"Ein großer Sprung in den Kennzahlen ist ein Anlass, das Messbuch zu prüfen. Aus den Zahlen allein folgt noch kein Schreibfehler."});
