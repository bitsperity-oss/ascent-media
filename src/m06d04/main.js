import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { distribute } from "../../shared/math/models/cup-measure.js";
import { bench } from "../../shared/math/material/bench.js";
import { juiceGlass,spout } from "../../shared/math/material/juice.js";
import { waterJet } from "../../shared/math/material/water-jet.js";
import { box,label,line } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";

const table=bench("autumn",145,{foreground:false});
const {stock,receivers,serving}=distribute([3,4],6);
const W=480,H=112,w=70,area=W*H*serving.number();
const xs=Array.from({length:receivers},(_,i)=>180+80*i);

function press({ctx,p,m,index}){
  const u=m.range(43,50),open=m.range(42.4,43)-m.range(50,50.6);
  const stripes=xs.map((_,i)=>m.stagger(i,2.1,79,1.8));
  table(ctx,()=>{
    const ink="#183d37";
    for(const x of [115,645]){
      box(ctx,x-9,152,18,161,"#644531",5,ink);
      box(ctx,x-6,156,4,150,"#ce8f4a",2);
      box(ctx,x-20,306,40,11,ink,3);
    }
    box(ctx,96,151,568,13,"#60452f",3,ink);
    box(ctx,96,151,568,4,"#ffeab6",3);
    juiceGlass(ctx,380,150,{w:W,h:H,amount:stock.number()*(1-u),steps:4,sub:2,
      reveal:m.range(26,29),handle:true,lifted:true});
    box(ctx,14,17,112,45,"#fff2cb",9,ink);
    label(ctx,"1 l",70,40,{color:ink,size:30});
    line(ctx,[[124,38],[140,38]],ink,2.4);
    if(u===0||stripes.at(-1)===1){
      box(ctx,14,68,112,44,ink,9);
      label(ctx,index>=4?"6/8 l":"3/4 l",70,91,{color:"#fff8dc",size:28});
      line(ctx,[[123,87],[138,66]],ink,3);
    }
    for(const [i,x] of xs.entries()){
      const level=juiceGlass(ctx,x,326,{w,h:112,amount:stripes[i]>0?0:area*u/(112*w)});
      waterJet(ctx,[x,179],[x,level],m.reduced?0:m.t,14*Math.sin(Math.PI*u)**.45,
        {ink:"#ee9624",glint:"#fff0aa"});
      spout(ctx,x,161,open);
    }
    // Same depth throughout. A strip can change its aspect ratio but never
    // its area. Each completed strip is exactly one eighth of the jar.
    for(const [i,x] of xs.entries()){
      const q=stripes[i];
      if(q===0)continue;
      const spread=Math.max(0,(q-.4)/.6),lift=Math.min(1,q/.4);
      const width=mix(w,W,spread),height=area/width;
      const a=mix(x,380,spread)-width/2;
      const b=mix(mix(326,211,lift),150-i*area/W,spread);
      box(ctx,a,b-height,width,height,gradient(ctx.createLinearGradient(a,0,a+width,0),
        "#d68126","#ffca48","#ffe481","#ffa42c","#bf6920"),1,ink);
    }
    const caption=["sechs leere Gläser","ein Liter in vier Teilen","drei Viertel für sechs Kinder",
      "jedes Viertel halbieren","sechs Achtel im Krug","gleichmäßig verteilen",
      "ein Achtel pro Glas","sechs gleiche Portionen","die Probe mit Streifen",
      "aus den Gläsern zurück","wieder drei Viertel Liter","wenn die Glasgröße feststeht …"][index];
    box(ctx,102,347,556,49,ink,9);
    label(ctx,caption,380,372,{size:31,max:526,color:"#fff2ce",weight:560});
  });
}
sequence([{paint:press,paper:"linen",lines:[
  [0,"Für sechs Kinder gibt es einen Krug Apfelsaft. Alle sollen gleich viel bekommen. Wie viel kommt in jedes Glas?"],
  [8,"Bis zum Rand passt ein Liter in den Krug. Die drei Striche teilen ihn in vier gleiche Schichten. Drei sind mit Saft gefüllt.","3/4 l"],
  [17,"Drei Viertel, aber sechs Gläser. Wenn wir drei Gläsern je ein Viertel geben, gehen die anderen drei leer aus."],
  [25,"Halbiere jedes Viertel. Aus vier Schichten werden acht. Am Saftstand ändert sich dabei nichts.","1/4 = 2/8"],
  [34,"Jetzt kannst du sechs gefüllte Schichten zählen. Das trifft sich gut. Für jedes Kind ist genau eine da.","3/4 l = 6/8 l"],
  [42,"Alle Hähne lassen gleich viel Saft durch. Schau auf die sechs Saftstände. Bleibt ein Glas leer?"],
  [53,"Der Saft ist verteilt. Jede der sechs Portionen ist ein Achtel vom Liter. Wie voll das Glas aussieht, hängt von seiner Größe ab.","6/8 l : 6 = 1/8 l"],
  [63,"Was haben wir geteilt? Sechs Achtel durch sechs. Die Anzahl sinkt von sechs auf eins, die Einheit bleibt ein Achtel.","(6 : 6)/8 = 1/8"],
  [71,"Prüfen wir das. Stell dir den Saft in den Gläsern als sechs Streifen vor. Krug und Gläser sind gleich tief."],
  [79,"Jeder Streifen wird breiter und entsprechend dünner. Seine Fläche bleibt gleich. Wie hoch reichen alle sechs zusammen?"],
  [94,"Der letzte Streifen endet genau an der alten Füllhöhe. Sechs mal ein Achtel gibt wieder unsere drei Viertel.","6 · 1/8 l = 6/8 l = 3/4 l"],
  [106,"Hier kannten wir die Kinderzahl und suchten die Portion. Wie ändert sich die Rechnung, wenn die Größe einer Portion feststeht?"]
]}],{cover:47});
