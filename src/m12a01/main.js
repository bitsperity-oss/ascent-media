import { observe } from "../../shared/math/stage/observe.js";
import { specimens } from "../../shared/math/tasks/specimens.js";
import { compoundYear } from "../../shared/math/models/compound.js";
import { specimenGlass } from "../../shared/math/scenes/specimen-glass.js";
import { decimal } from "../../shared/math/view/plot.js";

const glass=specimenGlass();
const levels=[1,2,3,4,6,12,24,52,365,1000,10000];
const name=n=>"n = "+n,show=v=>decimal(v,4);
const history=[{n:1,height:2}];
const measured=(n,k)=>compoundYear(n).at(k).value;
observe({lead:"Zieh den rechten Farn vom Moos nach oben oder nutze die Zeitskala. Am Jahresende kannst du seinen Schatten bewahren. Pro Abschnitt kommt 1/n der aktuellen Höhe dazu. Das ist ein Zahlenspiel mit Startwert 1.",
  widget:specimens({levels,history,initial:1,measure:measured,variable:"Teilung",period:"Schritt",finish:"Jahresende",capture:"Schatten",
    stepText:(k,n)=>k+" von "+n,levelText:name,
    alt:(n,k,kept)=>"Rechts die Modellhöhe "+show(measured(n,k))+" bei "+k+" von "+n+" Schritten. Schatten von links nach rechts. "+
      kept.map(s=>name(s.n)+" mit Höhe "+show(s.height)).join(". "),
    paint({ctx,model:{kept,n,value}}){
      const samples=[...kept,{n,height:value}];
      glass.paint(ctx,samples.map(({height,n})=>({height,label:name(n)})));
    }}),
  comment({specimen}){
    if(!specimen)return "";
    const {i,k}=specimen,n=levels[i],f=compoundYear(n),s=f.at(k);
    const info="Höhe ≈ "+show(s.value)+". ";
    if(k===0)return "Die goldene Spitze startet bei 1. Zieh nach oben. Der nächste Zuwachs beträgt 1/"+n+" der jetzigen Höhe.";
    if(k<n)return info+"Im nächsten Abschnitt kommen rund "+show(s.next)+" hinzu. Wie viel war es im ersten?";
    if(n===1)return "Ein großer Schritt verdoppelt die Höhe. Was passiert in zwei Schritten mit je der Hälfte der dann vorhandenen Höhe?";
    if(n===2)return "1 → 1,5 → 2,25. Der zweite Zuwachs ist größer als der erste. Lass diesen Schatten stehen und teile das Jahr feiner.";
    if(n>=365)return info+"Links und rechts liegen Spitzen bald fast gleichauf. Was sagen die Nachkommastellen? Erreichen wir 3?";
    return info+"Ein Jahr bleibt ein Jahr. Mit mehr Abschnitten wird die Spitze höher. Wie verändert sich der Gewinn beim weiteren Teilen?";
  }});
