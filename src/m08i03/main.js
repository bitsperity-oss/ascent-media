import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { urn } from "../../shared/math/models/urn.js";
import { chanceTree } from "../../shared/math/view/chance-tree.js";
import { marble,inventory,pouch } from "../../shared/math/material/pouch.js";
import { group,line,label } from "../../shared/math/view/draw.js";
import { toss } from "../../shared/math/core/motion.js";
const tree=urn({R:4,G:3});
const red=tree.root.branches[0],yellow=red.branches[1];
exercise({decoration:false,lead:"Im Beutel sind vier rote und drei gelbe Steine. Du ziehst blind zweimal ohne Zurücklegen. Der erste Stein ist rot.",
 steps:[{tag:"Ast",title:"Worauf bezieht sich die 7?",question:"Am Ast für Gelb nach Rot steht 3/7. Bestimme den neuen Nenner und die richtige Chance, jetzt Gelb zu ziehen.",
    widget:reveal({paper:"linen",alt:"Im Entwurf steht am Weg nach Rot und dann Gelb die Astbeschriftung 3/7.",
      explain:"Der rote Stein liegt draußen. Im Beutel sind drei rote und drei gelbe Steine.",
      paint({ctx,p,m,model}){
        const u=m.range(0,1.9);
        label(ctx,u?"nach Rot":"vorher",198,40,{color:p.ink,size:28});
        label(ctx,"Zweiter Ast",555,40,{color:p.ink,size:28});
        pouch(ctx,198,231,300,inventory(u?red.bag:tree.root.bag));
        if(u)marble(ctx,...toss([201,99],[464,113],56,u),37,"R",{lift:Math.sin(Math.PI*u)});
        else marble(ctx,464,113,37,"R");
        line(ctx,[[491,141],[615,273]],p.other,5);
        marble(ctx,646,304,37,"G");
        if(!u)label(ctx,"3/7 ?",617,163,{size:36,color:p.mark});
        group(ctx,{opacity:m.range(1.7,2.7)},()=>label(ctx,model.done?"3/6":"3 / ?",607,165,{color:p.other,size:37}));
      }}),
    fields:[number("n","Steine vor dem zweiten Griff",6,{wrong:"Einer der sieben Steine steckt schon in deiner Hand."}),
      number("p","Chance für Gelb nach Rot","3/6",{wrong:"Zähle die gelben Steine unter den noch verfügbaren Steinen."}),
      choice("why","Wann wäre 3/7 hier richtig?",{
        after:"Wenn der erste Stein vor dem zweiten Griff zurückgelegt und neu gemischt würde.",
        yellow:"Wenn der erste Stein stattdessen gelb wäre und draußen bliebe.",
        never:"Nie, denn zwei Züge brauchen den Nenner 2."},"after",{wrong:"Nur durch Zurücklegen wird der ursprüngliche Inhalt wiederhergestellt."})],
    hint:"Entferne genau einen roten Stein. Was ändert sich an der Zahl der gelben, was an der Gesamtzahl?",
    solution:"Drei gelbe Steine bleiben unter sechs Steinen. Für den zweiten Griff nach Rot gilt 3/6 = 1/2. Der alte Nenner 7 würde auch den bereits gezogenen Stein mitzählen."},
  {tag:"Pfad",title:"Noch vor dem ersten Griff",question:"Ein neuer Versuch startet mit allen sieben Steinen. Wie wahrscheinlich ist genau die Reihenfolge Rot, dann Gelb?",
    paper:"meadow",alt:"Markiert ist Rot mit 4/7, danach Gelb mit 3/6. Die übrigen Wege sind blasser dargestellt.",
    paint({ctx,p,model}){
      chanceTree(ctx,p,tree,{focus:n=>n.path.every((v,i)=>v===yellow.path[i]),totals:n=>Number(model.done&&n===yellow)});
    },
    fields:[number("rg","Wahrscheinlichkeit für RG",yellow.mass.toString(),{wrong:"Die Hälfte gilt erst, wenn Rot schon feststeht. Wie groß ist die Chance, diesen ersten Ast überhaupt zu erreichen?"})],
    solution:"P(RG) = 4/7 · 3/6 = 12/42 = 2/7. Eine Astwahrscheinlichkeit ab Rot und die Pfadwahrscheinlichkeit ab dem Start beantworten verschiedene Fragen."}]});
