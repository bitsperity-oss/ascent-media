import { exercise } from "../../shared/math/tasks/exercise.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { unfold } from "../../shared/math/scenes/unfold.js";
import { working } from "../../shared/math/scenes/working.js";
import { decimal } from "../../shared/math/view/plot.js";
import { line,box,dot,group,label } from "../../shared/math/view/draw.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { frac } from "../../shared/math/view/notation.js";

const table=forestTable(),ink="#16392f",cream="#fff4c9";
function mark(kind,fixed){
  const mirror=kind==="Gegenzahl";
  const target=mirror?-fixed:Math.abs(fixed);
  const name=decimal(fixed/4);
  return {widget:afterAnswer(pointer,{min:-8,max:8,start:0,left:60,right:700,
    label:kind,describe:q=>"Meine Marke · "+decimal(q/4),duration:2.4,
    alt:"Zahlengerade von minus zwei bis zwei mit Viertelschritten. Fester Ring bei "+name+".",
    paint({ctx,m,model}){
      table(ctx);
      const x=model.at,y=219;
      box(ctx,19,32,722,339,ink,12);
      label(ctx,kind==="Gegenzahl"?"Ring bei "+name:"Markiere |"+name+"|",380,76,{size:35,color:cream});
      line(ctx,[[42,y],[718,y]],cream,4);
      for(let i=-8;i<=8;i++){
        const d=i%4?i%2?7:13:19;
        line(ctx,[[x(i),y-d],[x(i),y+d]],cream,i%4?2:4);
        if(i%4===0)label(ctx,decimal(i/4),x(i),y+53,{size:32,color:cream});
      }
      line(ctx,[[x(0),117],[x(0),y-23]],"#fac35b",3,[6,6]);
      dot(ctx,x(fixed),y,17,ink,cream,4);
      dot(ctx,x(model.pos),y,12,"#eb733f",cream,3.8);
      const u=m.range(0,1.55);
      if(u>0){
        for(const v of [fixed,model.pos]){
          const a=x(v*u);
          line(ctx,[[x(0),162],[a,162]],"#ffc560",7);
          line(ctx,[[a,162],[a,196]],"#ffc560",2.4);
        }
        group(ctx,{opacity:m.range(1.55,2)},()=>{
          label(ctx,"Abstand zur Null · "+decimal(Math.abs(fixed)/4),380,329,{size:32,color:cream});
        });
      }
    }}),validate:v=>v.position===target?null:mirror?
      "Setze die rote Marke auf die andere Seite der Null. Zähle dieselbe Zahl von Viertelschritten.":
      "Der Betrag steht hier rechts von null. Miss den Abstand des Rings zur Null in Viertelschritten."};
}
const close=unfold({alt:"Vergrößerter Abschnitt von minus 1,3 bis minus 1,1. Ein Schritt entspricht einem Hundertstel.",
  explain:"Minus 1,25 liegt fünf Hundertstel weiter links als minus 1,20.",body:210,
  start:[frac("−5",4)," ? ","−1,2"],finish:["−1,25","<","−1,20"],
  draw({ctx,p,progress}){
    const x=i=>84+29.6*i,y=105;
    line(ctx,[[x(0),y],[x(20),y]],p.ink,3.2);
    for(let i=0;i<=20;i++){
      const d=i%5?7:15;
      line(ctx,[[x(i),y-d],[x(i),y+d]],p.ink,2.4);
      if(i%10===0)label(ctx,decimal((-130+i)/100),x(i),y+53,{size:31,color:p.ink});
    }
    group(ctx,{opacity:progress},()=>{
      for(const i of [5,10]){
        dot(ctx,x(i),y,10,p.mark,p.ink,2);
        label(ctx,i===5?"−1,25":"−1,20",x(i),y-47,{size:31,color:p.mark});
      }
    });
  }});
exercise({decoration:false,steps:[
  {title:"Spiegelpunkt",tag:"Gegenzahl",
    question:"Der weiße Ring steht bei −1,5. Die Gegenzahl liegt auf der anderen Seite der Null im gleichen Abstand. Setze die rote Marke dorthin. Ein kleiner Schritt entspricht 1/4. Welchen Abstand hat der Ring zur Null?",
    ...mark("Gegenzahl",-6),
    fields:[number("distance","Abstand zur Null","1,5",{wrong:"Ein Abstand ist nie negativ. Zähle, wie viele Viertelschritte zwischen Ring und Null liegen."})],
    hint:"Vom Ring bis zur Null sind es sechs Viertelschritte. Gehe von der Null aus noch einmal sechs Viertelschritte nach rechts.",
    solution:"Die Gegenzahl von −1,5 ist +1,5. Beide haben den Abstand 1,5 zur Null. Diesen Abstand nennt man Betrag. Die Striche in |−1,5| = 1,5 bedeuten „Betrag von“."},
  {title:"Betrag oder Gegenzahl?",tag:"Betrag",
    question:"Diesmal steht der Ring bei +3/4. Setze die rote Marke auf den Betrag dieser Zahl. Wo auf der Zahlengeraden liegt dagegen die Gegenzahl? Trage sie unten ein.",
    ...mark("Betrag",3),
    fields:[number("opposite","Gegenzahl von +3/4","-3/4",{wrong:"Die Gegenzahl hat denselben Betrag, aber hier das andere Vorzeichen."})],
    hint:"Eine positive Zahl gibt ihren Abstand zur Null schon selbst an. Du darfst den Ring mit der Marke überdecken.",
    solution:"|+3/4| = 3/4 = 0,75. Die Marke liegt genau im Ring. Die Gegenzahl ist −3/4. Nur die Gegenzahl liegt hier links von null."},
  {title:"Kleiner und trotzdem weiter weg",tag:"Ordnen",
    question:"Vergleiche A = −5/4 und B = −1,2. Welche Zahl ist kleiner? Welche hat den größeren Betrag? Bestimme auch den Abstand zwischen beiden.",
    widget:reveal(close),fields:[
      choice("smaller","Kleinere Zahl",{a:"A",b:"B"},"a",{wrong:"Links auf der Zahlengeraden stehen die kleineren Zahlen."}),
      choice("bigger","Größerer Betrag",{a:"A",b:"B"},"a",{wrong:"Betrachte nur die Entfernungen zur Null."}),
      number("gap","Abstand von A zu B","0,05",{wrong:"Lies in Hundertsteln ab. Der Abstand beschreibt keine Richtung."})],
    hint:"Schreibe −5/4 als Dezimalzahl und ergänze bei −1,2 eine Null rechts. Wo ist die Null auf diesem Ausschnitt zu suchen?",
    solution:"−5/4 = −1,25. Das liegt weiter links als −1,20, ist also kleiner. Zugleich ist 1,25 größer als 1,20. Der Unterschied beträgt fünf Hundertstel."},
  {title:"Wie viele Orte bleiben?",tag:"Null",
    question:"Welcher Wert ist seine eigene Gegenzahl? Wie viele verschiedene Punkte auf der Zahlengeraden haben den Betrag null?",
    widget:reveal(working([
      [["| ? |","=",0],"Abstand null"],
      [["−0","=",0],"Gegenzahl"]
    ],{height:247,alt:"Eine unbekannte Zahl hat den Betrag null.",explain:"Nur der Nullpunkt liegt auf sich selbst."})),
    fields:[number("origin","Eigene Gegenzahl",0,{wrong:"Welche Zahl bleibt beim Spiegeln an der Null am selben Platz?"}),
      choice("pair","Verschiedene Punkte",{zero:"Keiner",one:"Einer",two:"Zwei"},"one",{wrong:"Sind plus null und minus null verschiedene Stellen?"})],
    hint:"Spiegle den Ursprung an sich selbst.",
    solution:"Nur die Null ist ihre eigene Gegenzahl. Die Schreibweisen 0, +0 und −0 bezeichnen denselben Punkt. |0| = 0."}
],ending:"Die Lage sagt dir, welche Zahl größer ist. Der Betrag sagt dir, wie weit eine Zahl von null entfernt ist. Gegenzahlen haben denselben Betrag."});
