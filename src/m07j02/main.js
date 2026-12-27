import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,box,dot } from "../../shared/math/view/draw.js";
import { allotment } from "../../shared/math/view/survey.js";
import { beaker } from "../../shared/math/view/amount.js";
import { random } from "../../shared/math/core/numbers.js";
import { strata } from "../../shared/math/models/sample.js";
import { decimal } from "../../shared/math/view/plot.js";
import { statistics } from "../../shared/math/models/chance.js";

const garden=allotment();
const leaf=garden.cells.filter(garden.canopy);
const six=strata(garden.cells,i=>garden.canopy(i)?"tree":"open",{tree:2,open:4},random(71));
const levels=garden.cells.map(i=>garden.canopy(i)?[1,2,2,1,1,3,4,2][leaf.indexOf(i)]:6);
function plan({ctx,p,data,beat}){
  const [chosen,n,title,show]=data;
  garden.paint(ctx,p,{chosen,show:i=>show?levels[i]:"",alpha:(i,j)=>beat.stagger(j,.115,0,.7)});
  label(ctx,"Blätter",106,22,{color:p.ink,size:23});
  label(ctx,"freie Fläche",337,22,{color:p.ink,size:23});
  const mean=chosen.length?decimal(statistics(chosen.map(i=>levels[i])).mean,2):"";
  label(ctx,title,628,110,{color:p.ink,size:30,max:218});
  label(ctx,n==="mean"?mean+" mm":n,626,198,{size:46,color:p.mark,face:"Fraunces",max:221});
  if(show)label(ctx,"Mittelwert",625,262,{color:p.ink,size:25});
  label(ctx,"Modellgarten",622,351,{size:21,color:p.ink});
}
function glass({ctx,p,m}){
  const t=m.range(4,14);
  for(const [i,x] of [203,554].entries()){
    const w=118*Math.sqrt(i+1),area=100*(i+1);
    beaker(ctx,p,{x,y:313,w,unit:25,capacity:8,volume:6*t,parts:1,markers:[0,2,4,6,8],size:23,unitText:"mm",tickRight:!!i});
    label(ctx,area+" cm²",x,69,{size:29,color:p.ink});
    label(ctx,decimal((i+1)*60*t,0)+" ml",x,360,{size:35,color:p.other,face:"Fraunces"});
    if(m.t<14&&!m.reduced)for(let k=0;k<8*(1+i);k++){
      const u=(m.t*1.6+k*.183)%1;
      dot(ctx,x+w*((k*.387)%1-.5),88+(221-150*t)*u,3,p.other);
    }
  }
  group(ctx,{opacity:m.range(15,18)},()=>{
    line(ctx,[[199,163],[550,163]],p.mark,3,[7,6]);
    box(ctx,310,136,140,52,p.paper,22);
    label(ctx,"6 mm",380,162,{size:30,color:p.mark});
  });
}
function time({ctx,p,m}){
  const shift=m.range(12,21)*3;
  const x=t=>149+t*88;
  const a=[0,0,1,3,2,0];
  for(const [i,v] of a.entries()){
    if(v>0)box(ctx,x(i)+6,185-v*40,76,40*v,p.other,4);
    label(ctx,v,x(i+.5),v?184-v*40-24:160,{size:26,color:p.ink});
  }
  label(ctx,"mm",74,117,{size:29,color:p.ink});
  line(ctx,[[x(0),185],[x(6),185]],p.ink,2);
  for(let i=0;i<7;i++)label(ctx,(8+i)+"",x(i),205,{size:23,color:p.ink});
  label(ctx,"Uhr",718,205,{size:21,color:p.ink});
  for(const [i,start] of [0,3-shift].entries()){
    const y=260+i*78,c=i?p.other:p.mark;
    label(ctx,i?"B":"A",86,y,{size:30,color:c});
    box(ctx,x(start),y-23,264,46,c,8);
    if(shift===0||shift===3)label(ctx,(start?5:1)+" mm",x(start+1.5),y,{size:26,color:p.paper});
  }
}
sequence([
 {paint:plan,paper:"meadow",lines:[
  [0,"Was kommt beim Regen am Boden an? Wir teilen den Garten in 24 gleich große Felder. Für jedes gibt es einen festen Messpunkt.","",[[],"24","Messpunkte"]],
  [8,"Unsere Frage lautet, wie hoch das Wasser an diesen 24 Orten im Mittel in einer Stunde ankommt.","Grundgesamtheit",[garden.cells,"24","alle Orte"]],
  [17,"Wir haben sechs Messgläser. Die sechs Orte, die wir auswählen, bilden unsere Stichprobe.","Stichprobe",[leaf.slice(0,6),"6","Auswahl"]],
  [25,"Kurze Wege verführen uns dazu, alle Gläser unter die Buche zu stellen.","",[leaf.slice(0,6),"mean","6 Orte",true]],
  [34,"Die 16 Punkte im Freien fehlen vollständig. Selbst täglich wiederholt bleibt diese Auswahl einseitig.","",[garden.cells.filter(i=>!garden.canopy(i)),"16","ohne Messung"]],
  [43,"Für die Frage nach dem Boden unter der Buche wären die acht Punkte links dagegen genau die richtige Gruppe.","",[leaf,"8","unter Blättern"]]
 ]},
 {paint:glass,paper:"linen",lines:[
  [53,"Auch unsere Messgläser müssen zusammenpassen. Rechts ist die waagerechte Öffnung doppelt so groß wie links."],
  [61,"Bei gleichmäßigem, senkrechtem Regen fängt die doppelte Fläche doppelt so viel Wasser auf. Hier gibt es keine Verluste."],
  [69,"Beide geraden Gefäße zeigen dieselbe Wasserhöhe. Links verteilen sich 60 Milliliter auf 100 Quadratzentimeter.","60 cm³ ÷ 100 cm² = 0,6 cm = 6 mm"],
  [78,"Rechts sind es 120 Milliliter auf 200 Quadratzentimeter. Wieder sechs Millimeter. Benutze gleiche Öffnungen oder rechne auf die Fläche um.","1 mm auf 1 m² entspricht 1 Liter"]
 ]},
 {paint:time,paper:"tide",lines:[
  [89,"Hier sind die Stundenwerte von acht bis vierzehn Uhr an einem einzigen Ort. A und B messen je drei Stunden."],
  [96,"A sammelt einen Millimeter, B fünf. Der Schauer fällt fast ganz in das zweite Zeitfenster."],
  [103,"Verschiebe den Beginn von B auf acht Uhr. Jetzt messen beide denselben Abschnitt des Schauers."],
  [111,"Für einen Ortsvergleich stimmen wir also Anfang und Ende ab. Eine gleich lange Dauer allein reicht nicht.","8 bis 11 Uhr · je 1 mm"]
 ]},
 {paint:plan,paper:"dusk",lines:[
  [121,"Zurück zu unserer Gartenstunde. Acht von 24 Orten liegen unter der Krone. Das ist ein Drittel.","8 ÷ 24 = 1/3",[leaf,"1/3","Blätter"]],
  [130,"Reserviere zwei von sechs Messgläsern für die Buche und vier für das Freiland. So bleibt der Anteil erhalten.","2 ÷ 6 = 1/3",[six,"2 + 4","Messgläser"]],
  [139,"Wir nummerieren die Orte und losen in jeder Gruppe ohne Zurücklegen. Kein Ort kommt doppelt vor.","Eine mögliche Ziehung",[six,"6","ausgelost"]],
  [149,"Alle sechs Messungen hätten zur selben Zeit stattgefunden. Im Modell liefern sie zusammen 30 Millimeter als Summe der sechs Werte.","2 + 4 + 6 + 6 + 6 + 6 = 30",[six,"mean","Stichprobe",true]],
  [158,"Unser Schätzwert für die mittlere Höhe ist fünf Millimeter. Das Los schützt uns vor bewusster Auswahl, kann aber untypische Stellen treffen.","30 mm ÷ 6 = 5 mm",[six,"mean","Stichprobe",true]],
  [168,"Im Modell können wir alle 24 Werte aufdecken. Ihr Mittel ist etwas kleiner. Eine vernünftig gezogene Stichprobe darf abweichen.","112 mm ÷ 24 ≈ 4,67 mm",[garden.cells,"mean","alle Orte",true]],
  [178,"Dokumentiere Ort, Zeitfenster, Messfläche, Einheit und Auswahl. Ein ausgefallenes Glas bekommt den Vermerk „fehlend“.","Keine Messung ist etwas anderes als 0 mm.",[six,"6","Protokoll"]],
  [188,"Die Schätzung betrifft diese Gartenstunde. Für eine Aussage über den Sommer müsstest du auch die Zeiten sorgfältig auswählen.","",[six,"1 h","Zeitraum"]]
 ]}
],{cover:153});
