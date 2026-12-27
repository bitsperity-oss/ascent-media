import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { line,box,label,group,polygon } from "../../shared/math/view/draw.js";

function graph(a,b,n,unit){
  const g=plane([0,n],[0,8],[76,66,607,256]);
  const low=Math.min(a,b),high=Math.max(a,b);
  return ({ctx,p,m,model})=>{
    chart(ctx,p,g,{dx:unit==="s"?60:1,dy:2,xTitle:"Zeit in "+unit,yTitle:"Rate in l/min"});
    if(model.show){
      const left=g.x(0),top=g.y(low),width=g.sx*n;
      const rect=m.range(.1,1.3);
      box(ctx,left,top,width*rect,g.y(0)-top,p.other+"5b");
      line(ctx,[[left,top],[left+rect*width,top]],p.other,3.8);
      group(ctx,{opacity:m.range(1.3,2.4)},()=>{
        polygon(ctx,[g.point(0,a),g.point(n,b),g.point(b>a?n:0,low)],p.mark+"66",p.mark,2.4);
        line(ctx,[g.point(0,high),g.point(n,high)],p.mark,2,[7,6]);
        for(const v of [0,n])line(ctx,[g.point(v,low),g.point(v,high)],p.mark,2,[7,6]);
        label(ctx,"½",g.x(n*(a>b?.31:.69)),g.y(low+.34*(high-low)),{size:37,color:p.ink});
      });
    }
    series(ctx,p,g,[[0,a],[n,b]],{ink:p.ink,r:7});
  };
}
shortTest({lead:"Die Zuflussrate steigt linear in vier Minuten von 2 auf 6 l/min.",
  steps:[{title:"Wie viel hat die Pumpe geliefert?",question:"Berechne die gesamte Menge und die konstante Rate, die in derselben Zeit genauso viel liefern würde. Welche Eigenschaft des Bilds rechtfertigt deinen Weg?",
    widget:reveal({paper:"tide",paint:graph(2,6,4,"min"),alt:"Gerade von (0 | 2) bis (4 | 6).",
      explain:"Die Grundrate 2 ergibt ein Rechteck der Höhe 2. Darüber liegt das halbe Rechteck mit Höhe 4."}),
    fields:[number("litres","Menge",16,{unit:"l",wrong:"Weder die Anfangsrate noch die Endrate gilt vier Minuten lang. Zerlege die Fläche."}),
      number("mean","Gleichwertige konstante Rate",4,{unit:"l/min",wrong:"Dividiere die gelieferte Menge durch die gesamte Dauer."}),
      choice("why","Begründung",{ends:"Bei jeder wachsenden Kurve reichen die beiden Randwerte für den genauen Mittelwert.",
        triangle:"Die Gerade halbiert das Rechteck zwischen Anfangs- und Endrate.",slope:"Die Steigung der Geraden ist gleich der gesamten Menge."},"triangle",{wrong:"Eine gekrümmte Linie könnte durch dieselben Endpunkte gehen und eine andere Fläche einschließen."})],
    hint:"Zeichne zuerst den konstanten Anteil ein. Welche Form hat die zusätzliche Fläche darüber?",
    solution:"Das Grundrechteck liefert 4 · 2 = 8 l. Das Dreieck darüber hat Höhe 6−2 = 4 l/min und Fläche 4 · 4 / 2 = 8 l. Das sind zusammen 16 l. Gleichwertig wären 16 l / 4 min = 4 l/min."}]},
  {title:"Eine Leitung läuft aus",question:"Ein zweiter Zufluss sinkt in 300 Sekunden linear von 7 auf 1 l/min. Bestimme seine Gesamtmenge. Das Becken enthält anfangs 9 l und hat genug Platz. Wie viel enthält es danach?",
    widget:reveal({paper:"meadow",paint:graph(7,1,300,"s"),alt:"Zeitachse in Sekunden, Rate in Litern pro Minute. Die Gerade sinkt von 7 bis 1.",
      explain:"Die Grundrate ist 1 l/min. Das Dreieck darüber ist sechs Liter pro Minute hoch. Die Zeit entspricht fünf Minuten."}),
    fields:[number("time","Dauer",5,{unit:"min",wrong:"Wie viele volle Minuten passen in 300 Sekunden?"}),
      number("total","Zuflussmenge",20,{unit:"l",wrong:"Auch die sinkende Rate bleibt positiv. Die Fläche liegt oberhalb der Zeitachse."}),
      number("stock","Endbestand",29,{unit:"l",wrong:"Der Anfangsbestand gehört zum Endbestand, aber nicht zur Fläche des Zuflusses."})],
    hint:"Rechne erst in Minuten. Die mittlere Rate einer Geraden ist das arithmetische Mittel der beiden Randraten.",
    solution:"300 s sind 5 min. Die Grundrate liefert 5 · 1 = 5 l, das Dreieck zusätzlich 5 · 6 / 2 = 15 l. Trotz abnehmender Rate kommen 20 l hinzu. Das ergibt 29 l im Becken."});
