import {el} from "../../shared/math/stage/dom.js";
import {exercise} from "../../shared/math/tasks/exercise.js";
import {choice,number} from "../../shared/math/tasks/answer.js";
import {workedPicture} from "../../shared/math/tasks/worked-picture.js";
import {illustration} from "../../shared/math/stage/illustration.js";
import {stillDrawing} from "../../shared/math/models/solution-clip.js";
import {arrange} from "../../shared/math/tasks/arrange.js";
import {pins} from "../../shared/math/tasks/pins.js";
import {boxEditor} from "../../shared/math/tasks/boxplot.js";
import {measurements} from "../../shared/math/scenes/herbarium.js";
import {leaves,times,values,mm,readOrder,checkOrder,checkInner,member,pairValues} from "./cards.js";
import {positions,spots,shuffling,ordered,center,halves,geometry,changePair,journey} from "./exhibit.js";

const {q1,median,q3}=leaves.summary;
const arrangeLeaves=arrange({items:measurements,positions,label:"Blätter nach Länge ordnen",name:mm,
  alt:readOrder,paint:shuffling});
const full=readOrder(values);
const pick=pins({spots,limit:2,paint:center,alt:"Wähle die beiden mittleren Messwerte. "+full,
  describe:list=>list.length?"Gewählt · "+list.map(id=>mm(values["ABCDEFGH".indexOf(id)])).join(" und "):"Wähle zwei Messkarten."});
const build=boxEditor(values,{min:30,max:70,tick:5,start:[30,40,50,60,70],paper:"linen"});
function instrument(ctx){
  ctx.container.append(el("p",{class:"pin-note"},"Setze fünf Marken für diese Messreihe.",el("br"),full));
  return build.widget(ctx);
}
function view(paint,alt,explain,duration){
  return workedPicture(ctx=>illustration(stillDrawing({alt,paint}),ctx),{alt,explain,duration,paint});
}
const find=(id,title,answer,wrong,unit="mm")=>number(id,title,answer,{unit,keypad:"decimal",wrong});
function changed({values}){
  const [a,b]=pairValues(values);
  return a+b===116&&a>=57&&a<=58?a+" und "+b+" ersetzen 56 und 60. Nur die 68 bleibt bei mindestens 60 mm.":"Die Karten 57 und 59 würden passen. Auch zweimal 58 geht.";
}

exercise({decoration:false,steps:[
  {title:"Welche Karten kommen ans Ende?",tag:"Ordnen",
    question:"Auf dem Plakat ist wenig Platz. Wir wollen die beiden Enden und die Mitte der Reihe zeigen. Ordne die Längen von klein nach groß. Wähle zum Tauschen jeweils zwei Karten.",
    widget:workedPicture(arrangeLeaves,{paint:ordered,alt:readOrder(measurements),duration:4.37,
      explain:"Die acht Blätter werden länger. 60 und 68 erreichen die Grenze von 60 Millimetern."}),
    fields:[number("count","Wie viele sind mindestens 60 mm lang?",2,{keypad:"numeric",wrong:"Bei „mindestens 60“ zählt auch eine Länge von genau 60 mm."})],
    validate:checkOrder,
    hint:"Lege die kleinste Zahl nach links. Suche dann unter den übrigen die kleinste. Wiederhole das, bis alles stimmt.",
    solution:"Geordnet sind es 32, 44, 46, 50, 52, 56, 60 und 68 mm. Die kürzeste Länge ist das Minimum, die längste das Maximum. Ins Fach ab 60 mm kommen zwei Karten."},
  {title:"Eine Mitte ohne Blatt",tag:"Median",
    question:"Bei acht Messwerten gibt es zwei Plätze in der Mitte. Wähle beide Karten aus. Der Median liegt genau zwischen ihren Werten.",
    widget:workedPicture(pick,{paint:center,alt:full,duration:5.03,
      explain:"Je drei äußere Karten entfallen. Die Mitte von 50 und 52 liegt bei 51 mm."}),
    fields:[find("median","Median aller acht Längen",median,"Addiere die beiden gewählten Längen und halbiere ihre Summe.")],
    validate:checkInner,
    hint:"Gehe von beiden Enden einen Schritt nach innen. Wenn du das insgesamt dreimal tust, wo stehst du dann?",
    solution:"Je drei Plätze liegen vor und hinter dem Paar 50 und 52. Der Median ist (50 + 52) : 2 = 51 mm. Keines der acht Blätter muss genau diese Länge haben."},
  {title:"Die Mitte jeder Hälfte",tag:"Quartile",
    question:"Die 51 verrät noch wenig darüber, wie weit die Längen auseinanderliegen. Teile die geordnete Reihe in zwei Vierergruppen. Den Median der ersten nennen wir hier unteres Quartil, den der zweiten oberes Quartil.",
    widget:view(halves,"Vier kurze und vier lange Blätter. "+full,"Aus 44 und 46 entsteht das untere Quartil 45. Aus 56 und 60 entsteht das obere Quartil 58.",5.25),
    fields:[find("low","Unteres Quartil",q1,"Nimm von den ersten vier Karten nur die beiden mittleren."),
      find("high","Oberes Quartil",q3,"Suche die zwei mittleren Plätze innerhalb der letzten vier Karten.")],
    hint:"Jede Hälfte hat ihren eigenen Anfang und ihr eigenes Ende. Nimm in jeder Hälfte diese beiden äußeren Karten kurz weg.",
    solution:"Von 32, 44, 46, 50 bleiben innen 44 und 46. Ihre Mitte ist 45 mm. In der zweiten Hälfte liegen 56 und 60 innen. Ihre Mitte ist 58 mm. Wir verwenden diese Regel mit den Medianen beider Hälften."},
  {title:"Aus der Reihe wird ein Boxplot",tag:"Zeichnen",
    question:"Setze alle fünf Marken auf der Millimeterskala. Die Box reicht vom unteren Quartil Q₁ bis zum oberen Quartil Q₃. Der Strich M zeigt den Median. Die beiden Arme reichen hier bis zum kleinsten und zum größten Wert.",
    widget:workedPicture(instrument,{paint:geometry,alt:full,explain:"Die Box reicht von 45 bis 58. Der Median liegt bei 51. Die Arme enden bei 32 und 68 mm.",duration:6.42}),
    fields:[find("width","Wie breit ist die Box auf der Skala?",q3-q1,"Nutze nur den Abstand der beiden Quartile. Die Arme zählen nicht dazu.")],
    validate:build.validate,
    hint:"Die Werte in mm sind 32, 44, 46, 50, 52, 56, 60 und 68. Die drei Mitten liegen bei 45, 51 und 58. Du kannst ziehen oder jede Marke mit + und − versetzen.",
    solution:"Von links nach rechts stehen 32, 45, 51, 58 und 68 mm. Zwischen den Quartilen liegen 58 mm − 45 mm = 13 mm. Die ganze Spannweite ist mit 68 mm − 32 mm = 36 mm deutlich größer."},
  {title:"Ein zweiter Fund für dasselbe Bild",tag:"Gegenprobe",
    question:"Im ersten Fund waren zwei Blätter mindestens 60 mm lang. Ersetze die 56 und die 60 so, dass nur noch eines so lang ist. Alle fünf Marken müssen bleiben. Die acht Karten bleiben geordnet. Ganze Millimeter dürfen mehrfach vorkommen.",
    widget:view(changePair,"Blattlängen 32, 44, 46, 50, 52, zwei freie Plätze und 68 Millimeter. Das obere Quartil bleibt bei 58.",changed,4.87),
    fields:[member(false),member(true)],
    hint:"Die 68 zählt sicher. Deine beiden Karten müssen unter 60 bleiben. Wie kannst du zwei Zahlen wählen, deren Mitte 58 ist?",
    solution:"57 und 59 passen, ebenso 58 und 58. Beide Paare haben die Summe 116. Das obere Quartil bleibt 58 mm. Nur die 68 erreicht noch 60 mm. Die Tabelle mit einer Grenze bei 60 mm unterscheidet die Funde. Am Boxplot allein erkennst du diesen Unterschied nicht."},
  {title:"Passen immer genau vier hinein?",tag:"Prüfen",
    question:"Nun liegen acht Schulwegzeiten vor. Mia meint, von acht Werten lägen immer genau vier in der Box, wenn man beide Ränder mitzählt. Prüfe das an diesen Zeiten. Zähle jedes Kind einzeln.",
    widget:view(journey,"Schulwegzeiten in Minuten. "+times.summary.sorted.join(", ")+".",
      "Die Box reicht von 8 bis 12 Minuten. Zweimal 8 und dreimal 10 ergeben fünf Werte.",4.68),
    fields:[find("lower","Unteres Quartil",8,"Suche die Mitte von 6, 8, 8, 10.","min"),
      find("upper","Oberes Quartil",12,"Suche die Mitte von 10, 10, 14, 18.","min"),
      number("inside","Anzahl der Zeiten in der Box mit Rändern",5,{keypad:"numeric",wrong:"Zähle auch jede Zeit, die genau auf dem linken Rand liegt."}),
      choice("why","Was zeigt der Fall?",{half:"Mia hat recht. Gleiche Zeiten zählen zusammen nur einmal.",tie:"Eine Zeit am Rand kann zu mehreren Kindern gehören.",ends:"Die zwei Enden der Arme zählen zur Box."},"tie",
        {wrong:"Behalte bei gleichen Zeiten für jedes Kind eine eigene Karte."})],
    hint:"Die geordnete Reihe ist 6, 8, 8, 10, 10, 10, 14, 18. Suche in jeder Hälfte ihre Mitte und prüfe dann jede einzelne Karte.",
    solution:"Die Mitte der ersten vier ist 8, die der letzten vier ist (10 + 14) : 2 = 12. Von 8 bis 12 Minuten finden wir zweimal 8 und dreimal 10. Das sind fünf von acht. Ein einziges Gegenbeispiel reicht, um Mias „immer“ zu widerlegen."}
],ending:"Bewahre zu deinem Plakat auch die Messkarten auf. Dann kannst du Fragen beantworten, die sich erst später ergeben."});
