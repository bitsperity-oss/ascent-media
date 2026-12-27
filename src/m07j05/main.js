import { exercise } from "../../shared/math/tasks/exercise.js";
import { barEntry } from "../../shared/math/tasks/bar-entry.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { scaleBars,column,barAxes } from "../../shared/math/view/bars.js";
import { label } from "../../shared/math/view/draw.js";

function graph(cut){
  const start=cut?47:20,min=cut?46:0;
  return {widget:barEntry({
    items:[{key:"a",name:"Ort A",start},{key:"b",name:"Ort B",start}],
    min,max:cut?52:60,step:cut?1:10,paper:cut?"clay":"tide",unit:"mm",
    alt:"Säulen verschieben. Die Skala beginnt bei "+min+" mm. Zielwerte 48 und 50 mm."
  }),validate:({a=start,b=start})=>{
    if(a===50&&b===48)return "Die beiden Orte sind vertauscht.";
    if(a!==48||b!==50)return "Setze die oberen Kanten auf die Messwerte. Die Skala beginnt bei "+min+" mm. Über die Tasten − und + kannst du je 1 mm verändern.";
  }};
}
function compare({ctx,p}){
  for(const [i,min] of [46,0].entries()){
    const s=scaleBars({x:82+i*380,y:98,w:256,h:214,count:2,min,max:i?60:52,step:i?10:1});
    label(ctx,"ab "+min+" mm",s.x+113,43,{size:31,color:p.ink,face:"Fraunces"});
    barAxes(ctx,p,s,{size:23});
    [48,50].forEach((value,k)=>column(ctx,p,s,k,value,{ink:k?p.other:p.mark,name:"AB"[k],text:value,offset:39}));
  }
}
exercise({decoration:false,lead:"Die Schülerzeitung zeigt Niederschlag aus derselben Woche. Ort A meldet 48 mm, Ort B 50 mm. Ziehe jede Säule an der oberen Kante oder stelle die Werte ein.",
 steps:[{tag:"Ab 46 mm",title:"Zeichne die gekürzte Skala",...graph(true),
   question:"Zeichne beide Messwerte ein. Vergleiche dann nur die sichtbaren Säulenlängen über der Linie bei 46 mm.",
   fields:[number("ratio","Wie oft passt die sichtbare Höhe von A in die von B?",2,
      {wrong:"Die untersten 46 mm fehlen bei beiden. Wie viel bleibt sichtbar?"})],
   hint:"Rechne erst 48 − 46 und 50 − 46. Bilde dann das Verhältnis dieser Reste.",
   solution:"Von A sind 2 mm, von B 4 mm über der Grundlinie zu sehen. Die rechte Säule wirkt doppelt so hoch."},
  {tag:"Ab null",title:"Zeichne dieselben Werte noch einmal",...graph(false),
   question:"Jetzt ist die ganze Säule sichtbar. Wie groß ist der tatsächliche Unterschied? Berechne auch, um wie viel Prozent der Wert von A übertroffen wird. Runde dafür auf eine Nachkommastelle.",
   fields:[number("gap","Unterschied",2,{unit:"mm",wrong:"Ziehe die beiden Messwerte voneinander ab."}),
     number("increase","Mehr als in A",4.2,{unit:"%",wrong:"A ist die Bezugsgröße. Setze 2 ins Verhältnis zu 48 und rechne in Prozent um."})],
   hint:"Von 48 auf 50 mm sind es 2 mm mehr. Bezogen auf A ist das ein Anteil von 2/48.",
   solution:"50 mm − 48 mm = 2 mm. Relativ sind das 2/48 · 100 % ≈ 4,2 %. Das Verhältnis ist 50/48, also ungefähr 1,042."},
  {tag:"Redaktion",title:"Welche Bildunterschrift hält stand?",paint:compare,paper:"linen",
   alt:"Links beginnen die Säulen für 48 und 50 bei 46, rechts bei null. Die Skalen reichen bis 52 beziehungsweise 60 mm.",
   question:"Die Redaktion möchte die gesamten Regenhöhen durch die Säulenlängen vergleichen. Welchen Vorschlag gibst du ab?",
   fields:[choice("report","Dein Urteil",{
     double:"Links ist klar erkennbar, dass B doppelt so viel Regen hat.",
     wrong:"Rechts sind die Höhen gleich. Wir schreiben, es habe keinen Unterschied gegeben.",
     honest:"Rechts lassen sich die Gesamthöhen vergleichen. In B fielen 2 mm mehr. Links verdoppelt sich nur der sichtbare Rest."},"honest",
     {wrong:"Ein Verhältnis von Säulenlängen ist nur dann das Verhältnis der ganzen Werte, wenn die Längen ab null gemessen werden."})],
   solution:"Für Gesamthöhen wähle den Nullpunkt. Kleine Unterschiede kann eine deutlich gekennzeichnete Ausschnittsskala mit Messpunkten zeigen."}]});
