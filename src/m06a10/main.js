import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { numeral } from "../../shared/math/tasks/numeral.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { squareBorder } from "../../shared/math/scenes/square-border.js";
import { gnomon } from "../../shared/math/models/figurate.js";

const side=(id,n,wrong)=>numeral(id,n+"²",n*n,{wrong});
const edge=(id,n)=>numeral(id,"Neue Fliesen",gnomon(n).length,{wrong:v=>+v===2*n?
  "Die Ecke rechts oben gehört zur Reihe und zur Spalte. Zähle sie nur einmal.":
  "Lege zuerst die ganze obere Reihe. Welche Plätze rechts sind dann noch leer?"});

exercise({decoration:false,steps:[
  {title:"Eine Ecke für zwei Seiten",tag:"1 bis 5",
    question:"Das Viererquadrat besteht aus 16 Fliesen. Fülle im Kopf die blassen Plätze oben und rechts. Wie viele Fliesen kommen dazu? Wie viele liegen dann da?",
    widget:reveal(squareBorder(5)),fields:[edge("border",5),side("all",5,"Nimm die 16 Fliesen von vorher und den neuen Rand zusammen.")],
    hint:"Oben sind fünf Plätze. Rechts unter der Ecke liegen vier.",
    solution:"5 + 4 = 9 neue Fliesen. 16 + 9 = 25. Die ersten fünf Quadratzahlen sind 1, 4, 9, 16 und 25. Die Sprünge dazwischen sind 3, 5, 7 und 9."},
  {title:"Zwei Schritte ab sieben",tag:"6 bis 10",
    question:"Ein Siebenerquadrat besteht aus 49 Fliesen. Ergänze zwei Ränder nacheinander. Finde die beiden fehlenden Quadratzahlen.",
    widget:reveal(squareBorder(8,{blank:[8,9]})),
    fields:[side("eight",8,"Zu 49 kommen acht plus sieben."),side("nine",9,"Der nächste Rand ist um zwei Fliesen länger als der vorige.")],
    hint:"Der erste Rand hat 8 + 7 Plätze. Der zweite hat 9 + 8 Plätze.",
    solution:"49 + 15 = 64 und 64 + 17 = 81. Zur Probe kannst du vom Zehnerquadrat mit 100 Fliesen den Rand aus 19 Fliesen abziehen."},
  {title:"Jenseits des Einmaleins",tag:"11 bis 15",
    question:"Wie kommst du ohne schriftliches Malnehmen von 12² zu 13²? Trage die Anzahl für den Rand und für das ganze Quadrat ein.",
    widget:reveal(squareBorder(13)),fields:[edge("add",13),side("new",13,"Das alte Quadrat hat 144 Fliesen. Addiere den Rand nur einmal.")],
    hint:"Bei jedem neuen Rand wird die obere Reihe um eins länger und die rechte Spalte auch.",
    solution:"13 + 12 = 25 neue Fliesen. 144 + 25 = 169. Jeder Rand besteht aus zwei aufeinanderfolgenden Zahlen. Eine ist gerade und die andere ungerade. Ihre Summe ist immer ungerade."},
  {title:"Diesmal von außen nach innen",tag:"16 bis 20",
    question:"20² ist leicht zu berechnen. Entferne dann den äußersten Rand, um 19² zu finden. Wie viele Fliesen hast du vor und nach dem Entfernen?",
    widget:reveal(squareBorder(20,{blank:[19,20]})),
    fields:[side("last",20,"20² bedeutet 20 · 20. Rechne erst 2 · 2 und dann 10 · 10."),
      side("previous",19,"Der äußere Rand hat 20 + 19 Fliesen. Entferne ihn von 20².")],
    hint:"20 · 20 sind 4 Hunderter. Ein Rand mit 20 oben und 19 rechts hat eine Fliese weniger als 40.",
    solution:"20² = 400. Von 400 gehen 39 ab. Es bleiben 361. Das Bild zeigt die Probe in der anderen Richtung."},
  {title:"Die Kiste mit 350 Fliesen",tag:"Lücke",
    question:"Jemand behauptet, genau 350 gleiche Fliesen ergäben ein Quadrat ohne Lücken oder Überstand. Prüfe mit zwei benachbarten Quadratzahlen. Alle Fliesen sollen ganz bleiben und in geraden Reihen liegen.",
    widget:reveal(squareBorder(19,{first:18,rows:2,blank:[18,19]})),
    fields:[side("low",18,"18 · 18 ist 18 · 20 minus zweimal 18."),side("high",19,"Ergänze einen Rand mit 19 + 18 Plätzen."),
      choice("verdict","Welche Entscheidung ist begründet?",{fits:"Ja, 350 ist eine gerade Zahl.",gap:"Nein, 350 liegt zwischen zwei aufeinanderfolgenden Quadratzahlen.",end:"Nein, keine Quadratzahl endet auf 0."},"gap",
        {wrong:"100 ist eine gerade Quadratzahl mit Endziffer null. Untersuche die beiden Seitenlängen direkt neben der gesuchten."})],
    hint:"Das 18er-Quadrat passt in die Kiste. Reicht der Rest für einen ganzen neuen Rand?",
    solution:"18² = 324 und 19² = 361. Die 26 übrigen Fliesen reichen nicht für die 37 Plätze im Rand. Zwischen 18 und 19 gibt es keine weitere ganze Seitenlänge."}
],ending:"Mit einer bekannten Quadratzahl und ihrem Rand kannst du die nächste selbst finden."});
