import {exercise} from "../../shared/math/tasks/exercise.js";
import {number,choice} from "../../shared/math/tasks/answer.js";
import {workedPicture} from "../../shared/math/tasks/worked-picture.js";
import {illustration} from "../../shared/math/stage/illustration.js";
import {stillDrawing} from "../../shared/math/models/solution-clip.js";
import {pins} from "../../shared/math/tasks/pins.js";
import {board,changes,dose,initial,revision,design,repaired,written,
  checkNew,checkRepair,counters,tips,measure} from "./tiles.js";
import {width,height,marker,blank,supplied,edited,create,thirteen,piecesTogether} from "./spring.js";

const count=(id,text,n,wrong)=>number(id,text,n,{keypad:"numeric",wrong});
function view(paint,alt,explain,duration,spec){
  const scene={paint,width,height,alt};
  const widget=spec?pins({...scene,...spec}):ctx=>illustration(stillDrawing(scene),ctx);
  return workedPicture(widget,{...scene,explain,duration});
}
const describe=(names,empty)=>pins=>pins.length?names+" · "+pins.join(", "):empty;
const piece=measure(counters),slices=measure(tips);
const gold=a=>a.gold+"/"+a.area;
const amount=piece.bright+"/"+piece.count;

exercise({decoration:false,steps:[
  {title:"Welcher Topf reicht genau?",tag:"Farben",
    question:"Geplant sind 24 gleich große, quadratische Fliesen. Für jedes Muster gibt es einen Topf Farbe. Jeder reicht genau für ein Viertel der Fläche. Bei welchem Muster geht die Farbe gerade auf?",
    widget:view(supplied,initial,
      "Sechs Sonnen, sieben Wellen, sieben Blätter und vier Blüten. Nur die sechs Sonnen bedecken genau ein Viertel.",5.58),
    fields:[count("size","Fliesen pro Topf",dose,v=>v==="4"?"Vier ist die Zahl der Töpfe. Wie viele Fliesen gehören zu einem Topf?":"Teile die 24 gleich großen Fliesen gleichmäßig auf die vier Farben auf."),
      choice("ink","Genau ein voller Topf für …",{
        W:"die Wellen",L:"die Blätter",S:"die Sonnen",B:"die Blüten",all:"jedes der vier Muster"
      },"S",{wrong:v=>v==="all"?"Vier Farben ergeben vier Gruppen. Prüfe, ob jede Gruppe wirklich gleich viel Platz einnimmt.":"Zähle dieses Zeichen noch einmal von oben nach unten. Vergleiche mit deinem Viertel."})],
    hint:"Nimm für jedes Muster eine eigene Strichliste. Kann ein Muster ein Viertel belegen, auch wenn zwei andere mehr Platz brauchen?",
    solution:"24 : 4 = 6. Sechs Sonnen bedecken ein Viertel, obwohl der Rest ungleich verteilt ist. Bei sieben Wellen und sieben Blättern fehlt jeweils Farbe für eine Fliese. Für die vier Blüten ist Farbe übrig."},
  {title:"Der Entwurf lässt sich retten",tag:"Tausch",
    question:"Jeder Topf reicht für sechs Fliesen. Ändere den Plan so, dass alle vier Farben aufgehen. Tippe auf Fliesen, aus denen Blüten werden sollen. Noch einmal tippen macht die Änderung rückgängig. Die vier alten Blüten bleiben.",
    widget:view(edited,initial+" Wähle die neuen Blüten.",
      state=>"Zu Blüten werden "+revision(state).join(" und ")+". "+written(repaired(revision(state)))+" Jede Reihe im Vergleich hat sechs Fliesen.",5.69,
      {spots:changes.map(marker),describe:describe("Neue Blüten","Wo fehlen Blüten?")}),
    validate:checkRepair,
    fields:[count("least","Wie viele Fliesen müssen mindestens ihr Muster wechseln?",2,
      "Vergleiche die anfängliche Zahl der Blüten mit dem Ziel. Jede Änderung kann nur eine Blüte dazubringen.")],
    hint:"Bei den Blüten fehlen zwei. Welche beiden anderen Muster haben je eine Fliese zu viel?",
    solution:"Aus einer Welle und einem Blatt werden zwei Blüten. Mit nur einer Änderung könnten es höchstens fünf Blüten sein. Durch die zweite werden es sechs. Der neue Plan braucht genau vier gleich große Farbportionen."},
  {title:"Dein eigenes Viertel",tag:"Entwurf",
    question:"Ein erster Vorschlag für die 24 Felder zeigt die Sonnen in einem Rechteck aus zwei Reihen zu je drei Fliesen. Lege eine andere Form mit demselben Flächenanteil. Tippe für jede Sonne ein Feld an. Alle Sonnen sollen über gemeinsame Kanten zusammenhängen. Das Rechteck nur zu drehen gilt hier nicht.",
    widget:view(create,"Ein leerer Plan mit sechs Spalten und vier Zeilen. Markiere ein zusammenhängendes Viertel.",
      state=>"Sonnen auf "+design(state).join(", ")+". Die sechs Fliesen lassen sich lückenlos zu einem Rechteck aus zwei Reihen zu je drei Fliesen umlegen.",6.48,
      {spots:board.cells.map(blank),describe:describe("Sonnen","Wähle deine Felder.")}),
    validate:checkNew,
    fields:[choice("proof","Woran erkennst du, dass beide Formen gleich viel Platz belegen?",{
      touch:"Die Sonnen halten in beiden Formen zusammen.",size:"Es sind gleich viele gleich große Fliesen.",edge:"Die äußeren Ränder sehen gleich lang aus."
    },"size",{wrong:"Du kannst eine Fliese am Rand versetzen. Was bleibt beim Umlegen erhalten?"})],
    hint:"Lege zum Beispiel vier Sonnen nebeneinander und zwei unter das linke Ende. Eine Ecke allein verbindet zwei Teile hier noch nicht.",
    solution:"Alle sechs Sonnen lassen sich ohne Lücke und ohne Überdeckung zu zwei Dreierreihen legen. Sie belegen 6 von 24 Feldern, also ein Viertel. Die Form darf sich ändern. Dass die Felder zusammenhängen, war ein zusätzlicher Wunsch für das Bild."},
  {title:"Groß und doch nur eine",tag:"Anzahl",
    question:"Der kleine Brunnen hat ein quadratisches Mosaik aus zwölf Wellenfliesen und einer großen Sonnenfliese. Die große ist doppelt so breit und doppelt so hoch wie eine kleine. Schreibe zwei Brüche. Wir betrachten die Fliesen ohne Fugen.",
    widget:view(thirteen,"Ein Quadrat mit vier kleinen Fliesen pro Seite. Eine einzige große Sonnenfliese füllt die Mitte. Zwölf kleine Wellenfliesen bilden den Rand.",
      "Eine der 13 Fliesen ist groß. Auf der Fläche entspricht sie vier von 16 kleinen Quadraten, also einem Viertel.",5.95),
    fields:[number("objects","Welcher Anteil der Fliesen trägt eine Sonne?",amount,
      {placeholder:"z. B. 1/5",wrong:"Zähle die Fliesen so, wie sie aus der Werkstatt kommen. Die große ist ein einziges Stück."}),
      number("area","Welchen Anteil der Fläche bedeckt sie?",gold(piece),
        {placeholder:"als Bruch",wrong:v=>v==="1/13"?"Hier zählt der Platz. Wie viele kleine Quadrate passen auf die große Fliese?":"Vergleiche gleich große Einheiten. Denke dir das Gitter in der Mitte fortgesetzt."})],
    hint:"Beantworte zuerst die Frage, wie viele einzelne Fliesen du tragen musst. Zeichne danach auf die große Fliese eine waagerechte und eine senkrechte Mittellinie.",
    solution:"Unter 13 Fliesen gibt es eine Sonnenfliese. Das ist 1/13 der Anzahl. Auf die große passen aber zwei Reihen mit je zwei kleinen Quadraten. Von 12 + 4 = 16 gleich großen Feldern sind 4 golden. Das ist 1/4 der Fläche."},
  {title:"Sechs goldene Stücke",tag:"Ecken",
    question:"Auf dem gleich großen Nachbarbild hat die Werkstatt vier Eckfliesen entlang der Diagonale geteilt. Gold sind vier Dreiecke und zwei ganze Quadrate. Reicht der Rest Farbe, wenn er genau ein Viertel dieses Bildes bedecken kann?",
    widget:view(piecesTogether,"Ein Quadrat mit vier mal vier Feldern. In jeder Ecke ist eine Hälfte golden. Zwei weitere Felder sind ganz golden.",
      "Die vier halben Quadrate ergeben zusammen zwei ganze. Mit den zwei ungeteilten bilden sie vier von 16 gleich großen Feldern.",7.67),
    fields:[count("squares","Wie vielen kleinen Quadraten entspricht die goldene Fläche?",slices.gold/2,
      v=>v==="6"?"Die Dreiecke sind nur halb so groß wie die Quadrate. Lege immer zwei passend zusammen.":"Wie viele ganze Quadrate entstehen aus vier halben? Nimm die ungeteilten dazu."),
      number("fraction","Goldener Anteil an der gesamten Fläche",gold(slices),
        {wrong:v=>v==="6/20"?"Sechs der zwanzig Stücke sind golden. Sind alle Stücke gleich groß?":"Behalte für das ganze Bild das Raster aus vier mal vier kleinen Quadraten."}),
      choice("pot","Was geschieht mit der Farbe?",{over:"Es bleibt etwas übrig.",need:"Es fehlt etwas.",fits:"Sie reicht genau."},"fits",
        {wrong:"Vergleiche die goldene Fläche mit der Sonnenfliese am kleinen Brunnen."})],
    hint:"Stell dir vor, du legst die beiden goldenen Hälften aus gegenüberliegenden Ecken zu einem ganzen Quadrat zusammen. Wiederhole das mit dem anderen Paar.",
    solution:"Zwei Paare von Hälften ergeben zwei Quadrate. Mit den beiden ganzen sind es vier von 16. Die Farbe reicht genau. Wer sechs von zwanzig rechnet, bestimmt den Anteil an der Stückzahl."}
],ending:"Zeig am Brunnen, welche Frage du mit Zählen beantworten kannst und wofür du erst eine gemeinsame Flächeneinheit finden musst."});
