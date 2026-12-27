import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { primitiveTerm,endpointValue } from "../../shared/math/tasks/primitive-term.js";
import { elementaryTerm } from "../../shared/math/tasks/elementary.js";
import { rounded } from "../../shared/math/tasks/rounded.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { axisChange } from "../../shared/math/models/axis-change.js";
import { axisChangeView } from "../../shared/math/view/axis-change.js";
import { group,dot,line,label,arrow } from "../../shared/math/view/draw.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { frac,notation,pow } from "../../shared/math/view/notation.js";

const change=axisChange(4,1),map=axisChangeView(change,Math.cos);
const {from,to}=change.interval(0,1);
const ratio=change.coefficient.mul(2);
const total=1+(Math.sin(5)-Math.sin(1))/2;
exercise({decoration:false,lead:"Gesucht ist das Integral von 3x² + 2 cos(4x + 1) von 0 bis 1. Alle Winkel sind im Bogenmaß. Schreibe Potenzen mit ^ und setze Argumente in Klammern.",
  steps:[{tag:"Wechsel",title:"Zwei verschiedene Faktoren",
    question:"Nimm für den Wellenanteil u = 4x + 1. Gib beide neuen Grenzen an. Welche Zahl k steht vor dem Integral von cos u, wenn du den äußeren Faktor 2 mitnimmst?",
    widget:reveal({paper:"tide",duration:4,alt:"2 mal das Integral von cos(4x + 1) zwischen 0 und 1. Gesucht sind k und die Grenzen zum Kosinus in u.",
      explain:"Die Breite vervierfacht sich. Beide Bilder zeigen den Kosinus ohne den äußeren Faktor 2.",
      paint({ctx,p,model,m}){
        if(!model.show){
          integralLine(ctx,p,["2 ·",integral(0,1,"cos(4x + 1)")],380,103,{size:41,height:163});
          integralLine(ctx,p,["= k ·",integral("a","b","cos u","u",p.other)],380,289,{size:41,height:166});return;
        }
        map(ctx,p,{progress:m.range(.1,2),at:m.range(1.7,4),caption:"Beide Kurven ohne die äußere 2"});
      }}),
    fields:[number("lower","Neue untere Grenze a",String(from),{wrong:"Setze x = 0 in 4x + 1 ein."}),
      number("upper","Neue obere Grenze b",String(to),{wrong:"Setze x = 1 in 4x + 1 ein."}),
      number("k","Faktor k",String(ratio),{wrong:"Die 2 multipliziert die Höhe. Die neue Breite ist viermal so groß. Welcher Faktor gleicht die Dehnung aus?"})],
    hint:"Die neue Breite ist Δu = 4Δx. Ersetze jede alte Breite Δx durch Δu/4.",
    solution:"x = 0 wird zu u = 1 und x = 1 zu u = 5. Aus dx = du/4 und dem festen Faktor 2 wird 2/4 = 1/2. Der Wellenbeitrag ist 1/2 mal das Integral von cos u von 1 bis 5."},
  {tag:"Stammfunktion",title:"Die innere Ableitung zurückholen",
    question:"Gib eine Stammfunktion F des gesamten Ausgangsterms in x an, mit oder ohne Konstante. Schreibe für die Rückprobe die Ableitung des Wellenanteils von F separat hin. Was passiert beim Ableiten mit der inneren 4?",
    widget:reveal({paper:"linen",duration:3.3,alt:"Ein kubischer Term und ein Sinusterm bilden die Stammfunktion.",
      explain:"Die Potenz liefert 3x². Durch die Kettenregel entstehen beim Sinus die Faktoren ein Halb und vier.",
      paint({ctx,p,model,m}){
        notation(ctx,p,["F′(x) = 3",pow("x",2),"+ 2 cos(4x + 1)"],380,73,{size:37});
        if(!model.show){notation(ctx,p,"F(x) = ?",380,263,{size:48,ink:p.mark});return;}
        group(ctx,{opacity:m.range(0,1.3)},()=>notation(ctx,p,["F(x) =",pow("x",3),"+",frac(1,2),"sin(4x + 1) + C"],380,197,{size:37,ink:p.mark}));
        group(ctx,{opacity:m.range(1.4,2.8)},()=>notation(ctx,p,[frac(1,2),"· 4 cos(4x + 1) = 2 cos(4x + 1)"],380,322,{size:32,ink:p.other}));
      }}),
    fields:[primitiveTerm("whole","F(x)","x^3+sin(4x+1)/2",{wrong:"Integriere auch 3x². Für den Kosinus brauchst du den Sinus mit dem zuvor berechneten Ausgleichsfaktor."}),
      elementaryTerm("wave","Ableitung nur des Wellenanteils","2cos(4x+1)",{wrong:"Leite die halbe Sinuswelle ab. Die innere Steigung kommt als Faktor dazu."}),
      choice("rule","Erklärung",{divide:"Beim Ableiten teile ich erneut durch 4.",keep:"Die 4 verändert nur das Argument.",times:"Die Kettenregel liefert den Faktor 4, der mit 1/2 die ursprüngliche 2 ergibt."},"times",
        {wrong:"Der Wechsel von x zu 4x + 1 erfolgt viermal so schnell. Was sagt die Kettenregel über die beiden lokalen Faktoren?"})],
    hint:"Als Probe muss die Ableitung beider Summanden zusammen wieder den ursprünglichen Integranden ergeben.",
    solution:"F(x) = x³ + sin(4x + 1)/2 + C. Die Potenzregel ergibt 3x². Die Kettenregel liefert für den zweiten Summanden (1/2) · 4 cos(4x + 1) = 2 cos(4x + 1). Die Ableitung von C ist null."},
  {tag:"Grenzen",title:"Fast aufgehoben",
    question:"Setze die ursprünglichen Grenzen in F ein. Gib zuerst den exakten Wert an. Bestimme dann den Näherungswert auf vier Nachkommastellen. Nutze bei Bedarf das Rechenfeld.",
    widget:calculation(reveal({paper:"meadow",duration:3.7,alt:"Die Klammer x³ plus ein Halb mal Sinus von vier x plus eins wird von 0 bis 1 ausgewertet.",
      explain:"Ein Pfeil läuft zur Eins. Der Beitrag der Welle führt fast ganz zurück zum Ausgangspunkt.",
      paint({ctx,p,model,m}){
        integralLine(ctx,p,[evaluateAt(0,1,[pow("x",3),"+",frac(1,2),"sin(4x + 1)"])],380,95,{size:40,height:162});
        const x=v=>93+537*v;
        line(ctx,[[63,298],[691,298]],p.ink,2);
        for(let i=0;i<=10;i++)line(ctx,[[x(i/10),291],[x(i/10),305]],p.ink,1.6);
        for(const v of [0,1])label(ctx,String(v),x(v),329,{size:25,color:p.ink});
        if(!model.show)return;
        const u=m.range(0,1.4),v=m.range(1.5,3.3);
        arrow(ctx,[x(0),220],[x(u),220],p.other,6,16);
        arrow(ctx,[x(1),259],[x(1-(1-total)*v),259],p.mark,6,16);
        if(v===1){
          line(ctx,[[x(total),259],[x(total),298]],p.mark,2.2,[4,4]);
          dot(ctx,x(total),298,7,p.glow,p.ink,2);
        }
      }}),{mode:"rad",example:"sin(5)"}),
    fields:[endpointValue("exact","Exakter Integralwert","1+(sin(5)-sin(1))/2",{placeholder:"Term mit sin(…)",
      wrong:"Bei x = 0 verschwindet die Potenz, aber nicht der Sinus. Ziehe den ganzen unteren Wert ab."}),
      rounded("near","Näherung","0,0998",{wrong:"Stelle das Bogenmaß ein und runde erst das Endergebnis auf vier Nachkommastellen."})],
    hint:"Bei x = 1 ergibt sich 1 + sin(5)/2. Bei x = 0 steht sin(1)/2. Der zweite Beitrag zum Integral ist negativ.",
    solution:"Die Potenz trägt 1 bei. Der Wellenanteil liefert (sin(5) − sin(1))/2 ≈ −0,90019763. Die Summe ist exakt 1 + (sin(5) − sin(1))/2 ≈ 0,0998. Eine frei gewählte additive Konstante hebt sich beim Subtrahieren weg."}
  ]});
