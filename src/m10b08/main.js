import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { growthTerm } from "../../shared/math/tasks/growth-rule.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { exponential } from "../../shared/math/models/exp.js";
import { pairedPonds } from "../../shared/math/scenes/paired-ponds.js";
import { notation,pow,frac } from "../../shared/math/view/notation.js";
import { label,line,group } from "../../shared/math/view/draw.js";
import { expGraph } from "../../shared/math/view/exp.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,crosshair } from "../../shared/math/view/chart.js";
import { linear } from "../../shared/math/core/motion.js";

const a=exponential(6,2,0,3),b=exponential(48,.5,0,2);
const meet=Math.log(b.a/a.a)/(a.k-b.k),area=a.value(meet);
const ponds=pairedPonds(a,b,60);
function plot({ctx,p,m,model}){
  const g=plane([0,6],[0,50],[73,62,584,261]),t=model.show?m.range(0,4.2,linear)*6:0;
  chart(ctx,p,g,{yTitle:"Bedeckt in m²",xTitle:"Tage",dy:10});
  for(const [i,f] of [a,b].entries()){
    const ink=i?p.other:p.mark;
    expGraph(ctx,p,g,f,{to:t,marks:[0,1,2,3,4,5,6],ink,dash:i?[9,7]:[]});
    label(ctx,i?"B":"A",710,g.y(f.value(6)),{size:32,color:ink});
  }
  if(t>=meet)crosshair(ctx,p,g,meet,area,{r:9,ink:p.ink});
}
exercise({decoration:false,lead:"Zwei Teiche haben je 60 m² Oberfläche. In A verdoppeln sich 6 m² Wasserlinsen alle drei Tage. In B halbieren sich 48 m² alle zwei Tage. Für die kommenden sechs Tage nehmen wir stetige exponentielle Verläufe an.",
 steps:[
 {tag:"Modelle",title:"Drei Tage hier, zwei Tage dort",question:"Gib beide Flächen in Abhängigkeit von der Zeit t in Tagen ein. Nutze * für mal, ^ für hoch und Klammern um den Exponenten. Wie viel wächst in A bis Tag drei hinzu, wie viel verschwindet in B bis Tag zwei?",
  paper:"linen",alt:"Am Anfang ist ein Zehntel von A und vier Fünftel von B bedeckt.",
  paint:({ctx,p})=>ponds(ctx,p,0),
  fields:[growthTerm("a","A(t) in m²","t",{a:6,q:2,period:3},{wrong:"Bei t = 3 muss der Anfangsbestand genau einmal verdoppelt sein."}),
    growthTerm("b","B(t) in m²","t",{a:48,q:.5,period:2},{name:"B",wrong:"Bei t = 2 soll genau die Hälfte übrig sein. Prüfe das Vorzeichen oder den Kehrwert der Basis."}),
    number("gain","Zuwachs in A bis Tag 3",6,{unit:"m²",wrong:"Die Änderung ist die Differenz aus neuem Bestand und Startwert."}),
    number("loss","Verlust in B bis Tag 2",24,{unit:"m²",wrong:"Subtrahiere die Hälfte vom Anfangswert."})],
  hint:"t/3 zählt die Verdopplungen, t/2 die Halbierungen. Der Faktor 1/2 lässt sich als 2⁻¹ schreiben.",
  solution:"A(t) = 6 · 2^(t/3), B(t) = 48 · (1/2)^(t/2) = 48 · 2^(−t/2). Aus 6 m² werden 12 m², der Zuwachs beträgt 6 m². Aus 48 m² werden 24 m², der Verlust beträgt 24 m²."},
 {tag:"Gleichstand",title:"Nur eine Basis",question:"Setze beide Modelle gleich. Teile durch 6 und dann durch 2^(−t/2). Schreibe die Gleichung als 2^E = 2^r. Bestimme den Term E in t, die Zahl r und den exakten Zeitpunkt.",
  paper:"tide",alt:"Links steht 6 mal 2 hoch t Drittel, rechts 48 mal 2 hoch minus t Halbe. Darunter sind die Exponenten der gemeinsamen Basis gefragt.",
  paint({ctx,p,model}){
    notation(ctx,p,[6,"·",pow(2,frac("t",3)),"=",48,"·",pow(2,["−",frac("t",2)])],380,78,{size:44,width:671,height:111});
    line(ctx,[[67,160],[693,160]],p.grid,2);
    notation(ctx,p,[pow(2,model.done?frac("5t",6):"E"),"=",pow(2,model.done?3:"r")],380,248,{size:58,height:115});
    label(ctx,model.done?"5t / 6 = 3":"E = r",380,350,{size:34,color:p.mark});
  },
  fields:[term("e","E als Term in t","t","5t/6",{wrong:"Beim Dividieren ziehst du den Exponenten im Nenner ab. Dort steht −t/2."}),
   number("r","r",3,{wrong:"Rechts bleibt 48/6 = 8. Schreibe 8 als Potenz von 2."}),
   number("t","Zeit t",String(3.6),{unit:"Tage",wrong:"Setze die Exponenten gleich. Der gemeinsame Nenner von 2 und 3 ist 6."})],
  hint:"Es ergibt sich 2^(t/3 − (−t/2)) = 8. Gleiche Potenzen zur Basis zwei haben gleiche Exponenten.",
  solution:"E = t/3 + t/2 = 5t/6, r = 3. Aus 5t/6 = 3 folgt t = 18/5 = 3,6 Tage. Das entspricht 3 Tagen, 14 Stunden und 24 Minuten."},
 {tag:"Fläche",title:"Wie viel ist in jedem Teich bedeckt?",question:"Berechne die gemeinsame Fläche in einem Teich auf Hundertstel genau oder als Rechenausdruck. Wieso gibt es im Beobachtungszeitraum keinen zweiten Gleichstand?",
  widget:reveal({paper:"linen",duration:5.2,alt:"Die Teiche am Anfang.",explain:"Zum Zeitpunkt 3,6 Tage ist in beiden Teichen dieselbe Fläche von etwa 13,78 Quadratmetern bedeckt.",
   paint({ctx,p,m,model}){
     const u=m.range(0,4.6,linear);
     ponds(ctx,p,meet*u,{moving:m.t});
     if(model.show)group(ctx,{opacity:m.range(4.6,5.2)},()=>line(ctx,[[38,375],[722,375]],p.grid,2.4));
   }}),
  fields:[measured("area","Fläche je Teich",area,{tolerance:.005,unit:"m²",wrong:"Setze 3,6 in eine der Flächenfunktionen ein. Der Exponent in A ist 3,6/3."}),
   choice("why","Eindeutigkeit",{twice:"Bei jeder Verdopplung müssen beide wieder gleich groß sein.",strict:"A wächst streng und B fällt streng. Sobald A aufgeholt hat, bleibt A im Modell darüber.",sample:"Die beiden Anfangswerte sind verschieden, deshalb kann es nur einen Schnittpunkt geben."},"strict",{wrong:"Die Anfangswerte allein sagen wenig über spätere Schnittpunkte. Vergleiche die beiden Änderungsrichtungen."})],
  hint:"Berechne zum Beispiel 6*2^(3,6/3). Überlege, in welche Richtung sich die beiden Flächen nach dem Gleichstand bewegen.",
  solution:"Die gemeinsame Fläche beträgt 6 · 2^1,2 = 48 · 2^(−1,8) ≈ 13,78 m². Für jede spätere Zeit im Modell ist A größer und B kleiner als diese Fläche."},
 {tag:"Messtage",title:"Wird das Foto den Gleichstand zeigen?",question:"Eine Kamera fotografiert beide Teiche an den Tagen 0, 1, …, 6. An welchem Tag liegt A auf dem Foto erstmals vorne? Welchen Schluss lassen Modell und Fotos zu?",
  widget:reveal({paint:plot,paper:"meadow",duration:4.5,alt:"Zeit von null bis sechs Tagen, bedeckte Fläche in m².",explain:"Der Schnitt liegt zwischen den Messpunkten 3 und 4. Die erste ganzzahlige Zeit mit A über B ist Tag vier."}),
  fields:[number("day","Erster Tag mit A > B",4,{wrong:"Gesucht ist ein ganzzahliger Messzeitpunkt nach 3,6 Tagen."}),
    choice("claim","Reichweite",{permanent:"Auch in einem Jahr wird A sich unbegrenzt weiter verdoppeln.",miss:"Kein Foto trifft den Gleichstand. Die 3,6 Tage folgen aus der angenommenen Entwicklung zwischen den Fotos.",none:"Wenn kein Foto die Gleichheit zeigt, kann sie nie bestanden haben."},"miss",{wrong:"Ein Tag Abstand lässt Zwischenzeiten offen. Beachte auch die begrenzte Oberfläche jedes Teichs."})],
  hint:"Vergleiche Tag drei und vier. Prüfe, ob 3,6 selbst zu den Aufnahmezeiten gehört.",
  solution:"Am dritten Tag liegen 12 m² in A noch unter rund 16,97 m² in B. Am vierten Tag sind es rund 15,12 m² gegenüber 12 m². Keine Aufnahme zeigt den Schnitt selbst. Die Prognose ist zeitlich begrenzt, denn mehr als 60 m² kann der Teppich in A nicht bedecken."}
 ]});
