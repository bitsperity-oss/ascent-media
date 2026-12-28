import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { urn } from "../../shared/math/models/urn.js";
import { urnTable } from "../../shared/math/view/urn-table.js";
import { pouch,inventory,marble } from "../../shared/math/material/pouch.js";
import { group,label } from "../../shared/math/view/draw.js";
import { pebble } from "../../shared/math/material/stone.js";
const tree=urn({H:3,D:2}),balls=inventory(tree.root.bag);
const next=urn({H:4,D:3}),light=next.root.branches[0];
const change=reveal({paper:"linen",alt:"Vier helle und drei dunkle Steine liegen im Beutel. Gesucht ist zuerst hell, dann dunkel.",
  explain:({done})=>done?"Vier von sieben sind zuerst hell. Danach sind drei von sechs dunkel.":"Der helle Stein liegt draußen. Zähle, was noch im Beutel ist.",
  paint({ctx,p,m,model}){
    const u=model.show?m.range(0,1.2):0;
    label(ctx,model.show?"nach Hell":"vor dem ersten Griff",207,40,{size:28,color:p.ink});
    pouch(ctx,207,226,316,inventory(model.show?light.bag:next.root.bag));
    for(const [x,key,name] of [[480,"H","1. Griff"],[666,"D","2. Griff"]]){
      const first=key==="H";
      label(ctx,name,x,98,{size:26,color:p.ink});
      marble(ctx,x,176,44,key);
      label(ctx,model.done?(first?"4/7":"3/6"):"?",x,262,{size:36,color:first?p.other:p.mark});
    }
    label(ctx,"dann",573,176,{size:25,color:p.ink});
    group(ctx,{opacity:model.done?u:0},()=>label(ctx,"4/7 · 3/6 = 2/7",573,336,{size:33,color:p.ink,face:"Fraunces"}));
  }});
shortTest({decoration:false,lead:"Drei helle und zwei dunkle Kiesel liegen im Beutel. Du ziehst zweimal blind ohne Zurücklegen. Jeder verbliebene Kiesel ist gleich wahrscheinlich.",
 steps:[{title:"Zweimal dunkel",question:"Gib die beiden Astwahrscheinlichkeiten und die Wahrscheinlichkeit für den ganzen Weg an.",
    widget:reveal({paper:"tide",duration:3.1,
      alt:"Drei helle und zwei dunkle Kiesel. Jeder Stein ist nur einmal verfügbar.",
      explain:"Im Raster aus fünf mal fünf Paaren sind die fünf Paare mit demselben Stein unmöglich. Nur D1 mit D2 und D2 mit D1 sind doppelt dunkel.",
      paint({ctx,p,m,model}){
        if(!model.show){
          pouch(ctx,236,215,340,balls);
          for(const [i,id] of [2,2].entries())pebble(ctx,id,511+i*117,187,52);
          label(ctx,"D · D",568,274,{size:35,color:p.ink});
          return;
        }
        urnTable(ctx,p,balls,{replace:false,x:111,y:110,step:62,select:s=>s==="DD",show:(_,i,j)=>m.stagger(5*i+j,.08,0,.4)});
        label(ctx,"×  derselbe Kiesel",561,107,{size:29,color:p.ink});
        group(ctx,{opacity:m.range(1.7,2.4)},()=>{
          label(ctx,"5 · 4 = 20 Paare",560,190,{size:31,color:p.ink});
          label(ctx,model.done?"2/20 = 1/10":"D₁D₂   und   D₂D₁",560,276,{size:32,color:p.mark});
        });
      }}),
    fields:[
      number("first","Dunkel beim ersten Griff","2/5",{wrong:"Es gibt zwei dunkle unter allen fünf Steinen."}),
      number("second","Dunkel, wenn der erste dunkel war","1/4",{wrong:"Ein dunkler Kiesel liegt draußen. Wie viele dunkle und wie viele Kiesel insgesamt bleiben?"}),
      number("pair","Beide dunkel",tree.event(([a,b])=>a==="D"&&b==="D").toString(),{wrong:"Du brauchst beide Griffe nacheinander. Multipliziere die beiden Astwahrscheinlichkeiten."})],
    hint:"Wie viele Steine liegen nach der ersten Ziehung noch da? Im Raster ist der zweite Griff nach demselben Kiesel durchgestrichen.",
    solution:"Der erste Griff ist mit 2/5 dunkel. Nach diesem Griff bleibt ein dunkler Stein unter vier. Daher ist P(DD) = 2/5 · 1/4 = 1/10."}],
  ending:"Von 5 · 4 = 20 gleich wahrscheinlichen geordneten Paaren passen nur zwei. Die beiden dunklen Kiesel können in beiden Reihenfolgen erscheinen."}, {title:"Die Farben wechseln",widget:change,
  question:"In einem neuen Beutel liegen vier helle und drei dunkle Steine. Du ziehst zweimal zufällig ohne Zurücklegen. Wie wahrscheinlich ist zuerst hell, dann dunkel? Die Reihenfolge ist fest.",
  fields:[number("first","Erster Stein hell","4/7",{wrong:"Zähle alle sieben Steine. Vier davon sind hell."}),
    number("second","Zweiter dunkel, wenn der erste hell war","1/2",{wrong:"Es liegen noch sechs Steine im Beutel. Wie viele dunkle wurden bereits entfernt?"}),
    number("pair","Erst hell, dann dunkel","2/7",{wrong:"Multipliziere die beiden Wahrscheinlichkeiten entlang genau dieses Pfads. Der umgekehrte Weg ist nicht gefragt."})],
  hint:"Streiche einen hellen Stein, bevor du den zweiten Anteil abliest.",
  solution:"Der erste Zweig hat Wahrscheinlichkeit 4/7. Nach einem hellen Stein liegen noch drei dunkle unter sechs Steinen. Für den Pfad ergibt sich 4/7 · 3/6 = 2/7."});
