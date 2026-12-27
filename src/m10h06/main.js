import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { lawTable } from "../../shared/math/tasks/law-table.js";
import { scaleBars,barAxes,column } from "../../shared/math/view/bars.js";
import { label } from "../../shared/math/view/draw.js";

const {read,editor}=lawTable({
  values:[0,1,2],keys:["A","B"],caption:"Anteile für jede Sorte von 0 bis 1",
  visual:get=>({paper:"linen",alt:"Je Sorte erscheint bei gültiger Verteilung eine Säule pro Fruchtzahl. Beide Bilder verwenden dieselbe Skala von 0 bis 1.",
    paint({ctx,p,model}){
      for(const [j,key] of ["A","B"].entries()){
        const law=get(key,model.values);
        const x=72+j*374;
        const s=scaleBars({x,y:83,w:293,h:245,max:1,count:3,step:.25});
        const ink=j?p.mark:p.other;
        barAxes(ctx,p,s,{size:21});
        label(ctx,"Sorte "+key,x+146,34,{size:28,color:ink});
        if(law)law.atoms.forEach(({x:v,p:pr},i)=>column(ctx,p,s,i,pr.number(),{ink,name:String(v)}));
        else label(ctx,"Summe 1 gesucht",x+146,175,{size:23,color:p.ink});
      }
    }}),
  accept({A,B}){
    if(!A.mean.equals(1)||!B.mean.equals(1))return "Der Mittelwert von "+(!A.mean.equals(1)?"A":"B")+" weicht von 1 ab. Gleichen sich die äußeren Gewichte aus?";
    if(A.variance.equals(B.variance))return "Beide Varianzen sind gleich. Verschiebe in einer Reihe Gewicht von der Mitte zu beiden Rändern.";
    return null;
  }
});
function variance(key){
  return number("v"+key,"Varianz von "+key,null,{check(text,values){
    const law=read(key,values);
    if(!law||!law.mean.equals(1))return "Prüfe zuerst die Zeile für "+key+".";
    return polynomial(text)[0].equals(law.variance)||"Gewichte die quadrierten Abstände von 1. Was trägt die Mitte zur Varianz bei?";
  }});
}
exercise({decoration:false,lead:"Zwei Sorten A und B tragen jeweils 0, 1 oder 2 Früchte. In beiden Modellen soll eine Pflanze im Mittel genau eine Frucht tragen.",
  steps:[{tag:"Eigene Verteilungen",title:"Gleiche Mitte, andere Streuung",
    question:"Erfinde zwei passende Verteilungen mit verschiedener Varianz. Nutze Brüche oder Dezimalzahlen. Auch Wahrscheinlichkeit 0 ist erlaubt. Berechne die Varianzen exakt.",
    ...editor,fields:[variance("A"),variance("B"),
      choice("more","Welche Sorte streut stärker?",{A:"Sorte A",B:"Sorte B"},null,{check(key,v){
        const a=read("A",v),b=read("B",v);
        if(!a||!b)return "Vervollständige zuerst die Tabelle.";
        const difference=a.variance.sub(b.variance).n;
        return (key==="A"?difference>0n:difference<0n)||"Die größere Varianz bedeutet auch die größere Standardabweichung.";
      }})],
    hint:"Bei μ = 1 tragen die beiden äußeren Werte die Abstände −1 und +1. Wähle außen jeweils denselben Anteil t. Was bleibt für die Mitte übrig? Ändere t für die zweite Sorte.",
    solution:"Jede passende Zeile hat die Form (t, 1 − 2t, t) mit 0 ≤ t ≤ 1/2. Denn aus b + 2c = 1 und a + b + c = 1 folgt a = c. Die Varianz ist t · 1 + (1 − 2t) · 0 + t · 1 = 2t. Zum Beispiel liefern (1/4, 1/2, 1/4) und (1/2, 0, 1/2) die Varianzen 1/2 und 1. Mehr Gewicht außen bedeutet hier größere Streuung."}]
});
