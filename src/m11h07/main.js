import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { successGroup,patterns } from "../../shared/math/models/bernoulli.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { group,label } from "../../shared/math/view/draw.js";

const target=successGroup(4,.5,2),other=successGroup(3,new Q(1,3),1);
const tray=seedTray(4),rows=patterns(4).filter(r=>r.k===2);
function picture({ctx,p,m,model}){
  tray(ctx,380,67,310,rows[0].bits);
  label(ctx,"Ein mögliches Muster",380,148,{color:p.ink,size:28});
  if(!model.show)return;
  for(const [i,row] of rows.entries()){
    const k=m.range(i*.33,i*.33+.85);
    group(ctx,{opacity:k,y:11*(1-k)},()=>tray(ctx,155+i%3*224,234+Math.floor(i/3)*99,198,row.bits));
  }
}
const small=seedTray(3),eight=patterns(3);
const uneven=reveal({paper:"linen",duration:3.4,alt:"Drei Plätze. Nur der erste Samen ist gekeimt.",
  explain:({done})=>done?"Drei Muster zu je 4/27 ergeben 12/27. Die übrigen Muster wiegen mehr oder weniger.":"Acht Muster, drei davon passen. Sind alle acht gleich wahrscheinlich?",
  paint({ctx,p,m,model}){
    if(!model.show){
      small(ctx,380,150,380,[1,0,0]);
      for(const [i,s] of ["Treffer","Niete","Niete"].entries())label(ctx,s,380+(i-1)*113.6,270,{size:28,color:p.ink});
      return;
    }
    for(const [i,{k,bits}] of eight.entries()){
      const x=106+i%4*183,y=96+Math.floor(i/4)*172,t=m.stagger(i,.2,.1,.8);
      group(ctx,{opacity:t,y:10*(1-t)},()=>{
        small(ctx,x,y,146,bits,{active:k===1});
        if(model.done)label(ctx,2**(3-k)+"/27",x,y+62,{size:28,color:k===1?p.mark:p.ink});
      });
    }
  }});
shortTest({decoration:false,
  lead:"Vier Samen keimen unabhängig mit Wahrscheinlichkeit 1/2. X ist die Zahl der Keimlinge.",
  steps:[{title:"Genau zwei",question:"Wie viele Muster passen zu X = 2? Berechne die Wahrscheinlichkeit des einzelnen abgebildeten Musters und die von X = 2. Weshalb darfst du hier durch 16 teilen?",
    widget:reveal({paint:picture,paper:"meadow",alt:"Im Beispiel keimen nur die Samen auf den Plätzen drei und vier.",
      explain:"Unter dem einzelnen Beispiel sind sechs verschiedene Zweierpaare aufgereiht. Das erste Paar entspricht dem Beispiel oben."}),
    fields:[number("ways","Passende Muster",String(target.count),{wrong:"Für zwei verschiedene Plätze gibt es zunächst 4 · 3 Wahlen. Welche davon beschreiben dasselbe Beet?"}),
      number("one","Chance des Beispiels",String(target.path),{wrong:"Alle vier Plätze sind fest vorgegeben. Jeder bringt den Faktor 1/2 ein."}),
      number("total","P(X = 2)",String(target.mass),{wrong:"Addiere das Gewicht jedes passenden Musters genau einmal."}),
      choice("why","Grund für den Nenner 16",{all:"Vier Samen liefern bei jeder Keimchance 16 gleich wahrscheinliche Muster.",same:"Die Unabhängigkeit und p = 1/2 geben jedem der 16 Muster das Gewicht 1/16.",pair:"Es gibt vier mögliche Keimzahlen, und jede hat dieselbe Chance."},"same",{wrong:"Für die Laplace-Regel müssen die betrachteten vollständigen Ergebnisse gleich wahrscheinlich sein."})],
    hint:"Wähle die beiden grünen Plätze ohne Reihenfolge. Berechne dann (1/2)⁴ für einen festen Weg.",
    solution:"C(4, 2) = 4·3/2 = 6. Jede konkrete Viererfolge wiegt (1/2)⁴ = 1/16. Die sechs passenden Muster schließen sich aus. Somit ist P(X = 2) = 6/16 = 3/8."}]},
  {title:"Andere Keimchance",widget:uneven,question:"Drei andere Samen keimen unabhängig mit Chance 1/3. Wie groß ist die Chance auf genau einen Keimling? Berechne zuerst das Gewicht von 100. Beurteile dann den Vorschlag „Drei passende Muster von acht, also 3/8“.",
    fields:[number("single","P(100)",String(other.path),{wrong:"Multipliziere 1/3 mit der Nietenchance und nochmals mit der Nietenchance."}),
      number("sum","P(genau ein Keimling)",String(other.mass),{wrong:"Das eine grüne Blatt kann an drei verschiedenen Plätzen stehen."}),
      choice("proposal","Vorschlag",{yes:"3/8 passt, weil es acht Muster gibt.",no:"Die drei passenden Muster wiegen gleich viel. Die acht Muster insgesamt sind nicht gleich wahrscheinlich."},"no",{wrong:"Vergleiche etwa 111 mit 000. Welche Faktoren stehen an jedem Platz?"})],
    hint:"Für eine Null brauchst du jetzt 2/3. Nur innerhalb der Gruppe mit derselben Trefferzahl stimmen die Gewichte überein.",
    solution:"P(100) = (1/3)·(2/3)² = 4/27. Die drei Möglichkeiten für den einzigen Treffer ergeben 12/27 = 4/9. Ein Muster aus drei Nullen hat Gewicht 8/27, eines aus drei Einsen nur 1/27. Der Nenner acht lässt sich hier nicht durch Abzählen rechtfertigen."});
