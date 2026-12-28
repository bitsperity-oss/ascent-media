import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { measureCups } from "../../shared/math/models/cup-measure.js";
import { measuringShelf } from "../../shared/math/scenes/measuring-shelf.js";

function counter(stock,size,juice){
  const q=measureCups(stock,size),rack=measuringShelf(q,{juice,seed:302});
  const total=q.stock+" l",one=q.unit+" l";
  const rest=q.leftover.toString(),share=q.fraction.toString();
  const caption=rest+" l füllen "+share+" Becher";
  return {widget:reveal({duration:5.7,requireAnswer:true,
    alt:"Links sind "+total+" im Krug. Der leere Becher rechts fasst "+one+".",
    explain:q.full+" Becher sind voll. "+caption+".",
    paint({ctx,m,model}){
      const on=model.show,t=on?m.range(.75,4.2):0;
      const tags=on?Array.from({length:q.full+1},(_,i)=>i<q.full?"voll":share):[one];
      rack(ctx,{count:on?q.full+1:1,passed:q.total*t,fine:on?m.range(0,.64):0,
        header:t===1?q.full+" volle Becher":total+" zu je "+one,
        caption:t===1?caption:"Wie viel bleibt übrig?",
        tags:on&&t<1?[]:tags,mark:t===1?1:0});
    }}),fields:[
      number("full","Ganz gefüllte Becher",q.full,
        {wrong:v=>+v>q.full?"Ein angebrochener Becher zählt hier nicht als voll.":"Wie viele ganze Portionen passen in den Vorrat?"}),
      writtenFraction("litres","Rest in Litern",Number(q.leftover.n),Number(q.leftover.d),
        {wrong:v=>v===share?"Das beschreibt den Anteil am Becher. Gesucht sind Liter.":"Ziehe die Menge in allen vollen Bechern vom Vorrat ab."}),
      writtenFraction("cup","Anteil am nächsten Becher",Number(q.fraction.n),Number(q.fraction.d),
        {wrong:v=>v===rest?"Das ist die Menge in Litern. Setze sie ins Verhältnis zum Fassungsvermögen.":"Vergleiche den Rest mit genau einem vollen Becher."})
    ]};
}
shortTest({decoration:false,steps:[
  {title:"Viertelliterbecher",
    question:"In der Flasche sind noch 5/6 Liter. Wir haben den Saft in den Messkrug gegossen. Wie viele Becher zu je 1/4 Liter lassen sich ganz füllen? Gib den Rest in Litern und als Anteil des nächsten Bechers jeweils als Bruch an.",
    ...counter([5,6],[1,4],"apple"),
    hint:"Wie viele Zwölftelliter sind im Krug? Wie viele passen in genau einen Becher?",
    solution:"5/6 l sind 10/12 l. In jeden Becher passen 3/12 l. Drei volle Becher fassen 9/12 l. Der letzte Zwölftelliter füllt einen von drei gleichen Teilen des nächsten Bechers. Also 3 volle Becher, 1/12 l Rest, 1/3 Becher."}
]},{
  title:"Johannisbeersaft",
  question:"Jetzt sind 4/5 Liter im Krug. Ein Becher fasst 3/10 Liter. Berechne die Anzahl der vollen Becher, den Rest in Litern und seinen Anteil am nächsten Becher. Gib beide Restangaben als Bruch an.",
  ...counter([4,5],[3,10],"berry"),
  hint:"Schreibe auch den Vorrat in Zehntellitern. Wie viele davon bleiben nach dem Füllen der ganzen Becher?",
  solution:"4/5 l sind 8/10 l. Zwei volle Becher fassen 6/10 l. Übrig bleiben 2/10 l = 1/5 l. In den nächsten Becher passen drei Zehntelliter. Zwei davon füllen 2/3 des Bechers."
});
