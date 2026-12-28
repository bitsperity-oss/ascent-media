import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { countTable } from "../../shared/math/tasks/count-table.js";
import { recordsOf } from "../../shared/math/models/contingency.js";
import { fourFields } from "../../shared/math/view/contingency.js";
import { spruce } from "../../shared/math/material/spruce.js";
import { dot,line,label,box } from "../../shared/math/view/draw.js";
import { gradient,layer } from "../../shared/math/view/surface.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const records=Array.from({length:60},(_,i)=>({id:i,near:i<20,moss:i<20?i%2===0:i%8===0}));
const data=recordsOf(records,d=>d.near,d=>d.moss);
const names={rows:["am Bach","abseits"],columns:["Moos","kein Moos"]};
const crown=spruce(99);
const at=i=>[51+i%10*72+(Math.floor(i/10)%2)*9,62+Math.floor(i/10)*53+(i>=10?23:0)+(i>=20?21:0)];
const map=layer(760,400,ctx=>{
  box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,399),"#acc895","#739e81","#d1c67c","#d7b768"));
  const path=Array.from({length:101},(_,i)=>[i*7.7,79+6*Math.sin(i/9)+2*Math.sin(i*.62)]);
  for(const [w,c] of [[30,"#846932"],[23,"#d5ebb2"],[18,"#3d8b94"],[9,"#87bfc3"]])line(ctx,path,c,w);
  line(ctx,path,"#effbc8",2,[11,24]);
  line(ctx,[[0,152],[760,152]],"#654629",2.4,[10,7]);
  for(const {id} of records){
    const [x,y]=at(id);crown(ctx,x,y,45);
  }
},1.7);
function stand({ctx,model}){
  ctx.drawImage(map,0,0,760,400);
  if(model.done)for(const d of records){
    if(d.moss){
      const [x,y]=at(d.id);dot(ctx,x+12,y-11,9,"#fbd461","#61381d",3);
    }
  }
  box(ctx,248,363,264,34,"#132e29ec",14);
  label(ctx,model.done?"Gold markiert Moos":"60 erfasste Bäume",380,380,{size:22,color:"#ffedc7"});
}
const sheet=countTable({table:data,...names,caption:"Anzahl der Bäume",
  editable:{"00":"In der Beschreibung stehen zehn mit beiden Merkmalen.","01":"Am Bach stehen zwanzig. Wie viele von ihnen haben kein Moos?","10":"Ziehe von allen Moosbäumen die am Bach ab.","11":"Wie viele Bäume stehen abseits? Ziehe davon alle abseitigen Bäume mit Moos ab.","12":"Von 60 Bäumen stehen 20 am Bach.","21":"Die zweite Spalte fasst alle Bäume ohne Moos zusammen."},
  visual:{paper:"meadow",paint:stand,alt:"Sechs Reihen mit je zehn Bäumen. Zwei Reihen stehen am Bach, die anderen vier abseits. Nach der Lösung markieren goldene Punkte die Bäume mit Moos."}});
exercise({decoration:false,
 lead:"Von 60 Bäumen stehen 20 am Bach. 15 tragen Moos, davon 10 am Bach. Jeder Baum wird mit derselben Wahrscheinlichkeit ausgewählt. B steht für Bachnähe, M für Moos.",
 steps:[
 {tag:"Vier Felder",title:"Stimme die Ränder ab",question:"Ergänze die vier inneren Felder und beide fehlenden Randsummen. Zähle jeden Baum genau einmal. Wie viele Bäume haben mindestens eines der beiden Merkmale?",
  ...sheet,fields:[number("union","Bachnähe oder Moos oder beides",25,{wrong:"Addiere 20 und 15. Dabei zählst du die zehn gemeinsamen Bäume doppelt. Alternativ nimm alle außer den 35 ohne beide Merkmale."})],
  hint:"Beginne mit der Schnittmenge. Ziehe sie einmal von der ersten Zeilensumme und einmal von der ersten Spaltensumme ab.",
  solution:"Am Bach sind es 10 mit und 10 ohne Moos. Abseits sind es 5 mit und 35 ohne Moos. Insgesamt stehen 40 abseits und 45 tragen kein Moos. 20 + 15 − 10 = 25 Bäume erfüllen mindestens eine Bedingung."},
 {tag:"Auswahl",title:"Wechsle die Auswahl",question:"Berechne die Anteile als Brüche. Beginne mit allen Bäumen. Beschränke die Auswahl dann auf die Bäume am Bach. Kehre zum Schluss die Bedingung um.",
  paper:"linen",alt:"Am Bach zehn mit und zehn ohne Moos. Abseits fünf mit und 35 ohne Moos.",
  paint({ctx,p,model}){
    fourFields(ctx,p,data,{...names,unit:"Bäume",y:20,h:65,row:0,numerator:[0,0]});
    notation(ctx,p,["P(M | B)","=",frac(model.done?10:"?",model.done?20:"?")],380,333,{size:36});
  },
  fields:[number("m","P(M)","1/4",{wrong:"15 von allen 60 tragen Moos."}),
    number("mb","P(M | B)","1/2",{wrong:"Nur die zwanzig Bäume am Bach sind noch möglich."}),
    number("bm","P(B | M)","2/3",{wrong:"Die gegebene Bedingung ist Moos. Wie viele der 15 Moosbäume stehen am Bach?"}),
    choice("dep","Sind B und M unabhängig?",{yes:"Ja, weil es gleich viele Bäume am Bach mit und ohne Moos gibt.",no:"Nein. Der Anteil mit Moos am Bach weicht vom Anteil mit Moos insgesamt ab."},"no",{wrong:"Vergleiche P(M | B) mit P(M), nicht die beiden Felder in einer Zeile."})],
  hint:"Unabhängigkeit bei P(B) > 0 bedeutet, dass die Information B die Wahrscheinlichkeit von M nicht ändert.",
  solution:"P(M) = 15/60 = 1/4. Aber P(M | B) = 10/20 = 1/2. Das ist doppelt so viel. B und M sind in der Auswahl abhängig. Die umgekehrte Bedingung ergibt 10/15 = 2/3."},
 {tag:"Vergleich",title:"Wie sähe Unabhängigkeit aus?",question:"Lass beide Randsummen gleich. Wie viele der 60 Bäume müssten für Unabhängigkeit zugleich am Bach stehen und Moos tragen? Welche Aussage ist durch die tatsächlichen Zahlen gedeckt?",
  paper:"dusk",alt:"Für Unabhängigkeit muss die Wahrscheinlichkeit beider Merkmale das Produkt der Einzelwahrscheinlichkeiten sein.",
  paint({ctx,p,model}){
    notation(ctx,p,"P(B ∩ M) = P(B) · P(M)",380,72,{size:40});
    notation(ctx,p,[frac(model.done?5:"?",60),"=",frac(20,60),"·",frac(15,60)],380,208,{size:43,ink:p.other});
    label(ctx,"Bei Unabhängigkeit",380,332,{size:32,color:p.ink});
  },
  fields:[number("count","Gemeinsame Bäume bei Unabhängigkeit",5,{wrong:"Ein Viertel aller Bäume trägt Moos. Wie viele wären das unter den zwanzig am Bach?"}),
    choice("cause","Was zeigen die erhobenen Daten?",{c:"Die Bachnähe verursacht den Moosbewuchs.",s:"Die Merkmale hängen in dieser Gruppe zusammen. Andere Einflüsse wie Schatten sind nicht ausgeschlossen.",r:"Die Hälfte aller Bäume im Wald trägt Moos."},"s",{wrong:"Die Tabelle enthält zwei Merkmale der erfassten Bäume. Andere mögliche Einflüsse wurden nicht getrennt untersucht."})],
  hint:"Multipliziere P(M | B) = P(M) mit P(B). Die linke Seite wird P(B ∩ M). Rechne den nötigen Anteil auf sechzig Bäume um.",
  solution:"Bei Unabhängigkeit wäre P(B ∩ M) = (20/60) · (15/60) = 1/12, also fünf von sechzig. Beobachtet wurden zehn. Das ist ein Zusammenhang in dieser Gruppe. Ob und wodurch der Standort den Bewuchs beeinflusst, bleibt offen."}
 ]});
