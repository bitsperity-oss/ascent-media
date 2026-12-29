import {questions} from "./entry-questions.js";

// Teacher notes in the plan contain routing instructions. Only the question itself
// and the two independent ways back belong on the learner's shelf.
const keys={
  6:{paths:["V1"],solution:"In jede Schale kommen sechs Bohnen. Leere die Schalen wieder aus. Viermal sechs ergibt 24. Eine zweite Probe geht mit Plus. Sechs und sechs sind zwölf. Noch einmal zwölf, und alle sind wieder da. Zur Frage nach den beiden Ernten gibt es mehrere Möglichkeiten. Bei 16 und 8 Bohnen ergeben die Hälften 8 und 4. Bei einer einzigen Ernte von 24 Bohnen wären es zweimal 12. Frag also zuerst, welche Bohnen zusammen das Ganze bilden."},
  7:{paths:["V3","V8"],solution:"Eine Einheit enthält vier Viertel. Der fünfte Schritt endet bei 1,25. Beide Summen sind 12. Verschiebst du einen der acht Steine zur Vierergruppe, bekommst du sieben und fünf."},
  8:{paths:["7D","7G"],solution:"3 l sind ein Volumen. 3 l/min beschreiben eine Änderung pro Minute, also bei konstantem Zufluss etwa 6 l in zwei Minuten. Für 2x+5=17 ziehst du 5 ab und halbierst. Die Probe 2 · 6 + 5 = 17 bestätigt x=6."},
  9:{paths:["8B","8K"],solution:"Das Quadrat mit Seite a+b zerfällt in zwei Quadrate und zwei Rechtecke mit Fläche ab. Daher (a+b)² = a²+2ab+b². Verdoppelst du alle Seiten, wächst die Fläche auf das Vierfache."},
  10:{paths:["9I","9E"],solution:"Man könnte die Folge mit Zuwächsen 2, 3, 4 fortsetzen und 13 erhalten. Ohne weitere Regel ist die Fortsetzung offen. Als Lösungen von x²=9 kommen 3 und −3 infrage. Beide Quadrate ergeben 9."},
  11:{paths:["10K","10F"],solution:"2,1² − 2² = 0,41. Teile durch 0,1. Die mittlere Änderungsrate ist 4,1. Die Folge 1, 1, 1/2, 1, 1/3, 1, … kommt beliebig nahe an null, kehrt aber immer wieder zur Eins zurück."},
  12:{paths:["11D","11K"],solution:"Minuten kürzen sich. Übrig bleiben Liter. Steigt ein Bestand mit abnehmender positiver Steigung, liegt die Rate oberhalb der Zeitachse und nimmt ab. Bei 1, 2 und 3 Minuten wären zum Beispiel 3, 2 und 1 l/min passend."},
  13:{paths:["12L","12J"],solution:"Bei gleicher Rate unterscheiden sich mögliche Bestände um einen konstanten Anfangsunterschied. Mit 2 l/min und Start 1 l oder 5 l sind es nach drei Minuten 7 l oder 11 l. 80 von 100 ist ein beobachteter Anteil von 80 %. Über andere Samen braucht man Annahmen zur Stichprobe und muss Unsicherheit berücksichtigen."}
};
// One route reopens the mathematical idea. The other changes a hypothesis
// or asks for a second argument. Both return to the same year-end question.
const proofPaths={
  6:{paths:["m06l03","m06l05"],
    hint:"Wie viele Quadrate mit 1 dm Seitenlänge passen auf die Scheibe? Stelle dir die Wasserschicht in jedem Feld als dünnes Plättchen vor. Wie hoch ist ein Stapel aus zehn davon?",
    solution:"Zehn Reihen mit je zehn Plättchen decken den Quadratmeter ab. Jedes Plättchen ist 1 dm lang, 1 dm breit und 1 mm hoch. Gestapelt sind das 100 mm, also 1 dm Höhe. Der Würfel fasst 1 l. Zweiter Weg in Zentimetern. 100 · 100 · 0,1 = 1 000. Also hat das Wasser ein Volumen von 1 000 cm³. Das ist genau ein Liter."},
  7:{paths:["m07f02","m07f08"],
    hint:"Nimm 6, 7 und 8 Steine. Wie viele müssen den Stapel wechseln, damit alle gleich groß sind?",
    solution:"Ein Stein wandert von der Acht zur Sechs. Dreimal sieben bleiben. Allgemein heißt die mittlere ganze Zahl n. Dann ist (n − 1) + n + (n + 1) = 3n. Weil n ganz ist, ist 3n durch drei teilbar. Die Rechnung gilt auch bei null oder negativen Zahlen, wo das Legen mit Steinen an Grenzen stößt."},
  8:{paths:["m08g02","m08g03"],
    hint:"Verbinde den Punkt C auf dem Kreis mit der Mitte M des Durchmessers AB. Lass die Endpunkte als Orte für C aus.",
    solution:"MA, MB und MC sind Radien. In AMC sind die Winkel an A und C gleich α, in BMC die an B und C gleich β. Der Winkel bei C im großen Dreieck ist α + β. Die Winkelsumme liefert 2(α + β) = 180°, also α + β = 90°. Das Argument gilt für jede erlaubte Lage von C. Noch so viele gezogene Bilder allein decken diese Lagen nicht ab."},
  9:{paths:["m09a02","m09a03"],
    hint:"Welche Fläche bleibt im Rahmen der Seitenlänge a + b frei? Welche Seiten entsprechen sich nach dem Höhenlot?",
    solution:"Vier gleiche rechtwinklige Dreiecke mit Katheten a, b liegen in den Ecken des Quadrats der Seite a + b. Die Hypotenusen bilden ein inneres Quadrat, weil sich die spitzen Winkel zu 90° ergänzen. Damit gilt c² = (a + b)² − 4ab/2 = a² + b². Zweiter Weg im ursprünglichen Dreieck. Das Höhenlot auf c erzeugt zwei zum ganzen Dreieck winkelgleiche Dreiecke. Für die Projektionen p von a und q von b auf c gilt p/a = a/c und q/b = b/c. Also a² + b² = c(p + q) = c²."},
  10:{paths:["m10j05","m10j07"],
    hint:"Zeichne den neuen Rand im Quadrat der Seite n + 1. Zähle die Eckzelle nur einmal.",
    solution:"Für n = 1 ist 1 = 1². Angenommen, die ersten n ungeraden Zahlen ergeben n². Der nächste Rand hat n + 1 Zellen in der neuen Zeile und n weitere in der neuen Spalte. Die Summe wird n² + (2n + 1) = (n + 1)². Aus dem Start und dem Schritt folgt die Behauptung für alle positiven ganzen n."},
  11:{paths:["m11c06","m11c07"],
    hint:"Bilde für h ≠ 0 den Quotienten aus Funktionsänderung und h. Unterscheide beim Betrag die Vorzeichen von h.",
    solution:"Für f(x) = x² ist ((x + h)² − x²)/h = 2x + h, solange h ≠ 0. Für h → 0 ergibt das 2x. Bei g(x) = |x| geht |h| gegen null, also ist g in null stetig. Aber |h|/h ist links −1 und rechts 1. Es gibt dort keine gemeinsame endliche Tangentensteigung."},
  12:{paths:["m12e03","m12e06"],
    hint:"Vergleiche die vertikale Verschiebung zweier Graphen mit der Steigung ihrer Tangenten.",
    solution:"Im Zeitraum 0 ≤ t ≤ 3 haben V(t) = t² + 2 und W(t) = t² + 5 beide die Rate 2t, starten aber bei 2 und 5. Allgemein ändert das Addieren einer Konstanten die Ableitung nicht. Auf einem Intervall ist die Differenz zweier Funktionen mit derselben Ableitung konstant, denn ihre Ableitung ist überall null. Ein bekannter Bestand zu einem Zeitpunkt legt die Konstante fest."},
  13:{paths:["m13e02","m13e06"],
    hint:"Schreibe den Mittelpunkt der Seite BC als Mittelwert der Ortsvektoren. Gehe von A aus zwei Drittel des Weges dorthin.",
    solution:"Für die Ortsvektoren a, b und c eines nicht entarteten Dreiecks ist m = (b + c)/2 die Mitte von BC. Auf der Seitenhalbierenden ab A liegt a + (2/3)(m − a) = (a + b + c)/3. Dieselbe Summe entsteht ab B und C. Zwei verschiedene Seitenhalbierende bestimmen den gemeinsamen Punkt eindeutig. Addition und Skalierung funktionieren in jeder Raumdimension. Die drei nicht kollinearen Punkte spannen auch im Raum eine Ebene auf."}
};
export function yearInfo(year,topic){
  if(!year)return;
  const first=topic===year.topics[0],last=topic===year.topics.at(-1);
  return {question:questions[topic.id],count:year.topics.flatMap(t=>t.works).length,
    start:first?{...keys[year.grade],title:year.question,intro:year.intro,
      entry:year.entry.split(/ Bei (?:Bedarf|Unsicherheit)| Siehe /)[0]}:undefined,
    end:last?{...proofPaths[year.grade],proof:year.proof,zoom:year.zoom}:undefined};
}
