import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,multi,writing } from "../../shared/math/tasks/answer.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { readingWindow } from "../../shared/math/models/reading-window.js";
import { commonRange } from "../../shared/math/models/interval.js";
import { twinScales } from "../../shared/math/scenes/twin-scales.js";

const fine=readingWindow(750,10),large=readingWindow(800,100),other=readingWindow(740,10);
const both=commonRange(fine.band,large.band);
const display=(first,options)=>reveal(twinScales(first,large,options));
const grams=(id,label,answer,wrong)=>number(id,label,answer.toString(),{unit:"g",wrong});

exercise({decoration:false,steps:[
  {title:"Die Waage mit Zehnerschritten",tag:"10 g",
    question:"Beide Waagen messen fehlerfrei und runden nur die Anzeige. Genau in der Mitte runden sie auf. Die erste zeigt 750 g, gerundet auf 10 g. Wo liegen die untere und die obere Grenze der möglichen Massen? Welche Grenzen gehören dazu?",
    widget:display(fine,{focus:"fine",min:735,max:765,
      alt:"Erste Waage 750 Gramm bei Schritten von zehn Gramm. Zweite Waage 800 Gramm bei Schritten von hundert Gramm.",
      explain:"Die erste Anzeige umfasst alle Massen ab 745 Gramm bis unter 755 Gramm."}),
    fields:[grams("start","Untere Grenze",fine.band.lo,"Markiere die Mitte zwischen 740 und 750."),
      grams("end","Obere Grenze",fine.band.hi,"Gehe von 750 einen halben Anzeigeschritt nach oben."),
      choice("edge","Dazugehörige Grenzen",{both:"beide",none:"keine",left:"nur die untere",right:"nur die obere"},"left",
        {wrong:"Entscheide für jede Grenze einzeln, welche benachbarte Zehnerzahl die größere ist."})],
    hint:"Die möglichen Anzeigen links und rechts von 750 sind 740 und 760. Betrachte die Mitte jeder Lücke.",
    solution:"745 g runden wir auf 750 g. Bei 755 g zeigt die Waage schon 760 g. Möglich sind also alle Massen ab 745 g und unter 755 g. Der untere Rand zählt mit, der obere bleibt frei."},
  {title:"Die Waage mit Hunderterschritten",tag:"100 g",
    question:"Die andere Waage zeigt 800 g und rundet auf 100 g. Bestimme ihre Grenzen und wähle alle Beispielmassen aus, die genau diese Anzeige liefern.",
    widget:display(fine,{focus:"large",min:725,max:875,stride:25,
      alt:"Die zweite Waage zeigt 800 Gramm und rundet auf volle hundert Gramm.",
      explain:"750 Gramm zählen schon zur Anzeige 800 Gramm, 850 Gramm zählen zu 900 Gramm."}),
    fields:[grams("lower","Untere Grenze",large.band.lo,"Halbiere den Abstand zwischen 700 und 800."),
      grams("upper","Obere Grenze",large.band.hi,"Wie weit ist es von 800 bis zur Mitte zwischen 800 und 900?"),
      multi("allowed","Alle passenden Massen",{z:"749 g",a:"750 g",b:"849,9 g",c:"850 g"},["a","b"],
        {wrong:"Auch zwischen 849 und 850 Gramm liegen mögliche Massen. Erst an der oberen Grenze wechselt die Anzeige."})],
    hint:"Ein halber Schritt bedeutet bei dieser Waage 50 Gramm. In der Mitte geht es zum größeren Hunderter.",
    solution:"Bei 750 g wechselt die Anzeige von 700 g auf 800 g. Erst ab 850 g zeigt sie 900 g. Daher passen 750 g und 849,9 g."},
  {title:"Ein Korb für beide Anzeigen",tag:"Beide",
    question:"Waage A zeigt 750 g, Waage B 800 g. Gib eine mögliche tatsächliche Masse für denselben Korb an. Ab wie vielen Gramm endet der gemeinsame Bereich nach oben? Was beweist dein Beispiel?",
    widget:display(fine,{alt:"Zwei Angaben. 750 Gramm auf Zehner gerundet und 800 Gramm auf Hunderter gerundet.",
      explain:"In der Vergrößerung reicht das Band der zweiten Waage rechts weiter. Der gemeinsame Teil beginnt bei 750 Gramm und reicht bis unter 755 Gramm."}),
    fields:[number("common","Mein Beispiel","752,5",{unit:"g",check(raw){
      const value=polynomial(raw)[0];
      if(both.has(value))return true;
      if(value.n<0n)return "Eine Masse muss hier positiv sein.";
      if(value.sub(10000).n>0n)return "Prüfe die Einheit und die Größenordnung in Gramm.";
      if(!fine.band.has(value))return "Die erste Waage würde "+fine.read(value)+" g anzeigen. Sie soll 750 g anzeigen.";
      return "Die zweite Waage würde "+large.read(value)+" g anzeigen. Sie soll 800 g anzeigen.";
    }}),
      grams("top","Obere Grenze für beide",both.hi,"Eine der Anzeigen wechselt früher als die andere. Welche?"),
      choice("why","Meine Folgerung",{sure:"Beide Angaben müssen von genau demselben Korb stammen.",
        can:"Die Angaben können vom selben Korb stammen. Sie beweisen es aber nicht.",
        no:"Die unterschiedlichen Anzeigen schließen einen gemeinsamen Korb aus."},"can",
        {wrong:"Kannst du auch zwei verschiedene Massen finden, die beide Anzeigen erklären?"})],
    hint:"Zeichne die beiden Bereiche auf dieselbe Skala. Suche den Abschnitt, der in beiden vorkommt.",
    solution:"Beide Anzeigen passen zu jeder Masse von 750 g bis unter 755 g. Zum Beispiel ergeben 752 g auf Zehner gerundet 750 g und auf Hunderter gerundet 800 g. Das macht einen gemeinsamen Korb möglich. Zwei verschiedene Körbe wären ebenfalls möglich."},
  {title:"Ein dritter Zettel",tag:"Grenzfall",
    question:"Ein neuer Zettel der ersten Waage zeigt 740 g, der zweite weiter 800 g. Können sie zu derselben unveränderten Masse gehören? Begründe mit den beiden Grenzen, auf die es ankommt.",
    widget:display(other,{alt:"Nun stehen 740 Gramm auf der ersten Waage und 800 Gramm auf der zweiten.",
      explain:"Der erste Bereich endet vor 745 Gramm, der zweite beginnt bei 750 Gramm. Sie haben keinen gemeinsamen Wert."}),
    fields:[choice("decision","Passen die Zettel zusammen?",{yes:"Ja",no:"Nein"},"no",{wrong:"Welche erste Anzeige hätte eine Masse von genau 750 Gramm?"}),
      writing("argument","Meine Begründung")],
    hint:"Finde den oberen Rand der ersten und den unteren Rand der zweiten Anzeige.",
    criteria:["Ich habe die obere Grenze für 740 g und die untere Grenze für 800 g bestimmt.",
      "Ich habe erklärt, ob die Randwerte dazugehören.",
      "Ich habe daraus gefolgert, ob es einen gemeinsamen Wert gibt."],
    solution:"Die erste Waage zeigt 740 g nur bei mindestens 735 g und weniger als 745 g. Für die zweite müssen es schon mindestens 750 g sein. Keine Masse ist gleichzeitig kleiner als 745 g und mindestens 750 g. Unter unseren Annahmen passen die Zettel nicht zusammen."}
],ending:"Eine gerundete Anzeige steht für einen ganzen Bereich. Ob zwei Anzeigen vereinbar sind, zeigt der gemeinsame Teil. Über Messfehler der Geräte selbst sagt die Rechnung nichts."});
