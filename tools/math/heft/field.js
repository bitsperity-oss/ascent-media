import {extras,info,extraKeys} from "./outdoor.js";
import {tripPages,tripKeys} from "./trips.js";
import {clearing,fork,twoProofs,jars,strips,ranks} from "./field-art.js";
import {page,lead,fig,aside,question,lines,answer,table,scale} from "./layout.js";

export const fieldTrips=[
  {works:["m06h13"],topic:"6H",label:"Zirkel und Falte",edition:"Lichtung",start:"linden",guide:"feld-6H"},
  {works:["m06k13"],topic:"6K",label:"Regenbuch und Karten",edition:"Regenbuch",start:"protokoll",guide:"feld-6K"},
  {works:["m06c10"],topic:"6C",label:"Streifen und Lichter",edition:"Steg",start:"steg",guide:"feld-6C"},
  {works:["m06j14","m06j15"],topic:"6J",label:"Wasser und Kiesel",edition:"Kiesel",start:"kiesel",guide:"feld-6J"},
  {works:["m06k14","m06k15"],topic:"6K",label:"Acht Herbstblätter",edition:"Blaetter",start:"blaetter",guide:"feld-blaetter"},
  ...extras.map(info)
];
function fold(){
  return page("linden","6H13 · Ein Platz unter den Linden","Gleich weit von A und B",
    lead("Wo ist eine Bank von beiden Linden gleich weit entfernt?")+
    question(1,"Markiere drei mögliche Plätze, einen davon über den Bäumen. Zeichne AB.")+
    fig(clearing())+
    question(2,"Zeichne um A und B Kreisbögen zur Mitte hin, zuerst mit 4 cm Radius, dann mit 5 cm in einer zweiten Farbe. Wie viele gemeinsame Punkte findest du jeweils?",lines(1))+
    question(3,"Verbinde die beiden Schnittpunkte aus der zweiten Probe und verlängere die Gerade. Falte A auf B. Was fällt dir bei deinen drei Plätzen auf?",lines(1))+
    question(4,"Zeichne XB. Nenne den Schnittpunkt mit der Falte Z. Wohin fällt ZB beim Umklappen? Warum ist der direkte Weg von X nach A kürzer?",lines(2))+
    scale());
}
function angle(){
  return page("gabel","6H13 · Eine zweite Konstruktion","Zwischen zwei Wegen",
    lead("Beide Wege sollen gleich weit von dir entfernt bleiben.")+
    question(1,"Öffne den Zirkel auf 5 cm. Markiere auf beiden Wegen die Punkte, die du mit der Spitze in S erreichst. Nenne sie C und E.")+
    fig(fork())+
    question(2,"Zeichne mit derselben Öffnung Bögen um C und E. Sie treffen sich in S und P. Ziehe einen Strahl von S durch P.")+
    question(3,"Falte C auf E. Miss die Teilwinkel. Warum mussten sie gleich sein?",lines(2))+
    question(4,"Wähle einen Punkt zwischen S und P. Fälle das Lot auf jeden Weg. Was kannst du vorhersagen, bevor du nachmisst?",lines(2))+
    scale());
}
function readings(){
  return page("protokoll","6K13 · An der Messstelle","Fünf Tage unter freiem Himmel",
    lead("Eine gemessene Null zählt. Eine Lücke bekommt ein Fragezeichen.")+
    aside("Ein Messort und gleiche Zeiträume","Stelle den leeren Regenmesser frei auf. Lies ihn alle 24 Stunden ab und leere ihn dann. Zwei Tage im selben Gefäß ergeben nur eine gemeinsame Höhe.")+
    question(1,"Schreibe die Regenhöhen in mm unter die Gläser. Falls du nicht messen kannst, nimm der Reihe nach 1, 8, 2, eine Lücke und 5 mm.")+
    fig(jars())+
    question(2,"Wähle oben an der Skala 5, 10, 20, 50 oder 100 mm, sodass alle Werte Platz haben. Ergänze die halbe Höhe. Zeichne die Wasserstände ein. Streiche ein Glas mit fehlendem Wert durch.")+
    question(3,"Ordne die gemessenen Höhen von klein nach groß. Welche Zahl oder welche zwei Zahlen liegen in der Mitte? Bestimme den Median.",lines(2))+
    question(4,"Wie hoch wäre der Pegel, wenn du das Wasser gleichmäßig auf die Gläser mit Messwerten verteilst? Kontrolliere dein Ergebnis im Regenbuch von 6K13.",lines(2)));
}
function noteCards(){
  return page("schieben","6K13 · Versuch mit Zahlenkarten","Wandert die Mitte mit?",
    lead("Wie stark kann ein fünfter Tag die beiden Mitten verändern?")+
    question(1,"Schneide die Karten aus. Ordne 1, 3, 7 und 9 mm der Größe nach. Füge bei jedem Versuch genau eine neue Karte ein.")+
    table("Nur die fünfte Karte wechselt.",["Versuch","Neu","Summe","Median","Mittelwert"],
      [["A","0 mm","","",""],["B","5 mm","","",""],["C","10 mm","","",""]],true)+
    question(2,"Kann der Median größer als 7 mm werden? Probiere einen richtig großen Wert aus. Erkläre dann, warum dein Urteil auch für andere Karten gilt.",lines(3))+
    question(3,"Suche den kleinsten möglichen Median. Nenne zwei verschiedene fünfte Werte, mit denen du ihn bekommst. Unterscheiden sich die Mittelwerte?",lines(3))+
    aside("Zum Mitnehmen","Nimm die leeren Karten für eigene Werte. Probiere zwei gleiche Zahlen aus.")+
    fig(strips()));
}

export function fieldBook(){
  return {title:"Unterwegs mit Lineal, Zirkel und Messbecher",label:"Feldheft 6",pages:[fold(),angle(),readings(),noteCards(),...tripPages(),...extras.flatMap(t=>[t.first,t.second])]};
}
export function fieldKeys(){
  return [
    page("feld-6H","6H13 · Zum Feldheft · Seiten 1 und 2","Warum decken sie sich?",
      lead("Erst die Vermutung zeichnen lassen. Den Zirkel und das Falten als zwei unabhängige Proben benutzen.")+
      fig(twoProofs())+
      answer(1,"Ein Punkt in der Mitte zwischen den Stämmen ist geeignet. Alle weiteren passenden Punkte liegen auf derselben Geraden durch ihn, senkrecht zu AB.","Linden · Was siehst du abseits der Strecke?")+
      answer("2–3","Bei 4 cm berühren sich die Kreislinien in der Mitte. Bei 5 cm liegen die Schnittpunkte P und Q genau 3 cm oberhalb und unterhalb von AB. Die Gerade PQ ist die Mittelsenkrechte. Prüft kleine Abweichungen durch Falten.")+
      answer(4,"Z bleibt fest und B fällt auf A. Darum gilt ZB = ZA. Der Weg XB ist so lang wie XZ und ZA zusammen. Der Weg direkt nach A ist kürzer, da der Weg über Z einen Knick macht.")+
      answer("1–3","Die Strecken SC und SE sind gleich lang, ebenso PC und PE. Deshalb liegen S und P auf der Mittelsenkrechten von CE. Beim Falten an SP tauschen C und E ihre Plätze. Die Wege decken sich. Aus 70° werden zweimal 35°.","Wege · Warum geht die Falte durch S?")+
      answer(4,"Die beiden Lote gehen beim Falten ineinander über. Sie sind also gleich lang. Zu zwei willkürlich auf die Wege gesetzten Schildern könnten die Abstände verschieden sein.")),
    page("feld-6K","6K13 · Zum Feldheft · Seiten 3 und 4","Wofür steht die leere Stelle?",
      lead("Lass zuerst zeigen, welche Gläser mitgezählt wurden. Einen trockenen Tag und einen ausgefallenen Messtag nebeneinanderlegen.")+
      answer("1–2","Im Beispiel ist 10 mm als oberste Marke praktisch. Die halbe Höhe liegt bei 5 mm und ein Abschnitt entspricht 1 mm. Die vierte Messung fehlt. Ein Strich durch dieses Glas kennzeichnet die Lücke.","Regenbuch · Beispiel aus dem Werk")+
      answer("3–4","Geordnet stehen dort 1, 2, 5 und 8 mm. Der Median ist (2 + 5) : 2 = 3,5 mm. Im Mittel sind es 16 mm : 4 = 4 mm. Durch fünf zu teilen würde ohne Beleg einen trockenen Tag ergänzen.")+
      fig(ranks())+
      answer(1,"Die hervorgehobene dritte Zahl ist der Median. Rechts steht der Mittelwert. Ein zusätzlicher Millimeter am fünften Tag erhöht den Mittelwert immer um 0,2 mm. Der Median kann dabei gleich bleiben.","Karten · Oben A, in der Mitte B, unten C")+
      answer(2,"Drei Karten sind schon kleiner oder gleich 7. Wie groß die fünfte Zahl auch ist, an dritter Stelle steht höchstens eine 7.")+
      answer(3,"Die Mitte ist mindestens 3, denn nur die 1 und die neue Karte können kleiner sein. Mit 0 und mit 2 als neuer Karte wird sie genau 3. Die Mittelwerte sind 20 : 5 = 4 und 22 : 5 = 4,4 mm.")+
      aside("Ein neuer Fall","Vier gleiche Messwerte von 2 mm. Was muss der Median nach der fünften Messung sein? Eine einzige andere Zahl kann die 2 auf dem mittleren Platz nicht verdrängen.")),
    ...tripKeys(),
    ...extraKeys(2*(fieldTrips.length-extras.length))
  ];
}
