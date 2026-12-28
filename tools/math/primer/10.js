import { number,choice,multi,term } from "../../../shared/math/tasks/answer.js";
import { frac,pow,parens,root } from "../../../shared/math/view/notation.js";
import { working } from "../../../shared/math/scenes/working.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { readAxes } from "../../../shared/math/scenes/read-axes.js";
import { pairTable } from "../../../shared/math/scenes/pair-table.js";
import { sectorSteps } from "../../../shared/math/scenes/sector-steps.js";
import { coverSteps } from "../../../shared/math/scenes/cover-steps.js";
import { leafChange } from "../../../shared/math/scenes/leaf-change.js";
import { rightRope } from "../../../shared/math/scenes/right-rope.js";
import { dot,line,label,group } from "../../../shared/math/view/draw.js";
import { mapping } from "../../../shared/math/view/mapping.js";
import { seedShares } from "../../../shared/math/scenes/seed-shares.js";
import { urn } from "../../../shared/math/models/urn.js";
import { chanceTree } from "../../../shared/math/view/chance-tree.js";
import { twoSamples } from "../../../shared/math/scenes/two-samples.js";
import { pairGrid } from "../../../shared/math/view/pair-grid.js";
import { contingency } from "../../../shared/math/models/contingency.js";
import { fourFields } from "../../../shared/math/view/contingency.js";
import { harvest,balanceValue } from "../../../shared/math/view/harvest.js";
import { glazedParts } from "../../../shared/math/scenes/glazed-parts.js";
import { stairPair } from "../../../shared/math/scenes/stair-pair.js";
import { basin } from "../../../shared/math/models/basin.js";
import { sectionView,elevation } from "../../../shared/math/view/basin.js";

export const ten={
  "10A/9I":{
    source:"m09i02",goal:"Den Faktor zwischen zwei Beobachtungen finden",
    task:"An Tag 0 ist ein Sechzehntel eines Teichs von schwimmenden Blättern bedeckt. Ihr Flächenanteil verdoppelt sich im Modell von Tag zu Tag, bis der Teich voll ist. Welcher Anteil ist an Tag 3 bedeckt?",
    fields:[number("share","Anteil als Bruch oder Dezimalzahl","1/2",{wrong:"Bis Tag 3 wird dreimal verdoppelt. Der erste Wert gehört bereits zu Tag 0."})],
    hint:"Schreibe die Anteile zuerst mit dem festen Nenner 16 auf.",
    solution:"Aus 1/16 werden 2/16, dann 4/16 und schließlich 8/16. An Tag 3 ist die Hälfte bedeckt. Eine weitere Verdopplung würde gerade den ganzen Teich bedecken.",
    transfer:"In 10A wird aus der Folge eine Funktion der Zeit. Die Rechnung kann auch dann noch Zahlen liefern, wenn das Modell schon seine Grenze erreicht. Ein Anteil über 1 wäre hier unmöglich.",
    picture:coverSteps([1/16,1/8,1/4,1/2],{captions:["Tag 0   ·   1/16","Tag 1   ·   2/16","Tag 2   ·   4/16","Tag 3   ·   8/16 = 1/2"],
      alt:"Ein schmales Band schwimmender Blätter bedeckt ein Sechzehntel des Teichs.",
      explain:"Dreimal verdoppelt ergibt ein Sechzehntel genau die Hälfte der Teichfläche."})
  },
  "10A/7E":{
    source:"m07e02",goal:"Aus einer prozentualen Änderung den Faktor bilden",
    task:"Ein Blatt hat zu Beginn 80 cm² Fläche. Bis zum nächsten Messzeitpunkt nimmt seine Fläche um 25 % zu. Mit welcher Zahl musst du den alten Wert multiplizieren, um den neuen zu erhalten?",
    fields:[number("factor","Wachstumsfaktor","5/4",{wrong:v=>["0,25","0.25","1/4"].includes(v)?"Damit berechnest du nur den Zuwachs. Die alte Fläche kommt vollständig dazu.":"Die alte Fläche entspricht 100 %. Addiere den Zuwachs und schreibe das Ergebnis als Dezimalzahl."})],
    hint:"Aus 100 % werden 125 %. Schreibe das Verhältnis von neuer zu alter Fläche als Bruch.",
    solution:"Der neue Wert ist 125/100 = 1,25 mal so groß. 80 cm² · 1,25 = 100 cm². Davon sind 20 cm² hinzugekommen.",
    transfer:"Bei einem festen Prozentsatz pro Zeitabschnitt verwendest du denselben Faktor wiederholt. Die hinzukommende Fläche ist dann von Schritt zu Schritt verschieden.",
    picture:leafChange(1.25,{start:"80 cm²   ·   Zuwachs 25 %",finish:"80 cm² · 1,25 = 100 cm²",
      alt:"Der Umriss eines Blattes steht für achtzig Quadratzentimeter.",
      explain:"Die gestrichelte Kontur zeigt das alte Blatt. Die neue Fläche ist um ein Viertel größer."})
  },
  "10B/10A":{
    source:"m10a03",goal:"Die Zeit aus einer bekannten Potenz herauslesen",
    task:"Die Fläche eines Musters wächst nach A(t) = 6 · 2ᵗ. Gemessen wird in cm², t zählt Stunden. Nach welcher Zeit sind 96 cm² erreicht?",
    fields:[number("time","Vergangene Stunden",4,{unit:"h",wrong:v=>v==="16"?"16 ist das Verhältnis der beiden Flächen. Wie viele Verdopplungen stecken darin?":"Teile zuerst durch den Anfangswert. Suche dann eine Zweierpotenz."})],
    hint:"96 : 6 = 16. Welcher Exponent macht aus der Basis 2 den Wert 16?",
    solution:"6 · 2ᵗ = 96 führt zu 2ᵗ = 16. Weil 2⁴ = 16 ist, beträgt die Zeit vier Stunden. Die Funktion ist streng wachsend, also gibt es keine zweite Zeit.",
    transfer:"Wenn der Quotient beispielsweise 15 statt 16 beträgt, hilft die Liste ganzer Zweierpotenzen nur noch zum Eingrenzen. In 10B liefert der Logarithmus den gesuchten Exponenten.",
    picture:working([[[6,"·",pow(2,"t"),"=",96],"in cm²"],[[pow(2,"t"),"=",16],"durch 6"],
      [[pow(2,4),"=",16],"vier Stunden"]],{alt:"Sechs mal zwei hoch t soll sechsundneunzig ergeben.",
      explain:"Das Verhältnis der Flächen beträgt sechzehn. Die vierte Potenz von zwei hat diesen Wert.",paper:"night"})
  },
  "10B/9H":{
    source:"m09h02",goal:"Vor der Rechnung die möglichen Werte prüfen",
    task:"Für welche der folgenden rechten Seiten kann 2ˣ = b mit einem reellen x überhaupt lösbar sein?",
    fields:[multi("range","Wähle alle möglichen Werte für b.",{a:"−2",b:"0",c:"1/4",d:"1",e:"8"},["c","d","e"],
      {wrong:"Teste die Exponenten −2, 0 und 3. Auch ein negativer Exponent bei positiver Basis ergibt einen positiven Wert."})],
    hint:"2⁰ = 1. Mit jedem Schritt zu kleineren ganzzahligen Exponenten halbiert sich der Wert.",
    solution:"2⁻² = 1/4, 2⁰ = 1 und 2³ = 8. Eine reelle Potenz der positiven Basis 2 ist stets positiv. Die 0 wird nie erreicht, und −2 ist ausgeschlossen.",
    transfer:"Die Umkehrung stellt die Frage nach x. Deshalb darfst du in den reellen Logarithmus zur Basis 2 nur ein positives Argument einsetzen.",
    picture:readAxes({x:[-3,3],y:[0,8],point:[-2,.25],graphs:[x=>2**x],dy:2,yTitle:"2ˣ",
      alt:"Die Kurve verläuft auch für negative Eingaben oberhalb der Höhe null.",
      explain:"Der hervorgehobene Wert bei minus zwei ist positiv und beträgt ein Viertel.",start:"2ˣ = b",finish:"2⁻² = 1/4 > 0",paper:"dusk"})
  },
  "10C/9B":{
    source:"m09b02",goal:"Waagerechten und senkrechten Anteil lesen",
    task:"Ein gespannter Faden der Länge 5 hat eine waagerechte Ausdehnung von 4 und einen Anstieg von 3. Er bildet mit dem Boden den spitzen Winkel α. Bestimme cos α und sin α als Zahlen.",
    fields:[number("cos","Kosinus von α","4/5",{wrong:"Der Kosinus vergleicht die Ankathete mit der Hypotenuse. Welche Strecke liegt am Winkel an?"}),
      number("sin","Sinus von α","3/5",{wrong:"Teile den senkrechten Anstieg durch die Fadenlänge."})],
    hint:"Die Hypotenuse ist bei beiden Verhältnissen der Nenner.",
    solution:"cos α = 4/5 und sin α = 3/5. Die Probe (4/5)² + (3/5)² = 1 folgt aus dem Satz des Pythagoras.",
    transfer:"Skalierst du den Faden auf die Länge 1, erhält sein Endpunkt die Koordinaten (cos α | sin α). In 10C lässt du diesen Punkt auch in die übrigen Quadranten wandern.",
    picture:rightRope(4,3,{unknown:"side",cover:false,angle:"α",paper:"tide",
      alt:"Der Faden mit Länge fünf steht über der Grundseite vier und endet auf Höhe drei.",
      explain:"Die Fadenlänge ist der gemeinsame Nenner der Verhältnisse vier Fünftel und drei Fünftel.",
      start:"cos α    und    sin α",finish:[parens([frac(4,5),"|",frac(3,5)])]})
  },
  "10C/9F":{
    source:"m09f04",goal:"Eine Drehung in zwei Einheiten ausdrücken",
    task:"Ein Rad dreht sich aus der Startlage um drei Viertel einer vollen Umdrehung gegen den Uhrzeigersinn. Wie viele Grad sind das? Welcher Faktor vor π gibt dasselbe Bogenmaß an?",
    fields:[number("deg","Winkel in Grad",270,{unit:"°",wrong:"Eine volle Umdrehung hat 360°. Drei Vierteldrehungen ergeben drei rechte Winkel."}),
      number("pi","Zahl vor π im Bogenmaß","3/2",{unit:"· π",wrong:"Die volle Drehung hat das Bogenmaß 2π. Nimm davon drei Viertel."})],
    hint:"Multipliziere sowohl 360° als auch 2π mit 3/4.",
    solution:"3/4 · 360° = 270°. Im Bogenmaß ergeben 3/4 · 2π genau 3π/2. Beide beschreiben denselben durchlaufenen Winkel.",
    transfer:"Für die Wellenfunktionen in 10C hat eine volle Periode oft die Länge 2π. Das Bogenmaß macht aus dem Drehen gleichzeitig eine Strecke auf dem Einheitskreis.",
    picture:sectorSteps({n:4,parts:3,radius:"1",paper:"night",start:"drei Vierteldrehungen",finish:["270°","=",frac("3π",2)],
      alt:"Die Einheitskreisscheibe ist in vier Viertel unterteilt. Gestartet wird rechts.",
      explain:"Der Bogen verläuft von rechts über oben und links nach unten, also drei Pi halbe im Gegenuhrzeigersinn."})
  },
  "10D/9E":{
    source:"m09e02",goal:"Zwischen Faktoren und verschiedenen Nullstellen unterscheiden",
    task:"Eine Schülerin sieht in f(x) = (x − 2)(4 − 2x) zwei verschiedene Klammern und erwartet zwei verschiedene Nullstellen. Stimmt das?",
    fields:[choice("roots","Begründung",{yes:"Ja, die erste liefert 2 und die zweite 4.",same:"Nein, beide Faktoren verschwinden bei x = 2.",never:"Nein, bei zwei Faktoren muss immer genau einer null sein."},"same",
      {wrong:"Setze x = 2 und danach x = 4 in beide Klammern ein. Bei welchem x ist das Produkt gleich null?"})],
    hint:"Schreibe 4 − 2x als −2 · (x − 2).",
    solution:"Aus x − 2 = 0 und aus 4 − 2x = 0 folgt jeweils x = 2. Der Graph von −2(x − 2)² berührt dort die Nulllinie und liegt auf beiden Seiten darunter.",
    transfer:"In 10D zählt der Faktor x − 2 zweimal, der Ort 2 nur einmal. Die Anzahl gleicher Faktoren hilft dir zu erklären, ob ein Graph beim Durchgang durch eine Nullstelle das Vorzeichen wechselt.",
    picture:readAxes({x:[-1,5],y:[-20,5],point:[2,0],graphs:[x=>(x-2)*(4-2*x)],dy:5,
      draw({ctx,p},g){line(ctx,[g.point(-1,0),g.point(5,0)],p.ink,2.4);},
      alt:"Eine nach unten geöffnete Parabel. Die waagerechte Nulllinie ist hervorgehoben.",
      explain:"Die Markierung wandert an die einzige Berührstelle bei zwei. Beide Faktoren sind dort null.",
      start:"(x − 2)(4 − 2x)",finish:["−2",pow(parens("x − 2"),2),"= 0   für   x = 2"],paper:"linen"})
  },
  "10D/9H":{
    source:"m09h05",goal:"Eine vorgeschlagene Lösung prüfen",
    task:"Aus √(x + 2) = x entstehen nach dem Quadrieren die Kandidaten −1 und 2. Welcher Befund folgt aus der Probe in der Ausgangsgleichung?",
    fields:[choice("roots","Gültige Lösungen",{both:"Beide stimmen.",positive:"Nur 2 stimmt.",negative:"Nur −1 stimmt.",none:"Keiner der beiden Werte stimmt."},"positive",
      {wrong:"Links steht immer eine nichtnegative Zahl. Prüfe rechts das Vorzeichen, bevor du quadrierst."})],
    hint:"Setze −1 in beide Seiten der ursprünglichen Gleichung ein. Wiederhole die Probe mit 2.",
    solution:"Für −1 ist links √1 = 1 und rechts −1. Das passt nicht. Für 2 ergeben beide Seiten 2. Durch Quadrieren ist die Information über das Vorzeichen verloren gegangen.",
    transfer:"Wenn eine Substitution zu einer einfacheren Polynomgleichung führt, sind deren Lösungen zunächst Kandidaten. Der Rückweg zur ursprünglichen Variablen gehört zur Lösung.",
    picture:working([[[root("x + 2"),"=","x"],"Ausgang"],[[root(1),"≠","−1"],"x = −1"],[[root(4),"=",2],"x = 2"]],{
      alt:"Die Hauptwurzel aus x plus zwei soll x ergeben.",explain:"Bei minus eins gibt es einen Widerspruch. Bei zwei stimmt die Probe.",paper:"clay"})
  },
  "10E/9C":{
    source:"m09c04",goal:"Den negativen Exponenten als Kehrwert lesen",
    task:"Setze x = −2 in f(x) = x⁻² ein. Welcher Wert entsteht?",
    fields:[number("power","Funktionswert","1/4",{wrong:"Der negative Exponent bildet den Kehrwert der Potenz. Die negative Basis steht beim Quadrieren in Klammern."})],
    hint:"Schreibe zuerst x⁻² als 1/x². Setze erst danach −2 ein.",
    solution:"(−2)⁻² = 1/(−2)² = 1/4. Dasselbe Ergebnis erhältst du für x = 2. Für x = 0 ist der Nenner null und der Ausdruck undefiniert.",
    transfer:"In 10E erkennst du daran zwei Eigenschaften des Graphen. Er ist symmetrisch zur y-Achse, und bei x = 0 gibt es eine Definitionslücke.",
    picture:working([[[pow(parens("−2"),"−2")],"einsetzen"],[[frac(1,pow(parens("−2"),2))],"Kehrwert"],[[frac(1,4)],"Wert"]],{
      alt:"Die negative Basis minus zwei trägt den Exponenten minus zwei.",
      explain:"Der Kehrwert des Quadrats von minus zwei ist ein Viertel.",paper:"night",height:405})
  },
  "10E/9D":{
    source:"m09d02",goal:"Die Umkehrfrage auf Eindeutigkeit prüfen",
    task:"Die Funktion f ordnet jeder reellen Zahl ihr Quadrat zu. Du kennst nur die Ausgabe 25. Kannst du die Eingabe eindeutig zurückgewinnen?",
    fields:[choice("unique","Was folgt?",{yes:"Ja, es muss 5 gewesen sein.",two:"Nein, 5 und −5 führen beide zu 25.",none:"Nein, es gibt unendlich viele passende Eingaben."},"two",
      {wrong:"Berechne 5² und (−5)². Welche Information ist in der Ausgabe nicht mehr zu sehen?"})],
    hint:"Das Quadrieren entfernt bei einer von null verschiedenen Zahl den Unterschied zwischen ihr und ihrer Gegenzahl.",
    solution:"Die beiden Eingaben −5 und 5 liefern 25. Die ursprüngliche Zuordnung ist eindeutig, die umgekehrte Zuordnung ist es auf dem ganzen Bereich nicht.",
    transfer:"Beschränkst du die Eingaben auf x ≥ 0, bleibt genau eine Lösung je nichtnegativer Ausgabe übrig. Dann erhältst du die Quadratwurzel als Umkehrfunktion.",
    picture:unfold({paper:"tide",body:241,start:"x → x²",finish:"(−5)² = 5² = 25",
      alt:"Die Ausgaben der Eingaben minus fünf und fünf sollen verglichen werden.",
      explain:"Beide Eingaben führen zum selben Wert fünfundzwanzig.",
      draw({ctx,p,progress}){
        mapping(ctx,p,{left:["−5","5"],right:["25"],top:59,bottom:175,pairs:[[0,0],[1,0]],
          time:[progress,progress],accent:[1]});
      }})
  },
  "10E/8E":{
    source:"m08e04",goal:"Gleiche Formel und gleiche Funktion unterscheiden",
    task:"Für x ≠ 3 gilt (x² − 9)/(x − 3) = x + 3. Was fehlt dem Graphen der ursprünglichen Bruchfunktion gegenüber der ganzen Geraden y = x + 3?",
    fields:[choice("hole","Fehlender Punkt",{a:"(3 | 0)",b:"(−3 | 0)",c:"(3 | 6)",d:"Es fehlt kein Punkt."},"c",
      {wrong:"Die verbotene Stelle ergibt sich aus dem alten Nenner. Die zugehörige Höhe auf der Geraden liefert x + 3."})],
    hint:"Welche Zahl setzt den Nenner auf null? Welche Höhe hätte die Gerade an dieser Stelle?",
    solution:"Der alte Nenner verbietet x = 3. Auf der Geraden würde 3 + 3 = 6 stehen. Es fehlt also genau der Punkt (3 | 6). Bei −3 ist nur der Zähler null.",
    transfer:"In 10E vergleichst du diese hebbare Lücke mit einem Pol. An einem Pol wachsen die Beträge der Funktionswerte in der Nähe der verbotenen Stelle unbegrenzt.",
    picture:working([[[frac("x² − 9","x − 3")],"x ≠ 3"],[[frac("(x − 3)(x + 3)","x − 3")],"zerlegen"],["x + 3","weiter x ≠ 3"]],{
      height:416,alt:"Der Bruch mit Zähler x Quadrat minus neun und Nenner x minus drei.",
      explain:"Nach dem Kürzen lautet die Vorschrift x plus drei. Die ursprüngliche Einschränkung bleibt.",paper:"dusk"})
  },
  "10F/10A":{
    source:"m10a02",goal:"Den ersten unmöglichen Modellwert finden",
    task:"Auf einem Teich von 60 m² bedecken Blätter zu Beginn 10 m². Ein Modell verdoppelt die bedeckte Fläche an jedem Tag. An welchem ganzzahligen Tag sagt es erstmals mehr als die gesamte Teichfläche voraus? Der Start ist Tag 0.",
    fields:[number("stop","Erster unmöglicher Tag",3,{wrong:"Vergleiche die Werte für Tag 1, 2 und 3 jeweils mit 60 m². Verdopple den Modellwert, nicht den verfügbaren Platz."})],
    hint:"Nach zwei Verdopplungen sind 40 m² bedeckt. Vergleiche den folgenden Modellwert mit dem verfügbaren Platz.",
    solution:"Die Folge lautet 10, 20, 40, 80. Am Tag 3 liefert das Modell zum ersten Mal einen unmöglichen Wert. Es folgt daraus nicht, dass der Teich dann genau voll ist.",
    transfer:"In 10F baust du die freie Fläche in die Wachstumsregel ein. So kann der Zuwachs mit abnehmendem Platz kleiner werden.",
    picture:pairTable([["Tag",0,1,2,3],["Modell in m²",10,20,40,80]],{key:222,from:2,to:3,arrows:["+ 1","· 2"],
      alt:"Die errechnete Fläche beginnt bei zehn und steigt über zwanzig auf vierzig Quadratmeter.",
      explain:"Der nächste Modellwert achtzig übersteigt die Kapazität von sechzig Quadratmetern.",
      start:"höchstens 60 m²",finish:"80 m² > 60 m²",paper:"meadow"})
  },
  "10F/9I":{
    source:"m09i02",goal:"Eine rekursive Vorschrift zweimal anwenden",
    task:"Die Folge startet bei a₀ = 4. Für den nächsten Wert halbierst du den aktuellen Wert und addierst 6. Bestimme a₁ und a₂.",
    fields:[number("first","a₁",8,{wrong:"Halbiere zuerst die 4. Die 6 kommt erst danach hinzu."}),
      number("second","a₂",10,{wrong:"Beginne den zweiten Schritt mit dem Ergebnis des ersten, nicht wieder mit 4."})],
    hint:"Schreibe die Regel als aₙ₊₁ = aₙ/2 + 6. Setze zuerst n = 0, dann n = 1.",
    solution:"a₁ = 4/2 + 6 = 8. Danach ist a₂ = 8/2 + 6 = 10. Das Ergebnis des ersten Schritts wird zur Eingabe des zweiten.",
    transfer:"Vergleiche mit 12. Die Abstände sind 8, 4 und 2. Die Folge kommt dem Wert 12 näher, und die Eingabe 12 würde von der Regel unverändert zurückgegeben.",
    picture:working([["a₀ = 4","Start"],["4/2 + 6 = 8","erster Schritt"],["8/2 + 6 = 10","zweiter Schritt"]],{
      alt:"Die Folge startet bei vier.",explain:"Die Regel halbieren und sechs addieren führt zunächst zu acht und anschließend zu zehn.",paper:"meadow"})
  },
  "10G/8I":{
    source:"m08i02",goal:"Den zweiten Ast vom ganzen Pfad unterscheiden",
    task:"Aus drei roten und zwei weißen Kugeln ziehst du zweimal zufällig ohne Zurücklegen. Die erste Kugel ist bereits rot. Wie groß ist jetzt die Chance auf Weiß? Wie groß war vor Beginn die Chance auf genau den Weg Rot, dann Weiß?",
    fields:[number("white","Chance auf Weiß nach Rot","1/2",{wrong:"Du weißt, dass eine rote Kugel fehlt. Zähle die übrigen weißen Kugeln und alle übrigen Kugeln."}),
      number("path","Chance auf Rot, dann Weiß","3/10",{wrong:"Für den ganzen Weg muss zuerst Rot kommen. Multipliziere beide Astwahrscheinlichkeiten."})],
    hint:"Von fünf Kugeln bleiben nach Rot vier übrig. Auf dem Weg dorthin stand am ersten Ast 3/5.",
    solution:"Nach der roten Kugel bleiben zwei rote und zwei weiße. Der zweite Ast hat also das Gewicht 2/4 = 1/2. Vom Start aus gehört der erste Ast dazu. Für den Pfad ergibt sich 3/5 · 2/4 = 3/10.",
    transfer:"In 10G steht P(W₂ | R₁) für die erste Frage. Der senkrechte Strich verrät, was du schon weißt. Der gemeinsame Fall R₁ und W₂ hat einen anderen Bezugsraum.",
    picture:unfold({body:362,foot:119,paper:"linen",start:"Rot liegt schon vor",finish:[frac(3,5),"·",frac(2,4),"=",frac(3,10)],
      alt:"Der erste Zug hat einen roten Ast mit drei Fünfteln und einen weißen mit zwei Fünfteln.",
      explain:"Im oberen Teilbaum stehen am weißen Ast zwei Viertel. Am Ende des ganzen Wegs stehen drei Zehntel.",
      draw({ctx,p,progress,done}){
        chanceTree(ctx,p,urn({R:3,W:2}),{first:1,second:progress,top:37,gap:89,totals:n=>Number(done&&n.path.join("")==="RW"),
          focus:n=>["R","RW"].includes(n.path.join("")),numbers:n=>Number(n.path.length===1||done)});
      }})
  },
  "10G/8J":{
    source:"m08j05",goal:"Anteile auf die richtige Gruppe beziehen",
    task:"In Beet A sind von vier Samen drei gekeimt, in Beet B von acht Samen vier. Welcher Satz beschreibt diese Beobachtungen richtig?",
    fields:[choice("compare","Vergleich",{count:"In B ist auch der Keimanteil größer, denn vier ist mehr als drei.",share:"In A ist der Keimanteil größer, in B die Zahl der Keimlinge.",same:"Die Anteile sind gleich, weil beide Beete zum selben Garten gehören."},"share",
      {wrong:"Vergleiche bei jedem Beet die Zahl der Keimlinge mit der Gesamtzahl der dort gesäten Samen."})],
    hint:"Rechne auf denselben Nenner um. Wie viele Achtel entsprechen drei Vierteln?",
    solution:"In A sind 3/4 = 6/8 gekeimt, in B nur 4/8 = 1/2. Die größere Zahl an Keimlingen in B passt also zum kleineren Anteil. Ob das an der Erde lag, lässt sich so noch nicht sagen.",
    transfer:"Jede Bedingung grenzt die Gruppe ein, über die du sprichst. In 10G findest du den passenden Nenner auch dann, wenn die Daten einer Gruppe in einer größeren Tabelle stecken.",
    picture:seedShares([[1,0,1,1],[0,1,1,0,0,1,0,1]],{start:"Keimlinge in zwei Beeten",finish:[frac(3,4),"=",frac(6,8),">",frac(4,8)],
      alt:"Vier Plätze mit drei Keimlingen in A. Acht Plätze mit vier Keimlingen in B.",
      explain:"Unter jedem Beet erscheint ein gleich langer Maßstab. Drei Viertel der oberen Leiste sind mehr als vier Achtel der unteren."})
  },
  "10H/9J":{
    source:"m09j04",goal:"Verschiedenen Auswahlen dieselbe Zahl zuordnen",
    task:"Von fünf beschrifteten Tütchen enthalten A und B Kresse, C, D und E Senf. Du wählst zufällig zwei verschiedene Tütchen. Jedes ungeordnete Paar ist gleich wahrscheinlich. Wie viele Paare gibt es insgesamt? Wie viele enthalten genau ein Tütchen Kresse?",
    fields:[number("all","Alle Paare",10,{wrong:"AB und BA bezeichnen dieselbe Auswahl. Wie oft zählst du jedes Paar bei 5 · 4?"}),
      number("one","Paare mit genau einmal Kresse",6,{wrong:"Kombiniere jedes der zwei Tütchen Kresse mit jeweils einem der drei Tütchen Senf."})],
    hint:"Schreibe zuerst alle Paare mit A auf. Lass in der nächsten Reihe BA weg. Was bleibt danach noch für C und D?",
    solution:"In der oberen Hälfte der Tabelle stehen 4 + 3 + 2 + 1 = 10 Paare. Für genau einmal Kresse ergeben sich 2 · 3 = 6 Paare. Die gesuchte Zahl ist bei AC dieselbe wie bei BE, obwohl es verschiedene Paare sind.",
    transfer:"In 10H fasst eine Zufallsgröße die Paare nach der Zahl der Kressetütchen zusammen. Die Zahl 1 bekommt die gesamte Wahrscheinlichkeit ihrer sechs Paare, also 6/10.",
    picture:unfold({paper:"linen",body:355,start:"Jedes Paar einmal",finish:"6 von 10 Paaren",
      alt:"Die Zeilen und Spalten sind mit den fünf Tütchen A bis E beschriftet. Ein Tütchen darf nicht zweimal vorkommen.",
      explain:"Die doppelten Einträge unter der Diagonalen verschwinden. Sechs Paare im oberen rechten Block enthalten genau ein A oder B.",
      draw({ctx,p,progress,done}){
        pairGrid({rows:[..."ABCDE"],x:266,y:62,cell:55}).paint(ctx,p,{
          fade:(a,b,i,j)=>i>j?1-progress:1,
          fill:(a,b,i,j)=>done&&i<2&&j>=2?p.mark:i===j?p.grid:p.soft,
          content(a,b,i,j){
            if(i===j)line(ctx,[[-10,-10],[10,10]],p.ink,3);
            else label(ctx,a+b,0,0,{size:24,color:done&&i<2&&j>=2?p.paper:p.ink});
          }});
      }})
  },
  "10H/8J":{
    source:"m08j02",goal:"Bei gleicher Mitte die Streuung vergleichen",
    task:"A und B liefern pro Pflanze die gezeigten Fruchtzahlen. A hat die Werte 3, 4, 4, 5, 5, 6, 6, 7. B hat 1, 2, 2, 5, 5, 8, 8, 9. Gib für beide den Abstand zwischen oberem und unterem Quartil an.",
    fields:[number("a","Quartilsabstand in A",2,{wrong:"Nimm den Median der unteren vier und den der oberen vier Zahlen. Gesucht ist deren Differenz."}),
      number("b","Quartilsabstand in B",6,{wrong:"Die äußersten Fruchtzahlen 1 und 9 bestimmen die Spannweite. Für den Quartilsabstand brauchst du die beiden Mitten der Hälften."})],
    hint:"In A ist die Mitte der unteren Hälfte 4. Finde die drei anderen Quartile auf demselben Weg.",
    solution:"In A ergibt sich 6 − 4 = 2, in B dagegen 8 − 2 = 6. Beide Gruppen haben Median 5 und Mittelwert 5. Die beiden Kennzahlen für die Mitte verraten den Unterschied der Streuungen also nicht.",
    transfer:"Bei der Varianz in 10H zählt jede Abweichung vom Mittelwert mit. Auch eine Änderung am äußersten Wert kann die Varianz verändern, während beide Quartile gleich bleiben.",
    picture:twoSamples([3,4,4,5,5,6,6,7],[1,2,2,5,5,8,8,9],{xmax:10,paper:"meadow",
      start:"Früchte je Pflanze",finish:"A    6 − 4 = 2        B    8 − 2 = 6",
      alt:"Zwei Punktbilder der Fruchtzahlen von je acht Pflanzen auf derselben Skala von null bis zehn.",
      explain:"Die Box A reicht von vier bis sechs, die Box B von zwei bis acht. Beide Medianstriche stehen auf fünf."})
  },
  "10H/8F":{
    source:"m08f04",goal:"Nach dem Quadrieren zum Längenmaß zurückfinden",
    task:"Vier Höhen weichen um −8, −6, 6 und 8 cm vom Mittelwert ab. Du quadrierst die Abweichungen und bildest deren Mittelwert. Welche nichtnegative Zahl a erfüllt √(Mittelwert der Quadrate) = a · √2 cm?",
    fields:[number("a","Faktor a",5,{wrong:"Bilde zuerst den Mittelwert aller vier Quadrate. Suche dann den größten Quadratzahlfaktor unter der Wurzel."})],
    hint:"Auch das Quadrat einer negativen Abweichung ist positiv. Schreibe 50 als Produkt aus einer Quadratzahl und 2.",
    solution:"Die vier Quadrate haben den Mittelwert (64 + 36 + 36 + 64)/4 = 50 cm². Die Wurzel ist √25 · √2 cm = 5√2 cm. Sie ist positiv, obwohl die ursprünglichen Abweichungen zusammen null ergeben.",
    transfer:"Du hast schon das Grundprinzip der Standardabweichung benutzt. Das Quadrat verhindert ein gegenseitiges Aufheben. Die Wurzel führt von Quadratzentimetern zur ursprünglichen Einheit zurück.",
    picture:working([["−8    |    −6    |    +6    |    +8","Abweichungen in cm"],
      [[frac("64 + 36 + 36 + 64",4),"= 50"],"mittleres Quadrat in cm²"],
      [[root(50),"=",root("25 · 2"),"= 5",root(2)],"Länge in cm"]],{
      height:410,size:41,paper:"tide",alt:"Zwei negative und zwei positive Höhenabweichungen, jeweils vom Betrag sechs oder acht Zentimeter.",
      explain:"Das mittlere Quadrat hat den Zahlenwert fünfzig. Seine Wurzel ist fünf mal die Quadratwurzel von zwei."})
  },
  "10I/10G":{
    source:"m10g02",goal:"Den Vergleich zweier Anteile richtig herum lesen",
    task:"Von 20 Pflanzen am Weg blühen 12. Von 40 Pflanzen abseits des Wegs blühen ebenfalls 12. Du wählst jeweils zufällig eine Pflanze aus der angegebenen Gruppe. Wie groß ist die Blühchance am Weg und wie groß ist sie abseits?",
    fields:[number("path","Anteil am Weg","3/5",{wrong:"Unter den 20 Pflanzen am Weg liegt die Zahl der blühenden Pflanzen bei 12."}),
      number("other","Anteil abseits","3/10",{wrong:"Der zweite Nenner zählt alle Pflanzen abseits des Wegs. Das sind 40."})],
    hint:"Der Standort ist bei jeder Wahl schon bekannt. Bleibe jeweils in der passenden Zeile.",
    solution:"Am Weg blühen 12/20 = 60 %, abseits 12/40 = 30 %. Würdest du nur unter den blühenden Pflanzen wählen, wäre die Chance auf einen Standort am Weg dagegen 12/24 = 50 %.",
    transfer:"In der Erhebung hängt der Blühanteil mit dem Standort zusammen. Vielleicht bekommt der Weg mehr Licht. Vielleicht wachsen dort andere Arten. In 10I prüfst du, welche Erklärungen die Daten offenlassen.",
    picture:unfold({paper:"tide",body:309,foot:113,develop:3.4,start:"Welche Zeile gilt?",finish:[frac(12,20),"= 60 %", "     ",frac(12,40),"= 30 %"],
      alt:"Vierfeldertafel mit den Standorten am Weg und abseits in den Zeilen. Die Spalten unterscheiden blühende und andere Pflanzen.",
      explain:"Nacheinander leuchten die Zeilen mit zwölf von zwanzig und zwölf von vierzig auf. Beide Zähler sind gleich groß.",
      draw({ctx,p,progress}){
        const row=progress===0||progress===1?undefined:progress<.5?0:1;
        fourFields(ctx,p,contingency(60,20,24,12),{rows:["am Weg","abseits"],columns:["blüht","blüht nicht"],
          y:23,h:66,size:30,row,numerator:row===undefined?undefined:[row,0]});
      }})
  },
  "10I/10H":{
    source:"m10h04",goal:"Eine Modellerwartung von einer Einzelmessung trennen",
    task:"Im Modell trägt eine Pflanze mit Wahrscheinlichkeit 1/4 keine Frucht und sonst genau zwei. Gib den Erwartungswert der Fruchtzahl an. Kannst du genau diesen Wert an einer einzelnen Pflanze beobachten?",
    fields:[number("mean","Erwartete Fruchtzahl","3/2",{wrong:"Multipliziere jeden möglichen Wert mit seiner Wahrscheinlichkeit. Addiere die beiden Beiträge."}),
      choice("single","Einzelne Pflanze",{yes:"Ja, der Erwartungswert muss einer der möglichen Werte sein.",no:"Nein, das Modell lässt nur null und zwei Früchte zu.",median:"Ja, wenn die Stichprobe groß genug ist."},"no",
        {wrong:"Prüfe, welche einzelnen Erträge das Modell überhaupt vorsieht."})],
    hint:"Stelle dir die Wahrscheinlichkeiten als vier gleiche Gewichte vor. Ein Gewicht gehört zu null, drei zu zwei.",
    solution:"Der Erwartungswert ist 0 · 1/4 + 2 · 3/4 = 1,5. Eine einzelne Pflanze kann im Modell keine 1,5 Früchte tragen. Eine Stichprobe mit den vier Erträgen 0, 0, 2 und 2 hätte beispielsweise den Mittelwert 1.",
    transfer:"In 10I vergleichst du Mittelwerte verschiedener Stichproben mit der festen Modellerwartung. Selbst wenn das Modell stimmt, kann der beobachtete Mittelwert abweichen.",
    picture:(()=>{
      const weights=[1,0,3],center=balanceValue(weights);
      let bench;
      return {duration:3.6,height:400,paper:"dusk",
        alt:"Eine Erntewaage mit einem Gewicht auf null, keinem auf eins und drei auf zwei.",
        explain:"Die Auflage wandert zur Mitte zwischen eins und zwei. Dort halten sich die Drehwirkungen die Waage.",
        paint({ctx,m,model}){
          bench??=harvest("autumn");
          const u=model.show?m.range(.18,2.4):0;
          bench(ctx,weights,{show:u>0,center:1+u*(center-1),caption:u===1?"E(X) = 1,5":"Je Gewicht 1/4"});
        }};
    })()
  },
  "10J/9I":{
    source:"m09i04",goal:"Den doppelten Inhalt einer Treppe bestimmen",
    task:"Eine Treppe hat sieben Reihen. Die erste besteht aus einer Fliese, jede weitere aus einer mehr. Eine gedrehte Kopie füllt die Lücken zu einem Rechteck. Wie viele Fliesen bilden das Rechteck? Wie viele hat die ursprüngliche Treppe?",
    fields:[number("double","Fliesen im Rechteck",56,{wrong:"Lege zur Einerreihe eine Siebenerreihe, zur Zweierreihe eine Sechserreihe. Wie breit ist das Rechteck?"}),
      number("one","Fliesen in einer Treppe",28,{wrong:"Teile die Fliesenzahl des Rechtecks durch die Anzahl gleicher Treppen."})],
    hint:"Die Zahl der Reihen bleibt sieben. Jede Reihe wird mit der passenden Reihe der Kopie ergänzt.",
    solution:"Jede der sieben Reihen enthält mit ihrer Ergänzung acht Fliesen. Beide Treppen zusammen enthalten 7 · 8 = 56, eine allein 28. Auch die mittlere Reihe mit vier Fliesen bekommt eine Kopie.",
    transfer:"In 10J fragst du, warum die Formel n(n + 1)/2 für jede positive ganze Zahl n gilt. Die Treppe liefert eine Begründung. Eine weitere entsteht aus der Frage, was der Übergang zu n + 1 ändert.",
    picture:stairPair(7,{start:"S = 1 + 2 + … + 7",finish:"2S = 7 · 8 = 56",
      alt:"Eine Treppe aus sieben waagerechten Fliesenreihen mit den Längen eins bis sieben.",
      explain:"Eine um 180 Grad gedrehte Kopie gleitet von rechts hinein. Beide Treppen ergeben ohne Lücken ein Rechteck aus sieben Reihen zu je acht Fliesen."})
  },
  "10J/8B":{
    source:"m08b02",goal:"Den Zuwachs beim nächsten Quadrat bestimmen",
    task:"Die Seitenlänge eines Quadrats steigt von n auf n + 1. Welcher Term in n gibt die zusätzliche Fläche an? Vereinfache den Term so weit du kannst.",
    fields:[term("more","Zuwachs in Flächeneinheiten","n","2n+1",{wrong:"Du brauchst zwei Streifen der Länge n. Welches Stück bleibt außerdem an der Ecke?"})],
    hint:"Ziehe n² von (n + 1)² ab, nachdem du die erste binomische Formel angewendet hast.",
    solution:"(n + 1)² − n² = n² + 2n + 1 − n² = 2n + 1. Die beiden schmalen Streifen haben zusammen die Fläche 2n. Die äußere Ecke steuert noch 1 bei.",
    transfer:"Genau 2n + 1 ist die nächste ungerade Zahl nach den ersten n ungeraden Zahlen. In 10J zeigst du damit im Induktionsschritt, wie aus der Summe n² die nächste Summe (n + 1)² wird.",
    picture:glazedParts([4,1],[4,1],{widths:["n","1"],heights:["n","1"],areas:[["n²","n"],["n","1"]],
      start:"(n + 1)² − n²",finish:"n + n + 1 = 2n + 1",
      alt:"Das alte Quadrat mit Seite n und der neue Rand der Breite eins.",
      explain:"Die zwei Streifen und das Eckquadrat rücken auseinander. Die beiden Streifen enthalten je n Flächeneinheiten."})
  },
  "10K/10D":{
    source:"m10d04",goal:"Gleiche Randwerte von einem konstanten Verlauf unterscheiden",
    task:"Für Zeiten t von 0 bis 4 Sekunden beschreibt h(t) = t(t − 2)(t − 4) die Höhe eines Schwimmers relativ zur Ruhelage in Zentimetern. Welche Aussagen gelten im Modell?",
    fields:[multi("ends","Wähle alle zutreffenden Aussagen.",{same:"Anfangs- und Endhöhe stimmen überein.",constant:"Die Höhe ist während des ganzen Versuchs gleich.",cross:"Bei t = 2 wechselt h das Vorzeichen.",double:"Bei t = 2 liegt eine doppelte Nullstelle."},["same","cross"],
      {wrong:"Prüfe die Faktoren bei 0, 2 und 4. Setze links und rechts von 2 beispielsweise 1 und 3 ein."})],
    hint:"Jeder der drei Faktoren wird im betrachteten Intervall genau einmal null.",
    solution:"h(0) = h(4) = 0. Dazwischen sind h(1) = 3 und h(3) = −3. Bei t = 2 verschwindet nur der einfache Faktor t − 2. Die beiden übrigen Faktoren behalten dort ihr Vorzeichen.",
    transfer:"In 10K berechnest du zwischen Anfang und Ende die mittlere Höhenänderung pro Sekunde. Hier ist sie null, obwohl sich der Schwimmer zwischendurch auf und ab bewegt.",
    picture:readAxes({x:[0,4],y:[-4,4],dy:2,point:[2,0],xTitle:"t in s",yTitle:"h in cm",graphs:[t=>t*(t-2)*(t-4)],
      draw({ctx,p,progress},g){line(ctx,[g.point(0,0),g.point(4,0)],p.ink,2.1);
        for(const t of [0,4])dot(ctx,...g.point(t,0),7,p.glow,p.ink,2);
        if(progress)group(ctx,{opacity:progress},()=>{for(const t of [1,3])dot(ctx,...g.point(t,t===1?3:-3),7,p.mark,p.paper,2);});
      },
      alt:"Die Kurve verläuft zuerst oberhalb der Ruhelage, später darunter und kehrt zurück.",
      explain:"Links und rechts der Nullstelle zwei sind die Punkte mit den Höhen drei und minus drei hervorgehoben.",
      paper:"tide",start:"h(t) = t(t − 2)(t − 4)",finish:"h(1) = 3       h(3) = −3"})
  },
  "10K/8C":{
    source:"m08c03",goal:"Bei einem linearen Verlauf den Anfangswert herausrechnen",
    task:"Das Wasser in einem Becken steht nach zwei Stunden 17 cm hoch, nach fünf Stunden 29 cm. Der Graph der Höhe ist eine Gerade. Wie viele Zentimeter steigt das Wasser pro Stunde?",
    fields:[number("slope","Anstieg in cm pro Stunde",4,{wrong:"Verwende den Höhenunterschied und die dafür vergangene Zeit. Das Becken war anfangs schon teilweise gefüllt."})],
    hint:"Die beiden Messzeiten liegen drei Stunden auseinander. Welche Höhendifferenz gehört dazu?",
    solution:"In 5 − 2 = 3 Stunden wächst die Höhe um 29 − 17 = 12 cm. Für eine Stunde ergibt sich 12/3 = 4 cm. Der Anfangswert war 17 − 2 · 4 = 9 cm.",
    transfer:"Auch auf einer gekrümmten Kurve kannst du zwei Punkte durch eine Gerade verbinden. In 10K liest du deren Steigung als mittlere Rate über genau dieses Zeitfenster.",
    picture:pairTable([["Stunden",2,5],["Höhe in cm",17,29]],{arrows:["+ 3","+ 12"],hidden:[],
      start:"Anstieg je Stunde",finish:[frac("29 − 17","5 − 2"),"= 4"],paper:"meadow",
      alt:"Zeit und Höhe stehen paarweise in zwei Spalten. Nach zwei Stunden siebzehn Zentimeter, nach fünf Stunden neunundzwanzig.",
      explain:"Der Schritt um drei Stunden und der Schritt um zwölf Zentimeter ergeben vier Zentimeter pro Stunde."})
  },
  "10K/9B":{
    source:"m09b02",goal:"Einen Neigungswinkel in eine Steigung übersetzen",
    task:"Ein Hang steigt um 5 m auf 12 m waagerechter Strecke. Die schräge Strecke ist 13 m lang. Wie groß ist der Tangens des spitzen Winkels α zwischen Hang und Waagerechter?",
    fields:[number("rise","Tangens von α","5/12",{wrong:v=>v==="5/13"?"Dieser Bruch ist der Sinus. Der Tangens braucht im Nenner die waagerechte Strecke.":"Teile die Gegenkathete durch die Ankathete."})],
    hint:"Die schräge Länge liegt gegenüber dem rechten Winkel. Für den Tangens brauchst du die beiden anderen Seiten.",
    solution:"tan α = 5/12. Auf einen Meter in waagerechter Richtung steigt die Gerade um 5/12 m. Das Verhältnis 5/13 würde den Anstieg auf die Länge des Wegs beziehen.",
    transfer:"Die Beziehung zwischen Steigung und sichtbarem Winkel verlangt gleich skalierte Achsen. In einem Zeit-Höhen-Diagramm hat die Änderungsrate eine Einheit. Du kannst sie nicht einfach mit einem Winkelmesser ablesen.",
    picture:rightRope(12,5,{unit:"m",unknown:"height",cover:false,angle:"α",paper:"linen",
      alt:"Fünf Meter Höhenunterschied bei zwölf Metern waagerechter Strecke und dreizehn Metern schräger Strecke.",
      explain:"Zur markierten Gegenkathete gehört die waagerechte Ankathete mit zwölf Metern.",start:"tan α",finish:["tan α =",frac(5,12)]})
  },
  "10L/10F":{
    source:"m10f02",goal:"Die Lücke zum Grenzwert in einer Wachstumsregel erkennen",
    task:"Auf einem Teich sind 60 % der Wasserfläche bedeckt. Jeden Tag kommt ein Viertel der jeweils noch freien Fläche hinzu. Wie viel Prozent der Gesamtfläche sind nach dem ersten und nach dem zweiten Tag bedeckt?",
    fields:[number("dayone","Nach einem Tag in %",70,{wrong:"40 % des Teichs sind frei. Welche Fläche kommt hinzu, wenn davon ein Viertel bedeckt wird?"}),
      number("daytwo","Nach zwei Tagen in %","77,5",{wrong:"Nimm für den zweiten Schritt die neue freie Fläche. Sie ist kleiner als am ersten Tag."})],
    hint:"Wenn ein Viertel der Lücke verschwindet, bleiben drei Viertel dieser Lücke übrig.",
    solution:"Die freie Fläche sinkt von 40 % auf 30 % und dann auf 22,5 %. Die bedeckte Fläche wächst also von 60 % auf 70 % und dann auf 77,5 %. Die täglichen Zuwächse sind 10 und 7,5 Prozentpunkte.",
    transfer:"In 10L entscheidest du, worauf eine Wachstumsregel wirken soll. Hier hat die Lücke einen festen Faktor. Für den bedeckten Anteil wäre ein fester Faktor eine andere Annahme.",
    picture:coverSteps([.6,.7,.775],{seed:652,captions:["Tag 0   ·   40 % frei","Tag 1   ·   30 % frei","Tag 2   ·   22,5 % frei"],
      alt:"Ein Teich, dessen Oberfläche zu sechzig Prozent mit schwimmenden Blättern bedeckt ist.",
      explain:"Die freie Wasserfläche nimmt von vierzig auf dreißig und dann auf zweiundzwanzigeinhalb Prozent ab."})
  },
  "10L/10I":{
    source:"m10i03",goal:"Die Streuung bei gleichem Eingangswert ernst nehmen",
    task:"Eine erfundene Messreihe ordnet der Zahl der Sonnenstunden die tägliche Abnahme des Wasserstands in Millimetern zu. Zu drei Stunden gehören an zwei Tagen 2 und 4 mm. Was folgt daraus?",
    fields:[choice("model","Schluss aus den beiden Messungen",{perfect:"Eine steilere Gerade durch beide Punkte sagt für jede Stundenzahl genau die richtige Abnahme voraus.",spread:"Kein Modell, das jeder Stundenzahl genau eine Abnahme zuordnet, kann beide Werte exakt treffen.",none:"Die Sonnenstunden können mit der Abnahme überhaupt nicht zusammenhängen."},"spread",
      {wrong:"Ein fester Eingangswert darf bei einer Funktion nur einen Ausgangswert haben. Was zeigen die Punkte über der 3?"})],
    hint:"Stelle dir eine senkrechte Linie über drei Stunden vor. Wie viele verschiedene Höhen nimmt der Graph einer Funktion dort an?",
    solution:"Eine Funktion müsste bei 3 gleichzeitig 2 und 4 liefern. Das widerspricht der Eindeutigkeit. Der Wert 3 mm wäre eine mögliche mittlere Schätzung mit zwei Abweichungen von je 1 mm.",
    transfer:"Ein Modell kann sinnvoll sein, auch wenn es streuende Daten nicht genau trifft. In 10L vergleichst du Vorhersagefehler und fragst, ob etwa Wind eine zusätzliche Erklärung liefern könnte.",
    picture:readAxes({x:[0,6],y:[0,6],point:[3,3],dots:[[1,1],[2,1],[3,2],[3,4],[4,3],[5,5]],xTitle:"Sonne in h",yTitle:"Abnahme in mm",
      draw({ctx,p,progress},g){if(progress)line(ctx,[g.point(3,3-progress),g.point(3,3+progress)],p.mark,3);},
      alt:"Einzelne Messpunkte, darunter zwei verschiedene Höhen bei drei Sonnenstunden.",
      explain:"Die Marke zwischen den Messwerten zwei und vier steht für eine mögliche Schätzung von drei Millimetern.",
      start:"Drei Sonnenstunden",finish:"Schätzung    (2 + 4) / 2 = 3",paper:"linen"})
  },
  "10L/9L":{
    source:"m09l02",goal:"Ein Höhenverhältnis in ein Volumenverhältnis übersetzen",
    task:"Ein kegelförmiges Gefäß mit der Spitze nach unten fasst 24 Liter. Bis zur halben Innenhöhe steht Wasser darin. Wie viele Liter sind das?",
    fields:[number("litres","Inhalt in Litern",3,{wrong:v=>v==="12"?"Die halbe Höhe ergäbe in einem Zylinder den halben Inhalt. Wie ändert sich hier zusätzlich der Radius?":"Finde zuerst den Faktor für die Kreisfläche und dann den Faktor für die Höhe."})],
    hint:"Auch der Radius des Wasserspiegels ist halb so groß wie der obere Radius des Gefäßes.",
    solution:"Die halbe Höhe halbiert auch den Radius. Der Flächenfaktor ist 1/4 und der Höhenfaktor 1/2. Das ergibt für den Inhalt 1/8 des vollen Volumens, also 3 Liter.",
    transfer:"In 10L musst du entscheiden, ob eine Messgröße schon die gesuchte Größe ist. Bei diesem Gefäß müssen Höhen erst in Inhalte umgerechnet werden, bevor du Mengenänderungen vergleichst.",
    picture:unfold({paper:"tide",body:313,foot:113,start:"24 Liter bei voller Höhe",finish:["24 L ·",pow(parens(frac(1,2)),3),"= 3 L"],
      alt:"Ein voller Kegel und ein gleich großes, nur bis zur halben Höhe gefülltes Gefäß mit der Spitze nach unten.",
      explain:"Ähnliche Dreiecke markieren den halben Radius bei halber Höhe. Drei halbierte Längen ergeben ein Achtel des Inhalts.",
      draw({ctx,p,progress}){
        const r=Math.cbrt(36/Math.PI),cup=basin("cone",r,2*r);
        for(const [x,u] of [[204,1],[553,.5]])sectionView(ctx,p,elevation(cup,{x,y:280,height:222}),u,
          {ratio:u===1?0:progress,labels:progress});
      }})
  },
  "10L/10K":{
    source:"m10k02",goal:"Änderungen in verschieden langen Messfenstern vergleichen",
    task:"Der Wasserstand sinkt von 18 auf 14 cm in zwei Stunden und von 14 auf 8 cm in den nächsten vier Stunden. In welchem Zeitfenster sinkt er im Mittel schneller? Vergleiche die Beträge der mittleren Raten.",
    fields:[choice("window","Schnellerer Rückgang",{first:"In den ersten zwei Stunden, mit 2 cm pro Stunde.",last:"In den folgenden vier Stunden, weil dort insgesamt 6 cm fehlen.",equal:"In beiden gleich schnell, da die Gesamtdifferenz 10 cm beträgt."},"first",
      {wrong:"Teile für jedes Fenster die jeweilige Höhendifferenz durch die zugehörige Zeitspanne."})],
    hint:"Vergleiche bei den beiden Rückgängen 4/2 mit 6/4.",
    solution:"Die mittleren Raten betragen (14 − 18)/2 = −2 und (8 − 14)/4 = −1,5 cm pro Stunde. Der erste Betrag ist größer. Die größere Gesamtabnahme gehört trotzdem zum zweiten Fenster.",
    transfer:"Eine Gerade mit fester Rate würde beide Fenster gleich beurteilen. In 10L prüfst du, wie groß Unterschiede im Vergleich zur Messgenauigkeit sind, bevor du dein Modell änderst.",
    picture:unfold({paper:"meadow",body:284,foot:110,start:"18 cm      14 cm      8 cm",finish:["−",frac(4,2),"= −2     |     −",frac(6,4),"= −1,5"],
      alt:"Drei Wasserstände zu Beginn, nach zwei und nach sechs Stunden.",
      explain:"Die Verbindungsstrecken der gemessenen Punkte haben unterschiedliche Steigungen. Der Betrag der ersten Steigung ist größer.",
      draw({ctx,p,progress}){
        const points=[[0,18],[2,14],[6,8]],pos=([t,h])=>[113+t*87,56+(18-h)*15];
        for(let i=0;i<2;i++){
          const [a,b]=pos(points[i]),[c,d]=pos(points[i+1]);
          line(ctx,[[a,b],[a+progress*(c-a),b+progress*(d-b)]],i?p.other:p.mark,5);
        }
        for(const q of points){
          const [x,y]=pos(q);
          dot(ctx,x,y,9,p.glow,p.ink,3);
          label(ctx,q[1]+" cm",x,y-30,{color:p.ink,size:29});
          line(ctx,[[x,y+15],[x,229]],p.ink,1.8,[4,6]);
          label(ctx,q[0]+" h",x,253,{color:p.ink,size:27});
        }
      }})
  }
};
