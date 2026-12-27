import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { collection } from "../../shared/math/tasks/collection.js";
import { commitment } from "../../shared/math/tasks/commitment.js";
import { binoculars } from "../../shared/math/material/binoculars.js";
import { landscape } from "../../shared/math/material/valley.js";
import { label,dot,box } from "../../shared/math/view/draw.js";
import { choose } from "../../shared/math/models/counting.js";
import { binomialIdentity } from "../../shared/math/view/binomial.js";
import { frac,notation } from "../../shared/math/view/notation.js";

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
 {tag:"Neue Rolle",title:"Jetzt kommt ein Notizbuch dazu",question:"Genau eine andere Person aus dem Dreierteam führt jetzt das Notizbuch. Die dritte hört auf Vogelrufe. Wie viele Besetzungen gibt es? Prüfe deinen Weg durch Vergleich mit 105.",
  fields:[number("newRole","Zusätzlicher Faktor",2,{wrong:"Nach der Wahl für das Fernglas sind noch zwei Aufgaben zu verteilen."}),
    number("all","Vollständige Besetzungen",210,{wrong:"Zu jeder alten Besetzung gehören jetzt zwei Wahlen für das Notizbuch."})],
  hint:"Zähle geordnet. Wer trägt das Fernglas, wer schreibt, wer hört?",
  solution:"Nun macht der Tausch der beiden anderen einen Unterschied. Aus 105 werden 105 · 2 = 210 Besetzungen. Direkt sind es 7 · 6 · 5 = 210."}]});
