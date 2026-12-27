import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { notation,parens,root,frac } from "../../shared/math/view/notation.js";
import { group,label,line,box,dot } from "../../shared/math/view/draw.js";
import { plane } from "../../shared/math/models/plane.js";
import { radical } from "../../shared/math/view/radical.js";
import { slopeLine } from "../../shared/math/view/rates.js";

import { chart } from "../../shared/math/view/chart.js";

const r=root("4 + h"),d=[r,"− 2"],sum=[r,"+ 2"];
exercise({decoration:false,
  lead:"Gesucht ist die Steigung von f(x) = √x bei x = 4. Für den zweiten Punkt gilt 4 + h ≥ 0 und h ≠ 0. Die Sekante hat Steigung (√(4 + h) − 2)/h.",
  steps:[{tag:"Gegenfaktor",title:"Wie kommt h in den Zähler?",question:"Wähle einen Faktor, der die Wurzeldifferenz in eine Differenz von Quadraten verwandelt. Welcher vereinfachte Term in h steht danach oben?",
    widget:reveal({paper:"linen",duration:4,
      alt:"Differenz der Seitenlängen Wurzel aus 4 plus h und 2, geteilt durch h.",
      explain:"Bei h = 2 hat das größere Quadrat Fläche 6, das kleinere Fläche 4. Ihre Differenz ist 2. Die Seitenlängendifferenz mal der Summe ist die Flächendifferenz.",
      paint({ctx,p,m,model}){
        if(!model.show){
          notation(ctx,p,[frac(d,"h"),"·",frac("?","?")],380,193,{size:60});return;
        }
        const u=90,s=u*Math.sqrt(6),x=54,y=314;
        box(ctx,x,y-s,s,s,p.glow,0,p.mark);
        box(ctx,x,y-2*u,2*u,2*u,p.soft,0,p.ink);
        label(ctx,"4",x+u,y-u,{size:41,color:p.ink});
        line(ctx,[[x+2*u,y-2*u],[x+s,y-2*u]],p.mark,2.4,[4,4]);
        label(ctx,"Bild für h = 2",169,365,{size:25,color:p.ink});
        for(const [i,t] of [[parens(d),parens(sum)],["= 4 + h − 4"],["= h"]].entries()){
          group(ctx,{opacity:i?m.stagger(i-1,1.3,.7,.9):1},()=>notation(ctx,p,t,518,92+100*i,{size:38,width:406,ink:i===2?p.mark:p.ink}));
        }
      }}),
    fields:[
      choice("factor","Erweitern mit",{minus:"√(4 + h) − 2",double:"√(4 + h) + 2",four:"√(4 + h) + 4"},"double",{wrong:"In (u − v)(u + v) müssen u und v in beiden Faktoren gleich sein. Nur das Vorzeichen wechselt."}),
      term("result","Neuer Zähler in h","h","h",{wrong:"Quadriere beide Seitenlängen getrennt. Das Quadrat von 2 ist 4."})],
    hint:"Deute die Wurzeln als Seitenlängen. Die Differenz ihrer Quadrate ist der Flächenunterschied.",
    solution:"Der Gegenfaktor ist √(4 + h) + 2. Das Produkt im Zähler ist (4 + h) − 4 = h. Auch bei negativem h gilt die Identität. Dann ist die gerichtete Flächendifferenz negativ."},
    proof({tag:"Beweis",title:"Erst kürzen, dann zum Grenzwert",question:"Begründe die Steigung ausschließlich aus dem Differenzenquotienten. Zeige auch, weshalb √(4 + h) gegen 2 geht, ohne schon eine Ableitungsregel zu verwenden.",
      cards:{
        divide:{text:"Nur für h ≠ 0 kürzt sich der Bruch zu 1/(√(4 + h) + 2).",needs:["expand"]},
        trap:{text:"Bei h = 0 sind Zähler und Nenner gleich. Daher ist der ursprüngliche Quotient 1.",error:"0/0 ist nicht definiert. Nutze das Kürzen nur an Nachbarstellen."},
        start:{text:"Für h ≥ −4 und h ≠ 0 ist D(h) = (√(4 + h) − 2)/h."},
        bound:{text:"Die Identität liefert |√(4 + h) − 2| = |h|/(√(4 + h) + 2) ≤ |h|/2. Also strebt die Wurzel gegen 2.",needs:["expand"]},
        end:{text:"Der neue Nenner geht gegen 4 ≠ 0. Somit geht D(h) beidseitig gegen 1/4. Das ist f′(4).",needs:["bound","divide"]},
        plus:{text:"√(4 + h) + 2 ist mindestens 2. Erweitern mit diesem Ausdruck ist zulässig.",needs:["start"]},
        wrong:{text:"Die Wurzel verteilt sich auf 4 + h. Oben bleibt √h.",error:"Schon bei h = 5 ist √9 = 3 und nicht 2 + √5. Das Wurzelgesetz für Produkte gilt nicht für Summen."},
        expand:{text:"Die Differenz der Quadrate ergibt oben h und unten steht h(√(4 + h) + 2).",needs:["plus"]}
      },
      hint:"Die Summe der Seitenlängen ist mindestens 2. Daraus folgen sowohl das erlaubte Erweitern als auch eine Schranke für die Differenz.",
      solution:"Für h ≥ −4, h ≠ 0 ist der Gegenfaktor mindestens 2. Das Produkt liefert oben h, also D(h) = 1/(√(4 + h) + 2). Aus |√(4 + h) − 2| ≤ |h|/2 folgt die Annäherung an 2. Der Nenner geht von beiden Seiten gegen 4. Sein Kehrwert geht gegen 1/4. Damit ist f′(4) = 1/4.",
      criteria:["Ich sichere Definitionsbereich und h ≠ 0.","Ich begründe das Erweitern und führe die Differenz der Quadrate aus.","Ich kürze nur für h ≠ 0 und zeige die Annäherung der Wurzel.","Ich nutze den von null verschiedenen Nennergrenzwert für beide Seiten."]}),
    {tag:"Reichweite",title:"Wie weit trägt das Argument?",question:"Übertrage den Weg auf die Stelle 9. Gib die Steigung dort an und erkläre, was am Rand x = 0 anders ist.",
      paper:"tide",alt:"Graph der Wurzel von 0 bis 10 mit Tangente am Punkt (4 | 2).",
      paint({ctx,p,model}){
        const g=plane([0,10],[0,4],[54,59,641,267]);
        chart(ctx,p,g,{yTitle:"f(x) = √x",xTitle:"x",dy:1,dx:1});
        radical(ctx,p,g,0);
        for(const x of model.done?[4,9]:[4]){
          slopeLine(ctx,p,g,[x,Math.sqrt(x)],1/(2*Math.sqrt(x)),{dash:[9,5],ink:x===4?p.mark:p.ink});
          dot(ctx,...g.point(x,Math.sqrt(x)),8,p.ink,p.paper,2.2);
        }
      },
      fields:[
        number("nine","Steigung bei x = 9","1/6",{wrong:"Im Nenner stehen jetzt √(9 + h) und √9. Beide nähern sich 3."}),
        choice("edge","Was gilt bei x = 0?",{zero:"Der Quotient wird null, weil √h gegen null geht.",one:"Die Steigung ist 1, weil die Wurzel bei 1 den Wert 1 hat.",infinite:"Nur h > 0 ist möglich. Der Quotient 1/√h wächst unbegrenzt."},"infinite",{wrong:"Bilde für h > 0 den Quotienten √h/h. Kürze mit √h und betrachte den Nenner."})],
      hint:"Verwende an jeder positiven Stelle a die Summe √(a + h) + √a. Was ist ihr Grenzwert?",
      solution:"Für a > 0 liefert dasselbe Argument 1/(2√a), bei 9 also 1/6. Bei 0 existiert nur die Annäherung von rechts. Der Quotient wird dabei beliebig groß, es gibt keine endliche Ableitung. Die Kurve hat dort eine senkrechte Randtangente."}
  ]
});
