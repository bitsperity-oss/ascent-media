import {exercise} from "../../shared/math/tasks/exercise.js";
import {choice,number} from "../../shared/math/tasks/answer.js";
import {writtenFraction} from "../../shared/math/tasks/written-fraction.js";
import {workedScene} from "../../shared/math/tasks/worked-scene.js";
import {adjust} from "../../shared/math/tasks/adjust.js";
import {minimum,other,current,prediction,windowOfMean,test} from "./order.js";
import {band,grain,firstPair,smallest,chosen,limits} from "./bench.js";

const value=(id,label,answer,wrong)=>number(id,label,String(answer),{keypad:"decimal",wrong});
function press(again=false){
  const [min,max]=again?[4,9]:[1,6];
  const control={key:"bundles",label:"Blätter je Stapel",min,max,start:min,format:n=>String(n*10)};
  const paint=again?chosen:smallest;
  const alt="Zwei Messgeräte für die Papiersorten A und B. Die Anzeigen sind noch verdeckt.";
  const describe=({bundles=min})=>"Je "+bundles*10+" Blätter.";
  const instrument=adjust({controls:[control],paint,alt,describe});
  const solved=record=>{
    const r=current(record,again);
    return "Bei je "+r.count+" Blättern zeigt A "+r.left.shown+" mm und B "+r.right.shown+" mm.";
  };
  return workedScene(paint,record=>alt+" "+describe(record.values),solved,3.8,{instrument});
}

exercise({decoration:false,steps:[
  {title:"Die Markierung am Tisch",tag:"Halbieren",
    question:"Auf dem Tisch markierst du mit Klebeband den Platz für die Papierstapel. Im Plan steht für die Länge des Streifens 2⁻³ m. Im Film haben wir bei der Zehn für jeden Schritt nach unten durch zehn geteilt. Was passiert bei der Zwei?",
    widget:workedScene(band,"Ein Meter Papier. Die gesuchte Länge ist zwei hoch minus drei Meter.",
      "Dreimal halbieren ergibt ein Achtel Meter. Acht dieser Streifen ergeben einen Meter.",4.1),
    fields:[writtenFraction("length","Länge in Metern als Bruch",1,8,
      {wrong:"Starte bei 2⁰ = 1. Teile dreimal durch die Basis 2. Wie viele gleich lange Abschnitte passen auf einen Meter?"}),
      value("mm","Dieselbe Länge in Millimetern",125,"Ein Meter hat 1000 mm. Halbiere die 1000 dreimal."),
      choice("test","Wie prüfst du die Länge?",{
        subtract:"Ich ziehe dreimal zwei ab.",raise:"Ich verdopple sie dreimal und komme auf einen Meter.",negative:"Ich nehme die Gegenzahl von 2³."
      },"raise",{wrong:"Welche Rechnung macht das dreimalige Halbieren wieder rückgängig?"})],
    hint:"2³ ist 8. Das Minus oben kehrt die Richtung der drei Schritte um. Nimm die Hälfte der Hälfte der Hälfte von einem Meter.",
    solution:"2⁰ = 1. Von dort geht es über 1/2 und 1/4 zu 1/8. Das ist der Kehrwert von 2³. Bei einem Meter macht das 125 mm. Dreimal verdoppeln führt über 250 und 500 wieder zu 1000 mm."},
  {title:"Zwei lose Etiketten",tag:"Einheiten",
    question:"Die Etiketten liegen neben den Papierpaketen. Sie geben die Dicke eines Blatts in Metern an. Das Messgerät zeigt Millimeter. Rechne beide Angaben um. Für diese Aufgabe nehmen wir an, dass alle Blätter einer Sorte gleich dick sind.",
    widget:workedScene(grain,"Sorte A ist acht mal zehn hoch minus fünf Meter dick. Sorte B misst zehn hoch minus vier Meter.",
      "Die Dicke von A beträgt 0,08 Millimeter und die von B beträgt 0,10 Millimeter.",3.92),
    fields:[value("thin","Dicke eines Blatts A in mm",test.samples[0].mm,
      s=>/^0[,.]00008$/.test(s)?"Deine Zahl passt zu Metern. In Millimetern wird die Zahl tausendmal so groß.":"10⁻⁵ m ist ein Hundertstelmillimeter. Davon brauchst du acht."),
      value("thick","Dicke eines Blatts B in mm",test.samples[1].mm,
        "Der Stapel aus dem Film war bei 100 Blättern 10 mm dick. Welche Dicke hatte dort ein Blatt?")],
    hint:"Ein Millimeter ist 10⁻³ m. Ein Zehntel davon ist 10⁻⁴ m. Ein Hundertstel davon ist 10⁻⁵ m.",
    solution:"A ist 8/100 mm dick. B ist 1/10 mm dick. Vergleiche beide in Hundertsteln. Das sind 8 und 10 Hundertstelmillimeter. Ein Blatt B ist also 0,02 mm dicker."},
  {title:"Kann die Anzeige täuschen?",tag:"Runden",
    question:"Wir messen von jeder Sorte zehn Blätter. Das Gerät rundet einmal am Ende auf ganze Millimeter. Ab einem halben Millimeter rundet es auf. Welche Höhe hat der dünnere Stapel genau, und was zeigen die beiden Geräte an?",
    widget:workedScene(firstPair,"Zehn Blätter pro Sorte unter den Messbacken. A misst je 0,08 mm, B je 0,10 mm.",
      "A hat eine Höhe von 0,8 mm, B von 1 mm. Beide zeigen einen Millimeter.",3.6),
    fields:[value("height","Zehn Blätter A vor dem Runden in mm","0,8","Die Zehn gehört zur Blattzahl. Runde erst nach dem Multiplizieren."),
      value("left","Anzeige für A in mm",1,"Wie weit ist 0,8 von null und von eins entfernt?"),
      value("right","Anzeige für B in mm",1,"Wie viele Zehntelmillimeter ergeben zehn Blätter B?")],
    hint:"Ein einzelnes Blatt würde bei beiden Sorten 0 mm anzeigen. Vergrößere erst den Stapel. Runde nur die Höhe des gesamten Stapels.",
    solution:"0,8 mm und 1,0 mm sind verschieden. Beide Höhen liegen aber in dem Bereich von 0,5 mm bis unter 1,5 mm. Beide Anzeigen lauten 1 mm. Damit lässt sich das Etikett noch nicht zuordnen."},
  {title:"So wenig Papier wie möglich",tag:"Entwurf",
    question:"Du darfst nur ganze Bündel zu zehn Blättern verwenden. Stelle für beide Stapel dieselbe Blattzahl ein. Finde die kleinste erlaubte Zahl, bei der du die Sorten an den Anzeigen unterscheiden kannst. Sage beide Anzeigen voraus.",
    widget:press(),validate:minimum,
    fields:[value("left","Anzeige für A in mm",2,"Multipliziere die Blattzahl mit 0,08. Runde auf ganze Millimeter."),
      value("right","Anzeige für B in mm",3,"Jedes Zehnerbündel der Sorte B ist genau einen Millimeter dick."),
      choice("previous","Weshalb reicht ein Bündel weniger noch nicht?",{
        thin:"Bei zwanzig Blättern beträgt der Unterschied genau null.",
        missing:"Die Anzeige kann erst bei drei Millimetern etwas messen.",
        round:"1,6 mm und 2 mm ergeben beide die Anzeige 2 mm."
      },"round",{wrong:"Vergleiche bei zwanzig Blättern die wirklichen Höhen und dann die angezeigten Werte."})],
    hint:"Prüfe die Bündel der Reihe nach. Ein Bündel pro Sorte hatten wir schon. Zwei Bündel A enthalten 20 Blätter zu je 0,08 mm. Was kommt nach dem Runden heraus?",
    solution:"Bei 10 Blättern steht zweimal 1 mm da. Bei 20 werden 1,6 mm und 2 mm beide als 2 mm angezeigt. Bei 30 ergeben sich 2,4 mm und 3 mm. Jetzt zeigt das dünnere Papier 2 mm, das dickere 3 mm. Unter der Bündelregel ist dies der erste Treffer."},
  {title:"Geht das auch anders?",tag:"Eigener Test",
    question:"In der Werkstatt liegen größere Stapel. Wähle eine neue Blattzahl von 40 bis 90 in Zehnerschritten. Die Anzeigen sollen sich um genau 1 mm unterscheiden. Gib für deine Wahl die Höhe von A vor dem Runden und beide Anzeigen an.",
    widget:press(true),validate:other,
    fields:[prediction("left",true),prediction("left"),prediction("right")],
    hint:"Ein Bündel A bringt 0,8 mm dazu, eines von B genau 1 mm. Rechne erst mit den genauen Höhen. Welchen Unterschied sieht man danach auf den Anzeigen?",
    solution:"Bei 60 Blättern etwa misst A genau 4,8 mm. Angezeigt werden 5 mm und 6 mm. Auch bei 40, 50 und 70 klappt es. Mit 80 springt der Unterschied auf zwei. Aus 6,4 mm werden 6 mm, während B schon 8 mm erreicht. Ein angezeigter Unterschied von 1 mm ist also nicht immer ein tatsächlicher Unterschied von 1 mm."},
  {title:"Was weißt du über das Papier?",tag:"Grenzen",
    question:"Ein drittes Papier kommt in die Messvorrichtung. Bei hundert Blättern zeigt das Messgerät 10 mm. Es rundet wie zuvor. Finde die kleinste mögliche mittlere Dicke pro Blatt und die obere Grenze. Prüfe, ob beide Grenzen dazugehören.",
    widget:workedScene(limits,"Ein Stapel aus hundert Blättern. Anzeige 10 mm. Auf der Skala sind 9,5 und 10,5 mm markiert.",
      "9,5 ist eingeschlossen, 10,5 ausgeschlossen. Pro Blatt ergibt das von 0,095 Millimeter bis unter 0,105 Millimeter.",4.35),
    fields:[value("low","Untere Grenze pro Blatt in mm",windowOfMean.lo,"Teile die kleinste Stapelhöhe mit Anzeige 10 mm durch die Blattzahl."),
      value("high","Obere Grenze pro Blatt in mm",windowOfMean.hi,"Die Stapelhöhe darf die nächste halbe Millimetermarke gerade nicht erreichen."),
      choice("bounds","Welche der beiden Grenzen kann der Mittelwert erreichen?",{
        none:"Keine von beiden.",high:"Nur die obere.",both:"Beide.",low:"Nur die untere."
      },"low",{wrong:"Prüfe die beiden Stapelhöhen 9,5 mm und 10,5 mm einzeln. Auf welche ganze Zahl wird jeweils aufgerundet?"})],
    hint:"Die Anzeige springt bei 9,5 mm auf 10 und bei 10,5 mm auf 11. Die mittlere Dicke ist die Gesamthöhe geteilt durch 100.",
    solution:"Die Gesamthöhe darf genau 9,5 mm sein. Bei 10,5 mm wäre die Anzeige schon 11 mm. Pro Blatt bleibt im Mittel ein Bereich von 0,095 mm bis unter 0,105 mm. Selbst wenn die Blätter verschieden dick sind, gilt das für ihren Mittelwert."}
],ending:"Für einen eigenen Versuch zu Hause kannst du einen großen Stapel und danach seine beiden Hälften messen. Müssen die gerundeten Höhen der Hälften zusammen die Anzeige des großen Stapels ergeben?"});
