import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { scale,baseline,swarm } from "../../shared/math/view/boxplot.js";
import { line,label,dot } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { group } from "../../shared/math/view/draw.js";
import { polynomial } from "../../shared/math/core/expression.js";
const s=scale(0,10,{left:129,right:705});
const read=v=>[v.left??4,4,v.right??4];
const graph=handles({paper:"linen",axes:"x",
  controls:[{key:"left",label:"Kleinster Wert",min:0,max:4,start:4},{key:"right",label:"Größter Wert",min:4,max:10,start:4}],
  alt:"Obere Reihe 4, 4, 4. In der unteren Reihe bleibt der mittlere Wert bei 4.",
  describe:v=>"Untere Reihe "+read(v).join(", ")+".",
  points:v=>[0,2].map(i=>({at:[s.x(read(v)[i]),i||read(v)[0]!==4?279:238],pick:x=>({[i?"right":"left"]:s.value(x)})})),
  paint({ctx,p,model}){
    baseline(ctx,p,s,326,{grid:293});
    line(ctx,[[24,172],[714,172]],p.ink+"85",2,[5,6]);
    const values=read(model.positions);
    label(ctx,"A",57,109,{color:p.other,size:36});
    label(ctx,"B",57,256,{color:p.mark,size:36});
    line(ctx,[[s.x(4),36],[s.x(4),314]],p.ink,2.4,[4,6]);
    swarm(ctx,p,s,[4,4,4],146,{r:17,gap:6});
    const y=[values[0]===4?238:279,values[0]===4&&values[2]===4?197:values[2]===4?238:279,279];
    for(const [i,n] of values.entries())dot(ctx,s.x(n),y[i],17,i===1?p.mark:p.glow,p.mark,3);
  }});
const pair=reveal({paper:"meadow",alt:"Auf einer gemeinsamen Skala liegen die Punkte von C bei 1, 4 und 7, darunter die von D bei 2, 4 und 8.",
  explain:({done})=>done?"Beide Reihen haben Median 4 und Spannweite 6. Das Mittel von D liegt mit 14/3 etwas weiter rechts.":"Beide mittleren Punkte liegen auf derselben Linie. Vergleiche nun die äußeren.",
  paint({ctx,p,m,model}){
    const u=model.show?m.range(0,1.2):0,v=model.done?m.range(1.2,2.2):0;
    baseline(ctx,p,s,326,{grid:293});
    line(ctx,[[24,172],[714,172]],p.ink+"85",2,[5,6]);
    group(ctx,{opacity:u},()=>line(ctx,[[s.x(4),36],[s.x(4),314]],p.ink,2.6,[4,6]));
    for(const [name,values,y,ink,mean] of [["C",[1,4,7],104,p.other,4],["D",[2,4,8],246,p.mark,14/3]]){
      label(ctx,name,57,y,{color:ink,size:36});
      swarm(ctx,p,s,values,y,{r:17,ink});
      group(ctx,{opacity:v},()=>{
        const x=s.x(mean);
        line(ctx,[[x-13,y+49],[x,y+27],[x+13,y+49],[x-13,y+49]],ink,3.4);
        label(ctx,name==="C"?"Mittel 4":"Mittel 14/3",x+24,y+42,{size:25,color:ink,align:"left"});
      });
    }
  }});
shortTest({decoration:false,lead:"Zwei Wiesen haben dieselbe mittlere Blütenzahl im Sinne des Medians. Sie ist jeweils 4. Beweist das, dass die Verteilungen gleich sind?",
 steps:[{title:"Zeige den Unterschied",question:"Auf Wiese A stehen 4, 4 und 4 Blüten. Ziehe für B die beiden gelben Punkte auseinander. Der kleinste Wert soll unter 4 und der größte über 4 liegen. Berechne die Spannweite deiner Reihe B.",
   widget:graph,fields:[number("span","Spannweite auf B",0,{check:(raw,v)=>{
     const [a,,b]=read(v);
     return polynomial(raw)[0].equals(b-a)||"Ziehe deinen kleinsten vom größten Wert ab.";
   }}),choice("judge","Reicht ein gleicher Median für gleiche Verteilungen?",{
     same:"Ja. Die Mitte legt auch die äußeren Werte fest.",
     no:"Nein. Der mittlere Wert ist in beiden Reihen 4, die Spannweiten unterscheiden sich."},"no",
     {wrong:"Vergleiche die äußersten Punkte. Welchen Abstand haben sie auf A?"})],
   validate:v=>{const [a,,b]=read(v);if(a>=4||b<=4)return "Wähle für B einen Wert links und einen rechts der Vier. So bleibt der mittlere Wert erhalten.";},
   hint:"Halte die mittlere Beobachtung bei 4. Wie weit kannst du die beiden anderen auseinanderziehen?",
   solution:"Wiese A hat Spannweite 0. Bei deiner Reihe liegt ein Wert unter 4 und einer darüber. Ihre Spannweite ist also positiv. Als Beispiel liefern 1, 4, 7 den Median 4 und die Spannweite 7 − 1 = 6."}],
 ending:"Ein einziges Gegenbeispiel reicht, um die Behauptung zu widerlegen."}, {title:"Gleiche Mitte, gleiche Spannweite",widget:pair,
  question:"Auf Wiese C wurden 1, 4, 7 Blüten gezählt. Auf Wiese D sind es 2, 4, 8. Vergleiche Median und Spannweite. Kannst du die beiden Reihen trotzdem am arithmetischen Mittel unterscheiden?",
  fields:[number("median","Gemeinsamer Median",4,{wrong:"Lies den mittleren der jeweils drei geordneten Werte ab."}),
    number("range","Gemeinsame Spannweite",6,{wrong:"Rechne jeweils größter minus kleinster Wert."}),
    number("mean","Arithmetisches Mittel von D","14/3",{wrong:"Addiere 2, 4 und 8 und teile durch drei. Gib das Ergebnis als Bruch ein."}),
    choice("equal","Vergleich der Mittelwerte",{same:"Die Mittelwerte sind gleich.",higher:"D hat den größeren Mittelwert.",lower:"C hat den größeren Mittelwert."},"higher",{wrong:"Vergleiche bei gleicher Anzahl die Summen der Messwerte."})],
  hint:"C hat Summe 12, D hat Summe 14. Bei beiden Reihen gibt es drei Beobachtungen.",
  solution:"Der Median ist jeweils 4, die Spannweite 6. Die Mittelwerte unterscheiden sich dennoch. C hat 12/3 = 4, D hat 14/3. Auch zwei gleiche Kennzahlen legen eine Verteilung noch nicht fest."});
