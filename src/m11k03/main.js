import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { stripHeights } from "../../shared/math/tasks/strip-heights.js";
import { endpointSums,drawCells } from "../../shared/math/models/rims.js";
import { plane } from "../../shared/math/models/plane.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { sampleBars } from "../../shared/math/view/sample-bars.js";
import { line,label } from "../../shared/math/view/draw.js";

const rims=endpointSums(x=>x.mul(x),0,1,4);
const grid=plane([0,1],[0,1],[93,66,585,257]);
const edges=rims.samples.map(p=>p.x.number());
const axes={dx:.25,dy:.25,yTitle:"Rate in l/min",xTitle:"Zeit in min",
  yLabel:x=>x>0&&x<1?Math.round(x*16)+"/16":String(x)};
const path=Array.from({length:121},(_,i)=>[i/120,(i/120)**2]);
const curve=({ctx,p})=>series(ctx,p,grid,path,{ink:p.ink,r:0,width:3.7});
function build(position){
  const side=position?"rechten":"linken";
  const set=position?rims.right:rims.left;
  const goal=set.cells.map(c=>c.height.mul(16).number());
  const board=stripHeights({grid,edges,axes,parts:16,position,curve,initial:[8,8,8,8],
    paper:position?"linen":"tide",format:h=>h+"/16",
    alt:"Vier gleich breite Zeitstreifen. Wähle die Höhe t² am "+side+" Rand jedes Streifens. Die Grenzen sind 0, 1/4, 1/2, 3/4 und 1."});
  return {tag:position?"Rechts":"Links",title:position?"Die höhere Treppe":"Die niedrigere Treppe",
    question:"Ziehe jede Oberkante, bis der kleine Punkt am "+side+" Rand die Kurve trifft. Rechne auch mit den Werten der Regler. Wie viel Wasser liefern die vier Rechtecke zusammen?",
    widget:board.widget,
    validate:v=>{
      const current=board.read(v),i=current.findIndex((h,j)=>h!==goal[j]);
      if(i<0)return null;
      const t=edges[i+position];
      return "Streifen "+(i+1)+" ist zu "+(current[i]>goal[i]?"hoch":"niedrig")+". Am "+side+" Rand ist t = "+(t*4)+"/4. Quadriere Zähler und Nenner.";
    },
    fields:[number("sum","Summe als Bruch",String(set.total),{unit:"l",
      wrong:"Die Höhen allein sind noch Raten. Multipliziere ihre Summe mit der gemeinsamen Dauer von 1/4 min."})],
    hint:"Ermittle die vier Zähler der Höhen in Sechzehnteln. Die Fläche jedes Streifens ist die Höhe mal ein Viertel.",
    solution:position?"Die rechten Höhen sind 1/16, 4/16, 9/16 und 16/16 l/min. Nach Multiplikation mit 1/4 min ergibt sich (1+4+9+16)/64 l = 30/64 l.":"Die linken Höhen sind 0/16, 1/16, 4/16 und 9/16 l/min. Der erste Streifen hat wirklich Höhe null. Die Summe ist (0+1+4+9)/64 l = 14/64 l."};
}
exercise({decoration:false,lead:"Die Zeit t läuft in Minuten von 0 bis 1. Die Rate q(t) = t² ist in Litern pro Minute gegeben.",steps:[
  build(0),build(1),
  {tag:"Einschließen",title:"Weshalb ist die Spanne sicher?",question:"Blau zeigt die untere Treppe, Rostrot die obere. Berechne den Abstand der beiden Summen und begründe die Einschließung der wirklichen Menge V.",
    paper:"meadow",alt:"Die Kurve verläuft in jedem Viertel zwischen der linken und rechten Höhe. Die Summen sind 14/64 l und 30/64 l.",
    paint({ctx,p}){
      chart(ctx,p,grid,axes);
      sampleBars(ctx,p,grid,drawCells(rims.right),{ink:p.mark,alpha:.15});
      sampleBars(ctx,p,grid,drawCells(rims.left),{ink:p.other,alpha:.47});
      curve({ctx,p});
      for(const [i,s] of ["14/64 l","30/64 l"].entries()){
        const x=172+175*i,ink=i?p.mark:p.other;
        line(ctx,[[x-40,119],[x-8,119]],ink,5);
        label(ctx,s,x,119,{align:"left",color:ink,size:25});
      }
    },
    fields:[number("gap","Abstand der Summen",String(rims.gap),{unit:"l"}),
      choice("why","Grund für 14/64 l ≤ V ≤ 30/64 l",{order:"t² steigt hier. In jedem Teilintervall liegt die Rate zwischen den beiden Randwerten.",shape:"Linke Höhen liefern bei jeder Kurve eine Untersumme.",mid:"V liegt immer genau in der Mitte beider Summen."},"order",{wrong:"Zeichne in Gedanken eine Kurve, die in der Mitte eines Streifens plötzlich hoch ansteigt und wieder abfällt."}),
      choice("guarantee","Was bedeutet der Abstand?",{exact:"Jede der Schätzungen liegt genau so weit daneben.",bound:"Jede der beiden Schätzungen weicht höchstens um diesen Abstand von V ab."},"bound",{wrong:"Eine Spanne begrenzt den Fehler. Wo genau V liegt, ist damit noch offen."})],
    hint:"Subtrahiere die beiden Summen. Nutze anschließend die Monotonie auf jedem einzelnen Streifen.",
    solution:"Für 0 ≤ a ≤ t ≤ b folgt a² ≤ t² ≤ b². Multiplizieren mit der jeweiligen Dauer und Addieren schließen V ein. Die Breite beträgt 16/64 l = 1/4 l. Die Mitte beider Grenzen liegt höchstens 1/8 l daneben."}
]});
