import {exercise} from "../../shared/math/tasks/exercise.js";
import {number,choice} from "../../shared/math/tasks/answer.js";
import {adjust} from "../../shared/math/tasks/adjust.js";
import {workedScene} from "../../shared/math/tasks/worked-scene.js";
import {before,early,late,changed,checkWall,small,large} from "./garden.js";
import {twoHarvests,catchRain,fewer,setDivider,otherGarden,evidence} from "./table.js";

const count=(id,label,q,wrong)=>number(id,label,String(q),{wrong,keypad:"numeric"});
const ml=(id,label,q,wrong)=>number(id,label,String(q),{wrong,keypad:"decimal",unit:"ml"});
const plan="Ein quadratischer Regenkasten von oben. Jede Seite ist 1 m lang. Die Wand verläuft von oben nach unten.";
const control="Breite links";
const instrument=adjust({
  controls:[{key:"divider",label:control,min:1,max:99,start:75,format:v=>v+" cm"}],
  paint:setDivider,alt:plan,
  describe:({divider})=>divider+" cm für acht Pflanzen links und "+(100-divider)+" cm für zwei Pflanzen rechts."
});

exercise({decoration:false,steps:[
  {title:"Vier Schalen, zwei Ernten",tag:"Hälften",
    question:"In jeder Schale liegen sechs Bohnen. Die ersten drei Schalen stammen vom linken Beet, die letzte vom rechten. Jedes Kind darf die Hälfte der Ernte seines Beets aussäen. Wie viele Bohnen sind das jeweils?",
    widget:workedScene(twoHarvests,"Links drei Schalen mit je sechs Bohnen, rechts eine Schale mit sechs Bohnen.",
      "Aus jeder Schale wandern drei Bohnen nach unten. Links liegen dreimal drei und rechts einmal drei für die Aussaat.",3.9),
    fields:[count("a","Aussaat links",before.left,v=>v==="12"?"Du halbierst alle 24 Bohnen. Welche Schalen gehören zum linken Beet?":"Aus jeder der drei Schalen wird die Hälfte ausgesät."),
      count("b","Aussaat rechts",before.right,"Das rechte Kind hat nur eine eigene Schale. Nimm daraus eine Hälfte.")],
    hint:"Decke mit der Hand in jeder Schale eine der beiden Reihen ab. Zähle für jedes Beet getrennt.",
    solution:"Links sind es 18 Bohnen, rechts 6. Die Hälften sind 9 und 3. Beides stimmt. Erst wenn wir von derselben Ernte sprechen, müssen beide Hälften gleich viele Bohnen enthalten."},
  {title:"Wohin fällt der Regen?",tag:"Kasten",
    question:"Die waagerechte Öffnung ist 1 m lang und 1 m breit. Die dünne Trennwand steht 75 cm vom linken Rand entfernt. Es fallen gleichmäßig 1,2 mm Regen. Alles bleibt im Kasten. Aus jedem Fach heben wir die Hälfte für morgen auf. Wie viel Wasser bekommen die beiden Beete heute?",
    widget:workedScene(catchRain,plan+" Das linke Fach ist 75 cm breit, das rechte 25 cm.",
      "Von insgesamt 1 200 ml fallen 900 ml nach links und 300 ml nach rechts. Je die Hälfte wird gegossen, also 450 und 150 ml.",4.45),
    fields:[ml("all","Im ganzen Kasten vor dem Gießen",early.rain,v=>/^1[.,]2$/.test(v)?"In Litern stimmt das. Hier passen tausend Milliliter in einen Liter.":"Ein Millimeter auf einem Quadratmeter ergibt einen Liter."),
      ml("west","Heute für das linke Beet",early.a.pour,v=>v==="900"?"So viel fällt links in den Kasten. Welche Hälfte bleibt für morgen?":"75 von 100 cm bedeuten bei gleicher Länge drei Viertel der Fläche. Halbiere erst danach."),
      ml("east","Heute für das rechte Beet",early.b.pour,"Rechts landet ein Viertel des gesamten Regens. Die Hälfte davon bleibt im Kasten.")],
    hint:"Zeichne vier gleich breite Streifen. Wie viel von den 1,2 Litern entfällt auf einen Streifen? Wie viele Streifen bekommt jede Seite?",
    solution:"1,2 mm auf 1 m² ergeben 1,2 l oder 1 200 ml. Jeder Streifen von 25 cm Breite fängt 300 ml auf. Von den 900 ml links gießen wir 450 ml, von den 300 ml rechts 150 ml. Zusammen sind das 600 ml."},
  {title:"Auf jeder Seite eine weniger",tag:"Umzug",
    question:"Alle Bohnen sind aufgegangen. Bei neun Pflanzen links und drei rechts bekäme jede 50 ml. Vor dem Gießen kommt aus jedem Beet eine Pflanze in den Schulgarten nebenan. Wir verteilen weiterhin 450 ml links und 150 ml rechts gleichmäßig im jeweiligen Beet. Wie viel bekommt jetzt eine einzelne Pflanze?",
    widget:workedScene(fewer,"Vor dem Umzug stehen links neun und rechts drei Pflanzen. Bereit stehen 450 und 150 ml.",
      "Nach dem Umzug teilen acht Pflanzen links 450 ml und zwei rechts 150 ml. Das sind links 56,25 ml und rechts 75 ml je Pflanze.",4.4),
    fields:[ml("plantA","Je Pflanze links",late.a.each,v=>v==="60"?"Das ginge mit einem gemeinsamen Vorrat. Links hast du nur 450 ml.":"Links sind es jetzt acht Pflanzen. Du darfst auch die Division eingeben."),
      ml("plantB","Je Pflanze rechts",late.b.each,"Rechts bleiben von drei Pflanzen zwei. Verteile nur die rechte Portion.")],
    hint:"Decke in jedem Beet eine Pflanze ab. Teile die Wassermenge des Beets durch die Zahl der übrigen Pflanzen.",
    solution:"Links gibt es 450 : 8 = 56,25 ml, rechts 150 : 2 = 75 ml pro Pflanze. Vorher standen links dreimal so viele Pflanzen wie rechts. Jetzt sind es viermal so viele. Die alte Wand teilt den Regen immer noch im Verhältnis 3 zu 1."},
  {title:"Verschiebe die Trennwand",tag:"Bau",
    question:"Der Kasten ist wieder leer. Stell die Wand für einen neuen Regentag ein. Links stehen acht Pflanzen, rechts zwei. Bei wieder 1,2 mm Regen sind heute insgesamt 600 ml zum Gießen bestimmt. In jedem Fach bleibt die andere Hälfte. Jede Pflanze soll gleich viel bekommen. Wie viele Milliliter sind das?",
    widget:workedScene(setDivider,plan+" Die Breite für die acht Pflanzen links ist verstellbar.",
      "Die Wand steht 80 cm vom linken Rand. Links stehen 480 ml für acht Pflanzen bereit, rechts 120 ml für zwei. Jede bekommt 60 ml.",4.4,{instrument}),
    fields:[ml("dose","Für jede Pflanze",changed.each,v=>v==="120"?"Die andere Hälfte spart ihr für morgen.":"Teile das Wasser für heute durch die Zahl aller Pflanzen.")],
    validate:checkWall,
    hint:"Stell dir zehn gleich breite Streifen vor, einen für jede Pflanze. Wie viele Streifen müssen zur linken Seite führen?",
    solution:"600 : 10 = 60 ml je Pflanze. Links werden 8 · 60 = 480 ml gebraucht, rechts 2 · 60 = 120 ml. Acht von zehn Streifen sind 80 cm breit. Dann leitet jedes Fach genau die richtige Menge in sein Beet."},
  {title:"Nur eine Spur im Garten",tag:"Spur",
    question:"Nebenan steht im gleichen Kasten die Wand bei 60 cm von links. In beiden Beeten wachsen zusammen höchstens zwölf Pflanzen, in jedem mindestens eine. Es hat gleichmäßig geregnet. Jedes Beet nutzt die Hälfte seines Wassers vollständig zum Gießen. Jede Pflanze erhält gleich viel und mehr als null. Wie klein und wie groß kann die Gesamtzahl sein?",
    widget:workedScene(otherGarden,plan+" Links sind es 60 cm, rechts 40 cm. Es gibt höchstens zwölf Pflanzen.",
      "Eine vollständige Gruppe besteht aus drei Pflanzen links und zwei rechts. Eine Gruppe ergibt fünf und zwei Gruppen ergeben zehn Pflanzen.",4.6),
    fields:[count("few","Kleinste Gesamtzahl",small.left+small.right,"Kürze 60 zu 40. Wie viele Pflanzen umfasst eine vollständige Gruppe aus beiden Beeten?"),
      count("many","Größte Gesamtzahl",large.left+large.right,v=>v==="12"?"Wie viele von zwölf Pflanzen müssten links stehen? Es müssen ganze Pflanzen sein.":"Wiederhole immer die ganze Gruppe. Versuche auch die nächstgrößere Gruppe.")],
    hint:"Je 20 cm Breite bilden einen gleich großen Abschnitt. Wie viele solcher Abschnitte hat jedes Fach? Finde dann eine zweite Lösung, indem du beide Pflanzenzahlen verdoppelst.",
    solution:"60 zu 40 kürzt sich auf 3 zu 2. Drei Fünftel aller Pflanzen stehen links. Dafür muss die Gesamtzahl durch fünf teilbar sein. Bei höchstens zwölf Pflanzen bleiben nur 5 und 10. Das sind links und rechts 3 und 2 oder 6 und 4."},
  {title:"Was der Messbecher verrät",tag:"Probe",
    question:"Die Wand bleibt bei 60 cm. Im Heft steht „60 ml pro Pflanze“. Bei 1,2 mm Regen und derselben Regel zum Sparen passt nur einer der beiden Gärten. Welcher? Finde danach eine Regenhöhe, bei der auch der kleinere Garten genau 60 ml je Pflanze erhielte.",
    widget:workedScene(evidence,"Ein Garten mit fünf und einer mit zehn Pflanzen. Die Regenhöhe ist noch nicht zugeordnet. In beiden wird die Hälfte des Wassers verwendet.",
      "Bei 0,6 mm Regen im kleinen und 1,2 mm im großen Garten bekommt jede Pflanze 60 ml. Die beiden Messbecher zeigen denselben Stand.",4.5),
    fields:[count("plants","Pflanzen bei 1,2 mm Regen",10,"Halbiere die gesammelten 1 200 ml. Wie viele Portionen zu je 60 ml sind das?"),
      number("depth","Regenhöhe für fünf Pflanzen","3/5",{unit:"mm",keypad:"decimal",wrong:v=>/^0[.,]3$/.test(v)?"300 ml sind zum Gießen. Denke auch an den Vorrat für morgen.":"Fünf Pflanzen brauchen zusammen 300 ml zum Gießen. Wie viel muss der ganze Quadratmeter sammeln?"}),
      choice("know","Was folgt aus den 60 ml allein, wenn die Regenhöhe fehlt?",{
        single:"Es müssen zehn Pflanzen sein.",
        unknown:"Beide Gärten sind möglich.",
        equal:"Beide Gärten brauchen dafür dieselbe Regenhöhe."
      },"unknown",{wrong:"Setze deine beiden Regenhöhen in Gedanken ein. Welche Angabe kann man am Füllstand allein erkennen?"})],
    hint:"Rechne einmal vorwärts vom Regen zu den Portionen und einmal rückwärts von fünf Portionen zum Regen.",
    solution:"Bei 1,2 mm stehen 600 ml zum Gießen bereit. Das reicht für zehn Portionen zu 60 ml. Fünf Pflanzen brauchen nur 300 ml. Mit ebenso viel Vorrat für morgen sind das 600 ml Regenwasser auf 1 m², also 0,6 mm. Ohne die Regenhöhe lässt der Becher beide Möglichkeiten offen."}
],ending:"Eine Hälfte braucht ein Ganzes. Für die Wassermenge pro Pflanze brauchst du außerdem die Zahl der Pflanzen, die sich diese Hälfte teilen."});
