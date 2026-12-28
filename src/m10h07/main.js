import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { measured } from "../../shared/math/tasks/measurement.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { turnedFruit } from "../../shared/math/material/turned-fruit.js";
import { box,dot,label,line,polygon } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const fruit=turnedFruit(),X=x=>114+133*x;
const distances=handles({
  paper:"meadow",axes:"x",alt:"Zahlenstrahl von 0 bis 4. Die beiden Endwerte haben je Wahrscheinlichkeit 1/2. Zwei getrennte Strecken beginnen bei 0 und 4.",
  describe:({left,right})=>"Abstände von links "+left+" und von rechts "+right+".",
  controls:[{key:"left",label:"Abstand von 0",min:0,max:4},{key:"right",label:"Abstand von 4",min:0,max:4}],
  points:({left,right})=>[{at:[X(left),251],pick:x=>({left:(x-114)/133})},
    {at:[X(4-right),337],pick:x=>({right:(646-x)/133})}],
  paint({ctx,p,model}){
    for(let i=0;i<4;i++)fruit(ctx,0,X(4)+(i-1.5)*43,54,23);
    label(ctx,"leer",X(0),47,{size:31,color:p.ink});
    for(const i of [0,4])label(ctx,"50 %",X(i),101,{size:28,color:p.ink});
    line(ctx,[[X(0),157],[X(4),157]],p.ink,3);
    for(let i=0;i<=4;i++){
      line(ctx,[[X(i),146],[X(i),167]],p.ink,3);
      label(ctx,i,X(i),193,{size:29,color:p.ink});
    }
    const {left,right}=model.positions;
    for(const [a,b,y,ink] of [[0,left,251,p.mark],[4,4-right,337,p.other]]){
      line(ctx,[[X(0),y],[X(4),y]],p.grid,3);
      line(ctx,[[X(b),y],[X(b),207]],ink,2,[4,6]);
      box(ctx,X(a)-5,y-17,10,34,ink,3);
      line(ctx,[[X(a),y],[X(b),y]],ink,9);
      dot(ctx,X(b),y,20,ink,p.paper,3);
      label(ctx,Math.abs(b-a),X(b),y,{size:23,color:p.paper});
    }
    if(model.done)label(ctx,"μ = 2",380,108,{size:33,color:p.ink});
  }
});
const beam=reveal({paper:"tide",duration:3,alt:"Zahlenstrahl von 0 bis 4. Bei 1 steht der Anteil 2/3, bei 4 der Anteil 1/3.",
  explain:({done})=>done?"Zwei Gewichte im Abstand 1 halten ein Gewicht im Abstand 2 im Gleichgewicht.":"Drei gleich schwere Gewichte. Zwei liegen bei 1, eines bei 4. Wo muss die Stütze hin?",
  paint({ctx,p,m,model}){
    const y=254;
    line(ctx,[[X(0)-30,y],[X(4)+30,y]],p.ink,7);
    for(let i=0;i<=4;i++){
      line(ctx,[[X(i),y],[X(i),y+16]],p.ink,3);
      if(!(model.done&&i===2))label(ctx,i,X(i),y+42,{size:29,color:p.ink});
    }
    if(model.show)for(const [i,[x,k]] of [[1,0],[1,1],[4,0]].entries()){
      const t=m.stagger(i,.5,.1,.9),top=y-54-54*k-90*(1-t);
      ctx.save();ctx.globalAlpha*=t;
      box(ctx,X(x)-37,top,74,50,x===1?p.mark:p.other,9);
      ctx.restore();
    }
    label(ctx,"2/3",X(1),model.show?108:206,{size:32,color:p.mark});
    label(ctx,"1/3",X(4),model.show?162:206,{size:32,color:p.other});
    if(model.done){
      polygon(ctx,[[X(2),y+5],[X(2)-32,y+66],[X(2)+32,y+66]],p.mark);
      label(ctx,"μ = 2",X(2),y+101,{size:33,color:p.ink});
    }
  }});
shortTest({decoration:false,lead:"Eine Pflanze trägt mit gleicher Wahrscheinlichkeit 0 oder 4 Früchte.",
  steps:[{title:"Zwei Wege zur Mitte",question:"Markiere auf beiden Strecken den Abstand vom jeweiligen Ertrag zur Mitte. Gib die Kennzahlen ein und deute die Mitte.",
    widget:distances,
    validate:({left,right})=>left===2&&right===2?null:"Beide Strecken sollen bei derselben Zahl enden. Bei gleichen Gewichten sind sie gleich lang.",
    fields:[number("mean","Erwartungswert",2,{wrong:"Gewichte die beiden Erträge mit je 1/2."}),
      number("variance","Varianz",4,{wrong:"Bilde den Mittelwert der quadrierten Abstände."}),
      number("sd","Standardabweichung",2,{wrong:"Ziehe die Wurzel der Varianz."}),
      choice("seen","Wie oft tritt μ bei einer einzelnen Pflanze ein?",{half:"Mit Wahrscheinlichkeit 1/2.",never:"Nie. Nur die beiden Randwerte haben positives Gewicht.",always:"Sicher, da beide Gewichte gleich sind."},"never",{wrong:"Welche möglichen Erträge sind angegeben?"})],
    hint:"Halbiere die Strecke von 0 bis 4. Überlege, ob die Mitte auch in der Liste der Erträge steht.",
    solution:"Der Erwartungswert ist 2. Die Abstände betragen beide 2. Varianz = ½ · 4 + ½ · 4 = 4 und σ = 2. P(X = 2) = 0. Bei sehr vielen unabhängigen Pflanzen kann die durchschnittliche Ernte trotzdem nahe 2 liegen."}]},
  {title:"Eine andere Sorte",widget:beam,question:"Eine Pflanze trägt mit Wahrscheinlichkeit 2/3 genau eine Frucht, sonst vier. Bestimme μ, Varianz und σ. Runde nur σ auf drei Nachkommastellen.",
    fields:[number("m","Erwartungswert",2,{wrong:"Eine Frucht ist jetzt doppelt so wahrscheinlich wie vier."}),
      number("v","Varianz",2,{wrong:"Gewichte die beiden quadrierten Abstände diesmal verschieden."}),
      measured("s","Standardabweichung",Math.sqrt(2),{tolerance:.0005,wrong:"Ziehe die Wurzel, etwa mit sqrt(...)."})],
    hint:"Stelle dir drei gleich schwere Gewichte vor. Zwei liegen bei 1, eines bei 4.",
    solution:"μ = (2 · 1 + 4)/3 = 2. Varianz = (2 · 1² + 2²)/3 = 2. Damit σ = √2 ≈ 1,414. Bei gleicher Mitte ist die Streuung kleiner geworden."});
