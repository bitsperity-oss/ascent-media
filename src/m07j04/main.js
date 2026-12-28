import { sequence } from "../../shared/math/stage/sequence.js";
import { orderedBars } from "../../shared/math/view/ranks.js";
import { group,line,label,brace } from "../../shared/math/view/draw.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";

const values=[4,1,6,2,2];
const text=(ctx,p,t,x=380,y=376)=>label(ctx,t,x,y,{size:29,color:p.ink,max:665,face:"Fraunces"});
function sort({ctx,p,m}){
  const q=m.range(7,14,linear);
  const a=m.range(16,21);
  const stats=orderedBars(ctx,p,values,{max:7,step:1,sort:q,highlight:a});
  if(q!==1)text(ctx,p,"Fünf Tage");
  else if(a!==1)text(ctx,p,"1   ≤   2   ≤   2   ≤   4   ≤   6");
  else text(ctx,p,"Median   "+stats.median+" mm");
}
function distribute({ctx,p,m}){
  const t=m.range(9,17)-m.range(24,30);
  const d=orderedBars(ctx,p,values,{max:7,step:1,equalize:t,average:m.range(16,20)});
  text(ctx,p,t>0&&t<1?"15 mm insgesamt":m.t<16?"1 + 2 + 2 + 4 + 6 = 15":"Mittelwert   "+d.mean+" mm");
}
function extreme({ctx,p,m}){
  const value=m.at(track([0,6],[9,6],[23,31],[41,31],[46,6],[53,31]));
  const {s,mean,median,range}=orderedBars(ctx,p,[4,1,value,2,2],
    {max:35,step:5,x:75,w:400,h:270,y:48,highlight:1,average:m.range(24,28)});
  const show=(t,v,y,ink=p.ink)=>{
    label(ctx,t,624,y,{size:26,color:ink});
    label(ctx,decimal(v,1)+" mm",624,y+43,{color:ink,size:37,face:"Fraunces"});
  };
  show("Median",median,47,p.mark);
  show("Mittelwert",mean,160);
  show("Spannweite",range,276,p.other);
  group(ctx,{opacity:m.range(31,35)},()=>{
    const a=s.Y(1),b=s.Y(value);
    line(ctx,[[493,b],[510,b],[510,a],[493,a]],p.other,3);
  });
}
function even({ctx,p,m}){
  const {median,s}=orderedBars(ctx,p,[1,2,4,6],{max:7,step:1,highlight:m.range(4,8),h:215});
  group(ctx,{opacity:m.range(9,12)},()=>{
    brace(ctx,s.X(1),s.X(2),331,16,p.mark,3);
    text(ctx,p,"Median   "+median+" mm",380,376);
  });
}
sequence([
 {paper:"tide",paint:sort,lines:[
   [0,"Fünf Tage, fünf Regenhöhen in Millimetern. Jeder Buchstabe bleibt bei seinem Messwert.","4, 1, 6, 2, 2"],
   [7,"Wie nass war ein typischer Tag? Sortiere zuerst nach der Höhe, vom kleinsten zum größten Wert."],
   [15,"Jetzt hat der dritte Stab zwei Nachbarn links und zwei rechts. Auch gleiche Werte zählen einzeln."],
   [23,"Der Wert auf diesem mittleren Platz ist der Median. Mindestens die Hälfte der Werte liegt bei oder unter ihm, mindestens die Hälfte bei oder über ihm.","Median = 2 mm"]
 ]},
 {paper:"linen",paint:distribute,lines:[
   [34,"Eine andere Vorstellung von „typisch“ entsteht, wenn wir alle fünf Höhen addieren.","Summe = 15 mm"],
   [42,"Stell dir gleich breite Gläser vor. Verteile das Wasser so, dass die Füllstände übereinstimmen."],
   [50,"Aus sechs wurde weniger, aus eins mehr. Die Gesamtmenge blieb erhalten. Jedes Glas enthält jetzt gleich viel.","15 mm ÷ 5 = 3 mm"],
   [58,"Das arithmetische Mittel bleibt als Linie stehen. Keiner der ursprünglichen Werte muss genau diesen Wert haben."]
 ]},
 {paper:"night",paint:extreme,lines:[
   [66,"Für den nächsten Versuch erweitern wir die Skala auf 35 mm. Der höchste Stab steht noch immer bei sechs."],
   [74,"Verändere nur den größten Wert. Aus sechs werden einunddreißig. Behalte den dritten Platz im Blick."],
   [84,"Der größte Wert wächst um 25 mm. Diese Änderung verteilt sich im Mittel auf fünf Tage.","25 mm ÷ 5 = 5 mm zusätzlich"],
   [91,"Aus drei werden acht Millimeter. Die Mitte der geordneten Reihe ist immer noch zwei.","Mittelwert = 40 mm ÷ 5 = 8 mm"],
   [98,"Die Spannweite ist die Differenz aus größtem und kleinstem Wert. Sie wächst von fünf auf dreißig Millimeter.","31 mm − 1 mm = 30 mm"],
   [106,"Zurück und wieder hinauf. Solange nur der größte Stab nach oben wächst, wandert der mittlere Rang nicht mit."],
   [116,"Ein ungewöhnlicher Wert kann ein echter Wolkenbruch sein. Prüfe Messung und Quelle, bevor du ihn aussortierst."]
 ]},
 {paper:"clay",paint:even,lines:[
   [124,"Und bei vier Tagen? In dieser geordneten Reihe liegt die Mitte zwischen zwei Werten.","1, 2, 4, 6"],
   [132,"Bilde den Mittelwert nur der beiden mittleren Werte. Die zwei und die vier liefern den Median drei.","(2 + 4) ÷ 2 = 3 mm"],
   [139,"Die Rangmitte, das gleichmäßige Verteilen und der Abstand der Ränder beantworten drei verschiedene Fragen."]
 ]}
],{cover:103});
