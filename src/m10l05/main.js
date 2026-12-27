import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { firstPair } from "../../shared/math/models/forecast.js";
import { book } from "../../shared/math/view/book.js";
import { decimal } from "../../shared/math/view/plot.js";

function predictions(a,b,paper){
  const pair=firstPair(a,b);
  return {paper,alt:"Zwei Modellreihen beginnen mit "+a+" und "+b+". Die dritte Stelle bleibt bis zur Lösung frei.",
    paint({ctx,p,model}){
      const read=v=>model.done?decimal(v.number()):null;
      book(ctx,p,[["Zeitpunkt",0,1,2],["Differenz",a,b,read(pair.linearNext)],["Faktor",a,b,read(pair.geometricNext)]],
        {weights:[1.6,1,1,1],y:74,h:81,size:31});
    }};
}
shortTest({decoration:false,
  lead:"Die Fläche einer Kultur misst erst 10 und am nächsten Morgen 20 Einheiten. Die Zeitabstände sind gleich, die Messungen hier exakt.",
  steps:[{title:"Zwei Antworten für morgen",...predictions(10,20,"meadow"),
    question:"Berechne die nächste Fläche bei fester täglicher Differenz und bei festem täglichen Faktor. Angenommen, die dritte Messung beträgt genau 40. Was folgt daraus?",
    fields:[number("l","Feste Differenz",30,{wrong:"Addiere 20 − 10 zum heutigen Wert."}),
      number("e","Fester Faktor",40,{wrong:"Multipliziere 20 mit dem Faktor 20/10."}),
      choice("test","Messung 40",{always:"Damit ist Verdopplung für alle Tage bewiesen.",fits:"Die feste Differenz passt nicht. Die Verdopplung passt bisher.",none:"Beide Regeln passen, weil beide mit 10 und 20 beginnen."},"fits",{wrong:"Prüfe beide Vorhersagen für morgen. Was wissen wir über spätere Tage?"})],
    hint:"Welche Zahl addierst du beim ersten Schritt? Mit welchem Faktor multiplizierst du stattdessen?",
    solution:"Der Tageszuwachs 10 führt auf 20 + 10 = 30. Der Faktor 2 liefert 20 · 2 = 40. Die exakte 40 schließt den festen Zuwachs aus. Verdopplung erklärt diese Werte, andere Regeln sind weiterhin möglich."}]},
  {title:"Eine Farbe verblasst",...predictions(100,80,"clay"),
    question:"Ein Farbstoff liefert bei zwei Messungen im Stundenabstand die exakten Werte 100 und 80. Berechne die nächsten Werte für festen Verlust und festen Restanteil. Die dritte Messung liegt zwischen 61 und 63 einschließlich. Welche Regel passt?",
    fields:[number("d","Fester Verlust",60,{wrong:"Ziehe den ersten Verlust ein weiteres Mal ab."}),
      number("q","Fester Restanteil",64,{wrong:"80 % der 80 bleiben erhalten."}),
      choice("which","Vergleich",{left:"Nur der feste Verlust.",right:"Nur der feste Restanteil.",neither:"Beide exakten Vorhersagen liegen außerhalb."},"neither",{wrong:"Vergleiche jede Prognose mit beiden Grenzen des erlaubten Bereichs."})],
    hint:"Für die erste Regel beträgt die Differenz −20, für die zweite ist der Faktor kleiner als eins.",
    solution:"Der feste Verlust ergibt 80 − 20 = 60. Der feste Restanteil ergibt 80 · 0,8 = 64. 60 liegt unterhalb von 61, 64 oberhalb von 63. Keine der beiden exakten Regeln besteht die Kontrolle."});
