import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { halfBounds,neededHalvings } from "../../shared/math/models/halving-log.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { frac,pow,sub,notation } from "../../shared/math/view/notation.js";
import { label,line,box,arrow,dot,group } from "../../shared/math/view/draw.js";

const ten=halfBounds(1,10),target=neededHalvings(9,.02);
function extent({ctx,p,m,model}){
  label(ctx,"Eine beliebige Zeile der Schachtelung",380,48,{color:p.ink,size:30,face:"Fraunces"});
  box(ctx,86,127,588,26,p.other+"3a",3);
  line(ctx,[[86,140],[674,140]],p.other,5);
  for(const [x,txt] of [[86,"a"],[380,"m"],[674,"b"]]){
    dot(ctx,x,140,8,p.other,p.paper,2.4);label(ctx,txt,x,101,{color:p.ink,size:27});
  }
  if(!model.show)return;
  const t=m.range(0,1.5);
  for(const s of [-1,1])arrow(ctx,[380,184],[380+s*t*294,184],p.mark,4,14);
  group(ctx,{opacity:m.range(1,2.7)},()=>{
    notation(ctx,p,[sub("L",10),"=",frac(1,pow(2,10))],213,291,{size:40});
    notation(ctx,p,["|m − ξ| ≤",frac(sub("L",10),2)],528,291,{size:38,width:316,ink:p.mark});
  });
}
function budget({ctx,p,m,model}){
  const rows=[[0,[sub("L",0),"= 8 − (−1)"]],[0,["ε = 0,02"]]];
  if(model.show)rows.push([.2,[frac(9,pow(2,"n+1")),"≤",frac(1,50)]],[1.4,[pow(2,"n+1"),"≥ 450"]]);
  mathLines(ctx,p,m,rows,{size:39});
}
shortTest({decoration:false,lead:"Ein Anfangsintervall der Breite 1 wird zehnmal halbiert. Bei keinem Test trifft die Mitte genau. Wir zählen das Anfangsintervall als Zeile null.",
  steps:[{title:"Zwei verschiedene Längen",question:"Gib die Breite in Zeile 10 und die kleinste allein aus dieser Breite garantierte Fehlerschranke für die neue Mitte an. Wann sichert das Verfahren eine Nullstelle im jeweils behaltenen Intervall?",
    widget:reveal({paint:extent,paper:"meadow",alt:"Im Abschnitt von a bis b liegt m genau in der Mitte.",
      explain:"Die ganze Breite ist 1 geteilt durch 2 hoch 10. Der Abstand von m zum Rand ist die halbe Breite."}),
    fields:[number("width","Restbreite",ten.width,{wrong:"Lege eine Tabelle mit der Startbreite in Zeile null an. Multipliziere in jeder weiteren Zeile mit 1/2."}),
      number("error","Fehlerschranke der Mitte",ten.error,{wrong:"Wie weit ist der Rand von der Mitte entfernt? Die gesamte Breite ist eine gröbere Schranke."}),
      choice("when","Voraussetzung und Regel",{always:"Beliebige Funktion mit verschiedenem Vorzeichen an den Enden. Ich behalte die linke Hälfte.",
        sign:"Stetig auf dem ganzen Intervall, verschiedene Randvorzeichen. Trifft die Mitte nicht, behalte ich die Hälfte mit Wechsel.",
        small:"Stetige Funktion ohne weitere Bedingung. Ich behalte die Hälfte mit dem kleineren Betrag am Rand."},"sign",
        {wrong:"Prüfe, ob die Begründung auch auf eine Sprungfunktion passen würde. Darf der Vorzeichenwechsel verloren gehen?"})],
    hint:"Wende den Zwischenwertsatz nach jedem Schnitt neu an. Würde er für 1/x auf einem Intervall durch 0 gelten?",
    solution:"Die Breite ist 1/2¹⁰ = 1/1024, die schärfste allgemeine Grenze für den Fehler der Mitte ist 1/2048. Stetigkeit und verschiedene Randvorzeichen sichern eine Nullstelle. Jede behaltene Hälfte braucht wieder diesen Wechsel. Bei einem exakten Treffer endet die Suche."}]},
  {title:"Eine fallende Kurve",question:"g ist auf [−1, 8] stetig und streng fallend, g(−1) > 0 und g(8) < 0. An der ersten Mitte ist g positiv. Welche Hälfte bleibt? Nach wie vielen Halbierungen insgesamt ist ein Fehler von höchstens 0,02 allein durch die Breite gesichert? Es gibt keinen vorzeitigen Treffer.",
    widget:reveal({paint:budget,paper:"tide",alt:"Die Breite ist 8 minus minus 1. Die erlaubte Abweichung ist 0,02.",
      explain:"Neun geteilt durch zwei hoch n plus eins soll höchstens ein Fünfzigstel sein. Die Zweierpotenz muss mindestens 450 sein."}),
    fields:[choice("side","Erster Schritt",{left:"Die linke Hälfte, weil links der positive Wert steht.",right:"Die rechte Hälfte, denn dort stehen sich der positive Funktionswert in der Mitte und ein negativer Randwert gegenüber."},"right",
        {wrong:"Der Funktionswert in der Mitte ist positiv. Wo liegt der Rand mit dem anderen Vorzeichen?"}),
      number("n","Erste sichere Schrittzahl",target.n,{wrong:"Vergleiche die Potenzen von zwei mit 9/(2 · 0,02). Zähle ab der Breite 9."}),
      number("prev","Schranke einen Schritt zuvor",target.previous,{wrong:"Halbiere die Breite aus der vorherigen Zeile. Prüfe, dass sie den gewünschten Fehler noch nicht garantiert."})],
    hint:"Die Mitte teilt das Intervall, unabhängig davon, ob g wächst oder fällt. Die Grenze für den Fehler in Zeile null ist 4,5.",
    solution:"Die rechte Hälfte von 3,5 bis 8 bleibt. Die Schranke 9/2ⁿ⁺¹ soll höchstens 1/50 sein. Dafür braucht man 2ⁿ⁺¹ ≥ 450. Bei n = 7 ist 9/256 noch zu groß. Bei n = 8 reicht 9/512. Das schließt eine zufällig schon früher sehr genaue Mitte nicht aus."});
