import { exercise } from "../../shared/math/tasks/exercise.js";
import { schoolPrism,schoolPyramid } from "../../shared/math/models/paper-solid.js";
import { foldedDrawing } from "../../shared/math/tasks/folding.js";
import { wire } from "../../shared/math/tasks/wire.js";

const prism=schoolPrism(),pyramid=schoolPyramid();
const choose=" Markiere zwei verschiedene Paare freier Randkanten, die beim Schließen zusammenfallen. Schreibe je zwei Kantennamen mit Leerzeichen ins Feld. Prüfe danach deine Auswahl mit „Faltung ansehen“.";
const view=" In die Tiefe geht es für jede Einheit ein kleines Kästchen nach rechts und eines nach oben. Ein kleines Kästchen entspricht einer halben Einheit. Wechsle für verdeckte Kanten auf gestrichelt. Jede Linie kannst du durch erneutes Zeichnen ändern.";
exercise({decoration:false,lead:"Tippe je zwei Punkte an oder nutze die Buchstabentasten unter dem Bild. Eine gleich gezeichnete Linie verschwindet beim zweiten Mal. Dunkle Startkanten bleiben stehen.",
 steps:[
 {tag:"Prisma",title:"Drei Rechtecke und zwei Dreiecke",question:"Das gerade Prisma ist 3 Einheiten hoch. Sein Boden ist ein rechtwinkliges Dreieck mit Seiten 3, 4 und 5. Ergänze den Mantelstreifen A…D und E…H. Setze an AB und EF je ein Dreieck bis I und J."+choose,
  ...foldedDrawing(prism.net,{fixed:["AB","BF","EF","AE"],flatPitch:0,paper:"linen",
    alt:"Die untere Reihe A, B, C, D liegt bei x gleich 0, 4, 7, 12. Darüber liegen E, F, G, H. I liegt drei Felder unter B, J drei Felder über F."}),
  hint:"Die Rechtecke sind 4, 3 und 5 Einheiten breit. I und J müssen beide mit der ersten Rechteckseite verbunden werden. Verfolge von B aus die beiden freien Kanten der Länge 3.",
  solution:"Die Rechtecke ABFE, BCGF und CDHG bilden den Mantel. Die beiden Dreiecke heißen ABI und EFJ. Beim Schließen fallen zum Beispiel BI mit BC und AI mit CD zusammen. Auch AE mit DH, FG mit FJ und GH mit EJ sind richtig."},
 {tag:"Ansicht I",title:"Das Prisma steht auf ABC",question:"Die Buchstaben gelten jetzt für das Schrägbild. AB ist 4 Einheiten lang, BC führt 3 Einheiten in die Tiefe. D, E und F liegen je 3 Einheiten über A, B und C. Zeichne alle fehlenden Kanten."+view,
  ...wire({...prism.view,fixed:["AB","AD","DE","BE"],step:.5,paper:"tide",
    alt:"Die Vorderfläche ist ABED. Hinter B liegt C, senkrecht darüber F. ABC ist der Boden und DEF die Deckfläche."}),
  fields:[],
  hint:"Verbinde C mit A, B und F. Ziehe dann die fehlenden Deckkanten zu F. Hinter dem vorderen Rechteck verschwindet genau eine Bodenkante.",
  solution:"AC ist die einzige verdeckte Kante, weil Boden und schräge Rückwand von uns wegweisen. Die rechte Seite BCEF und die Deckfläche DEF liegen im Blick."},
 {tag:"Pyramide",title:"Vier Dreiecke um ein Quadrat",question:"Die Grundkante ist 6, die senkrechte Höhe 4. Die Höhe jedes Seitendreiecks ist daher 5. Verbinde die passenden Eckpunkte des Quadrats mit den Spitzen E, F, G und H an der jeweils nächsten Seite."+choose,
  ...foldedDrawing(pyramid.net,{fixed:["AB","BC","CD","AD"],flatPitch:Math.PI/2,paper:"meadow",
    alt:"E liegt vor AB, F rechts von BC, G hinter CD und H links von AD. Der Abstand zur jeweiligen Seite beträgt fünf."}),
  hint:"Beim Falten werden E, F, G und H zu einer Spitze. Behalte einen Eckpunkt des Quadrats fest. Welche beiden freien Seitenkanten laufen von ihm aus?",
  solution:"Die Dreiecke ABE, BCF, CDG und DAH bilden den Mantel. AE und AH treffen sich ebenso wie BE und BF, CF und CG sowie DG und DH. Alle acht freien Kanten sind gleich lang, aber nur vier Paare liegen nachher zusammen."},
 {tag:"Ansicht II",title:"Eine Spitze über der Mitte",question:"Im Schrägbild heißt die gemeinsame Spitze E. Sie liegt 4 Einheiten senkrecht über dem Mittelpunkt der Grundfläche ABCD. Die vordere Seitenfläche ABE ist fertig. Zeichne alle fehlenden Kanten."+view,
  ...wire({...pyramid.view,fixed:["AB","BE","AE"],step:.5,paper:"clay",
    alt:"A und B liegen vorn. D ist hinter A, C hinter B. Die Grundfläche ist ein Quadrat. Der Blick trifft die Vorderseite und die rechte Seite."}),
  fields:[],
  hint:"Die vordere und die rechte Seitenfläche sind sichtbar. Alle drei Kanten, die den hinteren linken Punkt D berühren, sind verdeckt.",
  solution:"Die Kanten BC und CE sind sichtbar. AD, CD und DE liegen hinten. Den Abstand in die Tiefe stellen wir verkürzt dar. Im Netz haben alle vier Grundkanten dieselbe Länge."}],
 ending:"Ein Netz bewahrt die Längen der Flächenkanten. Das Schrägbild zeigt räumliche Beziehungen. Miss eine schräge Strecke dort nur, wenn du die Projektion berücksichtigst."});
