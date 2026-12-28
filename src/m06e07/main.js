import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,multi } from "../../shared/math/tasks/answer.js";
import { writtenDecimal } from "../../shared/math/tasks/written-decimal.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { working } from "../../shared/math/scenes/working.js";
import { decimalDivision } from "../../shared/math/models/decimal-division.js";
import { writtenDecimals } from "../../shared/math/view/written-decimals.js";
import { ribbonOrder } from "../../shared/math/scenes/ribbon-order.js";
import { frac } from "../../shared/math/view/notation.js";

const cut=ribbonOrder(125,40,3),division=decimalDivision(125,40);
const compare=reveal({duration:3.85,requireAnswer:true,
  alt:"Oben das 1,25 Meter lange Band. Darunter ein Stück von 0,4 Metern am selben Nullpunkt.",
  explain:"Vom 125 Zentimeter langen Band lassen sich drei Stücke zu je 40 Zentimetern abschneiden. Am Ende bleiben fünf Zentimeter.",
  paint({ctx,m,model}){
    const t=model.show?m.range(.6,2.7):0;
    cut.frame(ctx,{progress:t,showOrder:false,metric:t>0,
      caption:t===1?"drei ganze Stücke und 5 cm Rest":"Wie oft passt das rote Stück?"});
  }});
const paper=reveal({duration:6.4,paper:"linen",
  alt:"Schriftliche Division der Zentimeterangaben 125 durch 40.",
  explain:"Dreimal 40 sind 120. Aus den übrigen fünf folgen nach dem Komma eine Eins, eine Zwei und eine Fünf. Jetzt ist der Rest null.",
  paint({ctx,p,m,model}){
    const t=model.show?m.t:0;
    const rows=[0,1,2].map(i=>({down:m.arrive(1.5+i*1.25,.4),take:m.arrive(2+i*1.25,.22),leave:m.arrive(2.35+i*1.25,.31)}));
    writtenDecimals(ctx,p,division,{whole:t>0?1:0,zeros:t>=1.4?3:0,rows,
      note:t===0?"zuerst ganze Stücke":t<5?"125 − 120 = 5":"3,125 · 40 = 125"});
  }});
exercise({decoration:false,steps:[
  {title:"Erst die Größenordnung",tag:"Schätzen",
    question:"Schätze, wie oft 0,4 m in 1,25 m passen. Ein angefangenes Stück zählt als Anteil. Es gibt keinen Schnittverlust. Schreibe dann beide Längen in Zentimetern auf.",
    widget:compare,
    fields:[choice("size","Der Quotient liegt …",{less:"zwischen 0 und 1.",three:"zwischen 3 und 4.",many:"zwischen 30 und 40."},"three",
      {wrong:"Vergleiche dreimal und viermal 0,4 m mit dem Vorrat."}),
      number("first","Vorrat",125,{unit:"cm",wrong:"Ein Meter sind 100 cm. Dazu kommen 25 Hundertstelmeter."}),
      number("second","Ein Stück",40,{unit:"cm",wrong:"Vier Zehntelmeter sind vierzig Hundertstelmeter."})],
    hint:"Dreimal 0,4 m sind 1,2 m. Würde noch ein ganzes Stück passen?",
    solution:"Drei Stücke brauchen 1,20 m, vier brauchen 1,60 m. Der Quotient liegt dazwischen. In Zentimetern rechnen wir mit 125 : 40."},
  {title:"Gleicher Quotient",tag:"Vergleichen",
    question:"Wähle alle Rechnungen mit demselben Ergebnis wie 1,25 : 0,4. Welche Regel steckt dahinter? Die erste Zahl heißt Dividend, die zweite Divisor oder Teiler.",
    widget:reveal(working([
      [["1,25",":","0,4"],"in Metern"],
      [["12,5",":",4],"beide mal 10"],
      [[125,":",40],"beide mal 100"],
      [["0,625",":","0,2"],"beide halbiert"]
    ],{height:405,alt:"Eineinviertel geteilt durch vier Zehntel.",explain:"Mal zehn, mal hundert oder durch zwei. Wenn beide Zahlen gleich skaliert werden, bleibt das Verhältnis gleich."})),
    fields:[multi("ways","Alle passenden Rechnungen",{
      cent:"125 : 40",one:"1,25 : 4",half:"0,625 : 0,2",add:"2,25 : 1,4",tenth:"12,5 : 4"},
      ["cent","half","tenth"],{wrong:v=>v.includes("one")?"Hier wird nur der Teiler verzehnfacht. Wie müsste der Vorrat mitwachsen?":
        v.includes("add")?"Eins zu beiden Zahlen addieren hält den Abstand gleich. Passt der Teiler noch dreimal hinein?":"Auch ein Faktor zwischen null und eins ist möglich. Prüfe jede Zeile."}),
      choice("reason","Welche Veränderung erhält den Quotienten immer?",{
        difference:"Zu beiden Zahlen dasselbe addieren, solange der Teiler positiv bleibt.",
        unit:"Beide Zahlen mit derselben positiven Zahl multiplizieren.",
        bigger:"Nur den Divisor mit zehn multiplizieren."},"unit",
        {wrong:"Gehe zur Probe zurück. Wenn Anzahl mal Divisor den Vorrat ergibt, was muss passieren, sobald du den Divisor vergrößerst?"})],
    hint:"Vergleiche erst, mit welchem Faktor sich der Divisor ändert. Prüfe denselben Faktor beim Dividenden.",
    solution:"Das Verhältnis bleibt bei gleichem Faktor erhalten. Aus Anzahl · 0,4 = 1,25 wird etwa Anzahl · 4 = 12,5. Auch 125 : 40 und 0,625 : 0,2 stimmen. Bei 2,25 : 1,4 passt nicht einmal die Zwei als Anzahl."},
  {title:"Fünf Zentimeter sind welcher Anteil?",tag:"Rechnen",
    question:"Rechne 125 : 40 schriftlich. Wie viele Zentimeter bleiben nach drei ganzen Stücken? Wie lautet der genaue Quotient als Dezimalzahl? Welcher Bruchteil eines 40-cm-Stücks ist der Rest?",
    widget:paper,
    fields:[number("rest","Rest nach drei Stücken",cut.rest,{unit:"cm",wrong:"Ziehe dreimal vierzig von den 125 ab."}),
      writtenDecimal("exact","Quotient","3,125",{wrong:"Der Rest ist in Zentimetern gemessen. Für den Teil nach dem Komma teilst du diesen Rest noch durch 40."}),
      writtenFraction("portion","Anteil eines Stücks",cut.rest,40,{wrong:"Welcher Teil von 40 cm sind die übrig gebliebenen Zentimeter?"})],
    hint:"125 = 3 · 40 + 5. Für die nächste Ziffer teile 50 durch 40 und mache mit dem neuen Rest weiter.",
    solution:"Drei ganze Stücke passen. Es bleiben 5 cm. 50 : 40 ergibt 1 Rest 10. 100 : 40 ergibt 2 Rest 20. 200 : 40 ergibt 5 Rest 0. Der Quotient ist 3,125. Die 5 cm sind 5/40 = 1/8 Stück, also 0,125 Stück."},
  {title:"Nur ein Komma verschoben",tag:"Fehler",
    question:"Noah rechnet 1,25 : 4. Wie verändert sich das Ergebnis gegenüber 1,25 : 0,4? Was müsste er statt 1,25 durch 4 teilen, damit der Quotient gleich bleibt?",
    widget:reveal(working([
      [[frac("1,25","0,4"),"=",frac("?",4)],"derselbe Wert"],
      [["1,25",":",4,"=","0,3125"],"nur rechts"],
      [["12,5",":",4,"=","3,125"],"beide mal 10"]
    ],{alt:"Zwei Brüche mit demselben Wert. Unten steht zuerst 0,4, dann 4.",explain:"Der zweite Zähler muss ebenfalls zehnmal so groß werden."})),
    fields:[choice("answer","Noahs Ergebnis ist …",{same:"genauso groß.",larger:"zehnmal so groß.",smaller:"ein Zehntel so groß."},"smaller",
      {wrong:"Stell dir zehnmal so lange Stücke bei gleicher Bandlänge vor. Wie ändert sich ihre Anzahl?"}),
      writtenDecimal("fixed","Richtiger Dividend bei Divisor 4","12,5",{wrong:"0,4 mal 10 ergibt 4. Multipliziere auch den Dividenden mit 10."})],
    hint:"Mit vier Meter langen Stücken würdest du aus 1,25 Metern kein einziges ganzes Stück bekommen.",
    solution:"1,25 : 4 = 0,3125. Der neue Teiler ist zehnmal so groß, das Ergebnis nur ein Zehntel des ursprünglichen. Mit 12,5 : 4 = 3,125 stimmt die Probe."}
],ending:"Du kannst die Kommaverschiebung als Wechsel der Einheit für beide Zahlen verstehen. Erst der Überschlag verrät, ob die neue Rechnung überhaupt passen kann."});
