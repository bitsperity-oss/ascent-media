import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,multi } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { leafScale } from "../../shared/math/scenes/leaf-scale.js";

const compare=(answer,wrong)=>choice("which","Kopie im Vergleich zum Original",
  {less:"kürzer",equal:"gleich lang",more:"länger"},answer,{wrong});
exercise({decoration:false,steps:[
  {title:"Eine Zeichnung für den Rand",tag:"Kleiner",
    question:"Das Blatt misst ohne Stiel 12 cm. Für das Buch wird jede Länge mit 3/4 multipliziert. Sage die Wirkung voraus und berechne die neue Blattlänge.",
    widget:reveal(leafScale(3,4)),
    fields:[compare("less","3/4 ist weniger als ein Ganzes. Denk an drei von vier gleich langen Teilen."),
      number("length","Länge im Buch",9,{unit:"cm",wrong:"Teile zwölf Zentimeter in vier gleich lange Stücke und nimm davon drei."})],
    hint:"Ein Viertel von 12 cm sind 3 cm. Wie viele dieser Teile bleiben im Bild?",
    solution:"3/4 · 12 cm = 3 · 3 cm = 9 cm. Es fehlt ein Viertel der ursprünglichen Länge. Multiplikation kann eine positive Länge also verkleinern."},
  {title:"Eine Kopie für das Plakat",tag:"Größer",
    question:"Starte wieder bei 12 cm. Diesmal beträgt der Faktor 5/4. Wie lang wird das Blatt auf dem Plakat und warum?",
    widget:reveal(leafScale(5,4)),
    fields:[number("length","Länge auf dem Plakat",15,{unit:"cm",wrong:"Nimm fünfmal das gleiche Viertel der ursprünglichen 12 cm."}),
      choice("why","Was erklärt die Veränderung?",{add:"Ich nehme vier Viertel und noch ein Viertel des Originals.",up:"Beim Multiplizieren wächst jede Zahl.",extra:"Die 5 bedeutet fünf Zentimeter mehr."},"add",
        {wrong:"Der Faktor vergleicht Längen. Er gibt selbst keine Anzahl von Zentimetern an."})],
    hint:"5/4 ist ein Ganzes plus ein Viertel. Vergleiche mit der vorigen Zeichnung.",
    solution:"Vier Viertel ergeben wieder 12 cm. Ein weiteres Viertel bringt 3 cm dazu. 5/4 · 12 cm = 15 cm. Bei einer positiven Länge vergrößert ein Faktor über eins die Länge."},
  {title:"An der Grenze",tag:"Eins",
    question:"Welche Faktoren lassen die Länge des Originals unverändert? Markiere alle passenden Schreibweisen.",
    widget:reveal(leafScale(1,1)),
    fields:[multi("same","Die Länge bleibt 12 cm",{a:"1",b:"0",c:"4/4",d:"5/4",e:"12/12"},["a","c","e"],
      {wrong:"Welche Brüche sind genau eine ganze Einheit? Die Null bedeutet, dass nichts von der Länge bleibt."})],
    hint:"Die Zahl 1 kann viele verschiedene Namen haben.",
    solution:"Eine Kopie mit dem Faktor 1 ist genauso lang wie die Vorlage. Auch 4/4 und 12/12 sind 1. Keine Länge geht verloren oder kommt hinzu."},
  {title:"Das Bild verschwindet",tag:"Null",
    question:"Der Faktor fällt auf 0. Welche Länge ergibt sich rechnerisch? Welcher Satz über positive Ausgangslängen stimmt für alle vier Versuche?",
    widget:reveal(leafScale(0,1)),
    fields:[number("zero","Verbleibende Länge",0,{unit:"cm",wrong:"Kein einziges Mal die ursprüngliche Länge. Wie lang ist diese Strecke?"}),
      choice("rule","Eine Regel für alle Versuche",{a:"Jeder Bruch als Faktor verkleinert.",b:"Für die Wirkung zählt der Vergleich des nichtnegativen Faktors mit 1.",c:"Null als Faktor lässt alles gleich."},"b",
        {wrong:"3/4 und 5/4 stehen auf verschiedenen Seiten von eins. Beide sind Brüche."})],
    hint:"Vergleiche der Reihe nach 0, 3/4, 1 und 5/4 mit eins.",
    solution:"0 · 12 cm = 0 cm. Beide Enden der Strecke fallen zusammen. Für eine positive Länge gilt bei Faktoren ab null, dass unter 1 die Länge schrumpft, bei 1 gleich bleibt und über 1 wächst."}
],ending:"Überlege vor dem Ausrechnen, ob dein Ergebnis kleiner, gleich groß oder größer als die Ausgangsgröße sein muss."});
