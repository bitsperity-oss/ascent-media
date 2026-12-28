import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { columns } from "../../shared/math/tasks/columns.js";
import { tank } from "../../shared/math/view/tank.js";
import { label } from "../../shared/math/view/draw.js";

const xs=[2,4,8];
const fill=columns({xs,ys:[6,12,24],headings:["Zeit in min","Menge in l","Menge : Zeit"],unit:"l",
  name:n=>"Nach "+n+" min",title:"Gleicher Strom",
  alt:"Zeitreihe in Minuten. Trage für 2, 4 und 8 Minuten die Menge in Litern ein.",
  explain:"Teile jede Menge durch die zugehörige Zeit. Stimmen die Raten mit den drei Litern pro Minute überein?",
  wrong:n=>"Zeichne "+n+" Kästchen für Minuten. In jedes gehören drei Liter.",
  probe:(v,n)=>v.div(n),compare:"Liefert jede Spalte 3 l/min?"});
const wait=columns({xs,ys:[12,6,3],headings:["Rate in l/min","Zeit in min","Rate · Zeit"],unit:"min",
  name:n=>"Bei "+n+" l/min",title:"Gleiches Volumen",paper:"tide",
  alt:"Drei getrennte Versuche mit 2, 4 und 8 Litern pro Minute. Hier fehlen die Füllzeiten.",
  explain:"Die unterste Zeile zeigt die mit deinen Zeiten gefüllte Menge. Vergleiche sie mit dem Ziel von 24 Litern.",
  wrong:n=>"Wie oft passen "+n+" Liter in 24 Liter?",
  probe:(v,n)=>v.mul(n),compare:"Sind in jedem Becken 24 Liter?"});

exercise({decoration:false,lead:"Hinter den gleichen Zahlen stecken verschiedene Größen. Lies vor dem Rechnen die Einheiten.",
 steps:[
  {title:"Wie viel fließt zu?",tag:"Menge",question:"Ein Bach speist ein leeres Becken gleichmäßig mit 3 l/min. Trage die Wassermengen ein.",
    widget:fill.widget,fields:[...fill.fields,
      choice("rule","Was bleibt gleich?",{p:"Zeit · Menge",q:"Menge : Zeit",d:"Menge − Zeit als Zahlenwerte"},"q",
        {wrong:"Wie gewinnst du aus einer Litermenge und einer Zeit die Rate in l/min zurück?"})],
    hint:"Zweimal so lange füllen bringt doppelt so viel Wasser.",
    solution:"6, 12 und 24 l. Aus 6 : 2, 12 : 4 und 24 : 8 ergibt sich immer dieselbe Rate von 3 l/min. Die Menge ist direkt proportional zur Zeit."},
  {title:"Wie lange dauert es?",tag:"Zeit",question:"Nun soll das Becken jedes Mal 24 l fassen. Es ist anfangs leer. Jeder Versuch hat eine andere, für sich konstante Rate.",
    widget:wait.widget,fields:[...wait.fields,
      choice("rule","Was bleibt gleich?",{q:"Zeit : Rate",p:"Rate · Zeit",r:"Rate : Zeit"},"p",
        {wrong:"Welche Rechnung lässt die Minuten verschwinden, sodass nur Liter übrig bleiben?"})],
    hint:"Mehr Wasser pro Minute verkürzt die Wartezeit. Teile den Beckeninhalt durch die Rate.",
    solution:"12, 6 und 3 min. 2 · 12 = 4 · 6 = 8 · 3 = 24. Rate mal Zeit ergibt immer 24 l. Die Zeit ist zur Rate umgekehrt proportional."},
  {title:"Eine Spalte rückwärts",tag:"Rate",question:"Für 24 l bleiben nur fünf Minuten. Bestimme die nötige konstante Rate. Gib auch an, welche Menge bei dieser Rate in zehn Minuten zufließt, wenn der Behälter groß genug ist.",
    paper:"clay",alt:"Ein leeres Gefäß mit Zielmenge 24 Liter und einer Zeit von fünf Minuten.",
    paint({ctx,p,model}){
      tank(ctx,p,{x:373,y:351,w:420,count:1,rate:4.8,capacity:24,time:model.done?5:0,open:false,markers:[0,12,24],show:false});
      label(ctx,"5 min",569,89,{size:35,color:p.mark});
    },
    fields:[number("q","Benötigte Rate","24/5",{unit:"l/min",wrong:"Teile 24 Liter durch fünf Minuten."}),
      number("v","In zehn Minuten",48,{unit:"l",wrong:"In diesem Teil ist die Rate fest. Zehn Minuten sind doppelt so lang wie fünf."})],
    hint:"Hier wechselt die feste Größe mitten in der Aufgabe. Erst sind es 24 Liter, dann die gefundene Rate.",
    solution:"24 l : 5 min = 4,8 l/min. In der doppelten Zeit kommen bei gleichbleibender Rate 48 l zusammen."}
 ]});
