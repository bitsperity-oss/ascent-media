import { bridge } from "../../shared/math/tasks/bridge.js";
import { number } from "../../shared/math/tasks/answer.js";
import { label,group,line } from "../../shared/math/view/draw.js";
import { blocks } from "../../shared/math/view/layers.js";

function build(a,b,c,cell){
  return ({ctx,p,m,model})=>{
    const row=m.range(0,.52),base=m.range(.6,1.14),stack=m.range(1.34,2.7);
    const i=model.show?1+Math.round((a-1)*row):a;
    const j=model.show?1+Math.round((b-1)*base):b;
    const k=model.show?1+Math.round((c-1)*stack):c;
    blocks(ctx,p,{x:91,y:334,cell,a:i,b:j,c:k,highlight:model.show?0:-1,labels:true,unit:" cm"});
    const text={size:32,face:"Fraunces",color:p.ink};
    label(ctx,"1 cm³",593,60,text);
    blocks(ctx,p,{x:558,y:151,cell:50,a:1,b:1,c:1,highlight:0});
    line(ctx,[[477,179],[708,179]],p.grid,2);
    if(!model.show) {
      label(ctx,"Wie viele",593,233,text);
      label(ctx,"kleine Würfel?",593,276,text);
      return;
    }
    group(ctx,{opacity:base},()=>label(ctx,a+" · "+b+" = "+(a*b),593,224,text));
    group(ctx,{opacity:stack},()=>{
      label(ctx,"× "+c+" Schichten",593,273,{...text,color:p.mark});
      label(ctx,a*b*c+" cm³",593,333,{...text,size:39});
    });
  };
}
const liters=number("litres","Inhalt in Litern",1,{unit:"l",
  wrong:"10 cm sind ein Dezimeter. Für das Volumen brauchst du den Faktor zehn in drei Richtungen. Ein Kubikdezimeter entspricht einem Liter."});
bridge({decoration:false,lead:"Ein kleiner Würfel misst in jeder Richtung einen Zentimeter.",
  first:{title:"Zehn mal zehn mal zehn",question:"Ein Würfel mit 10 cm Kantenlänge umfasst 1 000 cm³. Wie viele Liter fasst ein Gefäß mit genau diesem Innenraum?",
    fields:[liters],paint:build(10,10,10,22),paper:"tide",
    alt:"Würfel mit zehn Zentimetern Kantenlänge, zerlegt in Zentimeterwürfel. Daneben ein vergrößerter Einzelwürfel.",
    explain:"Zehn kleine Würfel ergeben eine Kante, zehn solcher Reihen eine Schicht, zehn Schichten einen Kubikdezimeter.",
    hint:"Drücke jede Kantenlänge in Dezimetern aus. Ein Würfel mit 1 dm Kantenlänge fasst genau 1 l.",
    solution:"10 cm · 10 cm · 10 cm = 1 000 cm³. Dieselbe Rechnung mit Dezimetern ergibt 1 dm³. Diese Raumeinheit heißt auch Liter. Ein einzelner Kubikzentimeter entspricht einem Milliliter."},
  retry:{title:"Ein flaches Becken",question:"Die Innenmaße sind 20 cm Länge, 10 cm Breite und 5 cm Höhe. Wie viel umfasst eine 1 cm hohe Schicht? Wie viel fasst das ganze Becken?",
    fields:[number("layer","Volumen einer Schicht",200,{unit:"cm³",wrong:"Multipliziere Länge und Breite mit der Schichthöhe von 1 cm."}),liters],
    paint:build(20,10,5,14.4),paper:"meadow",alt:"Ein Quader, innen 20 cm lang, 10 cm breit und 5 cm hoch. Ein Einzelwürfel ist vergrößert dargestellt.",
    explain:"Die Grundschicht enthält 20 Reihen mit je 10 Würfeln. Es folgen vier weitere Schichten.",
    hint:"Fünf Schichten haben Platz. Multipliziere das Volumen einer Schicht mit fünf und rechne erst danach in Liter um.",
    solution:"20 · 10 · 1 = 200. Jede Schicht umfasst 200 cm³. Alle fünf Schichten ergeben 1 000 cm³ = 1 l."},
  ending:"Das doppelt so lange Becken ist nur halb so hoch. Das Verdoppeln und Halbieren heben sich beim Multiplizieren auf."});
