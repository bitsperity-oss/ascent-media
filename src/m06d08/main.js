import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { twoPortions } from "../../shared/math/models/two-portions.js";
import { beanDays } from "../../shared/math/scenes/two-portions.js";
import { notation,frac } from "../../shared/math/view/notation.js";

const a=twoPortions(24,[1,4],[1,3],{fromRest:false});
const b=twoPortions(24,[1,4],[1,3],{fromRest:true});
const c=twoPortions(24,[1,3],[1,4],{fromRest:true});
function show(q,name,explain,formula){
  return reveal({duration:4.3,requireAnswer:true,height:364,alt:"24 Bohnen in zwei Reihen. "+name+".",explain,
    paint({ctx,p,m,model}){
      const progress=model.show?m.range(.1,2.4):0;
      beanDays(ctx,p,q,135,{progress,name:progress>.4?null:name});
      const row=progress===1?formula:[24,"−","?","−","?","=","?"];
      notation(ctx,p,row,380,293,{size:41,width:620,height:100});
    }});
}
exercise({decoration:false,steps:[
  {title:"Ein Drittel der gesamten Ernte",tag:"Ernte",
    question:"Du hast 24 Bohnen geerntet. Heute packst du ein Viertel ein, morgen ein Drittel der gesamten Ernte. Welche Rechnung ergibt nur die Menge für morgen? Wie viele Bohnen packst du morgen ein und wie viele bleiben dann?",
    widget:show(a,"Morgen ein Drittel aller Bohnen","Ein Drittel von 24 sind acht. Nach sechs und acht eingepackten Bohnen bleiben zehn.",
      [24,"−",6,"−",8,"=",a.rest]),
    fields:[choice("which","Morgen einpacken",{
      left:"(24 − 24 : 4) : 3",crop:"24 : 3",all:"24 : 4 + 24 : 3"},"crop",
      {wrong:v=>v==="all"?"Das sind beide Tage zusammen. Gesucht ist nur der zweite Tag.":"Worauf verweist das Wort „gesamten“?"}),
      number("next","Morgen eingepackt",a.next,{unit:"Bohnen",wrong:"Teile die ganze Ernte in drei gleiche Gruppen."}),
      number("rest","Nach beiden Tagen übrig",a.rest,{unit:"Bohnen",wrong:"Ziehe beide Tagesmengen von der ursprünglichen Ernte ab."})],
    hint:"Unterstreiche das Wort „gesamten“. Wie viele Bohnen wurden insgesamt geerntet?",
    solution:"Heute sind es 24 : 4 = 6 Bohnen. Morgen zählen wir wieder von allen 24. 24 : 3 = 8. Also bleiben 24 − 6 − 8 = 10 Bohnen."},
  {title:"Ein Drittel des Rests",tag:"Rest",
    question:"Anfangs wieder 24 Bohnen. Heute packst du ein Viertel ein, morgen ein Drittel der übrigen Bohnen. Wie viele sind morgen früh noch da? Wähle den Term für die zweite Portion und gib ihren Anteil an allen 24 als Bruch an.",
    widget:show(b,"Morgen ein Drittel des Rests","Ein Drittel von 18 sind sechs. Diese sechs Bohnen machen ein Viertel der ursprünglichen Ernte aus.",
      [frac(1,3),"·",frac(3,4),"=",frac(1,4)]),
    fields:[number("base","Morgen früh noch da",b.base,{unit:"Bohnen",wrong:"Ziehe das Viertel für heute ab."}),
      choice("which","Morgen einpacken",{
        add:"24 : 3",part:"(24 − 24 : 4) : 3",first:"(24 : 4) : 3"},"part",
        {wrong:v=>v==="first"?"Du nimmst ein Drittel von den schon eingepackten Bohnen. Welche bleiben?":"Im Wort „übrigen“ steckt eine Subtraktion."}),
      writtenFraction("share","Morgige Portion als Teil der ganzen Ernte",b.next,b.total,
        {wrong:"Ein Drittel bezieht sich auf den Rest. Nimm die Zahl der morgen eingepackten Bohnen als Zähler und alle 24 als Nenner."})],
    hint:"Heute geht ein Viertel weg. Welcher Bruchteil der Ernte ist dann noch da? Von diesem Teil nimmst du ein Drittel.",
    solution:"Von 24 bleiben heute 18. Morgen packst du 18 : 3 = 6 ein. Bezogen auf alle 24 sind das 6/24 = 1/4. Als Anteile geschrieben ergibt sich 1/3 · 3/4 = 1/4."},
  {title:"Erst das Drittel",tag:"Tausch",
    question:"Jetzt umgekehrt. Von 24 Bohnen packst du heute ein Drittel ein, morgen ein Viertel vom Rest. Ändert sich gegenüber dem zweiten Zettel die Zahl der übrig gebliebenen Bohnen?",
    widget:show(c,"Heute ein Drittel, morgen ein Viertel vom Rest","Nach acht und vier eingepackten Bohnen sind zwölf übrig. Die Anteile, die jeweils bleiben, haben ihre Reihenfolge getauscht.",
      [frac(3,4),"·",frac(2,3),"=",frac(2,3),"·",frac(3,4),"=",frac(1,2)]),
    fields:[number("today","Heute eingepackt",c.first,{wrong:"Teile die 24 hier zuerst in Drittel."}),
      number("tomorrow","Morgen eingepackt",c.next,{wrong:"Von welcher Anzahl nimmst du ein Viertel?"}),
      number("rest","Zuletzt übrig",c.rest,{wrong:"Ziehe zuerst die heutige, dann die morgige Portion ab."}),
      choice("reason","Was erklärt den Vergleich?",{
        factors:"Übrig bleiben diesmal 3/4 von 2/3. Vorher waren es 2/3 von 3/4. Die Produkte sind gleich.",
        same:"Beide Tagesportionen bleiben genau wie vorher.",
        fewer:"Wenn am ersten Tag mehr weggeht, muss am Ende weniger übrig sein."},"factors",
        {wrong:"Am ersten Tag gehen mehr Bohnen weg. Wie verändert sich die Portion am zweiten Tag?"})],
    hint:"Betrachte nach jedem Tag den Anteil, der bleibt. Ein Drittel geht weg, also bleiben zwei Drittel. Was bleibt beim zweiten Schritt?",
    solution:"Heute 24 : 3 = 8, morgen 16 : 4 = 4. Es bleiben zwölf Bohnen, wie bei sechs und sechs. Die Portionen ändern sich. Der Rest bleibt in beiden Fällen die Hälfte, weil 2/3 · 3/4 = 3/4 · 2/3."}
],ending:"Zu jedem Anteil gehört eine Bezugsmenge. Wenn du sie auf den Zettel schreibst, können zwei Menschen dieselbe Anweisung ausführen."});
