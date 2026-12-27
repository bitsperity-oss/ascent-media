import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { random } from "../../shared/math/core/numbers.js";
import { strata } from "../../shared/math/models/sample.js";
import { shadedBed } from "../../shared/math/scenes/shaded-bed.js";

const items=Array.from({length:100},(_,i)=>i),by=i=>i<20?"edge":"inside";
const green=new Set(strata(items,by,{edge:18,inside:32},random(624)));
const bed=shadedBed({green}),sample=strata(items,by,{edge:4,inside:16},random(37));

exercise({decoration:false,lead:"Ein Beet hat 100 Samenplätze. Die 20 Plätze der beiden linken Spalten bilden den sonnigen Rand. 80 liegen im Schatten. Uns interessiert der Anteil aller am Stichtag gekeimten Samen.",
  steps:[
    {tag:"Prognose",title:"Doppelt so viele Proben am Rand",question:"Ein Team will statt zehn zufälliger Randplätze alle zwanzig prüfen. In der Sonne keimen 18 von 20 Samen. Die übrigen Plätze bleiben zunächst verdeckt. Kann man jetzt auf genau 90 % im ganzen Beet schließen? Bestimme die Auswahlchancen für das erweiterte Verfahren.",
      ...sealed({paper:"night",alt:"Zwei helle Randspalten mit 18 Keimlingen. Das Ergebnis in den acht schattigen Spalten ist verdeckt.",
        explain:"Zur Kontrolle sind die Ergebnisse in den acht schattigen Spalten aufgedeckt. Dort keimen nur 32 von 80 Samen.",
        paint({ctx,p,m,model}){bed.paint(ctx,p,{edgeOpen:1,open:model.open?m.range(0,2):0,
          legends:["Rand  18 / 20",model.open&&m.t>=2?"Schatten  32 / 80":"Schatten  ? / 80"]});}}),
      fields:[number("edge","Auswahlchance am Rand als Anteil",1,{wrong:"Am Rand prüft das Team jetzt jeden einzelnen Platz."}),
        number("shade","Auswahlchance im Schatten als Anteil",0,{wrong:"Wie viele der 80 Schattenplätze kommen im Plan vor?"}),
        choice("prediction","Urteil über die 90 %",{yes:"Alle Samen am Rand wurden geprüft, also stimmt die Angabe für das Beet.",no:"Der Rand ist vollständig bekannt. Im Schatten können ganz andere Bedingungen herrschen.",less:"Der Gesamtanteil muss kleiner sein, weil Schatten immer die Keimung hemmt."},"no",
          {wrong:"Unterscheide eine mögliche Verzerrung von ihrer Richtung. Was wissen wir vor dem Aufdecken über die Schattenplätze?"})],
      hint:"Die Grundgesamtheit besteht aus allen 100 Plätzen. Frage für jeden Platz, ob er überhaupt ausgewählt werden kann.",
      solution:"Am Rand ist die Auswahlchance 1, im Schatten 0. Die Verdoppelung beseitigt die Unsicherheit über den Rand, lässt aber die übrigen 80 Plätze weiter aus. Beim Aufdecken finden wir dort in diesem Gegenbeispiel 32 Keimlinge."},
    {tag:"Gegenbeispiel",title:"Um wie viel liegt das Team daneben?",question:"Von den 80 Samen im Schatten keimen 32, am Rand 18 von 20. Bestimme den Anteil im ganzen Beet und die Überschätzung durch den Randwert.",
      paper:"dusk",paint:({ctx,p})=>bed.paint(ctx,p,{open:1,edgeOpen:1,legends:["Rand  18 / 20","Schatten  32 / 80"]}),
      alt:"Im ganzen Beet stehen 18 grüne Plätze am Rand und 32 im Schatten.",
      fields:[number("all","Gesamter Keimanteil",50,{unit:"%",wrong:"Addiere beide Keimzahlen, dann teile durch die Gesamtzahl. Die Gruppen sind verschieden groß."}),
        number("error","Überschätzung",40,{unit:"Prozentpunkte",wrong:"Ziehe den tatsächlichen Prozentsatz von 90 % ab. Gefragt ist die Differenz in Prozentpunkten."})],
      hint:"Ein Mittelwert der beiden Prozentzahlen mit gleichem Gewicht würde die kleine und die große Gruppe gleich behandeln.",
      solution:"(18 + 32)/100 = 50 %. Gewichtet entspricht das 0,2 · 90 % + 0,8 · 40 %. Die Randschätzung liegt 40 Prozentpunkte zu hoch. Andere Schattenwerte könnten den Unterschied ändern."},
    {tag:"Plan",title:"Zwanzig Lose für das nächste Beet",question:"Für ein neues Beet gleicher Größe sollen beide Gruppen vertreten sein. Ziehe aus jeder eine feste Zahl von Plätzen gleichwahrscheinlich ohne Zurücklegen. Teile die 20 Prüfplätze so auf, dass jeder Samen dieselbe Auswahlchance besitzt.",
      paper:"meadow",alt:"Zwei Gruppen mit 20 und 80 nummerierbaren Plätzen. Nach der Entscheidung ist eine mögliche Stichprobe markiert.",
      paint({ctx,p,model}){bed.paint(ctx,p,{highlight:model.done?sample:[],
        legends:model.done?["4 aus 20","16 aus 80"]:["Rand  20 Plätze","Schatten  80 Plätze"]});},
      fields:[number("r","Zahl der Randplätze",4,{wrong:"Wähle einen gleich großen Anteil aus beiden Gruppen. Ein Fünftel der 100 Plätze soll geprüft werden."}),
        number("s","Zahl der Schattenplätze",16,{wrong:"Wie viele der 20 Prüfplätze bleiben nach der Randgruppe übrig?"}),
        number("chance","Gemeinsame Chance als Bruch", "1/5",{wrong:"Teile für eine Gruppe die Anzahl der ausgewählten durch alle vorhandenen Plätze."}),
        choice("draw","So wird ausgelost",{easy:"Die jeweils am besten sichtbaren Samen nehmen.",uniform:"In jeder Gruppe alle Plätze einzeln nummerieren und die passende Anzahl verschiedener Nummern zufällig ziehen.",first:"Denselben kleinen Abschnitt in jeder Gruppe von vorn abzählen."},"uniform",
          {wrong:"Eine passende Anzahl genügt noch nicht. Auch innerhalb jeder Gruppe muss die Wahl fair sein."})],
      hint:"Seien a und b die beiden Anzahlen. Dann gelten a + b = 20 und a/20 = b/80.",
      solution:"Aus b = 4a folgt a = 4 und b = 16. Mit gleichwahrscheinlicher Ziehung hat jeder Platz die Chance 4/20 = 16/80 = 1/5. Das ist eine proportional geschichtete Zufallsstichprobe. Sie bezieht beide Gruppen ein. Die konkrete Schätzung kann zufällig immer noch vom wahren Anteil abweichen."}
  ]});
