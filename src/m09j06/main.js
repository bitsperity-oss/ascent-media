import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";
import { choose,ordered } from "../../shared/math/models/counting.js";
import { binomialIdentity } from "../../shared/math/view/binomial.js";
import { frac } from "../../shared/math/view/notation.js";

const names=[..."ABCDEF"];
function grid({ctx,p,m,model}){
  for(const [i,t] of names.entries()){
    const x=88+i*57;
    label(ctx,t,x,32,{size:24,color:p.ink});
    label(ctx,t,31,x-8,{size:24,color:p.ink});
    for(const [j,key] of names.entries()){
      const y=80+j*57;
      if(j===i){line(ctx,[[x-11,y+11],[x+11,y-11]],p.ink,2.4);continue;}
      const pair=i+j===1;
      const hidden=model.show&&j>i?m.range(1.7,3.8)*.83:0;
      group(ctx,{opacity:1-hidden},()=>{
        box(ctx,x-26,y-25,52,50,pair?p.glow:p.soft,7,pair?p.mark:p.grid);
        label(ctx,key+t,x,y,{size:23,color:p.ink});
      });
    }
  }
  label(ctx,"AB   und   BA",563,94,{size:33,color:p.ink});
  label(ctx,model.show?"ein Team":"zwei Teams?",563,155,{color:p.mark,size:30});
  if(model.show)group(ctx,{opacity:m.range(1.6,3)},()=>{
    binomialIdentity(ctx,p,570,273,6,2,frac("6 · 5",2),{width:274,size:36});
  });
}
shortTest({decoration:false,lead:"Sechs Personen A bis F gehen auf Tour. Genau zwei bilden ein Team. Beide haben dieselbe Aufgabe.",
 steps:[{title:"Zwei Namen, ein Team?",question:"Zähle zuerst alle Listen aus zwei verschiedenen Personen, bei denen die Reihenfolge zählt. Ermittle dann die Zahl der Zweierteams und begründe den Unterschied.",
  widget:reveal({paint:grid,paper:"meadow",duration:4,alt:"Sechs mal sechs Felder. Gleiches mit Gleichem ist gesperrt. AB und BA sind hervorgehoben.",
    explain:"Zu AB gehört BA als gespiegelter Eintrag. Oberhalb der Diagonale bleibt je ein Eintrag pro Team."}),
  fields:[number("lists","Geordnete Listen",String(ordered(6,2)),{wrong:"Für die erste Person gibt es sechs Möglichkeiten. Dieselbe Person kann nicht noch einmal dazukommen."}),
    number("teams","Verschiedene Teams",String(choose(6,2)),{wrong:"Sind A mit B und B mit A wirklich verschiedene Teams?"}),
    choice("why","Begründung",{twice:"Jedes Team steht in genau zwei Reihenfolgen in der Liste.",three:"Für jedes Team gibt es drei gleichwertige Listen.",always:"Bei der Auswahl zweier Personen wird immer halbiert, unabhängig von den Rollen."},"twice",{wrong:"Prüfe, wie oft das Team aus A und B vorkommt. Spiele auch die Möglichkeit verschiedener Aufgaben durch."})],
  hint:"Die Liste AB tauscht nur ihre Reihenfolge, wenn du BA schreibst. Teams haben hier keine Rollen.",
  solution:"Es gibt 6 · 5 = 30 Listen. Jede besteht aus zwei verschiedenen Namen und hat genau eine umgekehrte Liste. Damit stehen 30/2 = 15 Teams fest."}]},
 {title:"Zwei verschiedene Aufgaben",question:"Aus fünf Personen wählen wir eine für die Karte und eine andere für den Kompass. Wie viele Besetzungen sind möglich? Wie viele Zweierteams wären es ohne Rollen?",
  fields:[number("roles","Karte und Kompass",20,{wrong:"Nach der Wahl für die Karte bleiben vier Personen für den Kompass."}),
    number("plain","Ohne Rollen",10,{wrong:"Wie viele Besetzungen passen zu demselben Paar?"}),
    choice("change","Wenn die beiden ihre Aufgaben tauschen …",{new:"bleibt das Paar gleich, die Besetzung ändert sich.",same:"bleiben Paar und Besetzung gleich."},"new",{wrong:"Wer hält nach dem Tausch die Karte?"})],
  hint:"Lege erst die Person für die Karte fest. In einer bloßen Zweiergruppe verschwindet die Information über die Aufgaben.",
  solution:"5 · 4 = 20 Besetzungen. Zu jedem Paar gehören zwei davon. Ohne Rollen gibt es 10 verschiedene Teams."});
