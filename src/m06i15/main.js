import {exercise} from "../../shared/math/tasks/exercise.js";
import {number,choice,multi} from "../../shared/math/tasks/answer.js";
import {pins} from "../../shared/math/tasks/pins.js";
import {workedScene} from "../../shared/math/tasks/worked-scene.js";
import {decimal} from "../../shared/math/view/plot.js";
import {original,A,note,spots,location,pin,width,first,second,area,chosen} from "./field.js";
import {arrival,compare,receipt,decision,garden} from "./fog.js";

const count=(id,label,n,wrong)=>number(id,label,String(n),{keypad:"numeric",wrong});
const alt="Beide Ufer verlaufen von (0|0) über (4|4), jeweils eine Spitze und (8|4) zu (12|0). Bei Meter 6 liegt die Spitze A bei 6 Metern Breite und B bei 2 Metern. Je ein Meter pro Kästchenseite.";
const probe=pins({spots,paint:compare,alt,limit:1,describe:ids=>ids.length?
  "Gewählt ist die Stelle bei Meter "+ids[0]+".":"Tippe auf eine der fünf Marken unter der Karte."});
function distances(record){
  const pair=pin({...record,show:true});
  return pair?"Bei Meter "+pair.x+" sagt A eine Breite von "+pair.a+" m voraus und B eine von "+pair.b+" m.":alt;
}
function drawing(record){
  const v=chosen(record);
  return v?"Bei Meter 3 ist der Teich "+decimal(v.p.number())+" m und bei Meter 8 ist er "+decimal(v.q.number())+" m breit.":
    "Die ursprüngliche Karte zeigt ein Rechteck von zehn mal vier Metern. Bei Meter 6 ist es in zwei Abschnitte geteilt.";
}
function answer(record){
  const solved={...record,show:true};
  return drawing(solved)+" Beide Stücke sind je "+chosen(solved).piece+" Quadratmeter groß.";
}

exercise({decoration:false,steps:[
  {title:"Vier Messstellen",tag:"Ausgangskarte",
    question:"Im Nebel siehst du die Bucht nur noch auf dem Plan. Die Zahlen am Steg zeigen Meter ab dem linken Ende. Quer zum Steg wurden die Breiten 0 m, 4 m, 4 m und 0 m gemessen. Verbinde die Punkte gedanklich mit geraden Linien. Welche Fläche ergibt sich?",
    widget:workedScene(arrival,"Am Steg bei 0, 4, 8 und 12 Metern beträgt die Breite 0, 4, 4 und 0 Meter.",
      "Zwischen zwei Dreiecken zu je acht Quadratmetern liegt ein Quadrat mit sechzehn Quadratmetern.",3.62),
    fields:[count("base","Fläche auf der ersten Karte in m²",original.area,
      "Das mittlere Stück ist ein Quadrat. Ergänze die beiden äußeren Dreiecke zu einem zweiten Quadrat.")],
    hint:"Zwischen den Marken 4 und 8 ist die Bucht im Plan überall 4 m breit. Welche Form haben die Stücke an den beiden Enden?",
    solution:"Das Quadrat in der Mitte liefert 4 · 4 = 16 m². Jedes äußere Dreieck bedeckt ein halbes Quadrat, also 8 m². Die gerade Verbindung ergibt 8 + 16 + 8 = 32 m²."},
  {title:"Ein Versuch bleibt",tag:"Messplan",
    question:"Die beiden Skizzen A und B passen zu den vier Messstellen. Wir dürfen noch einmal messen. Wähle unten eine Marke, an der die Skizzen verschiedene Breiten vorhersagen. Sage beide Breiten voraus. Eine Kästchenseite steht für einen Meter.",
    widget:workedScene(compare,alt,distances,3.8,{instrument:probe}),
    validate:location,
    fields:[width("a"),width("b")],
    hint:"Fahre senkrecht von einer Marke am Steg nach oben. Wo triffst du auf zwei verschiedene Linien? Bei Meter 6 hat A eine Ausbuchtung und B einen Einschnitt.",
    solution:"Bei Meter 5 oder 7 erwarten wir auf A jeweils 5 m und auf B jeweils 3 m. Bei Meter 6 sind es 6 m und 2 m. An jeder dieser drei Stellen kann man die Skizzen unterscheiden. Bei Meter 2 und 10 stimmen beide überein. Ergibt die Messung einen dritten Wert, passen beide Skizzen dort nicht."},
  {title:"Eine Notiz im Messbuch",tag:"Modell",
    question:"Ein zweites Team hat schon bei Meter 5 gemessen. Die Bucht ist dort 5 m breit. Zeichne die Karte aus den vier alten Punkten und diesem einen neuen Punkt. Verbinde immer benachbarte Messpunkte direkt. Um wie viel wächst die Fläche gegenüber den 32 m²?",
    widget:workedScene(receipt,"Bei Meter 4 und 8 je vier Meter Breite. Bei Meter 5 jetzt fünf Meter. Die alte Verbindung ist waagerecht.",
      "Das neue Dreieck hat vier Meter Grundseite und einen Meter Höhe. Zwei Quadratmeter kommen dazu.",4),
    fields:[count("added","Zugewinn in m²",note.delta,
      "Das Dreieck reicht von Meter 4 bis Meter 8. Seine Höhe ist nur der Unterschied zwischen der neuen und der alten Breite."),
      count("now","Neue Fläche in m²",note.survey.area,
        "Verbinde den neuen Punkt direkt mit den beiden Nachbarpunkten. Die Spitze bei Meter 6 ist bisher nur eine Vermutung.")],
    hint:"Die alte Linie liegt bei 4 m Breite. Der neue Punkt ragt einen Meter darüber hinaus. Welche Länge hat die alte Verbindung zwischen den Marken 4 und 8?",
    solution:"Das zusätzliche Dreieck hat die Grundseite 4 m und die Höhe 1 m. Sein Lot trifft die Grundseite einen Meter vom linken Ende entfernt. Das Dreieck liefert 4 · 1 : 2 = 2 m². So kommen wir auf 34 m²."},
  {title:"Können wir 35 m² versprechen?",tag:"Beleg",
    question:"Auch Skizze A geht durch den neuen Messpunkt bei Meter 5. Ihr Ufer steigt danach bis auf 6 m bei Meter 6. Die Schule braucht mindestens 35 m² freie Wasserfläche. Berechne die Fläche nach A und wähle alle Aussagen, die durch die fünf Messungen gedeckt sind.",
    widget:workedScene(decision,"Gestrichelt die direkte Verbindung mit 34 Quadratmetern. Linie A führt weiter zur Spitze bei Meter 6. Beide gehen durch alle fünf Messpunkte.",
      "Zwei zu allen Messpunkten passende Karten mit 34 und 36 Quadratmetern liegen auf verschiedenen Seiten von 35 Quadratmetern.",4.2),
    fields:[count("model","Fläche nach A in m²",A.survey.area,
      "Über den ursprünglichen 32 m² liegt bei A ein Dreieck von 4 m Grundseite und 2 m Höhe."),
      multi("proof","Das folgt aus den Messungen",{
        failed:"Skizze B stimmt bei Meter 5 nicht mit der Messung überein.",
        certain:"Die wirkliche Bucht hat mindestens 35 m² Fläche.",
        open:"Bei Meter 6 könnten wir prüfen, welche der beiden gezeichneten Linien dort näher am Ufer liegt.",
        bound:"Die wirkliche Fläche muss zwischen den beiden Kartenwerten liegen."
      },["failed","open"],{wrong:"Beide Zeichnungen passen zu den gemessenen Breiten. Könnte das Ufer zwischen zwei Messpunkten auch noch weiter nach außen oder innen biegen?"})],
    hint:"Wo liegt die gestrichelte Linie bei Meter 6? Die neue Messung sagt etwas über Meter 5. Was wurde bei Meter 6 wirklich gemessen?",
    solution:"A liefert 32 + 4 · 2 : 2 = 36 m². B sagt bei Meter 5 nur 3 m voraus und scheidet aus. Die Messwerte lassen sowohl den direkten Weg mit 34 m² als auch A mit 36 m² zu. Damit kann die Schule 35 m² noch nicht zusagen. Auch kleinere oder größere Flächen sind möglich. Eine weitere Messung prüft die Linien an einer neuen Stelle."},
  {title:"Ein Stück geben, eines nehmen",tag:"Eigener Entwurf",
    question:"Im Schulgarten liegt ein anderer Teich. Die Karte ist 10 m lang und überall 4 m breit. Bei 0, 6 und 10 m bleibt es bei 4 m Breite. Ändere die Breiten bei Meter 3 und 8. Verbinde geradlinig. Ein Dreieck soll dazukommen und eines wegfallen. Die Fläche soll 40 m² bleiben. Erlaubt sind ganze und halbe Meter von 1 bis 7.",
    widget:workedScene(garden,drawing,answer,4.7),
    fields:[first,second,area],
    hint:"Wenn du die Breite links um einen Meter veränderst, betrifft das 6 · 1 : 2 = 3 m². Wie weit musst du rechts die Breite ändern, damit bei nur vier Metern Grundseite dasselbe passiert?",
    solution:"Bei Meter 3 passen zum Beispiel 5 m und bei Meter 8 dann 2,5 m. Links kommen 6 · 1 : 2 = 3 m² hinzu. Rechts fallen 4 · 1,5 : 2 = 3 m² weg. Die anderen passenden Paare in Metern sind (3 | 5,5), (6 | 1) und (2 | 7). Mit den beiden letzten Paaren werden je 6 m² getauscht."}
],ending:"Zeig am letzten Bild, warum zwei gleich große Änderungen der Breite hier nicht ausreichen. Was müsste an den beiden Grundseiten anders sein?"});
