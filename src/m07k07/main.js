import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { bins } from "../../shared/math/tasks/bins.js";
import { diceTable } from "../../shared/math/view/dice-table.js";
import { allocation,sums } from "../../shared/math/models/sum-game.js";
import { label,box,line } from "../../shared/math/view/draw.js";

const grid=diceTable();
const game=bins({items:sums,groups:{A:"A",B:"B"},paper:"linen",title:"Augensummen verteilen",
 alt:"Raster der 36 gleich wahrscheinlichen Paare mit ihren Augensummen. Zuteilungen zeigen A im Kreis und B im Quadrat.",
 describe:rules=>{
   const counts=allocation(rules);
   return "A hat "+counts.A+" Paare, B hat "+counts.B+". Noch offen sind "+counts.open+" Paare.";
 },
 paint({ctx,p,model}){
   const rules=model.assigned;
   const {A,B}=allocation(rules);
   grid.paint(ctx,p,{side:(a,b)=>rules[a+b]});
   label(ctx,"Gewinnpaare",576,66,{size:31,color:p.ink,face:"Fraunces"});
   for(const [i,n] of [A,B].entries()){
     const y=128+106*i,ink=i?p.mark:p.other;
     label(ctx,"AB"[i]+"    "+n+" von 36",575,y,{size:27,color:ink});
     box(ctx,447,y+29,256,26,p.soft,5);
     if(n)box(ctx,447,y+29,256*n/36,26,ink,4);
     line(ctx,[[575,y+19],[575,y+65]],p.ink,3);
   }
   label(ctx,"Strich bei der Hälfte",575,343,{size:22,color:p.ink});
 }});
exercise({decoration:false,lead:"Ein roter und ein blauer Würfel fallen fair und unabhängig. Jede Summe von 2 bis 12 soll genau einer Person den Sieg bringen.",
 steps:[{title:"Gib beiden dieselbe Chance",widget:game,
  question:"Verteile jede Augensumme auf A oder B. Antippen wechselt die Zuordnung, ein zweiter Druck auf dieselbe Taste löst sie. Finde eine faire Aufteilung und begründe sie.",
  fields:[number("pairs","Gewinnpaare je Person",18,{wrong:"Zähle die Felder. Ein Spielzug liefert genau eines der 36 möglichen Paare."}),
    number("p","Gewinnchance für A als Bruch","1/2",{wrong:"Setze die Zahl der Gewinnpaare für A ins Verhältnis zu 36."}),
    choice("proof","Woran erkennst du Fairness?",{
      same:"A und B erhalten gleich viele verschiedene Summen.",
      weight:"Beide erhalten gleich viele der gleich wahrscheinlichen geordneten Paare.",
      trial:"Bei zehn Spielzügen müssen beide genau fünfmal gewinnen."},"weight",
      {wrong:"Eine Summe kann ein einziges Feld oder einen ganzen Streifen wert sein. Und kurze Serien dürfen schwanken."})],
  validate:({bins={}})=>{
    const {A,B,fair,open}=allocation(bins);
    if(open)return "Noch fehlt die Zuordnung für die Summe "+sums.find(n=>!bins[n])+". Jede Runde braucht einen Gewinner.";
    if(!fair)return "Deine Regel ergibt "+A+" Gewinnpaare für A und "+B+" für B. Verschiebe Streifen oder tausche zwei verschieden lange gegeneinander aus.";
  },
  hint:"Versuche gerade und ungerade Summen. Kontrolliere jede Zeile. Wie viele gerade Summen kommen dort vor?",
  solution:"Deine Zuordnung gibt beiden genau 18 der 36 Paare und damit die Chance 1/2. Eine mögliche Regel teilt nach geraden und ungeraden Summen. Bei jeder roten Zahl führen drei blaue Zahlen zu jeder Seite."}],
 ending:"Ein fairer Spielzug garantiert keinen Gleichstand in zehn Runden. Auch eine kleine Gruppe von Summen kann genauso viele Paare abdecken wie eine größere."});
