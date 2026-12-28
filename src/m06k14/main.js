import {sequence} from "../../shared/math/stage/sequence.js";
import {desk,measure,signs,drawers,folded,swap,limits,archive} from "./press.js";

sequence([
  {paint:desk,lines:[
    [0,"Wir sortieren acht Herbstblätter für eine Ausstellung nach ihrer Länge. Das rote scheint in zwei Fächer zu passen. Warum?"]
  ]},
  {paint:measure,lines:[
    [8,"Wir messen bei allen gleich. Das Blatt liegt flach. Die Null kommt an den Anfang der Blattfläche. Der Stiel bleibt draußen."],
    [16,"Wir lesen an der Spitze ab und schreiben ganze Millimeter auf. Auf der Karte des roten Blattes steht genau 50 mm."]
  ]},
  {paint:signs,lines:[
    [24,"Ein Fach ist für 40 bis 50 Millimeter beschriftet, das nächste für 50 bis 60. Wenn beide Enden mitzählen, wohin mit der 50?"],
    [32,"Wir geben jedem Fach eine eindeutige Regel. Die untere Grenze zählt mit. An der oberen beginnt schon die nächste Gruppe."],
    [42,"Solche Gruppen heißen Klassen. Die 50 gehört in die Klasse von 50 bis unter 60. Genau 60 gehört in die nächste Klasse."]
  ]},
  {paint:drawers,lines:[
    [51,"Jetzt kommt jede Karte genau einmal ins passende Fach. Schau zu, wie die 50 und die 60 in verschiedene Fächer wandern."],
    [63,"Wir ersetzen die einzelnen Karten durch die Anzahl pro Klasse. Zur Kontrolle zählen wir die vier Anzahlen zusammen. Alle acht sind da.","1 + 2 + 3 + 2 = 8"]
  ]},
  {paint:folded,lines:[
    [73,"Die Ausstellung ist vorbei. Von den Längen bleibt nur diese Tabelle. Wie viele Blätter waren mindestens 60 Millimeter lang? Genau die zwei im letzten Fach."],
    [82,"Und wie viele waren mindestens 55 Millimeter lang? Die beiden im letzten Fach sicher. Was ist mit den drei im Fach davor?"]
  ]},
  {paint:swap,lines:[
    [91,"Wir finden die Karten wieder. Von 50, 52 und 56 erreicht nur die 56 die Grenze. Mit den zwei langen Blättern sind es drei."],
    [100,"Und wenn auf der Karte 54 statt 56 stünde? Sie bliebe im selben Fach. Die Tabelle wäre gleich. Aber nur noch zwei Blätter wären mindestens 55 Millimeter lang."]
  ]},
  {paint:limits,lines:[
    [110,"Alle drei Karten im dritten Fach könnten auch 55 oder mehr zeigen. Mit der Tabelle allein wissen wir nur, dass es mindestens zwei und höchstens fünf sind."]
  ]},
  {paint:archive,lines:[
    [121,"Für die Frage nach 55 Millimetern hätten wir genau dort eine Grenze setzen können. Wir bewahren auch die einzelnen Messwerte auf. Vielleicht fragt morgen jemand nach 57."]
  ]}
],{cover:5.7});
