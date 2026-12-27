import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { scoreProcedure } from "../../shared/math/models/wilson.js";
import { plane } from "../../shared/math/models/plane.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { chart } from "../../shared/math/view/chart.js";
import { frac,pow } from "../../shared/math/view/notation.js";
import { curve,decimal,shade } from "../../shared/math/view/plot.js";
import { line,label,dot } from "../../shared/math/view/draw.js";

const tray=seedTray(10);
const P=scoreProcedure(100),interval=P.interval(80);
const g=plane([.68,.9],[-8,8],[66,51,621,247]),q=p=>1000*interval.cost(p);
const terms=reveal({paper:"meadow",duration:4,alt:"Quadrat von 0,8 minus p kleiner gleich 1,96 Quadrat mal p mal eins minus p durch 100.",
  explain:"Die beiden Quadrate liefern 0,64 und p². Der gemischte Beitrag ist −1,6p. Beim Herüberholen der rechten Seite wechselt jedes Vorzeichen.",
  paint({ctx,p,m,model}){
    const first=[pow("(0,8 − p)",2),"≤",frac([pow("1,96",2),"p(1 − p)"],100)];
    if(!model.show)mathLines(ctx,p,m,[[0,first],[0,["q(p) = ap² + bp + c ≤ 0"]]],{size:42});
    else mathLines(ctx,p,m,[[0,first],[.55,["0,64 − 1,6p + p² ≤ 0,038416(p − p²)"]],
      [1.65,["p² − 1,6p + 0,64 − 0,038416p + 0,038416p² ≤ 0"]],
      [2.4,["1,038416p² − 1,638416p + 0,64 ≤ 0"]]],{size:38});
  }});
const zeros=reveal({paper:"linen",duration:2.7,alt:"Parabel im Ausschnitt 0,68 bis 0,9. Vertikal ist der tausendfache Wert von q aufgetragen.",
  explain:"Der Teil unter der Nulllinie liegt zwischen den beiden Schnittpunkten, die selbst dazugehören.",
  paint({ctx,p,m,model}){
    chart(ctx,p,g,{dx:.04,dy:4,size:21,yTitle:"1000 · q(p)",xTitle:"p"});
    if(model.show)shade(ctx,g,q,interval.lo,interval.lo+(interval.hi-interval.lo)*m.range(0,2.4),p.other+"3e");
    line(ctx,[g.point(g.x0,0),g.point(g.x1,0)],p.ink,2.8);
    curve(ctx,g,q,p.other,{width:5});
    if(model.show)for(const [i,x] of [interval.lo,interval.hi].entries()){
      if(i&&m.t<2.2&&!m.reduced)continue;
      dot(ctx,...g.point(x,0),8.4,p.mark,p.paper,2.5);
      label(ctx,decimal(x),g.x(x)+(i?-19:19),g.y(0)-37,{size:25,color:p.mark,weight:600});
    }
    label(ctx,"q(p) = 1,038416p² − 1,638416p + 0,64",364,370,{size:26,max:611,color:p.ink});
  }});
function groups({ctx,p}){
  for(let i=0;i<10;i++)tray(ctx,203+(i%2)*354,44+66*Math.floor(i/2),339,Array(10).fill(Number(i!==3&&i!==8)));
  label(ctx,"10 Schalen   ·   pro Schale alles oder nichts",380,366,{size:27,color:p.ink,weight:600});
}
exercise({decoration:false,lead:"80 von 100 Samen sind gekeimt. Wir nehmen zunächst unabhängige Versuche mit derselben Chance p an. Verwende z = 1,96 und 0 ≤ p ≤ 1.",
  steps:[{tag:"Umformen",title:"Alles auf eine Seite",
    question:"Gegeben ist (0,8 − p)² ≤ 1,96² · p(1 − p)/100. Ziehe die rechte Seite links ab, ohne zusätzlich zu skalieren. Bestimme die Koeffizienten von q(p) = ap² + bp + c.",
    widget:calculation(terms,{example:"1,96^2/100"}),fields:[
      number("a","Koeffizient a", "1,038416",{wrong:"Beim Abziehen von p − p² wird der quadratische Beitrag positiv."}),
      number("b","Koeffizient b","-1,638416",{wrong:"Das gemischte Produkt ist −2 · 0,8p. Ziehe auch den linearen Term auf der rechten Seite ab."}),
      number("c","Konstante c","0,64",{wrong:"Welcher Wert bleibt bei p = 0?"})],
    hint:"Multipliziere erst das Quadrat aus und setze für 1,96²/100 einen gemeinsamen Faktor vor die Klammer. Denke an das Minus vor beiden Termen.",
    solution:"(0,8 − p)² = p² − 1,6p + 0,64. Subtrahiere 0,038416p und addiere 0,038416p². Damit ist q(p) = 1,038416p² − 1,638416p + 0,64. Gesucht ist q(p) ≤ 0."},
  {tag:"Lösung",title:"Wo gilt die Ungleichung?",
    question:"Bestimme die beiden Nullstellen auf vier Nachkommastellen. Der Graph zeigt 1000 · q(p). Nutze für die Feinarbeit die Lösungsformel oder prüfe nacheinander benachbarte Werte im Rechenfeld. Wo liegt die Lösungsmenge?",
    widget:calculation(zeros,{example:"(−b + √(b² − 4ac))/(2a) mit Zahlen"}),fields:[
      rounded("left","Kleinere Nullstelle",decimal(interval.lo,4),{wrong:"Setze bei der quadratischen Lösungsformel vor der Wurzel ein Minus. Runde erst nach der Division."}),
      rounded("right","Größere Nullstelle",decimal(interval.hi,4),{wrong:"Bei der größeren Nullstelle kommt die Wurzel zu −b hinzu. Teile den ganzen Zähler durch 2a."}),
      choice("part","Für die exakten Nullstellen gilt",{outside:"Die beiden Außenbereiche innerhalb von [0, 1] erfüllen die Ungleichung.",
        open:"Alle Werte zwischen den Nullstellen, ohne die Nullstellen selbst, bilden die Lösung.",
        closed:"Alle Werte zwischen den Nullstellen einschließlich beider Grenzen bilden die Lösung."},"closed",
        {wrong:"Teste p = 0,8. Darf die linke Seite der Ungleichung auch genau null sein?"})],
    hint:"Die Diskriminante ist b² − 4ac. Der positive Streckfaktor 1000 ändert weder Vorzeichen noch Nullstellen. Orientiere dich an der waagerechten Nulllinie.",
    solution:"Die Diskriminante ist 0,026062029056. Mit (1,638416 ± √0,026062029056)/2,076832 folgen etwa 0,711169 und 0,866634. Die Parabel öffnet sich nach oben. Daher reicht das geschlossene Wilson-Intervall gerundet von 0,7112 bis 0,8666. Das beobachtete h = 0,8 liegt darin."},
  {tag:"Abhängigkeit",title:"Wieder 80 Keimlinge",
    question:"In zehn getrennten Schalen keimen entweder alle zehn Samen oder keiner. Die Schalen sind untereinander unabhängig und haben dieselbe Chance p für vollen Erfolg. Acht Schalen sind grün. Bestimme die Zahl unabhängiger Versuche und den Anteil h. Erkläre an der Varianz, warum das vorige Intervall fraglich wird.",
    paper:"meadow",paint:groups,alt:"Zehn Schalen mit je zehn Plätzen. Acht sind vollständig grün, zwei vollständig ohne Keimung.",
    fields:[number("n","Unabhängige Versuche",10,{wrong:"Was lernst du über die neun anderen Samen, wenn ein Samen seiner Schale keimt?"}),
      number("h","Beobachteter Anteil",.8,{wrong:"Dividiere die Zahl voller Schalen durch zehn."}),
      writing("why","Wie wirkt sich die Kopplung auf die Streuung und die Breite aus?")],
    criteria:["Ich leite aus der Kopplung ab, dass der Anteil der Keimlinge gleich dem Anteil erfolgreicher Schalen ist.",
      "Ich vergleiche p(1 − p)/10 mit p(1 − p)/100 für 0 < p < 1.",
      "Ich erkläre, warum das Intervall mit n = 100 die Unsicherheit zu klein darstellt und warum auch die Normalnäherung neu geprüft werden muss."],
    hint:"Sei Y die Zahl voller Schalen. In den 100 Plätzen keimen genau 10Y Samen. Kürze 10Y/100. Für welche Zahl unabhängiger Versuche gilt die Varianzformel?",
    solution:"Y ist binomialverteilt mit n = 10. Der Anteil ist 10Y/100 = Y/10, hier 8/10 = 0,8. Seine Varianz p(1−p)/10 ist für 0 < p < 1 zehnmal so groß wie unter der Annahme von 100 unabhängigen Samen. Der Standardfehler wächst um √10. Das enge Intervall ist nicht gerechtfertigt. Bei nur zehn Schalen kann die Normalnäherung zudem ungenau sein."}
  ]});
