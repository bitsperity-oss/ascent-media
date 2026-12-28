import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,multi,writing } from "../../shared/math/tasks/answer.js";
import { numeral } from "../../shared/math/tasks/numeral.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { unfold } from "../../shared/math/scenes/unfold.js";
import { stickFence } from "../../shared/math/scenes/stick-fence.js";

function scene(kind,start,finish,explain){
  return reveal({...unfold({paper:"linen",body:254,start,finish,explain,
    alt:"Sechs Quadrate aus Stäben nebeneinander. Nachbarn teilen eine Seite. "+start,
    draw({ctx,progress}){
      stickFence(ctx,6,{kind:progress?kind:"plain",split:progress});
    }}),requireAnswer:true});
}

exercise({decoration:false,steps:[
  {title:"Wo ist das Holz geblieben?",tag:"Zaun",
    question:"Ein Stab reicht für genau eine Seite. Ben spart beim Bau, obwohl alle sechs Beete geschlossen bleiben. Wie viele Stäbe braucht er insgesamt und warum kommt er mit weniger als 24 aus?",
    widget:scene("shared","Mara rechnet  6 · 4 = 24","24 − 5 = 19","Fünf innere Stäbe gehören zu je zwei Beeten. Man braucht jeden nur einmal."),
    fields:[numeral("count","Stäbe",19,{wrong:v=>v==="24"?"Schau genau auf den Übergang von Beet eins zu Beet zwei. Wie viele Stäbe stehen dort?":"Ein einzelnes Beet braucht vier Stäbe. Wie viele kommen mit jedem Nachbarn dazu?"}),
      choice("why","Bens Erklärung",{open:"Die äußeren Seiten bleiben offen.",wall:"Ein Stab begrenzt oft zwei Beete.",end:"Das letzte Beet ist kleiner."},"wall",{wrong:"Prüfe am Bild, welche Seite von zwei Quadraten benutzt wird."})],
    hint:"Zähle die Grenzen zwischen zwei Nachbarn. In 6 · 4 ist jede solche Grenze doppelt enthalten.",
    solution:"Zwischen den sechs Beeten gibt es fünf gemeinsame Grenzen. In 24 ist jede zweimal enthalten. Wir ziehen die fünf Doppelzählungen ab und erhalten 19."},
  {title:"Wo macht die Klammer einen Unterschied?",tag:"Klammer",
    question:"Ein Rechenausdruck heißt Term. Bei 4 + 5 · 3 liest du „Vier plus das Produkt aus fünf und drei“. Beim zweiten Term werden erst vier und fünf addiert. Welchen Wert hat jeder Term?",
    widget:scene("first","4 + 5 · 3","4 + (5 · 3) = 19","Vier Stäbe ganz links, danach noch fünf Gruppen aus jeweils drei Stäben."),
    fields:[numeral("plain","4 + 5 · 3",19,{wrong:"Ohne Klammer geht Punkt vor Strich. Rechne zuerst das Produkt 5 · 3."}),
      numeral("round","(4 + 5) · 3",27,{wrong:"Die ganze Summe in der Klammer wird verdreifacht."})],
    hint:"Bei Ben ist das erste Beet schon mit vier Stäben fertig. Nur die fünf neuen Beete brauchen je drei.",
    solution:"4 + 5 · 3 = 4 + 15 = 19 passt zum Zaun. (4 + 5) · 3 = 9 · 3 = 27. Die Klammer macht hier die Summe 4 + 5 zum ersten Faktor des Produkts."},
  {title:"Ein Zaun, zwei Blickrichtungen",tag:"Umordnen",
    question:"Lies von links oder von oben. Wähle alle Terme aus, die jeden Stab genau einmal zählen.",
    widget:scene("lines","oben, unten, senkrecht","6 + 6 + (6 + 1) = 19","Oben und unten je sechs Stäbe, dazwischen und außen sieben senkrechte."),
    fields:[multi("ways","Welche Wege passen?",{left:"1 + 6 · 3",top:"6 + 6 + 7",apart:"3 · (6 + 1)",ends:"2 + 6 · 3"},["left","top"],
      {wrong:"Gehe mit dem Finger eine Reihe entlang. Schau dann von ganz links nach rechts. Zu welchem Beet gehört der allerletzte Stab?"})],
    hint:"Ein Weg zählt zuerst alle waagrechten Stäbe. Der andere beginnt mit dem linken Rand und ergänzt für jedes Beet drei Stäbe.",
    solution:"6 + 6 + (6 + 1) = (6 + 6 + 6) + 1. Wir dürfen die Klammer in der Summe verschieben. Das ist das Verbindungsgesetz. Aus 3 · 6 + 1 wird dann 1 + 6 · 3. Das Vertauschungsgesetz erlaubt, Summanden oder Faktoren zu tauschen. Bei Minus und Geteilt gilt das im Allgemeinen nicht."},
  {title:"Die Reihe wächst bis zum Teich",tag:"Übertragen",
    question:"In der langen Reihe stehen 30 Beete. Die Zeichnung zeigt nur sechs als Muster. Wie viele Stäbe brauchst du für alle 30? Erkläre in eigenen Worten, warum Bens Zählweise weiter gilt.",
    widget:scene("single","1 + 3 · (5 + 1)","1 + 3 · 5 + 3 · 1","Ein Randstab und sechs Dreiergruppen. Das Verteilungsgesetz erlaubt, die Gruppen in fünf und eine zu zerlegen."),
    fields:[numeral("more","Stäbe für 30 Beete",91,{wrong:"Der erste linke Stab ist nur einmal nötig. Wie viele Dreiergruppen kommen hinzu?"}),writing("proof","So zähle ich")],
    hint:"Beginne mit einem Stab ganz links. Dann baue bei jedem Beet die Seite oben, die Seite unten und die Seite rechts.",
    solution:"1 + 30 · 3 = 91. Jedes Beet übernimmt links die fertige Seite des Nachbarn. Auch 4 + 29 · 3 stimmt. Das Verteilungsgesetz verbindet die Wege. 3 · (29 + 1) = 3 · 29 + 3 · 1. Mit dem linken Rand werden aus den letzten drei Stäben vier.",
    criteria:["Ich erkläre, welche Seite zwei Nachbarn teilen.","Ich zeige, wo die Stäbe am Anfang und am Ende meiner Rechnung stecken."]}
],ending:"Wenn du einen Term liest, suche im Bild nach der Gruppe, die zuerst gezählt wird."});
