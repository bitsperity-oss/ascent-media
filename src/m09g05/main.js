import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { comparePeaks } from "../../shared/math/view/cavalieri.js";
import { notation,pow } from "../../shared/math/view/notation.js";

const argument=proof({tag:"Beweis",title:"Gleicher Inhalt trotz anderer Form",
  question:"Nutze die Volumenformel der quadratischen Vergleichspyramide aus dem Würfel. Begründe damit das Volumen eines auch schrägen Kegels. Für beide Körper ist der Grundflächeninhalt G und die senkrechte Höhe h gleich.",
  cards:{
   similar:{text:"Für 0 < u ≤ 1 trifft die Parallelebene jede Strecke von der Spitze zum Boden im selben Anteil u. Das folgt aus dem Strahlensatz.",needs:["cut"]},
   same:{text:"Die Schnittfiguren sind deckungsgleich, weil ihre Flächen gleich groß sind.",error:"Ein Quadrat und ein Kreis können denselben Flächeninhalt haben, ohne deckungsgleich zu sein. Cavalieri vergleicht Inhalte."},
   area:{text:"Daher beträgt der Inhalt jedes Schnitts u²G. Für u = 0 liegt nur die Spitze mit Flächeninhalt null vor.",needs:["lengths"]},
   reference:{text:"Für eine quadratische Pyramide der Grundfläche G und Höhe h gilt bereits V = Gh/3."},
   cut:{text:"Wir schneiden parallel zur Grundfläche im senkrechten Abstand uh von der Spitze, mit 0 ≤ u ≤ 1."},
   lengths:{text:"Der Schnitt ist das Bild der Grundfläche bei zentrischer Streckung mit Zentrum Spitze und Faktor u. Alle Längen skalieren mit u.",needs:["similar"]},
   half:{text:"Ein einziger Vergleich auf halber Höhe genügt für den Volumenvergleich.",error:"Cavalieri verlangt gleichen Flächeninhalt in jeder gemeinsamen Höhe. Ein einzelner Schnitt reicht nicht."},
   equal:{text:"Damit sind die Schnittflächen in jeder gemeinsamen Höhe gleich groß. Nach Cavalieri sind auch die Volumina gleich.",needs:["area"]},
   result:{text:"Auch der Kegel hat also das Volumen Gh/3. Die seitliche Lage der Spitze spielt dabei keine Rolle.",needs:["reference","equal"]}},
  criteria:["Ich wähle dieselbe Schnitthöhe und begründe den Faktor u vom Zentrum der Streckung aus.",
    "Ich unterscheide Längenfaktor u und Flächenfaktor u² und beziehe den Fall u = 0 ein.",
    "Ich vergleiche jede Höhe, nutze Cavalieri und nenne das bekannte Volumen der Vergleichspyramide."],
  hint:"Alle Punkte eines Schnitts entstehen durch dieselbe Streckung der jeweiligen Grundfläche. Welche Potenz des Streckfaktors gehört zu einem Flächeninhalt?",
  solution:"Die parallele Ebene trifft nach dem Strahlensatz alle Verbindungsstrecken zum Boden im Anteil u. Somit skaliert der Flächeninhalt für 0 < u ≤ 1 mit u². Für u = 0 ist er null. Quadrat und Kreis mit gleichem Inhalt G liefern also in jeder Höhe denselben Schnittinhalt u²G. Nach Cavalieri haben beide Körper das Volumen der Vergleichspyramide, also Gh/3."});

exercise({decoration:false,lead:"Wir schneiden parallel zum Boden. Die Strecke uh ist der senkrechte Abstand von der Spitze zur Schnittebene. Die Lage der Spitze darf seitlich versetzt sein.",
 steps:[{tag:"Schnitt",title:"Ein Viertel der Grundfläche",question:"Beide Grundflächen haben den Inhalt 36 cm², beide Höhen messen 8 cm. Stelle den Schnitt so ein, dass er 9 cm² groß ist. Wie weit liegt er von der Spitze entfernt? Gib dann den allgemeinen Flächenterm in u und G an.",
   widget:adjust({paper:"linen",alt:"Links eine Pyramide, rechts ein Kegel. Die markierten Schnitte wandern immer in derselben Höhe.",
    controls:[{key:"u",label:"Von der Spitze",min:0,max:100,start:75,format:v=>v+" %"}],
    describe:({u})=>"Die Schnittebene liegt "+u+" Prozent der Höhe unter den Spitzen.",
    paint({ctx,p,model}){comparePeaks(ctx,p,model.positions.u/100);}}),
   validate({u=75}){if(u!==50)return u>50?"Der Schnitt ist noch zu groß. Gehe näher zur Spitze.":"Gehe weiter von der Spitze weg. Beim Vierteln der Länge würde sich die Fläche durch 16 teilen.";},
   fields:[number("dist","Senkrechter Abstand von der Spitze",4,{unit:"cm",wrong:"Wähle die Länge so, dass ihr Anteil an 8 cm zum Quadrat 1/4 ergibt."}),
     expression("area","Allgemeine Schnittfläche","u²G",{symbols:["u","G"],wrong:"Strecke jede Längenrichtung mit u. Der Flächenfaktor ist daher u · u."})],
   hint:"Der gesuchte Flächenanteil ist 9/36 = 1/4. Welchen Längenanteil musst du quadrieren, damit 1/4 entsteht?",
   solution:"Bei u = 1/2 liegt der Schnitt 4 cm unter der Spitze. Die Schnittfläche hat den Inhalt (1/2)² · 36 cm² = 9 cm². Allgemein gilt A = u²G."},
 illustrated(argument,{paper:"meadow",alt:"Die parallelen Schnitte im Abstand 0,7h unter der Spitze sind ein Quadrat und ein Kreis mit gleichem Flächeninhalt.",
    paint({ctx,p}){comparePeaks(ctx,p,.7,{dx:-1.38,offset:1.28});}}),
 {tag:"Richtung",title:"Von unten statt von oben",question:"Ein Kegel mit G = 36 cm² und h = 8 cm wird 2 cm über dem Boden geschnitten. Berechne die Schnittfläche und das Volumen des ganzen Kegels.",
   paper:"tide",alt:"Der Abstand vom Boden beträgt ein Viertel der Höhe. u wird von der Spitze gemessen.",
   paint({ctx,p,model}){
     notation(ctx,p,["A","=",pow("u",2),"G"],380,80,{size:47});
     notation(ctx,p,["u","=",model.done?"3/4":"?"],380,198,{size:52,ink:p.mark});
     notation(ctx,p,["h","=","8 cm"],380,314,{size:41});
   },
   fields:[choice("u","Anteil u",{low:"1/4",high:"3/4",half:"1/2"},"high",{wrong:"Ziehe zuerst die zwei Zentimeter von der Gesamthöhe ab."}),
     number("area","Schnittfläche","81/4",{unit:"cm²",wrong:"Quadriere den Anteil der Strecke von der Spitze, dann multipliziere mit 36."}),
     number("volume","Volumen des ganzen Kegels",96,{unit:"cm³",wrong:"Verwende die ganze Höhe und die Grundfläche des ungeschnittenen Kegels."})],
   hint:"Die Schnittebene liegt 8 − 2 = 6 cm unter der Spitze. Für das ganze Volumen gilt V = Gh/3.",
   solution:"u = 6/8 = 3/4. Damit A = 9/16 · 36 cm² = 20,25 cm². Das Volumen des ganzen Körpers beträgt 36 · 8/3 cm³ = 96 cm³."}]});
