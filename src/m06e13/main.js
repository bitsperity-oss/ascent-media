import {sequence} from "../../shared/math/stage/sequence.js";
import {banks,closer,finish} from "./gate.js";
import {scales,cut,compare,build,reason} from "./pairs.js";

sequence([
  {paint:banks,paper:"night",lines:[
    [0,"Am alten Pegel ist ein Meter in zwölf gleiche Abschnitte geteilt. Die Kerben sitzen am dritten und am fünften Strich über null."],
    [9,"Für die neue Schleuse zeichnen wir einen Plan. Beide Skalen beginnen auf derselben Höhe. Die neue teilt den Meter in Zehntel, dann in Hundertstel."],
    [19,"Drei Zwölftel sind ein Viertel. Das sind 25 von hundert gleichen Teilen. Die untere Kerbe trifft den Strich bei 25 Zentimetern.","3/12 = 1/4 = 25/100"],
    [29,"Die obere Kerbe bei fünf Zwölfteln liegt zwischen 41 und 42 Zentimetern. Schauen wir näher hin."]
  ]},
  {paint:closer,paper:"night",lines:[
    [35,"Diesen einen Zentimeter teilen wir in zehn Millimeter."],
    [40,"Auch bei den Millimetern liegt die Kerbe dazwischen. Wir vergrößern jetzt nur das Stück zwischen 416 und 417 Millimetern."],
    [50,"Wieder kein Treffer. Vielleicht klappt es bei der nächsten Teilung? Keine Lupe kann alle künftigen Schritte zeigen. Aber die Nenner verraten es uns."]
  ]},
  {paint:scales,paper:"night",lines:[
    [60,"Auf welcher Skala sitzt ein Strich? Eine Stelle nach dem Komma bedeutet Zehntel. Zwei Stellen bedeuten Hundertstel, drei Tausendstel."],
    [70,"Jede weitere Stelle bringt einen Faktor zehn. Und jede Zehn ist eine Zwei mal eine Fünf. Auch bei einer Million Abschnitten kommt keine andere Primzahl dazu.","10 = 2 · 5"]
  ]},
  {paint:cut,paper:"night",lines:[
    [80,"Nimm den Strich bei 25 Hundertsteln. Schreibe oben und unten nur Primfaktoren. Die 25 besteht aus zwei Fünfen.","25/100 = (5 · 5)/(2 · 5 · 2 · 5)"],
    [90,"Teile oben und unten zweimal durch fünf. Im Nenner bleiben nur zwei Zweien. Beim Kürzen können Faktoren wegfallen. Es kommt keiner dazu.","25/100 = 1/4"]
  ]},
  {paint:compare,paper:"night",lines:[
    [100,"Prüfen wir unsere Kerben. Zwölf enthält den Primfaktor drei. Bei drei Zwölfteln kürzt er sich heraus. Bei fünf Zwölfteln bleibt er stehen.","12 = 2 · 2 · 3"],
    [110,"Ein passender Strich müsste gekürzt genau fünf Zwölftel ergeben. Doch aus Zweien und Fünfen im Nenner kann durch Kürzen keine Drei entstehen."]
  ]},
  {paint:build,paper:"night",lines:[
    [120,"Reichen Zweien und Fünfen auch immer aus? Probiere es mit sieben Vierzigsteln. Im Nenner stecken drei Zweien und eine Fünf.","40 = 2 · 2 · 2 · 5"],
    [130,"Zu jeder Zwei gehört noch eine Fünf, damit eine Zehn entsteht. Zwei Fünfen fehlen. Wir brauchen also den Faktor 25.","40 · 25 = 1000"],
    [140,"Auch der Zähler bekommt den Faktor 25. Sieben mal 25 sind 175. Mit drei Nachkommastellen sind wir genau am Ziel.","7/40 = 175/1000 = 0,175"]
  ]},
  {paint:reason,paper:"night",lines:[
    [150,"Das geht immer. Sind mehr Fünfen da, ergänzt du Zweien. Aus jedem Paar wird eine Zehn. Erweitere oben und unten gleich.","3/25 = 12/100"],
    [160,"Kürze zuerst vollständig. Sind unten alle Primfaktoren 2 oder 5, gibt es eine endliche Dezimaldarstellung. Bei Nenner eins hast du sogar eine ganze Zahl."]
  ]},
  {paint:finish,paper:"night",lines:[
    [170,"Zurück am Pegel. Fünf Zwölftel Meter sind 5000 Zwölftel Millimeter. Das sind 416 ganze Millimeter und noch acht Zwölftel, also zwei Drittel.","5000/12 = 416 + 2/3"],
    [180,"Für die neue Kerbe wäre der nächste Strich bei 417 Millimetern. Das ist nah dran. Jetzt wissen wir sogar, um wie viel er zu hoch liegt.","417 − (416 + 2/3) = 1/3"]
  ]}
],{cover:16.4});
