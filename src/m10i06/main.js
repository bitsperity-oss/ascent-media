import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { cages } from "../../shared/math/scenes/cages.js";
import { book } from "../../shared/math/view/book.js";

const field=cages();
exercise({decoration:false,
  lead:"Unsere Frage für den nächsten Sommer lautet, ob der Zugang von Bienen die Chance erhöht, dass aus einer markierten Blüte eine Frucht entsteht. Entwirf einen Modellversuch.",
  steps:[
    {title:"Den Zugang gezielt verändern",tag:"Auslosen",paper:"meadow",
      question:"Es gibt zwölf Paare gleichartiger Käfige. Die Pflanzen eines Paares sind nach Sorte, Entwicklungsstand und Lage vergleichbar. Wähle eine Zuteilung, eine Kontrolle und die Einheit der Wiederholung.",
      alt:"Zwei gleich gebaute Käfige mit vergleichbaren Pflanzen. Bei einem haben Bienen Zugang, beim anderen fehlen sie.",
      paint:({ctx})=>field(ctx),
      fields:[choice("lots","Wer bekommt Zugang?",{bright:"Immer die hellere Seite.",random:"Für jedes Paar neu per Münzwurf genau einen der beiden Käfige bestimmen.",first:"Bei allen Paaren immer der linke Käfig."},"random",{wrong:"Verhindere, dass Zugang und Standort systematisch zusammenfallen."}),
        choice("control","Vergleichsgruppe",{bare:"Eine ungeschützte Fläche neben dem Käfig.",shade:"Ein abgedunkelter Käfig ohne Blüten.",mesh:"Gleiche Einhausung und Handhabung, aber ohne Bienen. Licht, Wasser und Temperatur abgleichen."},"mesh",{wrong:"Auch das Netz kann Schatten werfen. Trenne diese Wirkung möglichst vom Bienenzugang."}),
        choice("repeat","Unabhängige Wiederholung",{many:"Die zwölf getrennten Paare mit eigener Auslosung.",flowers:"Jede einzelne Blüte im selben Käfig ist ein eigener ausgeloster Versuch.",days:"Denselben Käfig zwölfmal fotografieren."},"many",{wrong:"Die Behandlung wurde ganzen Käfigen zugeteilt. Blüten darin teilen ihre Bedingungen."})],
      hint:"Ändere nur den Zugang. Wähle seine Seite durch ein neues Los pro Paar. Weder weitere Fotos noch mehr Blüten im selben Käfig ersetzen neue Paare.",
      solution:"Die Zuteilung erfolgt zufällig innerhalb jedes Paares. Identische Netze und eine Kontrollbehandlung ohne Bienen verringern Störeinflüsse. Zwölf unabhängig behandelte Paare liefern zwölf gepaarte Vergleiche."},
    {title:"Weniger Früchte und dennoch erfolgreicher?",tag:"Zielgröße",
      question:"Hier ist ein einzelnes Paar nach gleicher Beobachtungszeit. Vergleiche den Anteil markierter Blüten mit Fruchtansatz in jedem Käfig und die Differenz mit Zugang minus Kontrolle.",
      paper:"linen",alt:"Mit Zugang 30 markierte Blüten, davon 18 mit Frucht. Kontrolle 50 markierte Blüten, davon 20 mit Frucht.",
      paint({ctx,p,model}){
        book(ctx,p,[["Gruppe","Blüten","mit Frucht","Anteil"],["Zugang",30,18,model.done?"60 %":null],["Kontrolle",50,20,model.done?"40 %":null]],
          {weights:[1.35,1,1.35,1],y:80,h:80,size:27});
      },
      fields:[number("in","Mit Zugang",60,{unit:"%",wrong:"Teile 18 durch die Zahl der markierten Blüten dieser Gruppe und rechne in Prozent um."}),
        number("out","Kontrolle",40,{unit:"%",wrong:"Der Nenner der Kontrolle ist 50."}),
        number("diff","Differenz",20,{unit:"Prozentpunkte",wrong:"Ziehe die beiden Prozentzahlen direkt voneinander ab."}),
        choice("scope","Reichweite",{one:"In diesem Paar liegt der Anteil mit Zugang höher. Wir brauchen die übrigen Paarvergleiche.",total:"Die Kontrolle gewinnt, weil 20 größer als 18 ist.",sure:"Für alle Sorten steht der Effekt von 20 Prozentpunkten fest."},"one",{wrong:"Unterschiedliche Ausgangszahlen und zufällige Schwankungen sind beide wichtig."})],
      hint:"18/30 und 20/50 beziehen sich auf verschieden viele Blüten. Verwende zuerst dieselbe Skala von 0 bis 100.",
      solution:"18/30 = 60 %, 20/50 = 40 %. Trotz weniger Früchten ist der Anteil mit Zugang um 20 Prozentpunkte höher. Ein einzelnes Paar zeigt noch nicht, wie stabil der Unterschied ist."},
    {title:"Dein Plan für eine andere Gruppe",tag:"Protokoll",paper:"tide",
      question:"Schreibe vor der Auswertung einen Plan, den eine andere Klasse nachvollziehen kann. Lege fest, wann du welche Blüten markierst, wie du die Käfige behandelst und wie du alle Paare auswertest. Benenne eine Grenze deines Schlusses.",
      alt:"Ein Käfigpaar vor der Auslosung. Beide Seiten sind gleich ausgestattet.",
      paint:({ctx})=>field(ctx,{access:-1,labels:["Seite A","Seite B"]}),
      fields:[writing("plan","Versuchsprotokoll",{placeholder:"Vor Beginn … Innerhalb jedes Paares … Nach gleicher Zeit …"})],
      hint:"Nenne die Vergleichsbedingungen, das Los, die unabhängigen Wiederholungen und die Zielgröße mit Zähler und Nenner. Lege die Auswertung vor Kenntnis der Ergebnisse fest.",
      solution:"Vor dem Zugang markieren wir bei einer Sorte gleich weit entwickelte, noch unbesuchte Blüten. Je Paar wird der Zugang ausgelost. In gleichartigen Netzkäfigen mit gleicher Pflege führen wir für die gleiche Zeit Bienen ein oder führen die Kontrollhandlung ohne Bienen durch. Andere Bestäuber bleiben ausgeschlossen. Nach einer vorab festgelegten Zeit zählen wir verdeckt nach Käfigcode. Anteil = markierte Blüten mit Frucht / alle anfangs markierten Blüten dieses Käfigs. Wir zeigen alle zwölf Paardifferenzen, ihren Mittelwert und ihre Streuung. Andere Sorten oder Standorte sind damit noch offen.",
      criteria:["Ich lege die Markierung vor Beginn und eine gemeinsame Beobachtungszeit fest.","Ich lose den Zugang pro Paar aus und kontrolliere Netz, Pflege und andere Bestäuber.","Ich plane mehrere unabhängige Käfigpaare.","Ich definiere Fruchtansatz je markierter Blüte und vergleiche die Anteile paarweise.","Ich beziehe alle Paare ein, prüfe die Streuung und benenne eine Grenze."]}
  ]
});
