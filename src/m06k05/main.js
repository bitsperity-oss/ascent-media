import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { countParts } from "../../shared/math/models/count-parts.js";
import { archive,leafKinds,leafCounts,leafScale,percentRuler,roundChart,
  leafColumns,leafBars,leafStrip,leafCircle } from "../../shared/math/scenes/leaf-graphs.js";

const chart=countParts(leafCounts),{parts}=chart;
const keys=["green","yellow","red"];
const amount=(id,name,answer,wrong,unit="")=>number(id,name,answer,{wrong,unit});
function bars(horizontal){
  const read=v=>horizontal?5*v+" %":v+(v===1?" Blatt":" Blätter");
  const controls=keys.map((key,i)=>({key,label:leafKinds[i],min:0,max:horizontal?20:14,start:7,format:read}));
  const where=values=>controls.map(c=>values[c.key]??c.start);
  const alt=horizontal?"Drei waagerechte Balken. Von 0 bis 100 Prozent. Ein Schritt am Regler entspricht 5 Prozentpunkten.":
    "Drei Säulen. Die Skala reicht von 0 bis 14 Blättern. Beschriftet sind 0, 2, 4, 6, 8, 10, 12 und 14.";
  return {
    widget:handles({axes:horizontal?"x":"y",controls,alt,
      describe:values=>where(values).map((v,i)=>leafKinds[i]+" bei "+read(v)).join(". "),
      points:()=>keys.map((key,i)=>horizontal?
        {at:[380,percentRuler.y(i)],pick:x=>({[key]:(x-percentRuler.x(0))/25.5})}:
        {at:[leafScale.X(i),200],pick:(_,y)=>({[key]:leafScale.read(y)})}),
      paint({ctx,p,model}){
        const values=where(model.positions);
        if(horizontal)leafBars(ctx,values.map(v=>5*v));
        else leafColumns(ctx,p,values);
      }
    }),
    validate:values=>{
      const i=where(values).findIndex((v,j)=>v!==leafCounts[j]);
      if(i<0)return null;
      const name=leafKinds[i];
      if(horizontal)return name+" steht bei "+read(where(values)[i])+". Ein Blatt entspricht 5 % der Sammlung. Wie viel sind "+leafCounts[i]+" Blätter?";
      if(i===1||i===2)return name+" steht bei "+where(values)[i]+". Die gesuchte ungerade Anzahl liegt zwischen zwei Linien.";
      return "Die grüne Säule muss zwölf Blätter zeigen. Achte auf die Skala links.";
    }
  };
}
function split(round){
  const label=round?"Winkel für Grün":"Ende von Gelb",start=round?10:14;
  const cut=v=>round?[v,17-v,3]:[12,v-12,20-v];
  const format=v=>round?v*18+"°":v*5+" %";
  const alt=round?"Im Uhrzeigersinn ab zwölf Uhr folgen Grün, Gelb und Rot. Die Grenze zu Rot ist fest.":
    "Zwanzig gleich breite Teile von links nach rechts. Grün reicht bis 60 Prozent, es folgen Gelb und Rot.";
  const {center,r}=roundChart;
  return {
    widget:handles({axes:round?"xy":"x",alt,
      controls:[{key:"boundary",label,min:round?1:13,max:round?16:19,start,format}],
      describe:({boundary})=>label+" bei "+format(boundary)+". "+
        countParts(cut(boundary)).parts.map(p=>leafKinds[p.i]+" "+(round?p.degrees+" Grad":p.percent+" Prozent")).join(". "),
      points:({boundary})=>[round?
        {at:chart.rim(center,r,boundary),pick:(x,y)=>({boundary:chart.pick(center,x,y)})}:
        {at:[60+32*boundary,222],pick:x=>({boundary:(x-60)/32})}],
      paint({ctx,model}){
        const counts=cut(model.positions.boundary);
        if(round)leafCircle(ctx,counts,{drag:true});
        else leafStrip(ctx,counts,{drag:true});
      }
    }),
    validate:({boundary=start})=>boundary===(round?12:17)?null:
      round?"Ein Blatt nimmt einen von zwanzig gleichen Winkeln ein. Miss vom oberen Strich im Uhrzeigersinn zwölf Schritte für Grün.":
        "Grün endet bei 60 %. Zähle noch fünf Felder für die gelben Blätter dazu. Der Ring markiert das Ende von Gelb."
  };
}
exercise({decoration:false,steps:[
  {title:"Den Fund ordnen",tag:"Fund",
    question:"Die 20 Blätter gehören jeweils zu einer Farbe. Zwölf sind grün und fünf gelb. Wie viele sind rot? Wenn wir die ganze Sammlung als 100 % ansetzen, wie viel Prozent entspricht ein Blatt?",
    widget:reveal({duration:3.3,alt:"Oben zwölf grüne Blätter, darunter fünf gelbe. Unten liegt eine kurze Reihe roter Blätter.",
      explain:"Die Reihen sind mit 12, 5 und 3 beschriftet. Eines von 20 Blättern entspricht 5 Prozent.",
      paint({ctx,m,model}){archive(ctx,model.show?m.range(.38,2.52):0);}}),
    fields:[amount("red","Rote Blätter",3,"Ziehe die grünen und die gelben von allen 20 ab."),
      amount("one","Ein Blatt",5,"Teile die 100 % durch die Gesamtzahl der Blätter.","%")],
    hint:"Alle drei Farben zusammen ergeben 20 Blätter. Auf jedes entfällt der gleiche Anteil.",
    solution:"20 − 12 − 5 = 3 rote Blätter. Jedes Blatt zählt als ein Zwanzigstel unserer Sammlung. Das ist so viel wie 5 von 100, also 5 %."},
  {title:"Die Höhen der Säulen",tag:"Säulen",
    question:"Zeichne 12 grüne, 5 gelbe und 3 rote Blätter als Anzahlen ein. Ziehe jede Säule auf ihre Höhe oder nutze die Regler. Für wie viele Blätter steht ein ganzer Abstand zwischen zwei waagerechten Linien?",
    ...bars(false),
    fields:[amount("step","Blätter je Abstand",2,"Gehe von der Null zur ersten beschrifteten Linie darüber.")],
    hint:"Die Skala links gibt Anzahlen an. Fünf liegt genau zwischen vier und sechs.",
    solution:"Jeder Abstand bedeutet zwei Blätter. Grün reicht bis 12. Gelb endet zwischen 4 und 6, Rot zwischen 2 und 4. Alle Säulen beginnen bei null."},
  {title:"Balken für die Anteile",tag:"Balken",
    question:"Jetzt läuft die Skala von links nach rechts und zeigt Prozente. Stelle alle drei Balken für 12 grüne, 5 gelbe und 3 rote Blätter ein. Welche Summe müssen die drei Prozentwerte ergeben?",
    ...bars(true),
    fields:[amount("whole","Anteile zusammen",100,"Jedes Blatt kommt in genau einem der drei Balken vor. Die Sammlung ist das Ganze.","%")],
    hint:"Ein Blatt von 20 steht für 5 %. Multipliziere jede Anzahl mit diesem Wert.",
    solution:"12 · 5 % = 60 %, 5 · 5 % = 25 %, 3 · 5 % = 15 %. Die drei Anteile ergeben 100 %. Beim Wechsel der Einheit bleibt die Reihenfolge gleich."},
  {title:"Ein einziger Streifen",tag:"Streifen",
    question:"Grün belegt die ersten 60 %. Dahinter folgen 25 % Gelb und 15 % Rot. Ziehe den Ring ans Ende von Gelb. Auf dem Plakat misst der ganze Streifen 40 cm. Wie lang ist der rote Abschnitt?",
    ...split(false),
    fields:[amount("length","Länge für Rot",6,"Rot belegt drei der zwanzig Teile. Wie lang ist einer, wenn der ganze Streifen 40 cm misst?","cm")],
    hint:"Für die Grenze addierst du Grün und Gelb. Für die Länge brauchst du nur den Anteil von Rot.",
    solution:"Gelb beginnt bei 60 % und endet bei 85 %. Der Rest ist 15 % lang. Ein Blatt belegt 40 cm : 20 = 2 cm. Drei rote Blätter nehmen 6 cm ein."},
  {title:"Dieselben Anteile im Kreis",tag:"Kreis",
    question:"Der volle Kreis hat 360°. Jedes Blatt bekommt gleich viel davon. Zähle ab der oberen Linie im Uhrzeigersinn. Ziehe den Punkt ans Ende von Grün. Es gibt 12 grüne, 5 gelbe und 3 rote Blätter. Die Grenze zwischen Gelb und Rot steht schon fest.",
    ...split(true),
    fields:[amount("each","Winkel für ein Blatt",chart.unit.mul(360).number(),"Teile den vollen Winkel durch alle 20 Blätter.","°"),
      amount("yellow","Winkel für Gelb",parts[1].degrees.number(),"Gelb ist ein Viertel des Kreises. Oder nimm den Winkel für fünf Blätter.","°"),
      amount("red","Winkel für Rot",parts[2].degrees.number(),"Drei Blätter bekommen dreimal den Winkel für ein Blatt.","°")],
    hint:"Zwischen zwei kurzen Strichen am Rand liegt der Winkel für ein Blatt. Die drei Winkel zusammen müssen 360° ergeben.",
    solution:"360° : 20 = 18° pro Blatt. Grün hat 12 · 18° = 216°, Gelb 5 · 18° = 90° und Rot 3 · 18° = 54°. Zusammen ist das wieder ein voller Kreis."}
],ending:"Anzahlen oder Prozente erkennst du an der Skala. Streifen und Kreis zeigen, wie sich das Ganze aufteilt. Hier ist das Ganze die Sammlung von 20 Blättern."});
