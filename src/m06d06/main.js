import { exercise } from "../../shared/math/tasks/exercise.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { measureCups } from "../../shared/math/models/cup-measure.js";
import { measuringShelf } from "../../shared/math/scenes/measuring-shelf.js";
import { strip } from "../../shared/math/view/amount.js";
import { label,line,box } from "../../shared/math/view/draw.js";
import { unfold } from "../../shared/math/scenes/unfold.js";
import { frac } from "../../shared/math/view/notation.js";

const q=measureCups([3,4],[2,5]),rack=measuringShelf(q);
const first=unfold({
  alt:"Zwei von fünf gleichen Teilen eines Liters sind gefärbt. Der ganze Streifen entspricht einem Liter.",
  explain:"Ein halber Becher ist ein Fünftelliter. Fünf solcher Hälften ergeben einen Liter.",
  start:[frac(2,5),"·","?","=","1"],finish:[frac(2,5),"·",frac(5,2),"=","1"],
  body:204,draw({ctx,p,progress,done}){
    label(ctx,"ein Liter",380,39,{size:35});
    strip(ctx,p,{x:80,unit:600,y:80,parts:5,amount:.4+.6*progress,height:57,paint:"#dc8f33"});
    label(ctx,done?"5 halbe Becher":"1 Becher",done?380:200,175,{size:31});
  }});
const second=unfold({
  alt:"Oben fünfzehn gleich breite Abschnitte für den Vorrat, darunter acht für einen Becher. Beide starten links bei null.",
  explain:"Beide Zeilen werden mit fünf Halben gestreckt. Die senkrechte Marke trennt oben weiterhin acht Abschnitte von den übrigen sieben.",
  start:[frac(3,4),":",frac(2,5),"=","?"],finish:[frac(15,8),":",1,"=",frac(15,8)],
  body:247,develop:3.2,draw({ctx,p,progress,done}){
    const w=15*(1+progress*(q.inverse.number()-1)),x=143;
    for(const [y,n,text,paint] of [[48,q.total,"Vorrat","#eda746"],[150,q.steps,"Becher","#68a58d"]]){
      label(ctx,text,70,y+27,{size:31});
      strip(ctx,p,{x,y,unit:n*w,parts:n,amount:1,height:54,paint});
    }
    const cut=x+q.steps*w;
    line(ctx,[[cut,25],[cut,224]],p.ink,3.8,[7,5]);
    box(ctx,500,151,216,54,"#fff8df",7,p.ink);
    label(ctx,done?"1 Becher":"2/5 Liter",608,179,{size:31});
  }});

exercise({decoration:false,steps:[
  {title:"Wie oft bis zur Eins?",tag:"Maß",
    question:"Ein Becher fasst 2/5 Liter. Wie viele Becherfüllungen entsprechen genau einem Liter? Auch ein Teil einer Füllung zählt. Gib einen vollständig gekürzten Bruch an.",
    widget:reveal(first),fields:[writtenFraction("turn","Faktor von 2/5 bis 1",5,2,{simplest:true,
      wrong:"Ein Becher umfasst zwei Fünftel. Wie viele halbe Becher füllen fünf Fünftel?"})],
    hint:"Mit welchem Faktor kommst du von zwei gleich großen Stücken zu fünf solchen Stücken?",
    solution:"Ein halber Becher fasst 1/5 Liter. Fünf halbe Becher fassen einen Liter. Der Faktor 5/2 heißt Kehrwert von 2/5. Das Produkt ist 10/10 = 1."},
  {title:"Acht von fünfzehn",tag:"Wechsel",
    question:"Der Vorrat beträgt 3/4 Liter. Ein Becher fasst 2/5 Liter. Multipliziere beide Zahlen mit 5/2. Was liest du jetzt ab? Warum bleibt die Anzahl der Becherfüllungen gleich?",
    widget:reveal(second),fields:[
      number("part","Neue Maßzahl des Bechers",1,{wrong:"Multipliziere den Bruch mit seinem Kehrwert."}),
      number("all","Neue Maßzahl des Vorrats",q.fills.toString(),{wrong:"Multipliziere auch die drei Viertel mit fünf Halben."}),
      choice("why","Was ändert sich an der Zeichnung?",{
        left:"Nur der obere Streifen wächst, der Becher bleibt unten gleich lang.",
        both:"Alle Abschnitte werden gleich stark gestreckt. Acht von fünfzehn reichen weiterhin für einen Becher.",
        equal:"Beide Streifen werden um die gleiche Länge verlängert."},"both",{wrong:"Behalte die Anzahl der Abschnitte und die Länge eines einzelnen Abschnitts in beiden Zeilen im Blick."})],
    hint:"Oben stehen 15 Zwanzigstel, unten 8. Stell dir vor, du vergrößerst die ganze Zeichnung auf einem Kopierer.",
    solution:"2/5 · 5/2 = 1 und 3/4 · 5/2 = 15/8. Vorher nannten wir die Mengen in Litern, jetzt in Becherfüllungen. Der erste Becher fasst in beiden Bildern acht der fünfzehn Stücke."},
  {title:"Leer ist nicht dasselbe wie Größe null",tag:"Grenze",
    question:"Ein leerer Becher kann 2/5 Liter fassen. Lässt sich dagegen eine Portion der Größe 0 Liter als Maß für 3/4 Liter benutzen? Was müsste eine passende Anzahl leisten?",
    widget:reveal({duration:3.5,alt:"Ein leerer Becher neben drei Vierteln Liter Saft. Er fasst zwei Fünftel Liter.",
      explain:"Eine Portion von null Litern verändert den Vorrat nie. Der leere Becher rechts hat aber ein positives Fassungsvermögen.",
      paint({ctx,model,m}){
        rack(ctx,{header:"Fassungsvermögen 2/5 l",caption:model.show?"jede Anzahl · 0 l = 0 l":"3/4 l im Krug",fine:model.show?m.range(0,1.3):0,tags:["leer"]});
      }}),
    fields:[choice("zero","Welche Begründung stimmt?",{
      empty:"Ja. Jeder leere Becher hat Größe null.",
      none:"Nein. Egal wie viele Nullportionen ich nehme, sie ergeben nie 3/4 Liter.",
      many:"Ja. Mit einer genügend großen Anzahl erreiche ich irgendwann 3/4 Liter."},"none",{wrong:"Setze bei der Probe irgendeine Zahl für die Anzahl ein und multipliziere mit null."})],
    hint:"Kann eine Zahl mal null drei Viertel ergeben?",
    solution:"Kein Produkt mit null ergibt eine positive Menge. Auch für 0 : 0 gibt es kein eindeutiges Ergebnis. Jede Zahl mal null wäre null. Durch null teilen ist deshalb ausgeschlossen."},
  proof({title:"Warum gerade der zweite Bruch?",tag:"Beweis",
    question:"Begründe für jede positive Bechergröße, warum der Vorrat mal dem Kehrwert der Bechergröße die gesuchte Anzahl der Füllungen ergibt. Ordne die passenden Karten oder schreibe selbst.",
    cards:{
      identity:{text:"Auf der linken Seite wird die Bechergröße mal ihrem Kehrwert zu 1.",needs:["same"]},
      only:{text:"Ich darf nur die Bechergröße verändern. Die Anzahl bleibt dann gleich.",error:"Wenn du nur die Bechergröße halbierst, passen doppelt so viele Portionen in denselben Vorrat."},
      begin:{text:"Für diese Anzahl gilt die Probe. Anzahl mal Bechergröße ist gleich Vorrat.",needs:["known"]},
      known:{text:"Der Vorrat und die positive Bechergröße sind gegeben. Ich suche die Anzahl der Becherfüllungen."},
      result:{text:"Links bleibt die Anzahl. Sie ist also gleich dem Vorrat mal dem Kehrwert der Bechergröße.",needs:["identity"]},
      same:{text:"Ich multipliziere beide Seiten dieser Gleichung mit dem Kehrwert der Bechergröße.",needs:["begin"]}},
    hint:"Benutze die Probe der Division. Welcher Faktor soll zu 1 werden, damit die Anzahl allein steht?",
    criteria:["Ich habe die Probe mit Anzahl, Bechergröße und Vorrat aufgeschrieben.",
      "Ich habe auf beiden Seiten mit demselben Kehrwert multipliziert. Die Bechergröße ist positiv.",
      "Ich habe erklärt, warum das Produkt mit dem Kehrwert 1 ergibt und die Anzahl allein übrig bleibt."],
    solution:"Anzahl · Bechergröße = Vorrat. Multipliziere beide Seiten mit dem Kehrwert der Bechergröße. Für positive ganze Zahlen a und b gilt a/b · b/a = (a · b)/(b · a) = 1. Also steht links Anzahl · 1 und rechts Vorrat · Kehrwert. Genau deshalb dreht man den Bruch um, durch den man teilt."})
],ending:"Die Kehrwertregel beruht auf der Probe der Division. Der Teiler soll beim Multiplizieren zu 1 werden. Dafür muss er von null verschieden sein."});
