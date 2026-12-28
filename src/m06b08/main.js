import { exercise } from "../../shared/math/tasks/exercise.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { betweenFractions } from "../../shared/math/tasks/between-fractions.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { fractionWindow } from "../../shared/math/models/fraction-window.js";
import { enlargedGap } from "../../shared/math/scenes/fraction-window.js";

const first=fractionWindow(new Q(3,5),new Q(4,5));
const second=fractionWindow(new Q(2,3),new Q(3,4));
exercise({decoration:false,steps:[
  {title:"Gibt es einen nächsten Bruch?",tag:"Lücke",
    question:"Die beiden offenen Kreise zeigen 3/5 und 4/5. Gib irgendeinen Bruch an, der echt dazwischen liegt, also größer als 3/5 und kleiner als 4/5 ist.",
    widget:reveal(enlargedGap(first,5,{key:"gap",alt:"Das Stück zwischen der dritten und vierten Fünftelmarke ist unten vergrößert. Die Randpunkte sind ausgeschlossen.",
      explain:"Eine mögliche Lösung liegt genau in der Mitte zwischen den beiden Marken. Auch andere Punkte im Inneren zählen."})),
    fields:[betweenFractions("gap",first)],
    hint:"Halbiere jedes Fünftel. Wie viele Zehntel sind 3/5, wie viele sind 4/5?",
    solution:"Ein möglicher Weg ist 3/5 = 6/10 und 4/5 = 8/10. Jetzt passt 7/10 dazwischen. Auch 13/20 liegt dazwischen, denn die Grenzen sind 12/20 und 16/20."},
  {title:"Zwei verschiedene Nenner",tag:"Umteilen",
    question:"Zwischen 2/3 und 3/4 soll eine neue Marke stehen. Drittel und Viertel lassen sich beide in Zwölftel umbenennen. Wie viele Vierundzwanzigstel sind es jeweils? Gib dann einen Bruch im Inneren an.",
    widget:reveal(enlargedGap(second,12,{key:"mid",alt:"Vergrößerter Abstand von zwei Dritteln bis drei Vierteln. Die obere Skala hat zwölf Abschnitte.",
      explain:"Zwei Drittel entsprechen 16/24, drei Viertel entsprechen 18/24. Dazwischen liegt zum Beispiel 17/24."})),
    fields:[writtenFraction("lo","Linker Rand in Vierundzwanzigsteln",2,3,{denominator:24,wrong:"Jedes Drittel umfasst acht Vierundzwanzigstel."}),
      writtenFraction("hi","Rechter Rand in Vierundzwanzigsteln",3,4,{denominator:24,wrong:"Jedes Viertel umfasst sechs Vierundzwanzigstel."}),
      betweenFractions("mid",second,"Ein Bruch dazwischen")],
    hint:"2/3 sind 8/12 und 3/4 sind 9/12. Teile wieder jeden Abschnitt in zwei.",
    solution:"2/3 = 8/12 = 16/24. Daneben ist 3/4 = 9/12 = 18/24. Zwischen den geraden Zählern liegt die 17. Der Bruch 17/24 ist eine mögliche Lösung."},
  proof({title:"Kann der Platz ausgehen?",tag:"Beweis",
    question:"Zwischen zwei verschiedenen positiven Brüchen liegt immer ein weiterer Bruch. Ordne die passenden Karten zum Beweis oder erkläre es selbst. Warum findest du sogar unendlich viele?",
    cards:{
      next:{text:"Erhöhe den kleineren geraden Zähler um eins. Er bleibt kleiner als der größere gerade Zähler.",needs:["twice"]},
      pair:{text:"Ordne die beiden Brüche. Erweitere jeden mit dem Nenner des anderen. Jetzt haben beide denselben Nenner."},
      stop:{text:"Zeigt die Lupe nichts mehr, liegen keine weiteren Brüche dazwischen.",error:"Die Lupe hat begrenzt viele Bildpunkte. Wie fein du die Brüche einteilen darfst, hängt davon nicht ab."},
      repeat:{text:"Nimm die linke Grenze und den neuen Bruch als nächstes Paar. So findest du immer wieder eine neue Zahl dazwischen.",needs:["inner"]},
      twice:{text:"Erweitere beide Brüche mit zwei. Ihre Zähler sind nun verschieden und gerade.",needs:["pair"]},
      inner:{text:"Behalte den gemeinsamen Nenner. Mit dem neuen Zähler liegt der Bruch echt zwischen beiden Grenzen.",needs:["next"]}},
    hint:"Mit gleichem Nenner entscheidet der Zähler. Wie erzeugst du garantiert zwischen den beiden Zählern eine weitere ganze Zahl?",
    criteria:["Ich habe zwei verschiedene positive Brüche mit demselben Nenner dargestellt.",
      "Ich habe begründet, warum ein neuer Zähler streng zwischen den beiden anderen liegt.",
      "Ich kann den Schritt mit einer kleineren Lücke wiederholen und erhalte jedes Mal einen neuen Bruch."],
    solution:"Die Nenner lassen sich immer angleichen, etwa durch ihr Produkt. Erweitere dann beide Brüche mit 2. Zwei verschiedene gerade Zähler haben mindestens Abstand 2. Zähle zum kleineren genau 1 dazu und behalte den Nenner. Das ergibt einen Bruch dazwischen. Wiederhole es links vom neuen Bruch. Jeder Treffer ist kleiner als der vorige und bleibt größer als die linke Grenze."})
],ending:"Zwischen zwei verschiedenen Brüchen findest du immer neue Brüche. Man nennt das die Dichte der rationalen Zahlen. Hier haben wir es für positive Brüche gezeigt."});
