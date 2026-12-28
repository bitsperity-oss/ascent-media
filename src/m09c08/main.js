import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { group,line } from "../../shared/math/view/draw.js";
import { notation,pow,frac,root,parens,tint } from "../../shared/math/view/notation.js";
import { chain } from "../../shared/math/view/sequence.js";

const odd=reveal({paper:"tide",duration:3.4,alt:"27 mit dem Exponenten minus zwei Drittel.",
  explain:({done})=>done?"Von 27 über 3 und 9 zum Kehrwert 1/9.":"Drei kleine Schritte führen zum Ziel: Wurzel, Quadrat, Kehrwert.",
  paint({ctx,p,m,model}){
    const power=pow(27,["−",frac(2,3)]);
    if(!model.show){notation(ctx,p,power,380,205,{size:92});return;}
    const values=model.done?["27","3","9","1/9"]:["27","?","?","?"];
    const powers=[27,pow(27,frac(1,3)),pow(27,frac(2,3)),power];
    chain(ctx,p,values,{x:80,end:680,y:166,r:38,active:3,link:i=>["","Wurzel","Quadrat","Kehrwert"][i],
      show:i=>m.stagger(i,.6,.1,.8),caption:()=>""});
    for(const [i,t] of powers.entries())notation(ctx,p,t,80+200*i,290,{size:38,width:150,ink:i===3?p.mark:p.ink});
  }});
shortTest({decoration:false,lead:"Ein Bruch im Exponenten beschreibt ganze und gebrochene Schritte auf einmal.",
 steps:[{tag:"Kurztest",title:"Was bedeutet das Minus?",question:"Berechne zuerst die positive vierte Wurzel, dann die positive Potenz und schließlich den gesuchten Wert. Schreibe Brüche mit /.",
  widget:reveal({paper:"clay",duration:4.5,alt:"16 mit dem Exponenten minus drei Viertel.",
    explain:"16 hoch minus drei Viertel ist der Kehrwert der dritten Potenz der positiven vierten Wurzel aus 16.",
    paint({ctx,p,m,model}){
      const neg=pow(16,[tint("−",p.mark),frac(3,4)]);
      const k=m.range(0,1.3);
      notation(ctx,p,neg,380-211*k,198,{size:96-33*k,width:286});
      if(!model.show)return;
      line(ctx,[[313,69],[313,332]],p.grid,2);
      group(ctx,{opacity:m.range(1.35,2.4)},()=>{
        notation(ctx,p,[pow(16,frac(3,4)),"=",pow(parens(root(16,4)),3)],530,95,{size:48,width:355});
      });
      group(ctx,{opacity:m.range(2.4,4)},()=>{
        const positive=pow(parens(root(16,4)),3);
        notation(ctx,p,["=",frac(1,tint(positive,p.mark))],537,263,{size:58,height:162});
      });
    }}),
  fields:[number("r","Positive vierte Wurzel aus 16",2,{wrong:"Teste deinen Wert mit vier gleichen Faktoren. Sie müssen zusammen 16 ergeben."}),
    number("p","16^(3/4)",8,{wrong:"Der Nenner 4 bestimmt die Wurzel. Erhebe das Ergebnis in die dritte Potenz."}),
    choice("op","Wie verwendest du den Wert von 16^(3/4)?",{minus:"Ich wechsle sein Vorzeichen.",inverse:"Ich bilde seinen Kehrwert.",third:"Ich teile ihn durch drei."},"inverse",{wrong:"Addierst du einen Exponenten und sein Negatives, erhältst du null. Wie groß muss dann das Produkt der Potenzwerte sein?"}),
    number("answer","16^(−3/4)","1/8",{wrong:"Das Ergebnis ist positiv und kleiner als eins. Multipliziert mit 16^(3/4) soll es eins ergeben."})],
  hint:"Der Bruch bestimmt zuerst die Teilung und dann die Anzahl der Schritte. Beim Rückweg wird aus der Multiplikation eine Division.",
  solution:"Die vierte Wurzel ist 2, denn 2⁴ = 16. 16^(3/4) = 2³ = 8. Also ist 16^(−3/4) = 1/8. Die Probe 8 · 1/8 = 1 passt zum Exponenten null."}]}, {title:"Jetzt eine ungerade Wurzel",widget:odd,
  question:"Berechne 27^(−2/3). Welcher Wert entsteht beim Ziehen der positiven Kubikwurzel? Gib auch die Potenz vor und nach dem Bilden des Kehrwerts an.",
  fields:[number("root","Kubikwurzel aus 27",3,{wrong:"Welche Zahl ergibt mit sich selbst dreimal als Faktor 27?"}),
    number("positive","27^(2/3)",9,{wrong:"Der Nenner drei liefert die Wurzel. Quadriere diese für den Zähler zwei."}),
    number("negative","27^(−2/3)","1/9",{wrong:"Deine beiden letzten Antworten müssen multipliziert eins ergeben."})],
  hint:"Zerlege den Rechenweg in Kubikwurzel, Quadrat und Kehrwert.",
  solution:"Die Kubikwurzel ist 3. Quadrieren ergibt 9. Der Kehrwert ist 1/9. Die Probe 9 · 1/9 = 1 passt zum Exponenten null."});
