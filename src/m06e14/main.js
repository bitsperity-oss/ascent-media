import {exercise} from "../../shared/math/tasks/exercise.js";
import {choice,number} from "../../shared/math/tasks/answer.js";
import {writtenFraction} from "../../shared/math/tasks/written-fraction.js";
import {writtenDecimal} from "../../shared/math/tasks/written-decimal.js";
import {workedPicture} from "../../shared/math/tasks/worked-picture.js";
import {stillDrawing} from "../../shared/math/models/solution-clip.js";
import {illustration} from "../../shared/math/stage/illustration.js";
import {pins} from "../../shared/math/tasks/pins.js";
import {sample,fine,selection,keep,factorsOfSample,cancel,identify,refute,reduced,divide,first} from "./parts.js";
import {split,precision,fives,cards,samples,proof,thirds,layout,own} from "./bench.js";

function drawing(paint,alt,explain,duration,spec){
  const scene={paint,alt};
  const source=spec?pins({...scene,...spec}):ctx=>illustration(stillDrawing(scene),ctx);
  return workedPicture(source,{...scene,explain,duration});
}
const enter=(id,label,answer,wrong)=>number(id,label,answer,{wrong,keypad:"numeric"});
const metre=(q,wrong)=>writtenDecimal("value","In Metern mit möglichst wenigen Nachkommastellen",q.end.text,
  {places:q.places,keypad:"decimal",wrong});
function report(state){
  const q=proof(state);
  return q.n+"/18 wird zu "+q.q+". Im Nenner bleibt eine Drei. Nur die neunte Kerbe passt.";
}
function blueprint(state){
  const q=layout(state);
  return q?"Eine Strecke mit "+q.divisions+" gleich langen Abschnitten.":"Eine Strecke von null bis eins. Gib deine Teilung an.";
}
function realized(state){
  const q=layout(state);
  return blueprint(state)+" Die Kerben "+[1,2,3].map(i=>q.mark(i).n).join(", ")+" entsprechen einem Viertel, einer Hälfte und drei Vierteln.";
}

exercise({decoration:false,steps:[
  {title:"Die fünfzehnte Kerbe",tag:"Kürzen",
    question:"Ein Meter ist in 24 gleiche Abschnitte geteilt. Die Kerbe bei 15/24 m soll auf die neue Dezimalskala. Wähle im Bild zwei Primfaktoren aus, durch die du oben und unten gleichzeitig teilen kannst.",
    widget:drawing(split,"15 durch 24. Oben stehen 3 und 5. Unten stehen 2, 2, 2 und 3.",
      "Beide Dreien werden beim Teilen durch drei zur Eins. Übrig bleiben fünf Achtel.",4.35,
      {spots:factorsOfSample,limit:2,describe:ids=>ids.length?ids.map(id=>{
        const c=factorsOfSample.find(s=>s.id===id);
        return (c.side?"unten ":"oben ")+c.value;
      }).join(" · "):"Wähle oben und unten je eine Zahl."}),
    fields:[writtenFraction("value","Vollständig gekürzter Bruch",15,24,
      {simplest:true,wrong:"Betrachte oben und unten das Produkt der Faktoren, die nach dem Kürzen bleiben."})],
    validate:cancel,
    hint:"Die Fünf steht nur oben, die Zweien nur unten. Welchen Faktor haben beide gemeinsam?",
    solution:"Oben ergibt 15 : 3 die 5, unten ergibt 24 : 3 die 8. Also ist 15/24 = 5/8. Im Nenner stecken nur noch Zweien. Diese Kerbe lässt sich genau mit einer endlichen Dezimalzahl beschreiben."},
  {title:"Wie fein muss die Skala sein?",tag:"Stellen",
    question:"Die Lupe zeigt einen Zentimeter in Millimeterschritten. Prüfe für 5/8 Meter, wie viele Stellen du hinter dem Komma mindestens brauchst. Begründe das am Nenner.",
    widget:drawing(precision,"Fünf Achtel Meter. Die Kerbe liegt genau in der Mitte zwischen 620 und 630 Millimetern.",
      "Die fünfte Millimetermarke nach 620 liegt bei 625 Millimetern. Das sind 0,625 Meter.",3.57),
    fields:[enter("places","Nötige Nachkommastellen",sample.places,"Die Skala zeigt Millimeter. Wie viele davon sind ein Meter?"),
      metre(sample,"Fünf Achtel von 1000 ergeben die Millimeter. Schreibe die Länge jetzt in Metern."),
      choice("why","Warum reichen Hundertstel noch nicht?",{
        large:"100 ist größer als 8.",three:"Für 8 sind drei Zweien nötig. 100 enthält nur zwei.",odd:"Oben steht eine ungerade Zahl."
      },"three",{wrong:"Zerlege die 100 in Primfaktoren. Reichen die Zweien für die 8?"})],
    hint:"8 = 2 · 2 · 2. Zu jeder Zwei fehlt eine Fünf. Daraus entsteht dreimal der Faktor zehn. Vergiss beim Erweitern die 5 im Zähler nicht.",
    solution:"100 = 2 · 5 · 2 · 5. Die dritte Zwei fehlt. Bei 1000 gibt es alle drei. Erweitere 5/8 mit 125 zu 625/1000. Das sind 0,625 m. Drei Stellen reichen und weniger geht nicht."},
  {title:"Jetzt fehlen die Zweien",tag:"Erweitern",
    question:"Eine zweite Kerbe liegt bei 3/125 m. Bilde aus dem Nenner die kleinste passende Zehnerpotenz. Mit welcher Zahl musst du den Bruch erweitern?",
    widget:drawing(fives,"Unter 125 gleich fünf mal fünf mal fünf liegen drei Fünfen, jede mit einer freien Stelle.",
      "Jede Fünf erhält eine Zwei. Erweitern mit acht macht aus drei Hundertfünfundzwanzigsteln 24 Tausendstel.",4.72),
    fields:[enter("factor","Erweiterungsfaktor",String(fine.end.multiplier),"Ein Paar besteht aus einer Zwei und einer Fünf. Multipliziere nur die fehlenden Faktoren."),
      metre(fine,v=>/^0[,.]24$/.test(v)?"24 Hundertstel oder 24 Tausendstel? In welcher Spalte muss die 2 stehen?":"Multipliziere die 3 mit demselben Faktor wie die 125.")],
    hint:"Die fehlenden Zahlen sind drei Zweien. Bilde daraus ein Produkt. Was passiert mit dem Zähler?",
    solution:"2 · 2 · 2 = 8. Mit 8 erweitern ergibt 24/1000 = 0,024. Nach dem Komma steht zuerst eine Null. 24 Millimeter erreichen noch keinen Zehntelmeter."},
  {title:"Acht Aufträge auf einmal",tag:"Auswahl",
    question:"An der nächsten Schleuse teilt die alte Messlatte einen Meter in 30 gleiche Abschnitte. Wähle unter den acht Karten alle Längen aus, die irgendwann genau einen Dezimalstrich treffen. Überlege dann, welche Regel für die ganze Messlatte gilt.",
    widget:drawing(samples,"Acht Längen in Metern. "+selection.map(q=>q.n+"/30").join(", ")+".",
      "Die Zähler "+keep.join(", ")+" passen. Bei den übrigen kehrt beim Dividieren ein Rest wieder.",4.72,
      {spots:cards,describe:ids=>ids.length?"Gewählt · "+ids.map(n=>n+"/30").join(", "):"Tippe auf alle passenden Karten."}),
    validate:identify,
    fields:[enter("count","Wie viele Kerben passen zwischen 0 und 1 m insgesamt? Beide Enden auslassen.",9,
      "Zähle alle passenden Zähler von 1 bis 29. Die acht Karten sind nur eine Auswahl.")],
    hint:"30 = 2 · 3 · 5. Die 3 muss beim Kürzen verschwinden. Suche unter den Zahlen 1 bis 29 alle Vielfachen von 3.",
    solution:"Wenn der Zähler durch 3 teilbar ist, verschwindet die 3 im Nenner. Sonst bleibt sie. Auf den Karten passen 3, 9, 15 und 24 als Zähler. Auf der ganzen Strecke passen 3, 6, 9 und so weiter bis 27. Das sind neun innere Kerben."},
  {title:"Passt immer jede dritte?",tag:"Prüfen",
    question:"Lea vermutet, bei 18 gleich langen Abschnitten passe wieder jede dritte Kerbe. Finde ein Gegenbeispiel. Wähle ein Vielfaches von 3 zwischen 1 und 17, für das der Bruch mit Nenner 18 keine endliche Dezimaldarstellung hat.",
    widget:drawing(thirds,"18 besteht aus einer Zwei und zwei Dreien. Mögliche Zähler sind 3, 6, 9, 12 und 15.",report,5.1),
    fields:[refute,reduced,enter("works","Anzahl aller passenden inneren Kerben",1,"Durch welche Zahl müsste der Zähler teilbar sein, damit beide Dreien verschwinden?")],
    hint:"Bei 30 hat ein Faktor 3 genügt. Zerlege 18 und prüfe, ob es wieder genau eine Drei gibt. Denke auch an die 9.",
    solution:"18 = 2 · 3 · 3. Es müssen beide Dreien verschwinden. Nur 9 ist unter den Zahlen 1 bis 17 ein Vielfaches von 9. 9/18 wird zu 1/2. Die dritte, sechste, zwölfte und fünfzehnte Kerbe widerlegen Leas Regel."},
  {title:"Ein Auftrag für dich",tag:"Entwurf",
    question:"Entwirf eine 1 m lange Messlatte mit 6 bis 50 gleich langen Abschnitten. Genau drei innere Kerben sollen eine endliche Dezimalzahl in Metern haben. Alle anderen dürfen auch bei immer feinerer Zehnteilung nie einen Strich treffen. An welchen Stellen könnten diese drei liegen?",
    widget:drawing(own,blueprint,realized,3.8),
    fields:[divide,first,choice("where","Wie liegen die drei Kerben und warum?",{
      near:"Ganz links, denn kleine Zähler treffen eine Dezimalmarke früher.",even:"Gleich weit auseinander. Genau die Vielfachen einer festen Zahl passen.",move:"Beliebig, denn man kann jeden Zähler einzeln wählen."
    },"even",{wrong:"Bei einer passenden Teilung folgt der nächste Treffer im selben Abstand. Vergiss das rechte Ende nicht."})],
    hint:"Vier gleiche Abschnitte ergäben drei innere Kerben. Teile jeden der vier Abschnitte noch in drei gleiche Stücke. Bei welchen Zählern verschwindet die Drei wieder?",
    solution:"Bei 28 = 2 · 2 · 7 muss die 7 verschwinden. Darum passen 7, 14 und 21. Allgemein muss der Zähler alle Primfaktoren des Nenners außer 2 und 5 enthalten. Ihr Produkt ist die Schrittweite. Drei innere Treffer ergeben mit dem letzten Stück vier Schritte. Also hat die Skala viermal so viele Abschnitte wie ein Schritt. Als Schrittweite kommt eine Zahl von 2 bis 12 ohne die Primfaktoren 2 und 5 infrage. Das lässt 3, 7, 9 und 11. Die vier möglichen Teilungen sind 12, 28, 36 und 44."}
],ending:"Vergleiche deine Teilung mit einer zweiten. Die Nummer der ersten passenden Kerbe kann wechseln. Sie liegt immer bei einem Viertelmeter."});
