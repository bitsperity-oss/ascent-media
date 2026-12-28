import {sequence} from "../../shared/math/stage/sequence.js";
import {approach,product,factors,read,home} from "./pier.js";

sequence([
  {paint:approach,paper:"night",lines:[
    [0,"Fürs Lichterfest gibt es zwei Pläne für denselben runden Steg. Wir beginnen unten am Eingang und zählen im Uhrzeigersinn."],
    [8,"Die runden Lichter teilen eine Runde in zwölf gleich lange Wege. Vom Start aus gehen wir fünf davon.","5/12"],
    [17,"Die blauen Rauten teilen dieselbe Runde in achtzehn gleiche Wege. Diesmal gehen wir sieben davon.","7/18"],
    [26,"Fünf große Schritte oder sieben kleine? Die beiden Enden liegen dicht beieinander. Wie groß ist die Lücke genau?"],
    [35,"Wir schneiden den Plan am Start auf und legen ihn gerade hin. Die Abstände entlang der Mittellinie bleiben erhalten."]
  ]},
  {paint:product,paper:"night",lines:[
    [44,"216 Teile würden passen. In jedem Zwölftel lägen dann 18 Teile, in jedem Achtzehntel 12. Aber brauchen wir wirklich so viele?","12 · 18 = 216"]
  ]},
  {paint:factors,paper:"night",lines:[
    [52,"Wir suchen die kleinste Teilung, die zu beiden Plänen passt. Dafür zerlegen wir die 12 in Primfaktoren.","12 = 2 · 2 · 3"],
    [61,"Bei der 18 begegnen uns dieselben Primzahlen. Diesmal kommt die Drei zweimal vor.","18 = 2 · 3 · 3"],
    [70,"Unten sammeln wir die nötigen Faktoren. Für ein Vielfaches von 12 brauchen wir zwei Zweien und eine Drei."],
    [79,"Für die 18 brauchen wir eine Zwei und zwei Dreien. Eine Zwei und eine Drei sind schon da. Nur die zweite Drei kommt dazu."],
    [88,"Zwei Zweien und zwei Dreien sind nötig. Sie reichen auch aus. Ihr Produkt 36 ist das kleinste gemeinsame Vielfache von 12 und 18.","2 · 2 · 3 · 3 = 36"]
  ]},
  {paint:read,paper:"night",lines:[
    [97,"Zurück am Steg. Der Hauptnenner 36 gibt uns eine gemeinsame Einteilung. Ein Zwölftel misst drei dieser Abschnitte, ein Achtzehntel zwei."],
    [106,"Fünf goldene Schritte mit je drei Abschnitten reichen bis zum fünfzehnten Strich nach dem Start.","5/12 = 15/36"],
    [115,"Sieben blaue Schritte mit je zwei Abschnitten reichen nur bis zum vierzehnten Strich.","7/18 = 14/36"],
    [124,"Schau auf die vergrößerten Striche. Blau reicht bis 14 und Gold bis 15. Die Lücke ist genau ein kleines Stück lang.","15/36 − 14/36 = 1/36"]
  ]},
  {paint:home,paper:"night",lines:[
    [134,"Zurück auf dem Rundweg. Die fünf goldenen Schritte führen um ein Sechsunddreißigstel der Runde weiter als die sieben blauen.","5/12 − 7/18 = 1/36"]
  ]}
],{cover:31.14});
