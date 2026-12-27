import { sequence } from "../../shared/math/stage/sequence.js";
import { selections,choose } from "../../shared/math/models/counting.js";
import { landscape } from "../../shared/math/material/valley.js";
import { spruce } from "../../shared/math/material/spruce.js";
import { label,box,line,dot,group } from "../../shared/math/view/draw.js";
import { notation,parens,frac } from "../../shared/math/view/notation.js";
import { binomialIdentity } from "../../shared/math/view/binomial.js";

const letters=[..."ABCDE"],trio=[..."ACE"];
const trees=[spruce(1),spruce(5),spruce(29)];
const sky=landscape(),orders=selections(trio,3,{order:true});
const groups=selections(letters,3),all=groups.map(g=>selections(g,3,{order:true}));
const gold="#ffcf60";
function grove({ctx,m,index}){
  sky(ctx,760,400,"dawn",602);
  box(ctx,0,0,760,287,"#ffedcb61");
  const starts=[3,8,13];
  const order=index<3?orders[0]:orders[5];
  for(const [i,v] of letters.entries()){
    const x=89+145*i,t=order.indexOf(v);
    trees[i%3](ctx,x,295,[219,254,232,204,256][i]);
    if(t>=0)group(ctx,{opacity:m.range(starts[t],starts[t]+1.6)},()=>{
      line(ctx,[[x-31,248],[x+26,248],[x+39,267]],"#743119",12);
      line(ctx,[[x-31,246],[x+26,246],[x+39,265]],gold,10);
      dot(ctx,x,246,19,gold,"#532b1e",2.5);
      label(ctx,t+1,x,246,{size:25,color:"#391e16"});
    });
    label(ctx,v,x,323,{size:30,color:"#fff2ce",face:"Fraunces"});
  }
  if(index>=2)label(ctx,order.join("    →    "),380,370,{color:gold,size:29});
}
function ordered({ctx,p,m}){
  const paths=selections(letters,3,{order:true});
  for(let i=0;i<3;i++){
    const x=146+i*234,t=m.stagger(i,7,0,1.3);
    group(ctx,{opacity:t},()=>{
      label(ctx,"Schritt "+(i+1),x,49,{size:28,color:p.ink});
      for(const [j,id] of letters.entries()){
        const y=110+40*j;
        const taken=trio.slice(0,i).includes(id);
        dot(ctx,x-42,y,14,taken?p.grid:id===trio[i]?p.glow:p.other,p.ink,1.5);
        label(ctx,id,x,y,{color:taken?p.grid:p.ink,size:28});
        if(taken)line(ctx,[[x-59,y+4],[x+20,y-5]],p.mark,2.4);
      }
      label(ctx,5-i+" frei",x,316,{size:26,color:p.other});
    });
  }
  group(ctx,{opacity:m.range(20,21)},()=>notation(ctx,p,["5 · 4 · 3","=",paths.length],380,371,{size:38}));
}
function reorder({ctx,p,m}){
  const i=Math.min(5,Math.floor(m.t/3.5));
  label(ctx,"Wer trägt ein Band?",380,46,{size:33,color:p.ink,face:"Fraunces"});
  for(const [j,v] of letters.entries()){
    const x=157+j*112;
    dot(ctx,x,130,38,trio.includes(v)?p.glow:p.soft,p.ink,2.6);
    label(ctx,v,x,130,{color:p.ink,size:38});
  }
  for(const [j,a] of orders.entries()){
    const x=144+(j%3)*236,y=244+Math.floor(j/3)*86;
    group(ctx,{opacity:m.stagger(j,3.5,0,.8)},()=>{
      box(ctx,x-79,y-30,158,60,i===j?p.other:p.soft,14,p.ink);
      label(ctx,a.join(" "),x,y,{color:i===j?p.paper:p.ink,size:32});
    });
  }
}
function collect({ctx,p,m}){
  for(const [j,row] of all.entries()){
    const y=35+37*j;
    group(ctx,{opacity:m.stagger(j,1.36,0,1.1)},()=>{
      for(const [i,entry] of row.entries()){
        const x=56+i*94;
        box(ctx,x-40,y-15,80,30,j===4?p.glow:p.soft,6,p.grid);
        label(ctx,entry.join(""),x,y,{size:22,color:p.ink});
      }
      group(ctx,{opacity:m.stagger(j,.58,14,1)},()=>{
        label(ctx,"→",591,y,{size:25,color:p.ink});
        label(ctx,"{"+groups[j].join(",")+"}",670,y,{size:23,color:p.other});
      });
    });
  }
}
function coefficient({ctx,p,m,index}){
  if(index<2){
    binomialIdentity(ctx,p,380,103,5,3,[frac("5 · 4 · 3","3 · 2 · 1"),"=",String(choose(5,3))],{width:459,size:49});
    group(ctx,{opacity:m.range(7,9)},()=>binomialIdentity(ctx,p,380,290,5,3,[frac("5!","3! · 2!"),"=",10],{width:459,size:49}));
  }else{
    label(ctx,"k aus n   ·   ohne Wiederholung",380,56,{size:30,color:p.other});
    binomialIdentity(ctx,p,380,194,"n","k",frac("n!",["k! ·",parens("n − k"),"!"]),{width:527,size:57});
    label(ctx,"0 ≤ k ≤ n     ·     0! = 1",380,331,{size:30,color:p.ink});
  }
}
function complement({ctx,p,m}){
  const i=Math.min(9,Math.floor(m.t/2.1));
  for(const [j,g] of groups.entries()){
    const x=177+400*(j%2),y=56+72*Math.floor(j/2);
    box(ctx,x-147,y-26,295,54,i===j?p.glow:p.soft,10,p.grid);
    label(ctx,g.join(""),x-81,y,{size:32,color:p.ink});
    label(ctx,"↔",x,y,{color:p.other,size:34});
    label(ctx,letters.filter(v=>!g.includes(v)).join(""),x+86,y,{size:31,color:p.ink});
  }
}
sequence([
 {paint:grove,paper:"night",lines:[
  [0,"Fünf Bäume am Waldrand. Drei sollen für die nächste Messung ein Band bekommen. Den ersten wählen wir aus allen fünf."],
  [8,"An jedem Baum darf nur ein Band hängen. Beim zweiten bleiben vier Möglichkeiten."],
  [16,"Für das dritte Band sind noch drei Bäume frei. Auf unserem Weg waren es A, C und E."],
  [24,"Was, wenn wir die Bänder in umgekehrter Reihenfolge angebracht hätten? Der Weg wäre anders. Die markierten Bäume wären dieselben."]]},
 {paint:ordered,paper:"linen",lines:[
  [32,"Zählen wir zuerst die Wege. Der erste Buchstabe darf jeder aus der Liste sein."],
  [39,"Wenn A schon gewählt ist, fällt er für die zweite Stelle weg. Nach jeder anderen ersten Wahl blieben ebenfalls vier Möglichkeiten."],
  [46,"In der dritten Spalte sind zwei Bäume vergeben. Für jede der bisherigen Kombinationen bleiben drei Möglichkeiten."],
  [53,"Wir haben 60 geordnete Dreierlisten. Jetzt müssen wir herausfinden, wie oft dieselbe Gruppe darin vorkommt.","5 · 4 · 3 = 60"]]},
 {paint:reorder,paper:"meadow",lines:[
  [61,"Halten wir die Bäume A, C und E fest. Die erste Stelle A lässt für C und E genau zwei Reihenfolgen."],
  [68,"Beginnen wir mit C, können A und E ebenfalls ihre Plätze tauschen."],
  [75,"Mit E kommen die letzten beiden Listen dazu. Jede der drei möglichen ersten Stellen führt zu zwei Anordnungen.","3! = 3 · 2 · 1 = 6"],
  [83,"Das gilt für jede Gruppe aus drei verschiedenen Bäumen. Auch wenn die Namen wechseln, bleiben es drei verschiedene Plätze."]]},
 {paint:collect,paper:"tide",lines:[
  [91,"Schreibe alle Listen gruppenweise auf. In jeder Zeile verwenden wir dieselben drei Buchstaben in allen möglichen Reihenfolgen."],
  [99,"Zwei verschiedene Gruppen können keine gemeinsame Liste haben. Jede Liste legt die enthaltenen Bäume eindeutig fest."],
  [106,"Pro Zeile bleibt genau eine Gruppe übrig. Alle Zeilen sind gleich lang, deshalb teilen wir durch sechs.","60 : 6 = 10"],
  [114,"Diese Division wäre falsch, wenn etwa der zuerst markierte Baum eine Sonderrolle bekäme. Dann wäre der erste Platz wichtig."]]},
 {paint:coefficient,paper:"linen",lines:[
  [122,"So liest man das Zeichen „fünf über drei“. Oben steht die Zahl aller Bäume, unten die Größe der Auswahl. Das Zeichen heißt Binomialkoeffizient."],
  [130,"5 · 4 · 3 ist 5! geteilt durch 2!. Der Faktor 3! im Nenner entfernt die Anordnungen innerhalb der gewählten Gruppe."],
  [139,"Allgemein wählen wir k verschiedene Objekte aus n. Von n! fallen zuerst die Anordnungen der übrigen n − k und dann die der gewählten k weg."],
  [148,"Auch die leere Auswahl zählt genau einmal. Dafür passt die Vereinbarung, dass null Fakultät eins ist."]]},
 {paint:complement,paper:"meadow",lines:[
  [156,"Noch eine Kontrolle. Zu drei markierten Bäumen gehören genau zwei ohne Band. Die beiden zusammen bestimmen wieder die ganze markierte Gruppe."],
  [165,"Daher gibt es ebenso viele Zweiergruppen wie Dreiergruppen. Allgemein kann ich auch die nicht gewählten Objekte aufzählen.","5 über 3 = 5 über 2 = 10"]]}
],{cover:20});
