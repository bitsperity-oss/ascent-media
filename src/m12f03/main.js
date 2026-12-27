import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { primitiveTerm,endpointValue } from "../../shared/math/tasks/primitive-term.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { integralLine,integral,evaluateAt } from "../../shared/math/view/integral.js";
import { notation,pow } from "../../shared/math/view/notation.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";
import { plane } from "../../shared/math/models/plane.js";
import { curve,shade } from "../../shared/math/view/plot.js";

const pi=Math.PI;
const rates=[Math.sin,Math.cos,Math.exp];
const names=["sin x","cos x",pow("e","x")],terms=["−cos x","sin x",pow("e","x")];
function traces(ctx,p,show){
  for(const [i,f] of rates.entries()){
    const y=30+i*126,g=plane([0,pi],i===2?[0,24]:[-1.2,1.2],[160,y,291,84]);
    const ink=[p.other,p.mark,p.ink][i];
    notation(ctx,p,names[i],78,y+42,{size:31,width:132,ink});
    line(ctx,[g.point(0,0),g.point(pi,0)],p.ink,1.6);
    group(ctx,{opacity:.19},()=>shade(ctx,g,f,0,pi,ink));
    curve(ctx,g,f,ink,{width:4.7});
    for(const t of [0,pi])dot(ctx,...g.point(t,f(t)),5.2,p.glow,p.ink,2);
    notation(ctx,p,"→",501,y+42,{size:36});
    const k=show(i);
    group(ctx,{opacity:1-k},()=>notation(ctx,p,"?",623,y+42,{size:35}));
    group(ctx,{opacity:k},()=>notation(ctx,p,terms[i],623,y+42,{size:34,ink}));
  }
}
const A=["−cos x + sin x +",pow("e","x")];
exercise({decoration:false,lead:"Integriere sin x + cos x + eˣ von 0 bis π. Alle Winkel sind im Bogenmaß. Du kannst sin(x), cos(x), e^x, exp(x) und pi schreiben. Verwende Klammern um längere Argumente.",
  steps:[{tag:"Rückwärts",title:"Drei Spuren",
    question:"Gib zu jeder Ausgangsfunktion eine Stammfunktion an. Eine additive Konstante ist erlaubt. Die Skizzen zeigen jede Kurve von 0 bis π in eigener Höhenskala.",
    widget:reveal({paper:"meadow",duration:3.3,alt:"Sinus über der Achse, Kosinus wechselt das Vorzeichen, die Exponentialkurve wächst durchgehend.",
      explain:"Die Ableitungen von −cos x, sin x und eˣ liefern genau die drei gesuchten Funktionen.",
      paint({ctx,p,m,model}){traces(ctx,p,i=>model.show?m.range(i,i+.85):0);}}),
    fields:[primitiveTerm("s","Stammfunktion von sin x","-cos x",{wrong:"Beim Ableiten von cos x entsteht −sin x. Wie hebst du das Minus auf?"}),
      primitiveTerm("c","Stammfunktion von cos x","sin x",{wrong:"Die gesuchte Kurve steigt bei null mit Steigung eins. Prüfe den Sinus."}),
      primitiveTerm("e","Stammfunktion von eˣ","exp(x)",{wrong:"Welche Funktion ist gleich ihrer eigenen Ableitung und hat bei null den Wert eins?"})],
    hint:"Leite jeden Vorschlag zurück ab. Der Sinus entsteht aus dem negativen Kosinus. Die Exponentialfunktion braucht keinen Vorfaktor.",
    solution:"Mögliche Antworten sind −cos x, sin x und eˣ. Jede davon darf um eine feste Zahl verschoben sein. Für die folgenden Rechnungen verwenden wir genau diese drei Vertreter."},
  {tag:"Einsetzen",title:"Was steht an den Grenzen?",
    question:"Nimm jetzt F(x) = −cos x + sin x + eˣ. Gib beide Werte exakt an. Welcher einzelne Summand der Ausgangsfunktion hat trotz seiner beiden Bögen die Bilanz null?",
    widget:reveal({paper:"linen",duration:3.2,alt:"Die Summe aus negativem Kosinus, Sinus und e hoch x soll bei 0 und π ausgewertet werden.",
      explain:"Bei null ergeben −1 und +1 zusammen null. Bei π liefert der negative Kosinus +1.",
      paint({ctx,p,model,m}){
        integralLine(ctx,p,[evaluateAt(0,"π",A,p.mark)],380,86,{size:39,height:144});
        for(const [i,row] of [[0,["−1 + 0 + 1"]],[1,["−(−1) + 0 +",pow("e","π")]]]){
          const y=210+i*105;
          notation(ctx,p,i?"F(π) =":"F(0) =",156,y,{size:36});
          const k=model.show?m.range(i*1.3,i*1.3+1):0;
          group(ctx,{opacity:1-k},()=>label(ctx,"?",440,y,{size:32,color:p.other}));
          group(ctx,{opacity:k},()=>notation(ctx,p,row,451,y,{size:38,width:400,ink:p.other}));
        }
      }}),
    fields:[number("lower","F(0)",0,{wrong:"cos(0) = 1 und exp(0) = 1. Vor dem Kosinus steht ein Minus."}),
      endpointValue("upper","F(π)","1+e^π",{wrong:"sin(π) = 0 und cos(π) = −1. Das Minus vor dem Kosinus kehrt das Vorzeichen um."}),
      choice("zero","Integral gleich null",{sin:"sin x",cos:"cos x",exp:"eˣ"},"cos",
        {wrong:"Vergleiche bei jeder der drei Stammfunktionen die Werte bei 0 und π. Bei welcher sind sie gleich?"})],
    hint:"Schreibe die drei Werte nebeneinander. Vergiss e⁰ = 1 nicht. Die beiden Hälften des Kosinusbogens tragen entgegengesetzte Vorzeichen.",
    solution:"F(0) = −1 + 0 + 1 = 0. Bei π gilt F(π) = −(−1) + 0 + e^π = 1 + e^π. Allein der Kosinus liefert als Integral sin(π) − sin(0) = 0."},
  {tag:"Bilanz",title:"Ein zweiter Rechenweg",
    question:"Werte das Integral exakt aus. Berechne zur unabhängigen Kontrolle den Beitrag des Sinus und den von eˣ jeweils getrennt. Schreibe π oder pi, keine gerundeten Zahlen.",
    ...sealed({paper:"tide",alt:"Integral der Summe von 0 bis π. Drei Einzelbeiträge ergeben die Gesamtbilanz.",
      explain:"Die Beiträge 2, 0 und e hoch π minus 1 ergeben zusammen e hoch π plus 1.",
      paint({ctx,p,model,m}){
        integralLine(ctx,p,[integral(0,"π",["(sin x + cos x +",pow("e","x"),")"])],380,94,{size:37,height:152});
        if(!model.open){notation(ctx,p,"F(π) − F(0)",380,266);return;}
        group(ctx,{opacity:m.range(0,1.2)},()=>notation(ctx,p,["2 + 0 + (",pow("e","π"),"− 1 )"],380,230,{size:38}));
        group(ctx,{opacity:m.range(1.25,2.4)},()=>notation(ctx,p,["=",pow("e","π"),"+ 1"],380,328,{size:43,ink:p.mark}));
      }}),
    fields:[number("sine","Beitrag von sin x",2,{wrong:"Die Stammfunktion −cos x hat bei π den Wert 1, bei null den Wert −1. Subtrahiere den gesamten unteren Wert."}),
      endpointValue("growth","Beitrag von eˣ","e^pi-1",{wrong:"Ziehe den Wert der Exponentialfunktion bei null ab."}),
      endpointValue("sum","Gesamtintegral","e^pi+1",{wrong:"Rechne F(π) − F(0) mit der ganzen Summe oder addiere alle drei Einzelbeiträge."})],
    hint:"Der Sinus trägt positiv bei. Der Kosinus hebt sich selbst auf. Beim Exponentialteil fehlt zwischen Anfang und Ende genau eine Einheit gegenüber e hoch π.",
    solution:"Der Sinus liefert 1 − (−1) = 2, der Kosinus 0 und die Exponentialfunktion e^π − 1. Somit ist das Integral 2 + 0 + e^π − 1 = e^π + 1. Das stimmt mit F(π) − F(0) überein."}
  ]});
