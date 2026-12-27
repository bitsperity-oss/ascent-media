import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { solvePair,combineRows } from "../../shared/math/models/system.js";
import { rowBalance } from "../../shared/math/view/row-balance.js";
import { ribbon } from "../../shared/math/material/ribbon.js";
import { label } from "../../shared/math/view/draw.js";
const a=[1,1,7],b=[1,-1,1],sol=solvePair(a,b);
exercise({decoration:false,lead:"I gilt mit x + y = 7. II gilt mit x − y = 1. Auf der Waage liegen Rechenkarten. Die Waage zeigt, dass gleich viel auf beiden Seiten der Gleichung steht.",
  steps:[
    {tag:"Zeilen verbinden",title:"Lass y verschwinden",
      question:"Addiere zur ersten Zeile ein Vielfaches der zweiten. Stelle den Faktor so ein, dass beim Zusammenfassen links nur ein x-Term bleibt. Halte den Schritt als ▢ · x = ▢ fest.",
      widget:afterAnswer(adjust,{paper:"linen",duration:2.5,
        alt:"Links steht oben x + y, rechts 7. Die unteren Karten stellen jeweils das Vielfache von x − y und von 1 dar.",
        controls:[{key:"k",label:"Faktor für II",min:-2,max:2,start:-1}],
        describe:({k})=>"Addiert wird die zweite Gleichung mal "+k+".",
        paint({ctx,p,m,model}){rowBalance(ctx,p,a,b,model.positions.k,m.range(.3,1.8));}}),
      validate:({k=-1})=>{
        const [x,y]=combineRows(a,b,1,k);
        if(!x.n)return "Dabei ist x verschwunden. Beachte das Minus vor dem y in Zeile II.";
        if(y.n)return "Links bleibt "+String(y)+" · y. Welcher Faktor liefert zum ersten +y genau ein −y?";
      },
      fields:[number("coef","Faktor vor x in der Summe",2,{wrong:"Addiere die beiden Faktoren vor x. Ein einzelnes x hat den Faktor 1."}),
        number("total","Rechte Seite der Summe",8,{wrong:"Die Multiplikation der zweiten Zeile gilt auch für die 1 auf ihrer rechten Seite. Addiere erst danach."})],
      hint:"Die Summe gleicher Werte bleibt auf beiden Seiten gleich. In der ersten Zeile steht +y, in der zweiten schon −y.",
      solution:"Wir addieren I und II, nehmen II also einmal. Links ergibt x + y + x − y genau 2x, rechts 7 + 1 genau 8. Die neue Zeile lautet 2x = 8."},
    {tag:"Rückweg",title:"Darf die erste Zeile weg?",
      question:"Löse 2x = 8 und bestimme mit I den zweiten Wert. Prüfe danach, ob die neue Gleichung allein schon genügt.",
      paper:"tide",alt:"Eine Karte mit x + y = 7 und eine mit 2x = 8. Darunter der Vorschlag (4 | 0).",
      paint({ctx,p}){
        ribbon(ctx,380,78,"x + y = 7",{w:465,h:97,tint:"#b9e2d5",size:45});
        ribbon(ctx,380,207,"2x = 8",{w:465,h:97,size:45});
        label(ctx,"Probe mit (4 | 0)",380,326,{color:p.ink,size:40,face:"Fraunces"});
      },
      fields:[number("x","x",sol.x),number("y","y",sol.y,{wrong:"Setze x in die erste Gleichung ein. Welcher Summand fehlt zur 7?"}),
        choice("enough","Was zeigt das Beispiel (4 | 0)?",{none:"Es erfüllt keine der beiden Karten.",both:"Es erfüllt beide Karten.",only:"Es erfüllt nur 2x = 8. Wir brauchen eine weitere Bedingung für y."},"only",{wrong:"Setze 4 für x und 0 für y ein. Vergleiche beide Seiten jeder Karte."})],
      hint:"Die neue Zeile enthält y gar nicht mehr. Was würde sich an 2x = 8 ändern, wenn du y durch null ersetzt?",
      solution:"Teilen durch zwei liefert x = 4, dann ergibt I den Wert y = 3. Auch II stimmt, denn 4 − 3 = 1. Das Paar (4 | 0) erfüllt allein die Summe, aber 4 + 0 ist nicht 7."}],
  ending:"Wir ersetzen nur II durch I + II. Mit der erhaltenen Zeile I lässt sich der Weg umkehren. Ziehe I von der Summe ab und du hast II wieder."});
