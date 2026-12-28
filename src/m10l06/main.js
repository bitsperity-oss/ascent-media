import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term,writing } from "../../shared/math/tasks/answer.js";
import { growthTerm } from "../../shared/math/tasks/growth-rule.js";
import { approachLimit } from "../../shared/math/models/forecast.js";
import { book } from "../../shared/math/view/book.js";
import { line,box,label,dot } from "../../shared/math/view/draw.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve,decimal } from "../../shared/math/view/plot.js";

const fern=approachLimit(8,12,15);
function strips({ctx,p,model}){
  for(const [i,x] of [8,12,15].entries()){
    const top=39+i*113;
    label(ctx,"Tag "+i,80,top+36,{size:25,color:p.ink});
    box(ctx,151,top,528,72,p.soft,6,p.ink);
    box(ctx,151,top,x*22,72,p.other,6);
    label(ctx,x,151+x*11,top+36,{size:31,color:p.paper});
    const gap=24-x;
    for(let k=1;k<4;k++){
      const a=151+(x+k*gap/4)*22;
      line(ctx,[[a,top+1],[a,top+71]],p.mark,2.4,[4,5]);
    }
    label(ctx,model.done?"Rest "+gap:"Rest",679-gap*11,top+36,{size:24,color:p.ink,max:158});
  }
  label(ctx,"Jeweils derselbe Anteil der Restfläche",380,372,{size:25,color:p.mark});
}
function trajectory({ctx,p,model}){
  const g=plane([0,5],[0,26],[69,60,604,245]);
  chart(ctx,p,g,{yTitle:"Fläche in cm²",xTitle:"Tag",dy:4});
  line(ctx,[g.point(0,24),g.point(5,24)],p.ink,2.6,[5,6]);
  curve(ctx,g,fern.value,p.other,{start:0,end:model.done?5:2,width:4,dash:[8,5]});
  for(let i=0;i<3;i++)dot(ctx,...g.point(i,fern.value(i)),8,p.ink,p.paper,2);
  if(model.done){
    const y=fern.next.number();
    dot(ctx,...g.point(3,y),10,p.paper,p.mark,4);
    label(ctx,"Prognose "+decimal(y),g.x(3),g.y(y)+45,{size:25,color:p.mark});
  }
}
function verdict({ctx,p,model}){
  const X=v=>70+(v-16.8)*608;
  line(ctx,[[X(16.8),318],[X(17.8),318]],p.ink,3);
  for(let i=0;i<=5;i++){
    const v=16.8+i*.2;
    line(ctx,[[X(v),309],[X(v),328]],p.ink,3);
    label(ctx,decimal(v),X(v),354,{size:25,color:p.ink});
  }
  line(ctx,[[X(17.25),64],[X(17.25),318]],p.ink,3,[6,6]);
  label(ctx,"Prognose 17,25",X(17.25),35,{size:28,color:p.ink});
  if(!model.done){
    box(ctx,X(17)-122,148,244,44,p.soft,8,p.grid);
    line(ctx,[[X(17),139],[X(17),201]],p.mark,4);
    label(ctx,"Anzeige ± 0,2",X(17),236,{size:26,color:p.mark,halo:p.paper});
    return;
  }
  for(const [i,v] of [17.1,17.3,17.6].entries()){
    const y=88+i*76,out=v>17.45,ink=out?p.mark:p.other;
    box(ctx,X(v)-121.6,y,243.2,42,ink,8);
    label(ctx,decimal(v),X(v),y+21,{size:26,color:p.paper});
    label(ctx,out?"schließt aus":"passt",out?X(16.95):X(17.67),y+21,{size:25,color:ink});
  }
}
exercise({decoration:false,
  lead:"Neue Modellannahme für den Farn. Wir rechnen jetzt mit 8, 12 und 15 cm² als exakten Werten an Tag 0, 1 und 2. Jeden Tag bedeckt der Farn einen festen Anteil k der noch freien Fläche bis zu einer Grenze G.",
  steps:[
    {title:"Welcher Anteil bleibt frei?",tag:"Muster",
      question:"Berechne die Zuwächse und ihren Faktor q. Der Zuwachs ist k mal die freie Fläche. Das gleiche k gilt jeden Tag. Welchen Anteil k der freien Fläche nimmt der Farn täglich ein?",
      paper:"linen",alt:"Die Flächen an den drei Tagen sind 8, 12 und 15 Quadratzentimeter.",
      paint({ctx,p,model}){
        book(ctx,p,[["Tag",0,1,2],["Fläche",8,12,15],["Zuwachs","–",model.done?4:null,model.done?3:null]],
          {weights:[1.6,1,1,1],y:65,h:82,size:31});
      },
      fields:[number("first","Erster Zuwachs",4,{unit:"cm²",wrong:"Berechne 12 − 8."}),
        number("second","Zweiter Zuwachs",3,{unit:"cm²",wrong:"Berechne 15 − 12."}),
        number("q","Faktor q der Zuwächse",fern.factor,{wrong:"Teile den zweiten Zuwachs durch den ersten. Nutze die Zuwächse statt der Flächen."}),
        number("k","Anteil k als Zahl von 0 bis 1",fern.share,{wrong:"Der verbleibende Anteil der Lücke ist q. Der neu bedeckte Anteil ergänzt ihn zu 1."})],
      hint:"Die Lücke R wird zu R − kR = (1 − k)R. Der nächste Zuwachs ist daher k(1 − k)R. Teile ihn durch kR.",
      solution:"Die Zuwächse sind 4 und 3 cm². Ihr Verhältnis ist 3/4. Wenn der Anteil k der Lücke verschwindet, bleibt der Anteil 1 − k übrig. Damit gilt 1 − k = 3/4 und k = 1/4."},
    {title:"Wie groß ist das ganze Fenster?",tag:"Modell",paper:"meadow",paint:strips,
      alt:"Zu den Flächen 8, 12 und 15 kommt jeweils eine Restfläche bis zur gemeinsamen Grenze. Jede Restfläche ist in vier gleiche Teile geteilt.",
      question:"Beim ersten Schritt bedeckt der Farn 4 cm² neu, also ein Viertel der anfänglichen Restfläche. Berechne diese Lücke und G. Stelle die Regel für den nächsten Flächenwert in Abhängigkeit von der jetzigen Fläche x auf.",
      fields:[number("gap","Freie Fläche an Tag 0",fern.gap,{unit:"cm²",wrong:"Viermal der erste Zuwachs ergibt die anfängliche Lücke."}),
        number("limit","Grenze G",fern.limit,{unit:"cm²",wrong:"Addiere Anfangsbestand und freie Fläche."}),
        term("rule","Nächste Fläche als Term in x","x","x+(24-x)/4",{wrong:"Addiere zu x ein Viertel des noch freien Teils G − x."})],
      hint:"Stelle zuerst 4 = (G − 8)/4 auf. Prüfe deinen Term mit x = 8 und x = 12.",
      solution:"Die Lücke beträgt 16 cm², die Grenze 8 + 16 = 24 cm². Aus x wird x + (24 − x)/4 = 0,75x + 6. Probe mit 8 und 12 liefert 12 und 15. Die Grenze ist ein Ergebnis dieser Modellannahme."},
    {title:"Eine Vorhersage auf zwei Wegen",tag:"Tag 3",paper:"tide",paint:trajectory,
      alt:"Drei Beobachtungen an den Tagen 0, 1 und 2. Die gestrichelte Grenze ist 24. Nach der Rechnung erscheint eine offene Prognosemarke.",
      question:"Berechne den dritten Zuwachs aus der Lücke bei 15 cm² und die Prognose für Tag 3. Gib außerdem die freie Restfläche R(t) als Exponentialterm an. Verwende * und ^.",
      fields:[number("increment","Dritter Zuwachs","9/4",{unit:"cm²",wrong:"Wie groß ist ein Viertel von 24 − 15?"}),
        number("prediction","Prognose für Tag 3",fern.next,{unit:"cm²",wrong:"Addiere den neuen Zuwachs zu 15."}),
        growthTerm("gapTerm","Freie Fläche R(t)","t",{a:16,q:.75},{name:"R",wrong:"Bei t = 0 ist die Lücke 16. Sie wird jeden Tag mit 3/4 multipliziert."})],
      hint:"Die Lücke folgt einer geometrischen Folge. Überprüfe, ob 24 − R(3) mit der Prognose aus der Schrittregel übereinstimmt.",
      solution:"Die Lücke von 9 cm² liefert 2,25 cm² Zuwachs. Also 15 + 2,25 = 17,25 cm². Mit R(t) = 16 · (3/4)ᵗ ergibt sich auch 24 − 16 · (3/4)³ = 17,25. Die offene Marke ist noch keine Messung."},
    {title:"Den Test vorab festlegen",tag:"Prüfplan",paper:"tide",paint:verdict,alt:"Zahlenstrahl von 16,8 bis 17,8. Die Prognose 17,25 ist markiert. Ein Messbereich reicht um 0,2 nach beiden Seiten.",
      question:"Die nächste Aufnahme soll einen Messbereich mit ±0,2 cm² liefern. Welche mögliche Anzeige würde deine exakte Prognose ausschließen? Schreibe ein kurzes Protokoll, das die Vorhersage, die Aufnahmebedingungen und den Umgang mit einem Fehlschlag festlegt.",
      fields:[choice("reject","Mögliche Anzeige an Tag 3",{m:"17,3 cm²",l:"17,1 cm²",h:"17,6 cm²"},"h",{wrong:"Bilde für jede mögliche Anzeige den geschlossenen Bereich und prüfe, ob 17,25 darin liegt."}),
        writing("plan","Mein Protokoll")],
      hint:"Halte Tag und Prognose vor dem Messen fest. Fotografiere unter denselben Bedingungen. Was muss der Vergleich ergeben, damit du die Regel überarbeitest?",
      solution:"Vor der Aufnahme notiere ich 17,25 cm² für Tag 3. Ich messe nach genau einem weiteren Tag mit gleichem Maßstab, Bildwinkel, Licht und derselben Flächendefinition. Bei 17,6 ± 0,2 cm² liegt 17,25 außerhalb von 17,4 bis 17,8. Dann prüfe ich die Messung und überarbeite bei bestätigter Abweichung die Annahmen. Eine neu angepasste Regel braucht eine neue Kontrolle. Ein Treffer wäre mit dem Modell vereinbar, aber kein Beweis für alle Tage.",
      criteria:["Meine Prognose steht vor der Messung fest.","Ich sichere die Vergleichbarkeit der Aufnahmen.","Ich vergleiche mit dem ganzen Messbereich.","Ich beschreibe eine Überarbeitung und eine neue unabhängige Kontrolle." ]}
  ]
});
