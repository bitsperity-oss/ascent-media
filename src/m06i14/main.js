import {sequence} from "../../shared/math/stage/sequence.js";
import {overWater,measure,chart,middle,cut,mirror,returnToWater} from "./survey.js";

sequence([
  {paint:overWater,paper:"night",lines:[
    [0,"Am Steg soll die Wasserfläche bis zum Schilf für junge Fische frei bleiben. Wie viele Quadratmeter sind das?"],
    [8,"Die Bucht hat kleine Buchten. Jede Biegung einzeln messen? Der Steg gibt uns eine gerade Linie, an der wir anfangen können."],
    [16,"Wir schauen von oben auf die Wasserfläche. Gemessen wird quer über das Wasser. Die Tiefe unter Wasser spielt hier keine Rolle."]
  ]},
  {paint:measure,paper:"night",lines:[
    [24,"Der Steg ist sechzehn Meter lang. Wir markieren alle vier Meter eine Stelle. An beiden Enden trifft das Ufer auf den Steg."],
    [32,"An jeder Marke messen wir im rechten Winkel zum Steg bis ans Schilf. In der Mitte sechs Meter, links und rechts je vier Meter."],
    [41,"Wir verbinden die Messpunkte mit geraden Linien. So entsteht eine erste Karte. Zwischen zwei Punkten weicht das Ufer von der Linie ab."]
  ]},
  {paint:chart,paper:"night",lines:[
    [50,"Die geraden Linien zerlegen die Karte in vier Stücke. Links und rechts liegt je ein halbes Quadrat mit vier Meter langen Seiten.","4 · 4 : 2 = 8"],
    [59,"Die beiden inneren Stücke sind Trapeze. Die parallelen Seiten sind vier und sechs Meter lang. Ihr Abstand ist vier Meter."],
    [68,"Der Mittelwert der beiden Seitenlängen ist fünf Meter. Mal vier Meter Abstand ergibt das für jedes Trapez zwanzig Quadratmeter.","(4 + 6) : 2 · 4 = 20"],
    [77,"Die erste Karte ergibt genau sechsundfünfzig Quadratmeter. Wie gut erfasst sie die Bucht?","8 + 20 + 20 + 8 = 56"]
  ]},
  {paint:middle,paper:"night",lines:[
    [84,"Wir schauen zwischen die Marken bei vier und acht Metern. Was sagt die gerade Linie für die Stelle genau dazwischen voraus?"],
    [92,"Auf halbem Weg liegt die Linie auf halber Höhe zwischen vier und sechs Metern. Wir erwarten fünf Meter Wasser."],
    [100,"Am Steg messen wir dort sieben Meter. Zwei Meter weiter als gedacht. Wie viel Wasserfläche kommt auf der Karte dazu?"]
  ]},
  {paint:cut,paper:"night",lines:[
    [108,"Das goldene Stück ist ein Dreieck. Vorsicht, unsere zwei Meter stehen schief zur alten Uferlinie. Nehmen wir diese zwei Meter selbst als Grundseite."],
    [118,"Der Messstrich teilt das Gold in zwei Dreiecke. Beide haben diese Grundseite. Wie weit liegt jede äußere Spitze von der Geraden durch die Grundseite entfernt?"],
    [128,"Waagerecht sind es links und rechts je zwei Meter. Die Spitzen dürfen wir auf und ab schieben. Die Abstände bleiben gleich."],
    [137,"Zweimal zwei, geteilt durch zwei. Jedes Stück hat zwei Quadratmeter. Mit vier zusätzlich sind es jetzt sechzig.","2 · 2 : 2 = 2"]
  ]},
  {paint:mirror,paper:"night",lines:[
    [146,"Auf der anderen Seite der Mitte erwarten wir wieder fünf Meter. Hier sind es nur drei. Was geschieht mit der Fläche?"],
    [154,"Wieder beträgt der Unterschied zwei Meter. Links und rechts sind es wieder zwei Meter bis zur Geraden. Diesmal fallen vier Quadratmeter weg.","60 − 4 = 56"],
    [164,"An den beiden übrigen Zwischenstellen stimmt die gemessene Breite mit der Vorhersage überein. Je zwei Meter. Hier ändert sich nichts."]
  ]},
  {paint:returnToWater,paper:"night",lines:[
    [173,"Zwei Karten, zwei verschiedene Uferlinien. Auf beiden dieselbe Fläche. Die Ausbuchtung und der Einschnitt gleichen einander aus."],
    [182,"Die feinere Karte trifft mehr Punkte am Ufer. Auch jetzt liegt zwischen zwei Messungen ein Stück Ufer, das wir durch eine Gerade ersetzt haben."],
    [192,"Sechsundfünfzig Quadratmeter sind unser Schätzwert für die Bucht. An welcher Stelle würdest du als Nächstes messen?"]
  ]}
],{cover:5.8});
