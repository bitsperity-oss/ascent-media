import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { collection } from "../../shared/math/tasks/collection.js";
import { patterns,successGroup } from "../../shared/math/models/bernoulli.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { bench,shadow } from "../../shared/math/material/bench.js";
import { sapling } from "../../shared/math/material/sapling.js";
import { binomialMass } from "../../shared/math/view/binomial-mass.js";
import { label,box,line } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { decimal } from "../../shared/math/view/plot.js";

const law=successGroup(6,.7,4),tray=seedTray(6),room=bench("dawn",202);
const rows=patterns(6).filter(r=>r.k===4);
const pots=[1,2,3,4,5,6];
function windowBox({ctx,model}){
  room(ctx,()=>{
    for(const i of pots){
      const on=model.selected.includes(i),x=115+106*(i-1);
      shadow(ctx,x,332,51,19);
      const clay=gradient(ctx.createLinearGradient(x-40,0,x+40,0),"#804023","#e4a96b","#bf683a","#793719");
      box(ctx,x-39,227,78,100,clay,17,"#673219");
      box(ctx,x-45,209,90,25,clay,7,"#754127");
      box(ctx,x-40,210,80,10,"#5a361d",5);
      if(on)sapling(ctx,x,216,119+i%3*24,i*37);
      else box(ctx,x-11,203,22,12,"#ffd78a",7);
      box(ctx,x-22,252,44,47,on?"#214d34":"#fff0d4",9);
      label(ctx,i,x,276,{size:31,color:on?"#fff0d4":"#4e311c"});
    }
  });
}
const choiceOfPots=collection({items:pots,label:"Saatplätze am Fenster",paper:"meadow",
  name:i=>"Topf "+i,position:i=>({x:115+106*(i-1),y:209,w:102,h:256}),
  paint:windowBox,summary:list=>"Keimlinge   "+list.length+" von 6"});
function allCases({ctx,p}){
  for(const [i,r] of rows.entries()){
    const x=145+235*(i%3),y=45+77*Math.floor(i/3);
    tray(ctx,x,y,220,r.bits);
  }
  for(const x of [262,497])line(ctx,[[x,23],[x,374]],p.grid,2);
}
exercise({decoration:false,
  lead:"Am Fenster stehen sechs nummerierte Töpfe mit je einem Samen. Wir nehmen an, dass jeder bis zum Stichtag unabhängig mit Wahrscheinlichkeit 70 % keimt. X zählt die Keimlinge.",
  steps:[{tag:"Ein Beet",title:"Entwirf eine Anordnung mit vier Keimlingen",question:"Markiere genau vier Töpfe. Welche Wahrscheinlichkeit hat genau deine Anordnung? Gib auch die Chance an, dass ein einzelner Topf leer bleibt. Rechne mit Zahlen zwischen 0 und 1.",
    widget:choiceOfPots,
    validate:({picked=[]})=>picked.length===4?null:"Du hast "+picked.length+" Töpfe markiert. Zu diesem Ereignis gehören genau vier Keimlinge.",
    fields:[number("q","Ein Samen keimt nicht","0.3",{wrong:"Ziehe die Trefferchance von eins ab."}),
      number("path","Dieses eine Muster",String(law.path),{wrong:"Multipliziere viermal mit 0,7 und zweimal mit 0,3. Noch sind die Plätze fest."})],
    hint:"Die Töpfe sind unterscheidbar. An vier festgelegten Plätzen muss der Samen keimen und an den anderen beiden darf er nicht keimen.",
    solution:"Die Gegenchance ist 1 − 0,7 = 0,3. Die ausgewählte Folge wiegt 0,7⁴ · 0,3² = 0,021609. Jeder andere Satz von vier festen Plätzen hätte dieselbe Wahrscheinlichkeit."},
    {tag:"Platzwahl",title:"Zähle über das, was fehlt",question:"In jedem Kasten bleiben zwei Plätze ohne Keimling. Zähle sie zuerst in einer Reihenfolge. Wie viele Muster bleiben nach dem Entfernen aller Doppelzählungen?",
      paper:"linen",paint:allCases,alt:"Fünf Reihen mit je drei verschiedenen Beeten. In jedem Beet sind genau zwei Plätze ohne Keimling.",
      fields:[number("order","Geordnete Wahlen der beiden freien Plätze",30,{wrong:"Für den ersten Platz gibt es sechs Möglichkeiten, für den zweiten fünf."}),
        number("ways","Verschiedene Muster",String(law.count),{wrong:"Die Auswahl (2, 5) führt zum gleichen Beet wie (5, 2)."}),
        choice("same","Warum ist C(6, 2) = C(6, 4)?",{half:"Weil alle Muster Wahrscheinlichkeit 1/2 haben.",complement:"Das Paar ohne Keimling legt die vier anderen Plätze eindeutig fest und umgekehrt.",identity:"Für sechs Töpfe sind alle Binomialkoeffizienten gleich."},"complement",{wrong:"Streiche zwei Töpfe. Wie viel Wahl hast du jetzt noch bei den vier übrigen?"})],
      hint:"Markiere das Komplement. Es ist egal, ob du die beiden leeren Töpfe von links oder von rechts aufzählst.",
      solution:"Die geordnete Auswahl ergibt 6 · 5 = 30. Für jedes Paar gibt es zwei Reihenfolgen. 30/2 = 15 = C(6, 2) = C(6, 4). Diese Rechnung hängt nicht von der Keimchance ab."},
    {tag:"Zusammen",title:"Ein Angebot für vier Jungpflanzen",question:"Berechne die Wahrscheinlichkeit für genau vier Keimlinge als Dezimalzahl und als Prozentwert, jeweils ohne Rundung. Jemand bestellt mindestens vier. Was fehlt dann in deiner Rechnung?",
      paper:"meadow",paint({ctx,p,model}){
        binomialMass(ctx,p,{n:6,k:4,missing:2,hit:"0,7",miss:"0,3",size:49,y:159});
        label(ctx,model.done?"P(X = 4) = "+decimal(law.mass.number(),6):"P(X = 4) = ?",380,335,{size:35,color:p.ink});
      },alt:"Sechs über vier zählt die Platzwahlen. Die Potenzen enthalten die unabhängigen Treffer und die beiden Nieten.",
      fields:[number("exact","P(X = 4)",String(law.mass),{wrong:"Die 15 passenden Folgen sind disjunkt. Multipliziere das Gewicht von einer mit 15."}),
        number("percent","Anteil",String(law.mass.mul(100)),{unit:"%",wrong:"Multipliziere die Dezimalwahrscheinlichkeit mit 100."}),
        choice("minimum","Mindestens vier",{up:"P(X = 5) und P(X = 6) müssen noch hinzu.",same:"Genau vier genügt als Rechnung.",down:"Die Fälle X = 0 bis 3 kommen hinzu."},"up",{wrong:"Auch bei fünf oder sechs Keimlingen kannst du vier liefern."})],
      hint:"15 · 0,7⁴ · 0,3². Rechne bis zum Schluss ohne Zwischenrundung. „Mindestens“ schließt alle größeren Anzahlen ein.",
      solution:"P(X = 4) = 15 · 0,021609 = 0,324135 = 32,4135 %. Der Faktor 15 zählt die Anordnungen. Die Potenzen kommen von vier Erfolgen und zwei Misserfolgen. Für mindestens vier kommen die Fälle fünf und sechs hinzu."},
    {tag:"Licht",title:"Ein Topf steht im Schatten",question:"Jetzt keimt der Samen in Topf 1 nur mit Chance 0,4. Die übrigen fünf behalten 0,7 und alle bleiben unabhängig. Vergleiche zwei konkrete Muster mit je vier Keimlingen. Bei 111100 keimt Topf 1, bei 011110 nicht. Gib die Wahrscheinlichkeit jedes Musters an.",
      paper:"linen",alt:"Zwei Reihen mit vier Keimlingen. In der ersten Reihe ist Topf 1 grün, in der zweiten ungekeimt.",
      paint({ctx,p}){
        for(const [i,s] of ["111100","011110"].entries()){
          tray(ctx,371,101+188*i,493,[...s].map(Number));
          label(ctx,s,375,170+188*i,{color:p.ink,size:26});
        }
      },
      fields:[number("on","P(111100)","0.4*0.7^3*0.3^2",{wrong:"Der erste Erfolg wiegt 0,4. Drei weitere Erfolge wiegen je 0,7, zwei Nieten je 0,3."}),
        number("off","P(011110)","0.6*0.7^4*0.3",{wrong:"Die Niete im Schatten hat Chance 0,6. Dazu kommen vier normale Erfolge und eine normale Niete."}),
        choice("rule","Darf man ein einziges gemeinsames Weggewicht mit 15 multiplizieren?",{yes:"Ja, die Zahl der Keimlinge ist gleich.",no:"Nein, das Gewicht hängt jetzt davon ab, ob Topf 1 keimt."},"no",{wrong:"Vergleiche die beiden Produkte. Unabhängigkeit sichert die Produktregel, aber keine gleichen Trefferchancen."})],
      hint:"Prüfe den ersten Faktor getrennt. Für jede Eins in den restlichen fünf Stellen setzt du 0,7 ein, für jede Null 0,3.",
      solution:"0,4 · 0,7³ · 0,3² = 0,012348, dagegen 0,6 · 0,7⁴ · 0,3 = 0,043218. Die Modelle unterscheiden sich für Topf 1. Für genau vier musst du die zehn Muster mit keimendem ersten Samen und die fünf übrigen mit ihren jeweiligen Gewichten addieren."}
  ]});
