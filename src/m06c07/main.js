import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { fractionMove } from "../../shared/math/scenes/fraction-moves.js";
import { frac,parens } from "../../shared/math/view/notation.js";

const join=(a,b,spec)=>reveal(fractionMove(a,b,spec));
exercise({decoration:false,steps:[
  {title:"Über den Meter hinaus",tag:"Anfügen",
    question:"Ein grünes Band ist 1/4 m lang, ein rostfarbenes 5/6 m. Wie viele Zwölftel sind die beiden Längen jeweils? Gib die Gesamtlänge als Bruch in Metern an.",
    widget:join([1,4],[5,6],{alt:"Ein Viertelmeter und fünf Sechstelmeter, beide ab null gemessen.",
      explain:"Drei Zwölftel und zehn Zwölftel reichen zusammen einen Schritt über die ganze Metermarke."}),
    fields:[number("a","Zwölftel im ersten Stück",3,{wrong:"Vier gleich lange Stücke sollen zusammen zwölf Zwölftel ergeben."}),
      number("b","Zwölftel im zweiten Stück",10,{wrong:"Ein Sechstel sind zwei Zwölftel. Du hast fünf Sechstel."}),
      writtenFraction("sum","Gesamtlänge in Metern",13,12,{wrong:"Die ganze Länge reicht über die Eins hinaus. Zähle die beiden Mengen in Zwölfteln zusammen."})],
    hint:"Zum ganzen Meter fehlen dem längeren Band 1/6 m. Ist das erste Band länger oder kürzer als diese Lücke?",
    solution:"1/4 = 3/12 und 5/6 = 10/12. Zusammen sind das 13/12 m, also 1 m und noch 1/12 m. Das passt zum Überschlag, weil ein Viertel mehr ist als ein Sechstel."},
  {title:"Ein Schnitt",tag:"Abziehen",
    question:"Von 5/6 m schneidest du 3/10 m ab. Finde den kleinsten gemeinsamen Nenner und gib den Rest als vollständig gekürzten Bruch in Metern an.",
    widget:join([5,6],[3,10],{subtract:true,alt:"Von fünf Sechstelmetern wird ein Stück von drei Zehntelmetern entfernt.",
      explain:"Das kürzere Stück bedeckt die letzten neun von 25 Dreißigsteln. Es bleiben sechzehn Dreißigstel."}),
    fields:[number("unit","Hauptnenner",30,{wrong:"Welche kleinste positive Zahl passt in die Sechserreihe und in die Zehnerreihe?"}),
      writtenFraction("left","Rest in Metern",8,15,{simplest:true,
        wrong:"Zähle nach dem Erweitern die Dreißigstel. Erst danach wird gekürzt."})],
    hint:"Erweitere den ersten Bruch mit fünf und den zweiten mit drei.",
    solution:"5/6 − 3/10 = 25/30 − 9/30 = 16/30. Zähler und Nenner sind gerade. Der Rest ist 8/15 m."},
  {title:"Das fehlende Stück",tag:"Ergänzen",
    question:"Am Tisch liegen 5/12 m. Zusammen mit einem zweiten Stück sollen es 7/8 m sein. Welchen Bruch musst du ergänzen? Trage die Länge des fehlenden Stücks ein.",
    widget:join([7,8],[5,12],{subtract:true,start:[frac(5,12),"+","?","=",frac(7,8)],
      alt:"Gesucht ist die Ergänzung von fünf Zwölfteln bis sieben Achteln.",
      explain:"In Vierundzwanzigsteln sind 10 vorhanden und 21 nötig. Die Differenz ist 11."}),
    fields:[writtenFraction("gap","Fehlende Länge in Metern",11,24,{wrong:"Rechne vom Ziel zurück. Ziehe die vorhandene Länge vom Ziel ab."})],
    hint:"Schreibe die beiden Brüche in Vierundzwanzigsteln. Wie viele fehlen bis zum Ziel?",
    solution:"Gesucht ist der fehlende Summand. 7/8 − 5/12 = 21/24 − 10/24 = 11/24. Probe mit beiden Stücken. 10/24 + 11/24 = 21/24 = 7/8."},
  {title:"Vor dem Schnitt",tag:"Rückwärts",
    question:"Jemand hat 2/5 m abgeschnitten. Übrig sind 3/4 m. Welche Rechnung führt zum ursprünglichen Band? Gib die Länge vor dem Schnitt an.",
    widget:join([3,4],[2,5],{start:["?","−",frac(2,5),"=",frac(3,4)],
      alt:"Abgeschnitten sind zwei Fünftel eines Meters. Drei Viertel eines Meters sind noch da.",
      explain:"Fünfzehn Zwanzigstel Rest und acht Zwanzigstel Abschnitt ergeben 23 Zwanzigstel."}),
    fields:[choice("op","Zum Anfang zurück",{add:"Ich lege das Stück wieder an.",sub:"Ich ziehe das Stück vom Rest ab."},"add",
      {wrong:"Das Band war vor dem Schnitt länger als der Rest."}),
      writtenFraction("before","Ursprüngliche Länge in Metern",23,20,{wrong:"Schreibe Fünftel und Viertel in Zwanzigsteln."})],
    hint:"Suche eine Länge, die nach Abzug von 2/5 m genau 3/4 m ergibt.",
    solution:"3/4 + 2/5 = 15/20 + 8/20 = 23/20. Die ursprüngliche Länge war 23/20 m. Der Rückweg stimmt, denn 23/20 − 8/20 = 15/20."},
  {title:"Zwei Bündel auf dem Tisch",tag:"Klammern",
    question:"Berechne die Länge in Metern. (3/8 + 1/2 + 5/8) − (5/6 − 1/3). Finde im ersten Bündel ein Paar, das zusammen eins ergibt. Die zweite Klammer wird als Ganzes abgezogen.",
    widget:join([3,2],[1,2],{subtract:true,
      start:[parens([frac(3,8),"+",frac(1,2),"+",frac(5,8)]),"−",parens([frac(5,6),"−",frac(1,3)])],
      alt:"Erste Klammer drei Achtel plus eine Hälfte plus fünf Achtel. Davon die Differenz aus fünf Sechsteln und einem Drittel abziehen.",
      explain:"Das erste Bündel ergibt eineinhalb Meter. Davon wird ein halber Meter abgezogen."}),
    fields:[writtenFraction("first","Erste Klammer als Bruch",3,2,{wrong:"Fasse zuerst die beiden Achtelbrüche zusammen. Die Hälfte kommt dazu."}),
      writtenFraction("second","Zweite Klammer als Bruch",1,2,{wrong:"Ein Drittel sind zwei Sechstel. Ziehe innerhalb dieser Klammer ab."}),
      number("answer","Länge am Ende",1,{unit:"m",wrong:"Ziehe den Wert der zweiten Klammer genau einmal vom ersten Wert ab."})],
    hint:"Bei einer Summe darfst du die Reihenfolge der Summanden ändern. Das Minus vor der zweiten Klammer betrifft ihren gesamten Wert.",
    solution:"3/8 + 5/8 = 1. Mit der Hälfte ergeben sich 3/2. Die zweite Klammer ist 5/6 − 2/6 = 3/6 = 1/2. Es bleiben 3/2 − 1/2 = 1 m."}
],ending:"Je nachdem, welche Länge fehlt, gehst du vom Anfang zum Rest oder vom Rest zum Anfang. Die Gegenrichtung ist immer eine Probe."});
