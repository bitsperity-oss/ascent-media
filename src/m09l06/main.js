import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { basin } from "../../shared/math/models/basin.js";
import { elevation,sectionView } from "../../shared/math/view/basin.js";
import { notation,pow,frac,parens } from "../../shared/math/view/notation.js";
import { group,label,line } from "../../shared/math/view/draw.js";

const v=elevation(basin("cone",5,11));
const jug=elevation(basin("cone",5,11));
const upward=reveal({paper:"meadow",duration:4,alt:"Ein leerer Kegel mit der Spitze nach unten. Er ist 45 cm hoch und fasst 27 l.",
  explain:({done})=>done?"Zwei Drittel der Höhe, also 30 cm.":"Acht Liter laufen ein. Welche Zahl ergibt hoch drei den Bruch 8/27?",
  paint({ctx,p,m,model}){
    const u=model.show?2/3*m.range(.1,2.6):0;
    const s=sectionView(ctx,p,jug,u);
    const x=jug.x+jug.w+42;
    line(ctx,[[x,jug.tip.Y],[x,jug.rim.Y]],p.ink,2.4);
    for(const y of [jug.tip.Y,jug.rim.Y])line(ctx,[[x-8,y],[x+8,y]],p.ink,2.4);
    label(ctx,"45 cm",x+51,jug.rim.Y+22,{size:27,color:p.ink});
    if(model.done&&m.t>=2.6){
      line(ctx,[[x-8,s.Y],[x+8,s.Y]],p.mark,4);
      label(ctx,"30 cm",x+51,s.Y,{size:27,color:p.mark});
    }
    label(ctx,"8 l von 27 l",590,120,{size:33,color:p.other,face:"Fraunces"});
    if(model.show)notation(ctx,p,[pow(parens(model.done?frac(2,3):"?"),3),"=",frac(8,27)],590,232,{size:47,width:290});
  }});
shortTest({decoration:false,lead:"Das Wasser in einem geraden Kegel mit der Spitze nach unten reicht bis zur halben Höhe.",
 steps:[{title:"Wie viel fehlt noch?",question:"Schätze zuerst, ob noch mehr als die Hälfte hineinpasst. Gib dann den gefüllten und den freien Anteil in Prozent an. Welche Begründung passt?",
  widget:reveal({paper:"tide",alt:"Achsenschnitt eines Kegels mit halber Füllhöhe.",
    explain:"Ein kleiner ähnlicher Kegel hat den halben Radius und die halbe Höhe. Das Volumen beträgt ein Achtel des Ganzen.",
    duration:4,paint({ctx,p,m}){
      sectionView(ctx,p,v,.5,{labels:m.range(.1,1.5),ratio:m.range(0,1.2)});
      label(ctx,"halbe Höhe",547,85,{color:p.ink,face:"Fraunces",size:37});
      group(ctx,{opacity:1-m.range(0,.8)},()=>label(ctx,"? %",547,234,{size:56,color:p.mark}));
      group(ctx,{opacity:m.range(1,2.4)},()=>notation(ctx,p,[pow(parens(frac(1,2)),3),"=",frac(1,8)],547,193,{size:49,width:340}));
      group(ctx,{opacity:m.range(2.4,3.8)},()=>label(ctx,"12,5 %",547,311,{size:47,color:p.mark}));
    }}),
  fields:[number("in","Gefüllt","12,5",{unit:"%",wrong:x=>x==="25"?"Das ist die Fläche der Wasserscheibe im Vergleich zur Öffnung. Die Höhe halbiert sich ebenfalls.":"Der kleine Kegel ist dem ganzen ähnlich. Multipliziere dreimal mit 1/2."}),
   number("out","Noch frei","87,5",{unit:"%",wrong:"Ziehe den gefüllten Anteil von 100 Prozent ab."}),
   choice("proof","Begründung",{linear:"Die gleiche Höhe bedeutet in jeder Schicht gleich viel Wasser.",square:"Das Volumen folgt dem Quadrat des Radius, unabhängig von der Füllhöhe.",cube:"Der gefüllte Kegel ist ähnlich. Halber Radius gibt ein Viertel der Fläche und die halbe Höhe halbiert das Produkt noch einmal."},"cube",{wrong:"In πr²h/3 spielen sowohl der Radius als auch die Höhe eine Rolle."})],
  hint:"Zeichne den Achsenschnitt. Der kleinere Radius halbiert sich. Wie verändert sich dann erst die Fläche und anschließend das Volumen?",
  solution:"Der gefüllte Kegel hat den Längenfaktor 1/2. Das ergibt (1/2)³ = 1/8 = 12,5 % Inhalt. Die übrigen 7/8 entsprechen 87,5 %."}]},
 {title:"Umgekehrt vom Inhalt zum Pegel",widget:upward,question:"Ein anderer Kegel mit Spitze unten ist 45 cm hoch und fasst 27 l. Er enthält 8 l. Welcher Bruchteil der Höhe ist erreicht und wie hoch steht das Wasser über der Spitze?",
  fields:[number("ratio","Anteil der Höhe als Bruch","2/3",{wrong:"8/27 ist der Inhaltsanteil. Welche Zahl ergibt hoch drei diesen Bruch?"}),
   number("level","Wasserhöhe",30,{unit:"cm",wrong:"Multipliziere die volle Höhe mit dem Höhenanteil."})],
  hint:"Ziehe die dritte Wurzel aus Zähler und Nenner von 8/27.",
  solution:"(2/3)³ = 8/27. Die erreichte Höhe beträgt also 2/3 · 45 cm = 30 cm."});
