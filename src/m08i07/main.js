import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { matrix } from "../../shared/math/tasks/matrix.js";
import { faces,pairs,laplace } from "../../shared/math/models/outcomes.js";
import { urn } from "../../shared/math/models/urn.js";
import { chanceTree } from "../../shared/math/view/chance-tree.js";
import { die } from "../../shared/math/material/die.js";
import { dot,label } from "../../shared/math/view/draw.js";
import { diceTable } from "../../shared/math/view/dice-table.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
const space=pairs(),hits=path=>path.filter(x=>x===6).length;
const exact=laplace(space,p=>hits(p)===1),none=laplace(space,p=>!hits(p));
const valid=exact.hits.map(q=>q.join(","));
const tree=urn({"6":1,N:5},2,{replace:true}),table=diceTable();
exercise({decoration:false,lead:"Ein roter und ein blauer Würfel sind fair und fallen unabhängig. Wann gewinnst du häufiger, bei genau einer Sechs oder bei mindestens einer?",
 steps:[{tag:"Raster",title:"Genau eine Sechs",question:"Markiere im Raster alle passenden Paare. Zählt der Sechserpasch mit?",
    widget:matrix({rows:faces,rowName:"Rot",colName:"Blau",title:"Rot in den Zeilen · Blau in den Spalten"}),
    fields:[choice("double","(6 | 6) gehört …",{one:"zu genau einer Sechs.",two:"nur zu mindestens einer Sechs.",none:"zu keinem der beiden Ereignisse."},"two",
      {wrong:"Wie viele Sechsen zeigt das Paar? „Mindestens“ lässt auch eine zweite zu."})],
    validate:({selected=[]})=>{
      if(selected.includes("6,6"))return "Im Eckfeld sind beide Würfel eine Sechs. Tippe dieses Feld noch einmal an.";
      if(selected.some(k=>!valid.includes(k)))return "Mindestens ein markiertes Paar enthält gar keine Sechs. Prüfe Zeile und Spalte.";
      if(selected.length!==valid.length)return "Es fehlt noch ein Paar. Gehe die letzte Zeile und die letzte Spalte durch.";
    },
    hint:"Suche einmal die Sechs nur beim roten, dann nur beim blauen Würfel.",
    solution:"Zu Rot 6 passen die blauen Zahlen 1 bis 5. Umgekehrt passen zu Blau 6 die roten Zahlen 1 bis 5. Das sind 10 der 36 Felder."},
  {tag:"Wege",title:"Zwei Pfade treffen genau",question:"Im Baum kommt zuerst Rot, dann Blau. N bedeutet eine beliebige Zahl außer 6. Berechne die Wahrscheinlichkeiten der beiden passenden Wege und ihre Summe.",
    alt:"Die erste Ebene steht für Rot, die zweite für Blau. An jeder Gabel hat die Sechs die Chance 1/6 und N die Chance 5/6. Gesucht sind 6N und N6.",
    paper:"linen",paint({ctx,p,model}){
      const match=n=>n.path[0]!==n.path[1];
      chanceTree(ctx,p,tree,{unit:50,focus:match,totals:n=>Number(model.done&&match(n)),token:(g,p,q,n)=>{
        const red=n.path.length===1;
        if(n.path.at(-1)==="6")die(g,6,...q,22,{tone:red?"red":"blue"});
        else{
          dot(g,...q,23,red?"#973e26":"#18506a");
          label(g,"N",q[0],q[1],{size:24,color:"#fff4dc"});
        }
      }});
    },
    fields:[number("red","P(6N)","5/36",{wrong:"Eine bestimmte rote Zahl und fünf Möglichkeiten bei Blau. Multipliziere 1/6 mit 5/6."}),
      number("blue","P(N6)","5/36",{wrong:"Beim Tausch der Würfel wird die Reihenfolge der Faktoren vertauscht."}),
      number("one","P(genau eine Sechs)",exact.probability.toString(),{wrong:"Die Reihenfolgen schließen einander aus. Addiere die beiden Pfadwahrscheinlichkeiten."})],
    solution:"P(6N) = 1/6 · 5/6 und P(N6) = 5/6 · 1/6. Die Summe ist 10/36 = 5/18. Im Raster sind das genau die zehn Felder."},
  {tag:"Gegenereignis",title:"Mindestens eine Sechs",question:"Rechne nun über das Gegenereignis. Wie groß ist der Abstand zwischen den beiden Gewinnchancen?",
    widget:reveal({paper:"tide",alt:"Zwei farbige Würfel und das Raster der 36 gleich wahrscheinlichen Paare.",
      explain:"Im Block ohne Sechs liegen 25 Paare. Die restlichen elf enthalten mindestens eine Sechs.",
      paint({ctx,p,m,model}){
        table.paint(ctx,p,{mode:"empty",select:(a,b)=>model.show&&a!==6&&b!==6,write:(a,b,ink)=>{
          if(model.show&&a!==6&&b!==6)dot(ctx,0,0,7,ink);
        }});
        die(ctx,4,504,102,51,{tone:"red",angle:-.13});
        die(ctx,2,643,102,51,{tone:"blue",angle:.13});
        label(ctx,"keine Sechs",575,228,{size:31,color:p.ink});
        if(m.range(0,1.3)===1)label(ctx,"5 · 5 = 25",575,297,{size:32,color:p.other});
      }}),
    fields:[number("none","P(keine Sechs)",none.probability.toString(),{wrong:"Beide Würfel müssen N zeigen. Die Chance dafür ist 5/6 · 5/6."}),
      number("some","P(mindestens eine Sechs)","11/36",{wrong:"Ziehe die Wahrscheinlichkeit für keine Sechs von 1 ab."}),
      number("diff","Mehrchance gegenüber genau einer Sechs","1/36",{wrong:"Welches einzelne Paar kommt hinzu?"})],
    solution:"Keine Sechs hat die Chance 25/36. Also gilt P(mindestens eine) = 1 − 25/36 = 11/36. Das zusätzliche Feld (6 | 6) trägt genau 1/36 bei."}],
  ending:"Das Raster unterscheidet jede Augenzahl. Der Baum bündelt pro Würfel fünf davon zu N. Deshalb hat N fünfmal so viel Gewicht wie die Sechs."});
