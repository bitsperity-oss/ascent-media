import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { illustrated } from "../../shared/math/tasks/illustrated.js";
import { collection } from "../../shared/math/tasks/collection.js";
import { patterns,successGroup } from "../../shared/math/models/bernoulli.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { binomialMass } from "../../shared/math/view/binomial-mass.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { label,box } from "../../shared/math/view/draw.js";
import { notation,pow,parens } from "../../shared/math/view/notation.js";

const rows=patterns(4),tray=seedTray(4),group=successGroup(4,new Q(1,3),2);
const position=i=>({x:104+184*(i%4),y:56+96*Math.floor(i/4),w:183,h:93});
const select=collection({items:rows.map(r=>r.index),position,paper:"meadow",
  label:"Sechzehn verschiedene Beete. Wähle die Muster mit genau zwei Keimlingen.",
  name:i=>"Muster "+rows[i].bits.join(" "),summary:chosen=>"Gewählte Muster   "+chosen.length,
  paint({ctx,p,model}){
    for(const {index:i,bits} of rows){
      const {x,y}=position(i),active=model.selected.includes(i);
      if(active)box(ctx,x-89,y-43,177,87,p.other,12);
      tray(ctx,x,y,153,bits,{active});
    }
  }});
const proofStep=proof({tag:"Beweis",title:"Für beliebige n und k",question:"Leite P(X = k) für eine Bernoulli-Kette der Länge n her. Dabei gilt 0 ≤ k ≤ n und k ist ganz. C(n,k) bedeutet „n über k“. Nutze die Karten oder formuliere selbst.",
  cards:{
    product:{text:"Unabhängigkeit erlaubt, für einen festen Weg alle Einzelchancen zu multiplizieren."},
    same:{text:"Alle 2ⁿ Muster sind gleich wahrscheinlich, also teilen wir durch 2ⁿ.",error:"Bei p ≠ 1/2 und n ≥ 1 haben nicht alle Muster dasselbe Gewicht. Vergleiche nur Muster mit genau k Treffern."},
    choose:{text:"Es gibt C(n,k) solche Teilmengen. Die Reihenfolge beim Auswählen ist unerheblich.",needs:["places"],early:"Nenne zuerst die Menge, deren Elemente du auswählst."},
    weight:{text:"Jeder passende Weg hat daher mit gleichem p das Gewicht pᵏ · (1 − p)ⁿ⁻ᵏ.",needs:["product","places"],early:"Begründe sowohl die Multiplikation als auch die Anzahl der Faktoren."},
    add:{text:"Die Muster schließen einander aus und bilden zusammen genau das Ereignis X = k. Wir addieren ihre Gewichte.",needs:["places"]},
    places:{text:"Wähle die k Trefferplätze unter den n nummerierten Plätzen. Die übrigen n − k Plätze sind Nieten. So entsteht jedes passende Muster genau einmal."},
    order:{text:"Für den ersten Treffer gibt es n Plätze, für den zweiten n − 1 und so weiter. Diese geordneten Wahlen zählen die Muster genau einmal.",error:"Für zwei Treffer ergeben die Wahlen 1 dann 3 und 3 dann 1 dasselbe Muster. Die Treffer sind untereinander nicht nummeriert."},
    result:{text:"Somit ist P(X = k) = C(n,k) · pᵏ · (1 − p)ⁿ⁻ᵏ.",needs:["choose","weight","add"],early:"Zahl der Muster, Gewicht je Muster und die erlaubte Addition müssen vorher begründet sein."}
  },
  hint:"Trenne das Zählen der Wege von ihrem Gewicht. Die Permutationen innerhalb der k Treffer und innerhalb der n − k Nieten verändern das Muster nicht.",
  solution:"Jede k-elementige Teilmenge der Plätze beschreibt genau eine passende Folge. Aus n! Anordnungen erhält man durch Division durch k! und (n − k)! genau C(n,k) Folgen. Jede wiegt wegen der unabhängigen Versuche k Faktoren p und n − k Faktoren 1 − p. Verschiedene Folgen sind unvereinbar. Die Summe ihrer gleichen Wahrscheinlichkeiten ist C(n,k) · pᵏ · (1 − p)ⁿ⁻ᵏ. Eine leere Faktorengruppe trägt das leere Produkt 1 bei.",
  criteria:["Ich ordne jeder Auswahl genau eine Folge zu.","Ich begründe die Anzahl C(n,k) ohne Doppelzählung.","Ich nutze Unabhängigkeit und konstantes p für das Weggewicht.","Ich begründe die Summe durch disjunkte Fälle und erhalte die Formel."]});
function empty({ctx,p,model}){
  tray(ctx,380,122,470,[0,0,0,0]);
  for(let i=0;i<4;i++)label(ctx,model.done?"2/3":"1 − p",380+(i-1.5)*110.2,238,{size:31,color:p.ink});
  if(model.done)notation(ctx,p,[pow(parens("2/3"),4),"= 16/81"],380,330,{size:44,ink:p.mark});
  else label(ctx,"Wie oft gibt es dieses Muster?",380,326,{size:29,color:p.mark});
}
exercise({decoration:false,
  lead:"Vier Samen keimen unabhängig mit derselben Wahrscheinlichkeit p. X zählt die Keimlinge. Kannst du die Formel für genau k Treffer bei n Versuchen aus dem Beet heraus begründen?",
  steps:[{tag:"Auswahl",title:"Genau zwei grüne Plätze",question:"Markiere alle passenden Beete. Ein grüner Platz steht für eine Eins, ein ungekeimtes Korn für eine Null. Weshalb zählt die Wahl der Plätze 1 und 3 nur einmal?",
    widget:select,validate:({picked=[]})=>{
      const bad=picked.find(i=>rows[i].k!==2);
      if(bad!==undefined)return "Im Muster "+rows[bad].bits.join(" ")+" stehen "+rows[bad].k+" Einsen.";
      if(picked.length!==Number(group.count))return "Ein Muster fehlt noch. Halte den ersten grünen Platz fest und variiere den zweiten rechts davon.";
    },
    fields:[choice("why","Platzwahl",{same:"Die Auswahl 3 dann 1 beschreibt genau dasselbe Beet wie 1 dann 3.",order:"Beide Reihenfolgen sind verschiedene Beete. Wir lassen eines davon weg.",half:"Jedes Muster ist gleich wahrscheinlich."},"same",{wrong:"Prüfe, ob sich die sichtbaren Plätze ändern, wenn du sie in umgekehrter Reihenfolge markierst."})],
    hint:"Vom ersten Platz aus sind drei Paare möglich, vom zweiten aus noch zwei, vom dritten aus noch eines.",
    solution:"Die sechs Platzpaare sind 12, 13, 14, 23, 24 und 34. Die Ziffern bezeichnen Plätze. Von 4 · 3 geordneten Wahlen gehören jeweils zwei zum selben Muster, also bleiben 4 · 3 / 2 = 6."},
    {tag:"Gewicht",title:"Ein Muster und alle passenden Muster",question:"Gib für das Muster 1010 einen Term in p an. Nutze * für mal und ^ für hoch. Rechne danach mit p = 1/3. Wie groß sind die Chance auf genau 1010 und die Chance auf genau zwei Keimlinge?",
      paper:"linen",paint({ctx,p,model}){
        tray(ctx,380,103,431,[1,0,1,0]);
        for(const [i,t] of ["p","1 − p","p","1 − p"].entries())label(ctx,t,231+99*i,218,{size:31,color:p.ink});
        if(model.done)notation(ctx,p,["6 · ",pow("p",2)," · ",pow(parens("1 − p"),2)],380,321,{size:43,ink:p.mark});
      },alt:"Vier Plätze mit dem Muster Treffer, Niete, Treffer, Niete. Unter jedem steht sein Faktor.",
      fields:[term("formula","P(1010) als Term","p","p^2*(1-p)^2",{wrong:"Für diesen einen Weg gehören genau vier Faktoren zusammen. Der Faktor sechs gilt erst für die Summe der Wege."}),
        number("one","P(1010) für p = 1/3",String(group.path),{wrong:"Die Nieten haben Chance 2/3. Quadriere beide Chancen und multipliziere."}),
        number("all","P(X = 2) für p = 1/3",String(group.mass),{wrong:"Addiere das Gewicht jedes der sechs verschiedenen Muster."})],
      hint:"Die Reihenfolge der Faktoren ändert das Produkt nicht. X = 2 enthält alle sechs Muster mit genau zwei Einsen.",
      solution:"P(1010) = p·(1 − p)·p·(1 − p) = p²(1 − p)². Bei p = 1/3 sind das 4/81. Alle sechs disjunkten Muster zusammen haben Wahrscheinlichkeit 24/81 = 8/27."},
    illustrated(proofStep,{paper:"linen",alt:"Die Binomialformel setzt sich aus der Anzahl der Muster und den beiden Faktorengruppen für Treffer und Nieten zusammen.",
      paint({ctx,p}){
        label(ctx,"P(X = k)",380,53,{color:p.ink,size:36,face:"Fraunces"});
        binomialMass(ctx,p,{y:191,size:48});
      }}),
    {tag:"Rand",title:"Ein Beet ohne Treffer",paper:"meadow",paint:empty,alt:"Vier Plätze, auf denen kein Samen gekeimt ist.",question:"Nutze die Herleitung bei k = 0. Wie viele Muster gibt es dann bei n Versuchen? Berechne die Wahrscheinlichkeit für keinen Treffer bei vier unabhängigen Versuchen mit p = 1/3.",
      fields:[number("patterns","Muster bei k = 0",1,{wrong:"Auch die leere Auswahl ist eine Möglichkeit. Schreibe die Folge aus lauter Nullen hin."}),
        number("none","P(X = 0)",String(successGroup(4,new Q(1,3),0).mass),{wrong:"Viermal hintereinander muss eine Niete auftreten. Jede hat Wahrscheinlichkeit 2/3."})],
      hint:"C(n,0) zählt die Möglichkeit, keinen Platz zu wählen. Es bleibt nur das Produkt der n Nietenchancen.",
      solution:"Es gibt genau eine leere Auswahl. P(X = 0) = (1 − p)ⁿ. Im Beispiel ist das (2/3)⁴ = 16/81. Am anderen Rand k = n bleibt ebenfalls nur ein Muster, mit Wahrscheinlichkeit pⁿ."}
  ]});
