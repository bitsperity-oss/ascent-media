import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { affineStep,orbitOfRule } from "../../shared/math/models/iteration.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { label,line,dot } from "../../shared/math/view/draw.js";
import { notation,parens,sub } from "../../shared/math/view/notation.js";

const law=affineStep(2,-10),starts=[9,10,11];
const values=starts.map(x=>orbitOfRule(law.next,x,4));
const rows=starts.map((x,i)=>[x,...values[i].slice(1,4).map((v,j)=>number("c"+i+j,
  "Start "+x+", Schritt "+(j+1),v,{wrong:"Verdopple nur den vorigen Wert. Ziehe danach zehn ab."}))]);
function tableGraph({ctx,p,model}){
  const g=plane([0,3],[1,19],[70,55,557,271]);
  chart(ctx,p,g,{yTitle:"Wert",xTitle:"Schritt",dy:2,size:21});
  const inks=[p.mark,p.ink,p.other];
  for(const [i,x] of starts.entries()){
    const points=[[0,x]];
    for(let j=1;j<=3;j++){
      const c=rows[i][j];
      if(!model.done)break;
      points.push([j,c.answer]);
    }
    series(ctx,p,g,points,{ink:inks[i],dash:i===1?[6,6]:[],r:5.7});
    if(model.done)label(ctx,points.at(-1)[1],678,g.y(points.at(-1)[1]),{size:29,color:inks[i]});
  }
  if(!model.done)notation(ctx,p,[sub("x","n + 1"),"=","2",sub("x","n"),"− 10"],386,170,{width:392,size:42});
}
exercise({decoration:false,
 lead:"„Wenn x = 10 ein Fixpunkt ist, müssen nahe Starts doch irgendwann bei zehn landen.“ Untersuche die Regel xₙ₊₁ = 2xₙ − 10 auf den reellen Zahlen.",
 steps:[
 {tag:"Drei Starts",title:"Drei Starts im Abstand eins",question:"Berechne für jede Zeile drei weitere Werte. Welche Folge bleibt fest? Welche Beobachtung widerspricht der Behauptung?",
  ...ledger({caption:"Immer verdoppeln und zehn abziehen",columns:["Start","1","2","3"],rows,
    visual:{paper:"linen",paint:tableGraph,alt:"Gleiches Startintervall von neun bis elf. Das Diagramm zeigt nach der Lösung die drei Folgen."}}),
  fields:[number("fixed","Fester Startwert",10,{wrong:"Löse 2x − 10 = x."}),
    choice("data","Vergleich der Nachbarn",{same:"Alle drei Folgen bleiben im Abstand eins.",up:"Beide Nachbarn entfernen sich.",down:"Nur die Folge unter zehn kehrt zurück."},"up",{wrong:"Vergleiche bei beiden Nachbarn den Abstand zu zehn am Anfang und nach dem dritten Schritt."})],
  hint:"Bei Start neun ergibt sich zuerst 18 − 10 = 8. Verdopple für den nächsten Schritt die neue Acht. Verwende in allen Zeilen genau dieselbe Regel.",
  solution:"Von 9 geht es über 8 und 6 nach 2. Zehn bleibt zehn. Von 11 geht es über 12 und 14 nach 18. Die Abstände beginnen bei eins und wachsen auf zwei, vier und acht."},
 {tag:"Abweichung",title:"Auch einen Hauch daneben?",question:"Schreibe x = 10 + d. Dabei kann d negativ sein. Gib den neuen Wert und seine vorzeichenbehaftete Abweichung von zehn als Terme in d an. Was passiert nach zehn Schritten bei Start 10,001?",
  widget:reveal({paper:"dusk",duration:4,alt:"Drei Marken liegen um zehn. Gesucht ist die neue Abweichung.",
   explain:"Von der festen Mitte aus betrachtet verdoppeln sich beide Abstände bei jedem Schritt.",
   paint({ctx,p,m,model}){
     const n=model.show?Math.round(m.range(0,4)*3):0;
     const X=x=>380+(x-10)*38;
     label(ctx,"Schritt "+n,380,56,{size:31,color:p.ink});
     line(ctx,[[42,200],[718,200]],p.ink,2.7);
     for(const i of [0,1,2]){
       const x=values[i][n],ink=[p.mark,p.ink,p.other][i];
       if(i!==1)line(ctx,[[X(10),200],[X(x),200]],ink,5);
       dot(ctx,X(x),200,10,p.glow,ink,3.8);
       label(ctx,x,X(x),i===1?242:156,{color:ink,size:30});
     }
     notation(ctx,p,model.show?["2",parens("10 + d"),"− 10 − 10","=","2d"]:["x","=","10 + d"],380,326,{size:37,width:655});
   }}),
  fields:[term("next","Neuer Wert","d","10+2d",{wrong:"Setze 10 + d in Klammern nach dem Faktor zwei ein."}),
   term("gap","Neuer Wert minus zehn","d","2d",{wrong:"Ziehe vom neuen Wert noch einmal zehn ab, um seine Abweichung zu bestimmen."}),
   number("after","Wert nach zehn Schritten","11.024",{wrong:"Der erste Abstand ist 0,001. Multipliziere ihn zehnmal mit zwei und addiere erst danach die Mitte zehn."}),
   choice("reason","Urteil",{s:"Stabil, weil der Startwert zehn stehen bleibt.",u:"Instabil. Jede noch so kleine Abweichung ungleich null wächst im Betrag durch wiederholte Verdopplung über jede feste Grenze."},"u",{wrong:"Prüfe auch einen Start beliebig nahe neben dem Fixpunkt."})],
  hint:"Die vorzeichenbehaftete Abweichung ist x − 10. Was ergibt 2(10 + d) − 10 − 10? Für den Zahlenwert hilft 2¹⁰ = 1024.",
  solution:"Aus 2(10 + d) − 10 = 10 + 2d folgt die neue Abweichung 2d. Nach zehn Schritten ist x = 10 + 1024 · 0,001 = 11,024. Nach n Schritten beträgt der Abstand 2ⁿ · |d|. Nur bei d = 0 bleibt er null."}],
 ending:"Beim Glas wurde der Abstand jedes Mal mit 0,75 multipliziert, hier mit 2. Die Gleichung für den Fixpunkt allein unterscheidet diese Fälle nicht."});
