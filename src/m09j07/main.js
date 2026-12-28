import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { collection } from "../../shared/math/tasks/collection.js";
import { commitment } from "../../shared/math/tasks/commitment.js";
import { binoculars } from "../../shared/math/material/binoculars.js";
import { landscape } from "../../shared/math/material/valley.js";
import { label,dot,box,group,line } from "../../shared/math/view/draw.js";
import { choose } from "../../shared/math/models/counting.js";
import { binomialIdentity } from "../../shared/math/view/binomial.js";
import { frac,notation } from "../../shared/math/view/notation.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { arc } from "../../shared/math/view/geometry.js";

const sky=landscape(),people=[..."ABCDEFG"];
function select(items,isTeam){
  const position=(item,i)=>isTeam?{x:(i<4?110:200)+180*(i%4),y:i<4?119:279,w:152,h:150}:
    {x:146+234*i,y:225,w:181,h:206};
  return collection({key:isTeam?"picked":"glass",items,position,paper:"night",label:isTeam?"Wandergruppe":"Fernglas",
    name:v=>(isTeam?"Person ":"Fernglas für ")+v,
    summary:chosen=>chosen.length?chosen.join(" · "):isTeam?"Drei auswählen":"Eine Person auswählen",
    paint({ctx,model}){
      sky(ctx,760,400,"lake",1314);
      box(ctx,0,0,760,400,"#10313555");
      for(const [i,v] of items.entries()){
        const {x,y}=position(v,i),on=model.selected.includes(v);
        dot(ctx,x+3,y+8,54,"#38190f77");
        dot(ctx,x,y,55,on?"#ffce65":"#fef5d5","#663b20",5);
        dot(ctx,x,y,45,null,on?"#a14b1a":"#ac8055",2);
        label(ctx,v,x,y,{size:56,face:"Fraunces",color:"#273d2e"});
        if(isTeam&&on){
          dot(ctx,x+43,y+34,22,"#1b4c42");
          label(ctx,"✓",x+43,y+35,{size:26,color:"#fff5d4"});
        }
        if(!isTeam&&on)binoculars(ctx,x,y-99,43);
      }
      if(!isTeam&&!model.selected.length)binoculars(ctx,380,84,66);
    }});
}
const team=commitment({first:select(people,true),key:"team",clear:["glass"],
  accept:v=>v.picked?.length===3?[...v.picked].sort():"Wähle genau drei verschiedene Personen.",
  second:list=>select(list,false),fix:"Team übernehmen",change:"Team ändern"});
const count=String(choose(7,3)*3n);
function notebook(ctx,x,y){
  box(ctx,x-38,y-46,76,92,"#7a4526",7,"#4c2a18");
  box(ctx,x-29,y-41,62,82,"#fff6db",4);
  for(let i=0;i<5;i++)line(ctx,[[x-20,y-26+14*i],[x+24-(i%2)*13,y-26+14*i]],"#7b9a90",2.4);
}
const jobs=reveal({paper:"meadow",duration:2.6,alt:"Drei Aufgaben: Fernglas, Notizbuch und Zuhören.",
  explain:({done})=>done?"Sieben, dann sechs, dann fünf Möglichkeiten ergeben 210.":"Vergib eine Aufgabe nach der anderen. Wer schon eine hat, fällt für die nächste weg.",
  paint({ctx,p,m,model}){
    for(const [i,name] of ["Fernglas","Notizbuch","Vogelrufe"].entries()){
      const x=150+230*i;
      box(ctx,x-94,36,188,214,p.paper,16,p.grid);
      label(ctx,name,x,222,{size:27,color:p.ink});
      if(i===0)binoculars(ctx,x,126,58);
      if(i===1)notebook(ctx,x,122);
      if(i===2)for(let k=0;k<3;k++)arc(ctx,[x-34,122],24+22*k,-.75,.75,p.other,5);
      const known=model.done?m.stagger(i,.5,.1,.7):i===0&&model.show?1:0;
      label(ctx,known?["7","6","5"][i]:"?",x,300,{size:46,face:"Fraunces",color:p.mark});
      if(i<2)label(ctx,"·",x+115,300,{size:42,color:p.ink});
    }
    if(model.done)group(ctx,{opacity:m.range(1.7,2.4)},()=>label(ctx,"= 210 Besetzungen",380,363,{size:31,color:p.ink}));
  }});
exercise({decoration:false,lead:"Sieben Personen A bis G. Drei gehen zur Vogelbeobachtung. Genau eine von ihnen trägt das Fernglas. Die anderen beiden haben dieselbe Aufgabe.",
 steps:[{tag:"Besetzung",title:"Wer hat das Fernglas?",question:"Stelle eine Besetzung her. Wähle drei Personen, übernimm das Team und gib genau einer davon das Fernglas. Wie viele Besetzungen gibt es für genau dieses Team?",
  widget:team,validate:v=>{
    if(!v.team)return "Übernimm zuerst dein Team aus drei Personen.";
    if(v.glass?.length!==1||!v.team.includes(v.glass[0]))return "Markiere genau eine Person aus deinem Team für das Fernglas.";
  },
  fields:[number("roles","Besetzungen für dein festes Team",3,{wrong:"Jedes der drei Teammitglieder kann das Fernglas tragen."}),
    choice("swap","Die beiden ohne Fernglas tauschen ihre Plätze. Was ändert sich?",{new:"Das ergibt eine neue Besetzung.",same:"Die Besetzung bleibt gleich."},"same",{wrong:"Zur Besetzung gehören nur die drei Namen und die Angabe, wer das Fernglas trägt."})],
  hint:"Schreibe dein Team einmal auf. Markiere in jeder Kopie einen anderen Namen.",
  solution:"Die drei Personen sind fest. Nur die Rolle wechselt. Es gibt genau drei Möglichkeiten. Die Reihenfolge der beiden anderen zählt nicht."},
 {tag:"Team zuerst",title:"Öffne die Auswahl für alle sieben",question:"Wie viele Dreierteams gibt es ohne Rollen? Ergänze anschließend das Fernglas. Die Reihenfolge, in der du ein Team auswählst, spielt keine Rolle.",
  paper:"linen",alt:"Zähle zuerst Dreierteams aus sieben, danach die Wahl aus genau drei Personen.",
  paint({ctx,p,model}){
    binomialIdentity(ctx,p,380,122,7,3,model.done?frac("7 · 6 · 5","3 · 2 · 1"):"?",{width:412,size:53});
    notation(ctx,p,model.done?"35 · 3 = 105":"Teams  ×  3",380,298,{size:45,ink:p.mark});
  },
  fields:[number("teams","Verschiedene Teams",String(choose(7,3)),{wrong:"Jede Dreierauswahl käme unter 7 · 6 · 5 genau 3! Mal vor."}),
    number("ways","Mit Fernglasrolle",count,{wrong:"Multipliziere die Zahl der Teams mit den drei Besetzungen je Team."})],
  hint:"Teile 7 · 6 · 5 durch die Zahl der Reihenfolgen innerhalb eines Teams.",
  solution:"7 · 6 · 5 geteilt durch 6 ergibt 35. Jedes dieser Teams erlaubt drei Rollenwahlen. Das ergibt 35 · 3 = 105 Besetzungen."},
 {tag:"Fernglas zuerst",title:"Kehre die Reihenfolge um",question:"Diesmal wählen wir die Person mit dem Fernglas zuerst. Wie viele Möglichkeiten bleiben für das Paar ohne Sonderrolle? Erkläre, weshalb beide Zählwege dieselbe Menge erfassen.",
  paper:"meadow",alt:"Eine Person mit Fernglas. Aus den sechs übrigen werden zwei Begleitungen gewählt.",
  paint({ctx,p,model}){
    binoculars(ctx,124,111,68);
    label(ctx,"eine von sieben",427,110,{size:37,color:p.ink});
    binomialIdentity(ctx,p,380,277,6,2,model.done?[frac("6 · 5",2),"=",15]:"?",{width:475,size:49});
  },
  fields:[number("rest","Paare pro Person mit Fernglas",15,{wrong:"Zwei Namen aus sechs. Jede Vertauschung derselben zwei Namen ergibt dasselbe Paar."}),
    number("total","Besetzungen auf diesem Weg",count,{wrong:"Die erste Rolle kann jede der sieben Personen übernehmen."}),
    choice("reason","Warum stimmen die Ergebnisse überein?",{same:"Jedes Team mit markiertem Namen entspricht genau einer Person mit genau einem übrigen Paar und umgekehrt.",seven:"Jedes Dreierteam hat sieben Möglichkeiten für das Fernglas.",multiple:"Die Zählwege dürfen dieselbe Besetzung mehrfach zählen."},"same",{wrong:"Bilde aus der Person und dem übrigen Paar wieder ein Team. Ist noch etwas zu entscheiden?"})],
  hint:"Streiche die erste Person aus der Namensliste, ehe du die beiden anderen auswählst.",
  solution:"Es bleiben 6 · 5/2 = 15 Paare. Also 7 · 15 = 105. Team und markierter Name lassen sich ohne Informationsverlust in markierte Person und Restpaar zerlegen."},
 {tag:"Neue Rolle",title:"Jetzt kommt ein Notizbuch dazu",widget:jobs,question:"Genau eine andere Person aus dem Dreierteam führt jetzt das Notizbuch. Die dritte hört auf Vogelrufe. Wie viele Besetzungen gibt es? Prüfe deinen Weg durch Vergleich mit 105.",
  fields:[number("newRole","Zusätzlicher Faktor",2,{wrong:"Nach der Wahl für das Fernglas sind noch zwei Aufgaben zu verteilen."}),
    number("all","Vollständige Besetzungen",210,{wrong:"Zu jeder alten Besetzung gehören jetzt zwei Wahlen für das Notizbuch."})],
  hint:"Zähle geordnet. Wer trägt das Fernglas, wer schreibt, wer hört?",
  solution:"Nun macht der Tausch der beiden anderen einen Unterschied. Aus 105 werden 105 · 2 = 210 Besetzungen. Direkt sind es 7 · 6 · 5 = 210."}]});
