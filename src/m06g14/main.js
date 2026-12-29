import {sequence} from "../../shared/math/stage/sequence.js";
import {printRoom,courtyard,compared,growth,alternatives,proof} from "./plans.js";

sequence([
  {paint:printRoom,paper:"linen",lines:[
    [0,"Am heißesten Tag des Jahres zählt jeder Platz im Schatten. Laut Hofblatt gibt es jetzt fünfzig Prozent mehr. Stimmt das?"],
    [8,"Bei der ersten Zählung lag jeder vierte Sitzplatz im Schatten. Bei der zweiten waren es drei von acht. So steht es im Bericht."],
    [16,"Wie viele Plätze hat der Hof heute? Davon steht hier nichts."]
  ]},
  {paint:courtyard,paper:"night",lines:[
    [21,"Wir haben noch den alten Sitzplan. Sechs Reihen mit je acht Plätzen. Ein Blatt steht für Schatten, eine Sonne für einen Platz in der Sonne."],
    [30,"Zum Zählen sind die Zeichen geordnet. Jeder vierte heißt zwei von acht. Sechsmal zwei ergibt zwölf Schattenplätze.","12/48 = 2/8 = 1/4"],
    [38,"Wenn es weiter sechs Reihen zu acht Plätzen gibt, könnten jetzt drei Plätze in jeder Reihe im Schatten liegen."],
    [45,"Dann hätten wir achtzehn Schattenplätze. Sechs mehr als die zwölf von früher. Das ist die Hälfte mehr. Klingt plausibel."],
    [52,"Sind alle Reihen geblieben?"]
  ]},
  {paint:compared,paper:"night",lines:[
    [56,"Was verrät der Bericht selbst? Dafür vergleichen wir zwei gleich große Gruppen. Oben zwei von acht. Das ist ein Viertel, also 25 Prozent."],
    [64,"Unten sind es drei von acht. Ein Achtel von hundert Prozent sind 12,5 Prozent. Drei Achtel sind dann 37,5 Prozent."],
    [72,"Der Abstand zwischen 25 Prozent und 37,5 Prozent beträgt 12,5 Prozentpunkte.","37,5 − 25 = 12,5"]
  ]},
  {paint:growth,paper:"night",lines:[
    [80,"Wie groß ist der Zuwachs, verglichen mit dem alten Anteil? Zu den zwei Achteln kommt ein Achtel dazu."],
    [88,"Ein Teil zusätzlich bei vorher zwei Teilen. Das ist die Hälfte des alten Anteils. Der Anteil ist also um fünfzig Prozent gestiegen."],
    [96,"In Prozentzahlen vergleichen wir die hinzugekommenen 12,5 mit den früheren 25.","12,5 : 25 = 0,5"]
  ]},
  {paint:alternatives,paper:"night",lines:[
    [103,"Zurück zum Entwurf mit achtundvierzig Plätzen. Gibt es wirklich sechs zusätzliche Schattenplätze? Prüfen wir einen zweiten Sitzplan."],
    [112,"Angenommen, die letzten zwei Reihen sind abgebaut. Vier Reihen zu acht Plätzen sind zweiunddreißig Plätze."],
    [120,"Auch hier liegen drei von acht im Schatten. Viermal drei sind zwölf. Genau so viele wie im Vorjahr.","12/32 = 3/8"],
    [129,"Und bei nur drei Reihen? Neun von vierundzwanzig. Immer noch drei Achtel. Jetzt gibt es sogar weniger Schattenplätze als früher.","9/24 = 3/8"]
  ]},
  {paint:proof,paper:"linen",lines:[
    [139,"Alle drei Entwürfe passen zu derselben Meldung. Die Anzahl kann größer, gleich groß oder kleiner sein als im Vorjahr."],
    [147,"Für die Anzahl brauchen wir die neue Gesamtzahl. Was können wir also heute schon drucken?"],
    [154,"Anteil der Schattenplätze um die Hälfte gestiegen. Dieses eine Wort macht den Unterschied. Anteil."],
    [162,"Der Anteil ist von einem Viertel auf drei Achtel gestiegen. Wie viele von uns dort sitzen können, klären wir auf dem Hof."]
  ]}
],{cover:6.1});
