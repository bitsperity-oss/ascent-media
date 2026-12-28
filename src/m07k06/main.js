import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { matrix } from "../../shared/math/tasks/matrix.js";
import { faces,pairs,sum,laplace } from "../../shared/math/models/outcomes.js";
import { diceTable } from "../../shared/math/view/dice-table.js";
import { label,line,group,box } from "../../shared/math/view/draw.js";
import { die } from "../../shared/math/material/die.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const table=diceTable();
function collect(target){
  const event=laplace(pairs(),v=>sum(v)===target);
  const keys=event.hits.map(v=>v.join(","));
  return {tag:"Summe "+target,title:"Alle Wege zur "+(target===7?"Sieben":"Zwei"),
    question:"Markiere jedes Feld mit der Augensumme "+target+". Berechne die Wahrscheinlichkeit dieser Summe als Bruch.",
    widget:matrix({rows:faces,rowName:"Rot",colName:"Blau",title:"Rot in den Zeilen · Blau in den Spalten",
      describe:v=>v.length?"Deine Paare    "+v.map(k=>"("+k.replace(","," | ")+")").join("  "):"Wähle passende Felder im Raster."}),
    fields:[number("chance","P(Summe "+target+")",event.probability.toString(),{
      wrong:"Setze die Zahl deiner passenden Felder ins Verhältnis zur Zahl aller gleich wahrscheinlichen Paare."})],
    validate:({selected=[]})=>{
      const bad=selected.find(id=>!keys.includes(id));
      if(bad){
        const [r,b]=bad.split(",").map(Number);
        return "Du hast Rot "+r+" und Blau "+b+" gewählt. Zusammen sind das "+(r+b)+" Augen. Tippe das Feld zum Entfernen erneut an.";
      }
      if(!selected.length)return "Zeige deinen Rechenweg im Raster. Beginne in der ersten Zeile.";
      if(selected.length!==keys.length)return "Alle deine Markierungen stimmen. Prüfe für jede rote Zahl, ob es noch einen passenden blauen Partner gibt.";
    },
    hint:"Gib den Würfeln verschiedene Farben. Jeder Tausch zwischen Rot und Blau kann ein weiteres Feld ergeben. Eine Würfelseite zeigt mindestens eine Eins.",
    solution:target===7?"Von (1 | 6) bis (6 | 1) gibt es genau einen blauen Partner je roter Zahl. Das ergibt 6/36 = 1/6.":
      "Die einzige Möglichkeit ist (1 | 1). Sie besetzt genau eines der 36 Felder. Das Tauschen ergibt dasselbe Paar."};
}
const rare=reveal({paper:"night",duration:3.6,alt:"Zwei gesuchte Augensummen, 4 und 11. Daneben ist Platz für die passenden Würfelpaare.",
  explain:({done})=>done?"Drei Paare ergeben 4, nur zwei ergeben 11.":"Zu jeder Summe steht ein erstes Paar da. Finde die übrigen.",
  paint({ctx,p,m,model}){
    line(ctx,[[60,200],[700,200]],"#ffffff24",2);
    for(const [row,target] of [4,11].entries()){
      const y=106+188*row,hits=laplace(pairs(),v=>sum(v)===target).hits;
      label(ctx,target,102,y,{color:p.mark,size:76,face:"Fraunces"});
      if(!model.show){
        for(const [x,ink] of [[300,"#cc7041"],[460,"#4f9fb0"]]){box(ctx,x-38,y-38,76,76,ink+"33",13,ink);label(ctx,"?",x,y,{color:p.ink,size:40});}
        label(ctx,"+",380,y,{color:p.ink,size:44});
      }else for(const [i,[r,b]] of hits.entries()){
        // The hint gives one pair away. The others remain the learner's to find.
        if(i&&!model.done)break;
        const on=m.stagger(row*3+i,.5,.2,.6),x=234+182*i;
        group(ctx,{opacity:on},()=>{die(ctx,r,x,y,34,{tone:"red"});die(ctx,b,x+78,y,34,{tone:"blue"});});
      }
    }
  }});
shortTest({decoration:false,lead:"Ein roter und ein blauer Würfel. Beide sind fair, keiner beeinflusst den anderen.",
 steps:[collect(7),collect(2),{tag:"Vergleich",title:"Elf Summen, elf gleiche Chancen?",paper:"night",
   alt:"Die Summe 7 belegt sechs markierte Felder. Die Summe 2 belegt nur das Feld links oben.",
   paint({ctx,p}){
     table.paint(ctx,p,{mode:"empty",select:(a,b)=>a+b===7||a+b===2});
     label(ctx,"Summe 7",584,95,{color:p.ink,size:30});
     label(ctx,"6 von 36",584,151,{color:p.mark,size:36,face:"Fraunces"});
     label(ctx,"Summe 2",584,238,{color:p.ink,size:30});
     label(ctx,"1 von 36",584,294,{color:p.mark,size:36,face:"Fraunces"});
   },
   question:"Tom gibt jeder Summe von 2 bis 12 die Chance 1/11. Beurteile seine Rechnung.",
   fields:[number("factor","Wie oft so wahrscheinlich ist die 7 wie die 2?",6,{wrong:"Vergleiche die Zahl der markierten Ergebnisse. Beide Wahrscheinlichkeiten haben denselben Nenner 36."}),
    choice("why","Was ist gleich wahrscheinlich?",{
      count:"Die elf Summen, weil jede davon vorkommen kann.",
      pair:"Die 36 geordneten Paare, weil beide Würfel fair und unabhängig sind.",
      sorted:"Die ungeordneten Paare, weil die Farbe beim Addieren egal ist."},"pair",
      {wrong:"(1 | 6) und (6 | 1) haben dieselbe Summe, aber verschiedene Würfel zeigen die Eins."})],
   solution:"Die Summe 7 ist sechsmal so wahrscheinlich wie die Summe 2. Durch Addieren werden unterschiedlich viele gleich wahrscheinliche Ergebnisse zusammengefasst."}]}, {title:"Zwei seltene Summen",widget:rare,
  question:"Wirf einen roten und einen blauen fairen Würfel mit je sechs Seiten unabhängig voneinander. Wie viele geordnete Paare liefern die Summe 4? Vergleiche ihre Wahrscheinlichkeit mit der von Summe 11.",
  fields:[number("n","Paare mit Summe 4",3,{wrong:"Beginne mit Rot 1 und Blau 3. Zähle vertauschte Farben getrennt, falls die beiden Zahlen verschieden sind."}),
    number("four","Wahrscheinlichkeit für 4","1/12",{wrong:"Verteile die günstigen Fälle auf die 36 gleich wahrscheinlichen Paare."}),
    number("eleven","Wahrscheinlichkeit für 11","1/18",{wrong:"Es gibt keine Sieben auf dem Würfel. Welche Möglichkeiten bleiben am oberen Ende der Skala?"})],
  hint:"Schreibe alle Summen als Rot plus Blau. Für elf kann Rot nur fünf oder sechs sein.",
  solution:"Für 4 passen (1,3), (2,2), (3,1), für 11 nur (5,6), (6,5). Also gilt 3/36 = 1/12 > 2/36 = 1/18."});
