import {sequence} from "../../shared/math/stage/sequence.js";
import {opening,measureBlock,close} from "./press.js";
import {down,enlarge,reciprocal} from "./powers.js";

sequence([
  {paint:opening,paper:"night",lines:[
    [0,"Wie dick ist ein Blatt? Es ist dünner als der Abstand zweier Striche auf dem Lineal."],
    [7,"Das Buch hat zweihundert Seiten. Jedes Blatt ist auf beiden Seiten bedruckt. Dreh eines um. Vorn Seite eins, hinten Seite zwei."],
    [16,"Alle Seiten sind mitgezählt. Je zwei gehören zu einem Blatt. In unserem Buch liegen also hundert Blätter übereinander.","200 : 2 = 100"]
  ]},
  {paint:measureBlock,paper:"night",lines:[
    [26,"Nimm beide Deckel ab. Jede farbige Marke umfasst zehn Blätter. Der ganze Papierblock misst zehn Millimeter."],
    [34,"Wir rechnen zuerst mit einem Modell. Alle Blätter sind gleich dick und liegen lückenlos aufeinander. Die zehn Millimeter nehmen wir als genau an."],
    [43,"Teile zehn Millimeter durch hundert. Ein Blatt ist ein Zehntelmillimeter dick. Wie schreibst du diese kleine Länge in Metern?","10 mm : 100 = 0,1 mm"]
  ]},
  {paint:down,paper:"night",lines:[
    [53,"Dazu nehmen wir die Zehnerpotenzen. Zehn hoch zwei bedeutet zehn mal zehn. Teilt man durch zehn, bleibt ein Faktor zehn.","10² : 10 = 10¹"],
    [62,"Bei jedem Schritt soll die Hochzahl um eins sinken und der Wert durch zehn geteilt werden. Zehn durch zehn ergibt eins. Deshalb ist zehn hoch null gleich eins.","10⁰ = 1"],
    [73,"Von null geht es weiter zu minus eins. Teile die Eins durch zehn. Zehn hoch minus eins bedeutet ein Zehntel.","10⁻¹ = 1/10"],
    [81,"Die Zahl bleibt positiv. Das Minus oben zeigt die Richtung der Schritte. Auf dem Rückweg bringt uns mal zehn zur Eins.","10 · 1/10 = 1"]
  ]},
  {paint:enlarge,paper:"night",lines:[
    [89,"Das Fenster links zeigt in der Höhe einen ganzen Meter. Unten liegt unser Stapel. Wir vergrößern jeweils das unterste Zehntel."],
    [98,"Jetzt sehen wir einen Dezimeter. Das ist zehn hoch minus eins Meter. Der Stapel füllt ein Zehntel dieser Höhe.","10⁻¹ m = 0,1 m"],
    [107,"Der nächste Ausschnitt ist einen Zentimeter hoch. Zehn Lagen mit je zehn Blättern füllen jetzt das Fenster.","10⁻² m = 0,01 m"],
    [116,"Eine Lage füllt jetzt das ganze Fenster. Diese zehn Blätter zusammen messen einen Millimeter, ein Tausendstel eines Meters.","10⁻³ m = 0,001 m"],
    [125,"Nimm noch einmal ein Zehntel. Jetzt füllt ein einziges Blatt das Fenster. Vom Meter aus waren das vier Schritte.","10⁻⁴ m = 0,0001 m"],
    [133,"Ein Zehntelmillimeter. Die Dicke eines Blatts in unserem Modell.","0,0001 m = 0,1 mm"]
  ]},
  {paint:reciprocal,paper:"night",lines:[
    [138,"Viermal durch zehn teilen ist wie einmal durch zehn hoch vier teilen. Starte bei eins. So entsteht der Kehrwert von zehntausend.","10⁻⁴ = 1/10⁴ = 1/10 000"],
    [146,"Zur Probe stapeln wir in Gedanken zehntausend dieser Blätter. Damit kommen wir auf genau einen Meter.","10 000 · 0,0001 m = 1 m"]
  ]},
  {paint:close,paper:"night",lines:[
    [154,"Das zweite Buch hat sechshundert bedruckte Seiten, also dreihundert Blätter. Wie dick wird der Papierblock bei demselben Papier?"],
    [163,"Das sind drei Stapel zu je hundert Blättern. Also drei Zentimeter, wieder ohne Deckel.","300 · 0,1 mm = 30 mm"],
    [173,"Noch einmal zum ersten Stapel. Was, wenn wir die zehn Millimeter auf dem Lineal nur auf ganze Millimeter gerundet haben?"],
    [182,"Dann ist auch die Dicke pro Blatt nur ungefähr bekannt. Und bei unterschiedlich dicken Blättern liefert das Teilen ihre mittlere Dicke."]
  ]}
],{cover:5.2});
