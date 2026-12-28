import { sequence } from "../../shared/math/stage/sequence.js";
import { specimens } from "../../shared/math/scenes/specimens.js";

const {mirror,turn,compare}=specimens();
sequence([
  {paint:mirror,paper:"night",lines:[
    [0,"Unser Blatt vom Bach liegt im Sammelheft. Heute steht die Spiegelachse senkrecht. K ist die Kerbe am linken Rand."],
    [9,"Zeichne von K das Lot zur Achse. Es trifft die Achse im rechten Winkel. Bleibe auf dieser Linie."],
    [18,"Gehe gleich weit über die Achse hinaus. Da sitzt der Bildpunkt K′, gesprochen „K Strich“. So kannst du jeden Blattpunkt spiegeln."],
    [28,"Die Achse steht senkrecht auf der Verbindung von K und K′ und teilt sie in zwei gleich lange Stücke. Sie ist die Mittelsenkrechte."],
    [37,"Zur Probe klappen wir eine durchsichtige Kopie des Originals entlang der Achse um. Die Kerbe trifft K′."],
    [46,"Punkte auf der Faltkante haben Abstand null zur Achse. Sie bleiben bei dieser Spiegelung an ihrem Platz."]
  ]},
  {paint:turn,paper:"night",lines:[
    [54,"Jetzt drehen wir eine Kopie um einen einzigen festen Punkt Z. Nach 180 Grad zeigt die Blattspitze nach unten."],
    [64,"Verbinde K mit dem neuen Bildpunkt K′. Die Linie geht durch Z. Diese halbe Drehung heißt auch Punktspiegelung."],
    [73,"Z ist genau die Mitte zwischen K und K′. Nur Z bleibt fest. Alle anderen Punkte wechseln auf die gegenüberliegende Seite von Z."],
    [83,"Zum Vergleich schieben wir das ganze Blatt nach rechts. Kein Punkt dreht sich um einen Mittelpunkt."],
    [94,"Die Pfeile bei Stiel, Kerbe und Spitze sind gleich lang und zeigen in dieselbe Richtung. Das kennzeichnet die Verschiebung."]
  ]},
  {paint:compare,paper:"night",lines:[
    [104,"Bei der Verschiebung bleibt die Kerbe links. Nach der halben Drehung liegt sie rechts, aber die Spitze zeigt nach unten."],
    [113,"Nur im Spiegel rechts ist die Kerbe rechts und die Spitze oben. Halte die Spitze im Blick, wenn du links und rechts vergleichst."],
    [122,"Alle drei Bilder behalten Größe und Form. An der Kerbe erkennst du, wie sie entstanden sind."]
  ]}
],{cover:45});
