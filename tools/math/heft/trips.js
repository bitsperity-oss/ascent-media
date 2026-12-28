import {cutRails,blankBands,ends,volumes,leaves,plot} from "./trip-art.js";
import {page,lead,fig,aside,question,lines,answer,table,scale} from "./layout.js";

function pier(){
  return page("steg","6C10 · Rundweg bei Nacht","Wo ist das fünfte Licht?",
    lead("Zwei Lichterketten sollen um denselben Steg laufen. Am Eingang beginnt für beide die erste Strecke.")+
    question(1,"Tippe zuerst. Kommst du mit fünf von zwölf Schritten weiter als mit sieben von achtzehn? Markiere den fünften Kreis und die siebte Raute.")+
    fig(cutRails())+
    question(2,"Schneide an den gestrichelten Linien. Lege die Streifen so hin, dass die Nullstriche genau untereinander stehen. Lies am dritten Streifen ab, wie viele kleine Schritte zu jedem Weg gehören.",lines(1))+
    question(3,"Wie groß ist die Lücke als Bruchteil einer Runde? Wie lang wäre sie bei einem Rundweg von 72 m? Wie weit bleibt vom fünften Kreis in Laufrichtung noch bis zum Eingang?",lines(2))+
    scale());
}
function longer(){
  return page("einteilen","6C10 · Zwei Fähren im Hafen","Eine neue Einteilung",
    lead("Zwei Fähren fahren auf derselben Strecke. Die erste hat 5/8 geschafft, die zweite 7/12. Welche liegt vorn?")+
    question(1,"Markiere die Fahrten ab dem linken Rand. Setze einen Pfeil auf die Lücke zwischen beiden Fähren.")+
    fig(blankBands())+
    question(2,"Teile die untere Strecke in möglichst wenige gleich lange Stücke. Alle Striche der beiden Streifen darüber müssen auf deine Striche fallen.",lines(1))+
    question(3,"Warum geht es nicht mit weniger Stücken? Zeige es an den Vielfachen oder an den Primfaktoren von 8 und 12.",lines(2))+
    question(4,"Wie groß ist die Lücke auf einer 48 km langen Strecke? Ändere nur die erste Route auf 40 km. Die Anteile bleiben gleich. Welche Fähre ist nun weiter gefahren?",lines(2))+
    scale());
}
function river(){
  return page("kiesel","6J14 und 6J15 · Messprotokoll","Der Stein im Messbecher",
    lead("Der Stein ist krumm und rund. Wie findest du heraus, wie viel Platz er einnimmt?")+
    question(1,"Lies dreimal auf Höhe des Wasserspiegels ab. Wie viele Milliliter liegen zwischen zwei benachbarten Strichen? Fülle die erste Zeile aus.")+
    fig(volumes())+
    table("Alle Ablesungen in ml. Gib den Platz für den Stein in cm³ an.",
      ["Probe","Vorher","Mit Stein","Danach","Volumen"],
      [["Zeichnung","","","",""],["Eigener Stein","","","",""],["Noch einmal","","","",""]],true)+
    question(2,"Hast du einen Messbecher? Gib Wasser hinein. Lass einen sauberen, glatten Kiesel vorsichtig ganz untertauchen. Achte auf Luftblasen. Nimm ihn wieder heraus. Wiederhole die Messung mit einem anderen Anfangsstand.")+
    question(3,"Welche Zahlen erwartest du beim zweiten Mal wieder? Was prüfst du mit dem letzten Blick auf die Skala?",lines(2)));
}
function spill(){
  return page("ueberlauf","6J15 · Ein Messfehler erzählt","Was fehlt am Rand?",
    lead("Wenn Wasser fehlt, kommt es darauf an, wann es verloren ging.")+
    question(1,"Ein Becher ist bis 270 ml gefüllt. Mit dem Stein ist er randvoll bei 300 ml. Im trockenen Auffanggefäß landen genau 10 ml. Wie viel Platz braucht der Stein?",lines(2))+
    question(2,"Ein anderer Versuch ergibt 180 ml, 215 ml mit Stein und 170 ml nach dem Herausnehmen. Einmal gingen genau 10 ml verloren. Ergänze beide Geschichten.")+
    table("Der Stein ist während der mittleren Ablesung ganz unter Wasser.",
      ["Verlust","Wasser bei der zweiten Ablesung","Steinvolumen"],
      [["Vor dem Eintauchen","",""],["Beim Herausheben","",""]],true)+
    question(3,"Kannst du am Protokoll allein erkennen, was passiert ist? Welche zusätzliche Beobachtung würde helfen?",lines(2))+
    aside("Jetzt schwimmt die Probe","Ein Korken schwimmt oben. Ein Stein ist schwer genug, um ihn ganz unter Wasser zu halten. Ein dünner Faden bleibt bei beiden Messungen gleich weit eingetaucht.")+
    question(4,"Mit Stein und Faden liest du 212 ml ab, mit Korken dazu 238 ml. Wie groß ist das Volumen des Korkens? Warum reicht dieses Paar von Zahlen?",lines(2)));
}
function cutLeaves(){
  return page("blaetter","6K14 · Herbstfund","Acht Blätter im Umschlag",
    lead("Welche Blätter sind mindestens 5 cm lang? Schätze zuerst.")+
    question(1,"Miss in ganzen Millimetern von Kreismitte zu Kreismitte. Der Stiel bleibt draußen. Schreibe die Länge direkt auf jede Karte.")+
    fig(leaves())+
    question(2,"Trenne die Karten an den gestrichelten Linien. Was ändert sich an deiner Auswahl, wenn du nur Blätter nimmst, die länger als 5 cm sind?")+
    scale());
}
function lab(){
  return page("spuren","6K14 und 6K15 · Ordnen und zeichnen","Wie viel verrät eine Skizze?",
    lead("Kannst du die acht Karten allein aus einer Tabelle zurückholen?")+
    question(1,"Verteile die Karten auf vier Felder. Das erste beginnt bei 30 mm und endet vor 40 mm. Fahre genauso fort. Trage die Anzahl ein.")+
    table("Jede Länge gehört nur in ein Feld.",
      ["Länge in mm","30 bis < 40","40 bis < 50","50 bis < 60","60 bis < 70"],[["Anzahl","","","",""]],true)+
    question(2,"Decke die Karten ab. Wie viele Blätter sind sicher mindestens 55 mm lang? Wie viele könnten es höchstens sein? Prüfe danach an den Karten.",lines(2))+
    question(3,"Ordne die Karten. Markiere Minimum, Median und Maximum. Bestimme das untere und das obere Quartil als Mitten der beiden Hälften. Zeichne den Boxplot über der Skala in mm.")+
    fig(plot())+
    question(4,"Tausche nur die sechste und siebte Karte gegen zwei andere Längen. Der Boxplot soll genau gleich bleiben, aber nur ein Blatt soll noch mindestens 60 mm lang sein. Was passiert mit der Tabelle?",lines(2)));
}

export const tripPages=()=>[pier(),longer(),river(),spill(),cutLeaves(),lab()];


export function tripKeys(){
  return [
    page("feld-6C","6C10 · Zum Feldheft · Seiten 5 und 6","Wo die Lücke entsteht",
      lead("Lass einen ganzen Schritt zeigen, dann das kleinste Stück darin. Erst jetzt die beiden Brüche aufschreiben.")+
      fig(ends())+
      answer("1–2","Auf dem Papier sind beide Strecken 144 mm lang. Ein Schritt zum nächsten Kreis misst 12 mm, zur nächsten Raute 8 mm. Daher reichen fünf große Schritte 60 mm weit, sieben kleine nur 56 mm.","Rundweg · Das Ganze bleibt gleich")+
      answer(3,"Fünfmal drei kleine Stücke sind 15, siebenmal zwei sind 14. Es bleibt 1/36 der Runde. Am Steg sind das 72 m : 36 = 2 m. Bis zum Eingang fehlen vom fünften Kreis noch 21 Stücke, also 42 m.")+
      answer("1–2","Die erste Fähre erreicht 90 mm, die zweite 84 mm. Mit 24 Abschnitten zu je 6 mm trifft man alle Striche. Ein Achtel enthält drei, ein Zwölftel zwei Abschnitte.","Fähren · Lässt sich die Zeichnung erklären?")+
      answer(3,"8 = 2 · 2 · 2 und 12 = 2 · 2 · 3. Ein gemeinsames Vielfaches braucht drei Zweien und eine Drei. Schon die kleinste Möglichkeit 24 passt. Ein noch feineres Gitter wie 48 passt auch.")+
      answer(4,"5/8 = 15/24 und 7/12 = 14/24. Bei 48 km sind das 30 km und 28 km, also 2 km Vorsprung. Auf der kurzen Route hat die erste Fähre erst 25 km zurückgelegt. Der größere Anteil kann zur kürzeren Fahrt gehören.")),
    page("feld-6J","6J14 und 6J15 · Zum Feldheft · Seiten 7 und 8","Wo ist das Wasser geblieben?",
      lead("Lass vor dem Rechnen die Oberfläche mit dem Finger verfolgen. Welche Zahl beschreibt nur Wasser?")+
      answer(1,"Zehn Zwischenräume füllen den Weg von 100 zu 150 ml. Ein Schritt sind 5 ml. Die drei Stände sind 110, 145 und wieder 110 ml. Der Stein verdrängt 35 ml Wasser. Sein Volumen beträgt 35 cm³.","Kiesel · Die Einheit wechselt, die Zahl bleibt")+
      answer("2–3","Beim zweiten Versuch sind andere Stände möglich, die Differenz sollte im Rahmen der Ablesegenauigkeit gleich bleiben. Der letzte Stand hilft, Wasserverlust zu entdecken. Er schließt Luftblasen oder eine schiefe Ablesung nicht aus.")+
      answer(1,"30 ml Platz waren frei. Weitere 10 ml liefen über. Der Stein braucht 40 cm³. Gegenprobe mit dem Wasser im Becher nach dem Überlaufen. 260 ml Wasser und 40 cm³ Stein füllen genau 300 ml.","Rand · Dasselbe Protokoll kann zu zwei Steinen passen")+
      answer("2–3","Gehen die 10 ml zuerst verloren, bleiben beim Eintauchen 170 ml Wasser. Die Differenz von 215 ml und 170 ml ergibt 45 ml. Der Stein braucht 45 cm³. Geht das Wasser erst beim Herausheben verloren, waren es 180 ml und der Stein braucht 35 cm³. Die drei Zahlen allein entscheiden das nicht. Tropfen vor dem Eintauchen oder eine zusätzliche Ablesung direkt davor helfen.")+
      answer(4,"Bei unveränderter Wassermenge sind Stein und Faden zweimal gleich tief im Wasser. Nur der vollständig eingetauchte Korken kommt neu hinzu. Die Differenz beträgt 26 ml. Der Korken braucht 26 cm³ Platz. Beim Schwimmen würde nur der Teil unter Wasser zählen.")),
    page("feld-blaetter","6K14 und 6K15 · Zum Feldheft · Seiten 9 und 10","Fünf Marken für acht Blätter",
      lead("Lass zuerst das Blatt an der Grenze zeigen. Wechselt es die Seite, wenn man ein Wort austauscht?")+
      answer("1–2","Von A bis H messen die Blätter 52, 44, 60, 32, 68, 46, 50 und 56 mm. Mindestens 5 cm erreichen A, C, E, G und H. Bei mehr als 5 cm fällt G genau auf der Grenze weg.","Blattkarten · Bei Abweichungen die 5-cm-Strecke prüfen")+
      answer(1,"Von links nach rechts liegen dort 1, 2, 3 und 2 Karten. Die 50 gehört in die dritte Gruppe und die 60 in die vierte.","Tabelle · Welche Angaben gehen verloren?")+
      answer(2,"Die beiden rechts sind sicher lang genug. Alle drei in der Gruppe ab 50 könnten ebenfalls 55 mm erreichen. Die Tabelle erlaubt also zwei bis fünf. Die Karten zeigen genau drei mit 56, 60 und 68 mm.")+
      fig(plot(true))+
      answer(3,"Geordnet sind es 32, 44, 46, 50, 52, 56, 60 und 68 mm. Die drei inneren Marken sind die Mitten von 44 und 46, von 50 und 52 und von 56 und 60. Die Box reicht vom unteren zum oberen Quartil.","Boxplot · Die drei Zahlen 45, 51 und 58 stehen auf keiner Karte")+
      answer(4,"Mit 57 und 59 bleibt die Summe 116, also auch das obere Quartil 58. Ebenso passen 58 und 58. Jetzt erreicht nur noch die 68 die Grenze 60. Neu sind es 1, 2, 4 und 1."))
  ];
}
