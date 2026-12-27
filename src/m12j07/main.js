import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { histRange } from "../../shared/math/tasks/hist-range.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { coverage } from "../../shared/math/models/prediction.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { binomialMass } from "../../shared/math/view/binomial-mass.js";
import { massView } from "../../shared/math/view/cumulative.js";

const law=binomialLaw(10,.8),six=coverage(law,6,10),seven=coverage(law,7,10);
const pct=q=>(100*q.number()).toFixed(2).replace(".",",");
const chart=massView(law);
const table=ledger({caption:"Die fünf Keimzahlen von 6 bis 10",columns:["k","Muster","P(X = k)"],
  rows:law.groups.slice(6).map(row=>[row.k,Number(row.count),rounded("m"+row.k,"P für k = "+row.k,
    row.mass.number().toFixed(6).replace(".",","),{wrong:"Nimm die Anzahl der Muster mal 0,8 hoch "+row.k+
      (row.k<10?" mal 0,2 hoch "+(10-row.k):"")+". Das Ergebnis ist ein Anteil."})])});

exercise({decoration:false,lead:"Zehn Samen keimen unabhängig mit Wahrscheinlichkeit 0,8. X zählt die Keimlinge. Gesucht ist ein Bereich von a bis 10 mit mindestens 95 % Trefferchance. Der unterste eingeschlossene Wert a soll möglichst groß sein.",
  steps:[
    {tag:"Einzelwert",title:"Der Balken über der Sechs",question:"Ein bestimmtes Muster enthält sechs Keimlinge. Wie viele Ausfälle gehören dazu? Wie viele Muster gibt es insgesamt mit sechs Treffern? Berechne die Chance auf genau sechs Treffer als Anteil mit sechs Nachkommastellen.",
      ...illustrated({widget:calculation(null,{example:"0,8^6"})},{height:315,
        alt:"Binomialformel für X mit n gleich 10, Trefferchance 0,8 und Fehlschlagchance 0,2.",
        paint:({ctx,p})=>binomialMass(ctx,p,{n:10,k:6,hit:"0,8",miss:"0,2",missing:"10 − 6",y:127})}),
      fields:[number("miss","Zahl der Ausfälle",4,{wrong:"Nimm die Gesamtzahl minus die Trefferzahl."}),
        number("paths","Anzahl der Muster",210,{wrong:"Wähle die vier Plätze der Ausfälle ohne Reihenfolge. Berechne 10 · 9 · 8 · 7 geteilt durch 4 · 3 · 2 · 1."}),
        rounded("mass","P(X = 6)","0,088080",{wrong:"Ein einzelner Weg hat die Chance 0,8⁶ · 0,2⁴. Multipliziere mit der Zahl der Muster."})],
      hint:"Die Wahl der sechs Treffer legt zugleich die vier übrigen Plätze fest. Jedes Muster trägt das gleiche Gewicht.",
      solution:"Es gibt vier Ausfälle und 210 Muster. P(X = 6) = 210 · 0,8⁶ · 0,2⁴ = 0,088080384. Das sind rund 8,81 %."},
    {tag:"Tabelle",title:"Die restlichen Balken",question:"Trage die fünf Einzelwahrscheinlichkeiten als Anteile ein. Du kannst direkt mit Termen wie 10*0,8^9*0,2 arbeiten oder auf sechs Nachkommastellen runden. Wie setzt sich die Chance auf mindestens sieben Treffer zusammen?",
      widget:calculation(table.widget,{example:"10*0,8^9*0,2"}),validate:table.validate,
      fields:[choice("sum","Passende Zeilen",{six:"Alle fünf Zeilen",seven:"Die vier Zeilen 7 bis 10 addieren",product:"Die Zeilen 7 bis 10 multiplizieren"},"seven",
        {wrong:"Genau sieben und genau acht schließen einander aus. Die Sieben selbst gehört zu mindestens sieben."})],
      hint:"Für jede Zeile gilt Anzahl der Muster mal 0,8^k mal 0,2^(10−k). Bei zehn Treffern hat der letzte Faktor den Wert eins.",
      solution:"Die Einzelwerte sind der Reihe nach 0,088080384, 0,201326592, 0,301989888, 0,268435456 und 0,1073741824. Für mindestens sieben addieren wir die letzten vier. Sie können nicht gleichzeitig auftreten."},
    {tag:"Grenze",title:"Welcher Balken ist unverzichtbar?",question:"Berechne die Trefferchancen für 7 bis 10 und für 6 bis 10 in Prozent. Runde auf zwei Nachkommastellen. Lege dann die größte zulässige Untergrenze am Diagramm fest und begründe die Wahl.",
      widget:calculation(histRange(law,{low:{key:"a",label:"Untergrenze a",start:8},paper:"meadow",
        alt:"Zieh den Griff unter den Balken. Der Bereich umfasst die Untergrenze bis einschließlich zehn."}),
        {example:"100*(0,201327+0,301990+0,268435+0,107374)"}),
      validate:({a})=>(a??8)===6?null:(a??8)>6?"Diese Grenze erfasst weniger als 95 %. Prüfe den nächsten Balken links.":"Hier wird das Ziel erreicht. Geht es auch enger?",
      fields:[rounded("high","7 bis 10",pct(seven.mass),{unit:"%",wrong:"Addiere genau die vier Einzelwerte ab sieben und wandle den Anteil in Prozent um."}),
        rounded("low","6 bis 10",pct(six.mass),{unit:"%",wrong:"Addiere zur ersten Summe die Chance auf genau sechs Treffer. Runde erst nach der Addition."}),
        choice("why","Warum ist die Grenze maximal?",{near:"Der Abstand zu 95 % soll möglichst klein sein, auch unterhalb des Ziels.",mode:"Nur der höchste Balken zählt.",limit:"Ab sechs reicht die Summe. Ab sieben reicht sie nicht mehr. Höhere Grenzen lassen weitere Balken weg."},"limit",
          {wrong:"Die Forderung mindestens 95 % ist eine Untergrenze. Welche Wirkung hat das Erhöhen von a?"})],
      hint:"Für die kleinere untere Grenze kommt genau der Balken über 6 hinzu. Je weiter rechts du beginnst, desto weniger Wahrscheinlichkeit bleibt übrig.",
      solution:"P(X ≥ 7) = 0,8791261184 ≈ 87,91 %. Einschließlich der Sechs erhalten wir 0,9672065024 ≈ 96,72 %. Also ist 6 die größte zulässige Untergrenze. Die genaue Differenz ist P(X = 6)."},
    {tag:"Kontrolle",title:"Prüfe vom anderen Rand aus",question:"Mit F(k) = P(X ≤ k) gilt P(X ≥ a) = 1 − F(b). Gib b für beide Grenzen an. Welche Aussage über eine noch ungeöffnete Schale ist zulässig?",
      paper:"tide",alt:"Die Balken bis einschließlich fünf bilden das Gegenereignis zu mindestens sechs.",
      paint:({ctx,p})=>chart.paint(ctx,p,{pick:k=>k<6,title:"Außerhalb bei a = 6"}),
      fields:[number("b6","b für a = 6",5,{wrong:"Genau sechs gehört noch zur Prognose. Wo endet das Gegenereignis?"}),
        number("b7","b für a = 7",6,{wrong:"Nimm die größte ganze Zahl, die noch kleiner als sieben ist."}),
        choice("claim","Deutung",{certain:"Keine Schale darf fünf Keimlinge haben.",rate:"Im Modell erreicht die nächste Schale mit rund 96,72 % Wahrscheinlichkeit mindestens sechs Keimlinge.",p:"Die Keimchance jedes einzelnen Samens steigt auf 96,72 %."},"rate",
          {wrong:"Der Wert bezieht sich auf ein Ereignis für den ganzen Kasten. Die Chance je Samen ist vorgegeben."})],
      hint:"Bei ganzzahligem X ist X < a dasselbe wie X ≤ a − 1.",
      solution:"Die Gegenereignisse enden bei 5 und bei 6. F(5) = 0,0327934976 und F(6) = 0,1208738816. Das bestätigt beide Summen. Die Modellchance pro Samen bleibt 0,8. Auch eine Schale mit fünf Keimlingen ist möglich."}
  ]});
