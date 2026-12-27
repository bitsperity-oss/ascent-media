import { bridge } from "../../shared/math/tasks/bridge.js";
import { number } from "../../shared/math/tasks/answer.js";
import { line,box,label,group } from "../../shared/math/view/draw.js";
import { pebble } from "../../shared/math/material/stone.js";

function equal(a,b,c,first){
  const n=a+b,other=n-c;
  return ({ctx,p,m,model})=>{
    const f=m.range(.1,1.2),dx=620/n,x=i=>70+dx*(i+.5);
    const hidden=first?0:c;
    for(let i=0;i<n;i++){
      const target=x(i);
      if(f) group(ctx,{opacity:f},()=>line(ctx,[[target,111],[target,268]],p.other,1.8,[4,6]));
      const initial=(i<a?-17:17);
      pebble(ctx,i<a?3:6,target+initial*(1-f),115+Math.sin(31*i)*11*(1-f),dx*.45);
      if(i>=hidden&&i<hidden+other) {
        group(ctx,{opacity:m.stagger(i-hidden,.11,1.35,.4)},()=>{
          if(model.done)pebble(ctx,9,target,269,dx*.45);
          else box(ctx,target-dx*.4,249,dx*.8,40,null,9,p.mark);
        });
      }else pebble(ctx,1,target,269,dx*.45);
    }
    const letters={color:p.ink,size:38,face:"Fraunces"};
    label(ctx,a+" + "+b,380,46,letters);
    line(ctx,[[48,191],[712,191]],p.grid,2);
    box(ctx,342,159,76,62,p.paper,30);
    label(ctx,"=",380,188,{...letters,size:50});
    const hole=model.done?other:"□";
    label(ctx,first?hole+" + "+c:c+" + "+hole,380,351,letters);
    if(!model.show) label(ctx,"?",x(hidden+(other-1)/2),269,{...letters,size:57,color:p.mark});
  };
}
const missing=(n,sum)=>number("missing","Zahl im Kästchen",n,{wrong:s=>Number(s)===sum?
  "Das ist der Wert der ganzen Seite. Rechts steckt schon ein Teil davon. Wie viel fehlt bis zur Summe?":
  "Setze deine Zahl ins Kästchen ein. Vergleiche dann die beiden Summen."});
bridge({lead:"Ein Kiesel steht für eins. Die beiden Reihen sollen gleich viele Kiesel enthalten.",
  first:{title:"Eine Lücke vor dem Plus",question:"8 + 4 = □ + 5. Welche Zahl muss anstelle des Kästchens stehen?",
    fields:[missing(7,12)],paint:equal(8,4,5,true),paper:"meadow",
    alt:"Obere Reihe mit acht und vier Kieseln. Unten eine verdeckte Gruppe und fünf Kiesel.",
    explain:"Ordne jedem oberen Stein einen Platz unten zu. Fünf Plätze sind schon belegt. Es bleiben sieben freie Plätze.",
    hint:"Finde zuerst den Wert links. Ziehe dann die fünf bereits vorhandenen Kiesel ab.",
    solution:"8 + 4 = 12. Rechts muss ebenfalls 12 stehen, also fehlen 12 − 5 = 7 Kiesel. Mit der Probe 7 + 5 = 12 stimmen beide Seiten überein."},
  retry:{title:"Die Lücke wandert",question:"9 + 6 = 7 + □. Ergänze die Zahl. Gib außerdem an, welchen Wert beide Seiten haben.",
    fields:[missing(8,15),number("both","Wert jeder Seite",15,{wrong:"Addiere alles auf einer Seite. Die beiden Seiten zusammen wären das Doppelte."})],
    paint:equal(9,6,7,false),paper:"tide",alt:"Oben neun und sechs Kiesel. Unten sieben und eine verdeckte Menge.",
    explain:"Acht der fünfzehn Plätze unten sind noch frei.",
    hint:"Rechne 9 + 6. Prüfe, wie viel den sieben zur gleichen Summe fehlt.",
    solution:"9 + 6 = 15 und 7 + 8 = 15. Die 8 gehört in die Lücke, die 15 ist der gemeinsame Wert."},
  ending:"Das Gleichheitszeichen verbindet zwei gleichwertige Ausdrücke. Du kannst sie deshalb vertauschen. Auch 7 + 8 = 9 + 6 stimmt."});
