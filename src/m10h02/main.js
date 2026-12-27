import { sequence } from "../../shared/math/stage/sequence.js";
import { twins,seedLaw } from "../../shared/math/scenes/germination.js";
import { twoTrials } from "../../shared/math/models/distribution.js";

const pot=twins(),table=seedLaw(twoTrials(.6));
function pair({ctx,m,index}){
  pot(ctx,m.range(19,24)*(1-m.range(30,34)),m.range(30,34),
    {title:["Zwei Plätze","Bis zum siebten Tag","Links keimt","Rechts keimt"][index]});
}
function matching({ctx,p,data}){
  table(ctx,p,{focus:data,bars:false,showMass:false});
}
function paths({ctx,p,data}){
  table(ctx,p,{focus:data,bars:false,showMass:true});
}
function collect({ctx,p,m,index}){
  const progress=[0,10,21,41].map(t=>m.range(t,t+4));
  table(ctx,p,{focus:[0,1,2,-1,3][index]??-1,progress,totals:index>=5});
}
sequence([
  {paint:pair,lines:[
    [0,"Zwei Samen derselben Sorte kommen in einen Topf. Links und rechts markieren wir ihre Plätze."],
    [9,"Am siebten Tag schauen wir nach. Für jeden Platz halten wir nur fest, ob der Samen bis dahin gekeimt hat."],
    [19,"Im einen möglichen Versuch keimt nur der linke Samen. Der rechte bleibt zu.","(1, 0)"],
    [30,"Im anderen Versuch ist es umgekehrt. Für den Gärtner bleiben beide Male gleich viele Pflänzchen.","(0, 1)"]
  ]},
  {paper:"meadow",paint:matching,lines:[
    [41,"Schreibe alle Möglichkeiten einmal auf. Eine Eins bedeutet gekeimt. Bleiben beide Samen zu, ist die Anzahl null.","X(0, 0) = 0",0],
    [51,"Die Vorschrift X nimmt das Ergebnis und addiert die beiden Einträge. Sie heißt Zufallsgröße.","X(a, b) = a + b",1],
    [61,"Links oder rechts spielt für die Anzahl keine Rolle. Verschiedene Ergebnisse dürfen denselben Wert bekommen.","X(1, 0) = X(0, 1) = 1",2],
    [71,"Beide keimen. Damit hat jetzt jedes Ergebnis genau eine Zahl. Die Vorschrift ist fest. Welches Ergebnis eintritt, bleibt zufällig.","X(1, 1) = 2",3],
    [82,"Großes X bezeichnet die Zuordnung. Ein kleines x steht für einen möglichen Zahlenwert. Hier gibt es nur drei. Deshalb ist X diskret.","x ∈ {0, 1, 2}",-1]
  ]},
  {paper:"linen",paint:paths,lines:[
    [94,"Nehmen wir für jeden Platz eine Keimchance von 60 Prozent an. Die Gegenchance beträgt 40 Prozent.","1 − 0,6 = 0,4",0],
    [104,"Wir modellieren beide Keimungen als unabhängig. Dann bleibt die Chance rechts gleich, egal was links passiert.","P(0, 0) = 0,4 · 0,4 = 0,16",0],
    [115,"Für rechts allein brauchen wir links einen Fehlschlag und rechts einen Erfolg. Multipliziere entlang dieses Pfades.","P(0, 1) = 0,4 · 0,6 = 0,24",1],
    [126,"Für links allein sind die Faktoren vertauscht. Gleiche Wahrscheinlichkeit, anderer Pfad.","P(1, 0) = 0,6 · 0,4 = 0,24",2],
    [136,"Bei zwei Erfolgen erscheint der Erfolgsfaktor zweimal. Mehr Möglichkeiten gibt es nicht.","P(1, 1) = 0,6² = 0,36",3],
    [146,"Gemeinsamer Wassermangel könnte die Keimungen koppeln. Die Unabhängigkeit ist eine Annahme. Ohne sie bräuchten wir weitere Angaben.","", -1]
  ]},
  {paper:"tide",paint:collect,lines:[
    [157,"Jetzt ordnen wir die Wahrscheinlichkeiten nach der Zahl X. Kein Keimling gehört zur ersten Säule.","P(X = 0) = 16 %"],
    [167,"Rechts allein gehört in die Mitte. Dorthin wandern die ersten 24 Prozent.","(0, 1) ↦ 1"],
    [178,"Auch links allein zählt als eins. Die beiden Muster schließen sich im selben Versuch gegenseitig aus.","(1, 0) ↦ 1"],
    [188,"Genau deshalb dürfen wir die Wahrscheinlichkeiten addieren. Die Höhe der ganzen mittleren Säule ist gesucht.","P(X = 1) = 24 % + 24 % = 48 %"],
    [198,"Die letzte Säule erhält den Pfad mit zwei Keimlingen. Die Verteilung gibt für jeden Wert seine Wahrscheinlichkeit an.","P(X = 2) = 36 %"],
    [208,"Jedes Ergebnis ist genau einmal verbucht. Alle Höhen sind nichtnegativ und ihre Summe ist eins.","0,16 + 0,48 + 0,36 = 1"],
    [218,"Mindestens ein Keimling bedeutet eins oder zwei. Du kannst beide Säulen addieren oder die erste von eins abziehen.","P(X ≥ 1) = 1 − 0,16 = 0,84"],
    [228,"Wenn du nur X erfährst, kannst du bei einem Keimling den Platz nicht mehr erkennen. Die Verteilung beantwortet Fragen zur Anzahl.","X = 1   ⇏   rechts gekeimt"],
    [238,"Was passiert bei besserem Saatgut? Lege für die neue Keimchance zuerst vier Pfade an und sammle sie wieder in drei Säulen.","Ergebnisse → Werte → Verteilung"]
  ]}
],{cover:26});
