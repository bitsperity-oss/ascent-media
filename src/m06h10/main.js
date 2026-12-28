import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,multi } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { foldedSheets } from "../../shared/math/scenes/folded-sheets.js";

const {diagonal,stone}=foldedSheets();
function sheet(square){
  const axes={v:"Senkrecht durch die Mitte",h:"Waagerecht durch die Mitte",ac:"Diagonale AC",bd:"Diagonale BD",side:"Gerade durch die Seite AB"};
  return {tag:square?"Quadrat":"Rechteck",title:square?"Kante auf Kante":"Gleich große Hälften",
    question:square?"Alle Seiten des Papiers sind gleich lang, die Ecken rechtwinklig. Eine Spiegelachse ist eine Faltlinie, an der die beiden Hälften überall aufeinanderpassen. Welche Geraden sind Spiegelachsen? Welche Ecke trifft B beim Falten an AC?":
      "Dieses Rechteck ist breiter als hoch. Auch hier teilen die Diagonalen es in gleich große Dreiecke. Wähle alle Spiegelachsen. Kannst du beim Falten an AC eine lange Seite genau auf eine kurze legen?",
    widget:reveal(diagonal(square)),
    fields:[multi("axes","Alle Spiegelachsen",axes,square?["v","h","ac","bd"]:["v","h"],
      {wrong:selection=>selection.includes("side")?"Bei einer Falte am Rand landet die ganze Fläche neben dem Blatt.":
        !selection.includes("v")||!selection.includes("h")?"Probiere beide Mittellinien. Welche Ecken landen jeweils aufeinander?":
        square?"Teste auch beide Diagonalen. Wie lang sind die benachbarten Seiten?":"Schau bei der Faltung genau hin, wo B landet. Muss die Faltkante hier eine Mittellinie sein?"}),
      square?choice("mate","B trifft an der Falte AC auf",{a:"A",c:"C",d:"D"},"d",{wrong:"A und C liegen auf der Faltkante und bleiben dort. Welche Ecke liegt B gegenüber?"}):
        choice("match","Lange auf kurze Seite",{yes:"Ja, die Flächen sind gleich groß.",no:"Nein, Falten erhält die Länge."},"no",{wrong:"Vergleiche die beiden Kanten, die bei A zusammentreffen."})],
    hint:"Die beiden Mittellinien tauschen gegenüberliegende Seiten. Eine Diagonale müsste zwei Nachbarseiten bei A oder B vertauschen.",
    solution:square?"Alle vier Linien durch die Mitte sind Achsen. An AC bleiben A und C fest, B landet auf D. Mehr als vier kann es nicht geben. A kann nur auf A, B, C oder D fallen. Für jedes andere Ziel gibt es nur eine Mittelsenkrechte. Bleibt A fest, muss die Falte seine Ecke halbieren.":
      "Nur die beiden Mittellinien funktionieren. An AC müsste die lange Seite AB auf die kurze Seite AD fallen. B verfehlt D. Dasselbe passiert an der anderen Diagonale. Weil lange Seiten auf lange Seiten fallen müssen, bleiben nur die zwei Richtungen der Mittellinien."};
}
exercise({decoration:false,steps:[
  sheet(true),sheet(false),
  {title:"Eine Drehung reicht",tag:"Zentrum",
    question:"Die Diagonalen eines schiefen Parallelogramms halbieren einander in Z. Gleiche Kerben markieren gleich lange Hälften. Kann eine Drehung um Z die Figur genau auf sich legen? Wohin muss dabei A wandern, wenn es seinen Platz verlässt?",
    widget:reveal(stone),
    fields:[choice("turn","Kleinste passende Drehung größer als null",{a:"90°",b:"180°",c:"360°"},"b",{wrong:"Vergleiche die Lage von A und C zu Z. Zum Bildpunkt führt ein halber Kreis."}),
      choice("mate","Bild von A",{b:"B",c:"C",d:"D"},"c",{wrong:"Bleibe auf derselben Diagonalen und gehe gleich weit über Z hinaus."})],
    hint:"Z ist sowohl die Mitte von AC als auch die Mitte von BD.",
    solution:"Nach 180° liegt A auf C und B auf D. Auch die Seiten passen. Eine kleinere Drehung scheidet aus. Die lange Diagonale muss auf die lange fallen, und erst nach einer halben Drehung stimmt ihre Richtung als Gerade wieder. Z ist ein Symmetriezentrum."},
  proof({title:"Warum keine Faltkante passt",tag:"Beweis",
    question:"Die Diagonalen des letzten Parallelogramms sind verschieden lang. Ihr kleiner Winkel beträgt ungefähr 57°. Schließe jede Spiegelachse aus. Denke an die beiden Enden einer Strecke. Ordne die Beweiskarten oder schreibe selbst.",
    cards:{
      finish:{text:"Die beiden Diagonalen schneiden sich aber nicht unter 90°. Also kann es keine Spiegelachse geben.",needs:["cross"]},
      trap:{text:"Jedes Viereck mit einem Symmetriezentrum hat auch eine Spiegelachse.",error:"Bei einer halben Drehung wird kein Papier umgeklappt. Prüfe, ob wirklich eine Gerade die beiden Hälften vertauscht."},
      ends:{text:"Bleiben beide Enden einer Strecke fest, liegt sie auf der Achse. Tauschen sie die Plätze, steht sie senkrecht zur Achse.",needs:["keep"]},
      first:{text:"Eine Spiegelachse der Figur müsste Ecken auf Ecken und Diagonalen auf Diagonalen abbilden."},
      cross:{text:"Zwei verschiedene Geraden, die sich schneiden, können weder beide die Achse sein noch beide senkrecht zu ihr stehen. Sie müssten also einen rechten Winkel bilden.",needs:["ends"]},
      keep:{text:"Eine Spiegelung erhält Längen. Weil die Diagonalen verschieden lang sind, muss jede auf sich selbst fallen.",needs:["first"]}
    },
    criteria:["Ich habe erklärt, weshalb die beiden Diagonalen ihre Plätze nicht tauschen können.",
      "Ich habe die zwei möglichen Lagen einer auf sich selbst gespiegelten Strecke zur Achse genannt.",
      "Ich habe begründet, weshalb der gemessene Winkel die Spiegelung ausschließt."],
    hint:"Stelle dir eine einzige Strecke vor, die nach dem Falten genau auf sich selbst liegt. Entweder bleiben ihre Enden fest oder sie tauschen die Plätze.",
    solution:"Jede Diagonale muss wegen ihrer Länge auf sich selbst fallen. Dafür muss sie auf der Spiegelachse oder senkrecht zu ihr liegen. Die beiden Diagonalen schneiden sich. Also müsste eine auf der Achse und eine senkrecht dazu liegen. Der Winkel ist aber etwa 57° statt 90°. Es gibt keine Spiegelachse."})
],ending:"Falten und eine halbe Drehung sind verschiedene Proben. Ein Punkt kann Symmetriezentrum sein, obwohl keine Gerade als Spiegelachse funktioniert."});
