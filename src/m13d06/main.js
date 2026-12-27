import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { exchange } from "../../shared/math/models/exchange.js";
import { lightPassage } from "../../shared/math/models/light-passage.js";
import { meadowPair } from "../../shared/math/scenes/meadow-pair.js";
import { transitionBoard } from "../../shared/math/view/transition.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label } from "../../shared/math/view/draw.js";

const meadow=meadowPair(953);
function balance(p,q,total){
  const law=exchange(p/100,q/100),fixed=law.stationary(total),step=law.step(fixed);
  const a=String(fixed[0]),b=String(fixed[1]),moved=String(step.flow[0][1]),run=lightPassage(step);
  return {widget:reveal({paper:"night",duration:4.2,
    alt:"Aus A wechseln "+p+" Prozent, aus B "+q+" Prozent. Zusammen sind es "+total+" Einheiten.",
    explain:"Je "+moved+" Einheiten wechseln in beide Richtungen. In A bleiben insgesamt "+a+" und in B "+b+".",
    paint({ctx,p,m,model}){
      if(!model.show){
        transitionBoard(ctx,p,law.M,{y:184});
        label(ctx,"A + B = "+total,380,342,{size:35,color:p.mark,face:"Fraunces"});
        return;
      }
      meadow(ctx,p,run,{progress:m.range(.25,3.8),t:m.t,motion:!m.reduced,
        display:[moved,moved],title:"Je "+moved+" wechseln"});
    }}),a:number("a","Bestand in A",a,{wrong:"Multipliziere deinen Bestand in A mit dem ausgehenden Anteil. Liefert der Rest in B denselben Rückfluss?"}),
    b:number("b","Bestand in B",b,{wrong:"Die Bestände addieren sich zum Gesamtwert. Der kleinere Prozentsatz braucht beim selben Fluss die größere Ausgangsmenge."}),
    flow:number("flow","Wechselmenge je Richtung",moved,{wrong:"Betrachte eine einzelne Richtung. Die Differenz beider Flüsse ist null. Wie groß ist jeder einzelne?"})};
}
const first=balance(20,10,300),second=balance(25,15,320);
shortTest({decoration:false,lead:"Von A wechseln in jeder Nacht 20 % nach B, von B wechseln 10 % nach A. Insgesamt gibt es 300 Lichteinheiten.",
  steps:[{title:"Zwei gleich große Ströme",widget:first.widget,
    question:"Welche Verteilung bleibt bei exakten Anteilen unverändert? Gib auch die Wechselmenge in einer Richtung an. Was ändert sich, wenn jedes Licht unabhängig per Zufall wechselt?",
    fields:[first.a,first.b,first.flow,choice("random","Bei zufälligen Einzelwechseln",{
      equal:"Bei dieser Aufteilung müssen auch zufällig genau gleich viele in beide Richtungen gehen.",
      expected:"Die erwarteten Bestände bleiben gleich. Tatsächlich können in einer Nacht verschieden viele hin und zurück wechseln.",
      none:"Ein unveränderter Erwartungswert schließt jeden einzelnen Wechsel aus."},"expected",
      {wrong:"Ein Wechselanteil gilt im Zufallsmodell als Wahrscheinlichkeit für jedes einzelne Licht. Garantiert er eine genaue Anzahl?"})],
    hint:"Setze beide Ströme gleich. Es gilt 0,2 A = 0,1 B. Nutze anschließend die Gesamtsumme.",
    solution:"Aus 0,2 A = 0,1 B folgt B = 2A. Also ist 3A = 300. Mit 100 in A und 200 in B wechseln genau 20 je Richtung. Im Zufallsmodell sind diese 20 Erwartungswerte. Eine einzelne Nacht darf davon abweichen."}]},
  {title:"Eine andere Nacht",widget:second.widget,
    question:"Insgesamt 320 Einheiten. Aus A wechseln 25 % nach B und aus B 15 % nach A. Berechne die unveränderte Aufteilung bei exakten Anteilen. Wie groß ist die Wechselmenge je Richtung? Wie viele Einheiten wechseln insgesamt?",
    fields:[second.a,second.b,second.flow,number("both","Wechsel insgesamt",60,
      {wrong:"Für die gesamte Bewegung addierst du beide Ströme. Ihre Differenz beschreibt nur den Nettozuwachs."})],
    hint:"Die Gleichung 25 A = 15 B kürzt sich zu 5 A = 3 B. Schreibe A und B als Vielfache einer gemeinsamen Teilmenge.",
    solution:"A und B stehen im Verhältnis 3 zu 5. Acht Teile ergeben 320, ein Teil ist 40. Von 120 gehen 30 nach B, von 200 gehen 30 nach A. Insgesamt wechseln 60. Der Nettowechsel beträgt null."});
