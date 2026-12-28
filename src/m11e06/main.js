import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve } from "../../shared/math/view/plot.js";
import { dot,line,label } from "../../shared/math/view/draw.js";

function look(f,a,alt,explain){
  const y=f.value(a),g=plane([a-1.6,a+1.6],[y-4,y+4],[72,66,602,255]);
  return reveal({paper:"linen",duration:3.5,alt,explain,paint({ctx,p,m,model}){
    chart(ctx,p,g,{dx:.5,dy:2,yTitle:"Höhe",xTitle:"x",size:21});
    line(ctx,[g.point(a-1.6,y),g.point(a+1.6,y)],p.other,3.8,[9,5]);
    if(model.show){
      const h=1.6*m.range(0,3);
      if(h>0)curve(ctx,g,f.value,p.mark,{width:5.6,start:a-h,end:a+h});
      for(const x of [a-h,a+h])dot(ctx,...g.point(x,f.value(x)),6,p.mark);
    }
    label(ctx,"Tangente",588,g.y(y)+(f.value(a+1)>y?26:-26),{size:26,color:p.other});
    dot(ctx,...g.point(a,y),8,p.glow,p.ink,3);
  }});
}
shortTest({lead:"Die Funktion f(x) = x³ ist auf ℝ definiert. In der Mitte siehst du erst nur den Punkt (0 | 0) mit seiner Tangente.",decoration:false,
  steps:[{title:"Waagerecht am Ursprung",question:"Gib f′(x) an. Liegt bei null ein Extremum? Was folgt aus diesem Beispiel für den Satz über positive Steigungen?",
    widget:look(schoolPolynomial("x³"),0,"Waagerechte Tangente am Ursprung.","Die dritte Potenz kommt von unten und verlässt den Punkt nach oben."),
    fields:[term("d","f′(x)","x","3x²",{wrong:"Nimm die Hochzahl 3 als Faktor und verkleinere sie im Exponenten um eins."}),
      choice("type","Bei 0",{low:"Ein Tiefpunkt, weil f′(0) = 0.",high:"Ein Hochpunkt, weil die Steigung vorher sinkt.",rise:"Kein Extremum. Für jedes h > 0 gilt f(−h) < f(0) < f(h)."},"rise",{wrong:"Liegen in jeder Umgebung von null sowohl kleinere als auch größere Funktionswerte?"}),
      choice("logic","Überall positive Ableitung auf einem offenen Intervall ist für strenges Wachstum …",{a:"hinreichend, aber nicht notwendig.",b:"notwendig und hinreichend.",c:"weder notwendig noch hinreichend."},"a",{wrong:"Prüfe die Richtung der Folgerung. Reicht f′ > 0? Muss bei strengem Wachstum wirklich jede Steigung positiv sein?"})],
    hint:"Prüfe die Vorzeichen der Ableitung links und rechts von null. Bei −h und h liegen die Werte auf verschiedenen Seiten von f(0).",
    solution:"f′(x) = 3x² ist auf beiden Seiten positiv. Bei 0 liegt kein Extremum. Für a < b gilt b³ − a³ = (b − a)·((a + b/2)² + 3b²/4) > 0. Die Klammer könnte nur für a = b = 0 verschwinden. Also wächst f streng, obwohl f′(0) = 0. Überall positive Ableitung reicht aus und ist nicht notwendig."}]},
  {title:"Eine Spur hinter der Kuppe",question:"Nun gilt g(x) = 1 − (x − 2)³ auf ℝ. Gib g(2) und den Ableitungsterm an. Welche Aussage gilt für die gesamte Kurve?",
    widget:look(schoolPolynomial("1-(x-2)^3"),2,"Waagerechte Tangente durch den Punkt bei x gleich zwei.","Der Graph fällt links und rechts der Stelle 2. Die Wende liegt auf der Höhe eins."),
    fields:[number("y","g(2)",1,{wrong:"Setze 2 in die Klammer ein. Welcher Summand bleibt übrig?"}),
      term("rate","g′(x)","x","-3(x-2)^2",{wrong:"Entwickle den Ausgangsterm zu 9 − 12x + 6x² − x³. Leite jeden Summanden einzeln ab."}),
      choice("direction","Ganze Kurve",{turn:"Bei 2 folgt ein Hochpunkt, weil die Tangente waagerecht ist.",drop:"Die Kurve fällt streng. Bei 2 verschwindet die Steigung ohne Vorzeichenwechsel.",rise:"Die Kurve steigt ab 2 wieder streng."},"drop",{wrong:"Prüfe die Ableitung für x < 2 und für x > 2. Welche Wirkung hat das Minus vor der dritten Potenz?"})],
    hint:"Verschiebe die dritte Potenz um zwei nach rechts. Das Minus spiegelt den Graphen an der x-Achse. Welche Richtung ergibt das?",
    solution:"g(2) = 1 und g′(x) = −3x² + 12x − 12 = −3(x − 2)². Die Ableitung ist außer bei 2 negativ. Für a < b bleibt a − 2 < b − 2 beim Kubieren erhalten. Das Minus vor der dritten Potenz kehrt die Reihenfolge um. Das Addieren von 1 erhält diese neue Reihenfolge. Daher fällt g streng und hat bei 2 kein Extremum."});
