import {number} from "../../../shared/math/tasks/answer.js";
import {group,line,dot,label,box,polygon} from "../../../shared/math/view/draw.js";
import {gradient} from "../../../shared/math/view/surface.js";
import {clamp} from "../../../shared/math/core/numbers.js";
import {unfold} from "../../../shared/math/scenes/unfold.js";
import {rainGauge} from "../../../shared/math/models/rain-gauge.js";
import {catchment} from "../../../shared/math/models/catchment.js";
import {drop,rings} from "../../../shared/math/material/ripple.js";

const depth=rainGauge([15,10]).height(120);
const base=4,capacity=32;
export function sailPlan(tip,height=3){
  const area=base*height/2;
  const water=catchment({area,depth,capacity});
  return {triangle:[[0,0],[base,0],[tip,height]],area,water};
}

// Split the bounding rectangle at the perpendicular. The diagonal of
// each little rectangle leaves one half for the sail, one half for air.
function canopy(ctx,p,show,travel){
  const {triangle}=sailPlan(1+2*travel);
  const [a,b,c]=triangle.map(([x,y])=>[47+86*x,347-86*y]);
  const topLeft=[a[0],c[1]],topRight=[b[0],c[1]],foot=[c[0],a[1]];
  const marked=(text,x,y,extra={})=>label(ctx,text,x,y,{size:35,color:p.ink,halo:p.paper,...extra});
  group(ctx,{opacity:1-clamp(show*2)},()=>marked("Segel von oben",219,42));
  group(ctx,{opacity:show},()=>{
    box(ctx,a[0],c[1],b[0]-a[0],a[1]-c[1],"#618d86",0,p.other);
    line(ctx,[topLeft,c,topRight],p.other,3);
  });
  group(ctx,{opacity:clamp(show*2-1)},()=>marked("12 m² : 2 = 6 m²",219,42,{color:p.mark}));
  const fabric=gradient(ctx.createLinearGradient(81,366,301,96),"#f3c874","#b67d3b","#f9e3a9");
  polygon(ctx,[a,b,c],fabric,"#402e26",5);
  for(const [x,y] of [a,b,c])dot(ctx,x,y,8,p.ink,p.paper,4);
  line(ctx,[c,foot],"#422b1f",3,[10,7]);
  line(ctx,[foot,[foot[0]+22,347],[foot[0]+22,325],[foot[0],325]],"#422b1f",3);
  marked("4 m",219,387);
  // Height is a perpendicular in the plan view, not the height above ground.
  line(ctx,[[19,89],[19,347]],p.ink,2.4);
  for(const y of [89,347])line(ctx,[[11,y],[31,y]],p.ink,3);
  group(ctx,{x:20,y:218,angle:-Math.PI/2},()=>marked("3 m",0,3,{size:32}));
  line(ctx,[topLeft,c],p.ink,2.2,[6,6]);
}

// One bar is the rain above one square metre. The last two bars are
// outside the bracket of the tank, never inside a fictitious taller tank.
function portions(ctx,p,grow){
  for(let i=0;i<6;i++){
    const full=i>=4,y=366-i*50-(full?34:0);
    group(ctx,{opacity:clamp(grow*7-i)},()=>{
      box(ctx,454,y-22,122,44,full?p.mark:p.other,8);
      label(ctx,"8 l",515,y,{size:32,color:p.paper});
    });
  }
  for(const [labelText,volume,top,bottom,i,color] of [
    ["Tonne","32 l",193,390,4,p.other],["Überlauf","16 l",57,155,6,p.mark]
  ]){
    const y=(bottom+top)/2;
    group(ctx,{opacity:clamp(grow*7-i)},()=>{
      line(ctx,[[585,top],[598,top],[598,bottom],[585,bottom]],color,3);
      label(ctx,labelText,674,y-19,{size:30,color,max:137});
      label(ctx,volume,674,y+22,{size:37,color});
    });
  }
}
function gauge(ctx,p,q){
  label(ctx,"Messkasten",592,42,{size:34,color:p.ink});
  box(ctx,475,91,234,156,"#9cd9e9",5,p.other);
  box(ctx,480,96,224,146,gradient(ctx.createLinearGradient(490,90,640,220),"#247187","#10415e"),3);
  rings(ctx,617,149,119,.86+q*7,{aspect:.55});
  group(ctx,{opacity:1-clamp(q*7)},()=>drop(ctx,617,133,19));
  label(ctx,"120 ml",592,194,{size:41,color:p.ink,halo:"#124058"});
  label(ctx,"15 cm × 10 cm",592,281,{size:34,color:p.other});
  line(ctx,[[455,317],[725,317]],p.soft,2);
  label(ctx,"Tonne für 32 l",592,364,{size:34,color:p.ink});
}
const picture=unfold({
  alt:"Senkrecht von oben sieht man ein Dreieck mit vier Metern Grundseite und drei Metern zugehöriger Höhe. Ein Kasten mit einer Öffnung von 15 mal 10 Zentimetern enthält 120 Milliliter Regenwasser. Die leere Tonne fasst 32 Liter.",
  explain:"Die Höhe teilt das Rechteck in zwei Teile. In jedem füllt das Segel eine Hälfte. Sechs Quadratmeter bei acht Millimetern Regen ergeben sechs Portionen zu acht Litern. Vier passen in die Tonne, zwei laufen über.",
  start:"Reicht eine leere Tonne?",finish:"6 · 8 l − 32 l = 16 l",
  paper:"dusk",body:422,foot:88,size:39,develop:8.8,rest:2.4,
  draw({ctx,p,progress:q}){
    const show=clamp((q-.26)/.18),travel=clamp((q-.44)/.28);
    canopy(ctx,p,show,travel*travel*(3-2*travel));
    group(ctx,{opacity:1-clamp((q-.10)/.12)},()=>gauge(ctx,p,q));
    group(ctx,{opacity:clamp((q-.22)/.10)},()=>{
      label(ctx,"0,8 cm = 8 mm",592,28,{color:p.ink,size:32});
      group(ctx,{opacity:1-clamp((q-.54)/.08)},()=>{
        box(ctx,452,104,279,169,p.soft,15);
        label(ctx,"120 cm³",592,156,{size:35,color:p.ink});
        line(ctx,[[493,187],[691,187]],p.ink,2.4);
        label(ctx,"150 cm²",592,222,{size:35,color:p.ink});
        label(ctx,"1 m² → 8 l",592,356,{size:38,color:p.other});
      });
      portions(ctx,p,clamp((q-.62)/.36));
    });
  }
});

export const sail={
  name:"Ein Regensegel für den Schulgarten",from:["6I","6J","6L"],field:"space",
  invite:"Wie viel Regen wird die Tonne am Ende nicht mehr fassen?",
  goal:"Wie viel Wasser läuft über?",
  task:"Es regnet überall gleich stark und senkrecht. Ein leerer Messkasten steht waagerecht im Freien. Er misst innen vom Boden bis zum Rand überall 15 cm × 10 cm und fängt 120 ml auf. Das Segel daneben sieht von oben wie ein Dreieck aus. Die Grundseite misst 4 m, die zugehörige Höhe 3 m. Das ganze Wasser vom Segel fließt in eine leere, abgedeckte 32-Liter-Tonne.",
  fields:[
    number("depth","Regenhöhe im Kasten",depth.number(),{unit:"mm",wrong:raw=>["0,8","0.8"].includes(raw)?
      "Die Länge aus Kubikzentimetern geteilt durch Quadratzentimeter ist in Zentimetern angegeben. Was zeigt eine Millimeterskala?":"1 ml füllt 1 cm³. Wie hoch reichen 120 cm³, wenn sie sich gleichmäßig über den ganzen Boden verteilen?"}),
    number("area","Fläche des Segels in der Ansicht von oben",sailPlan(1).area,{unit:"m²",wrong:raw=>raw==="12"?
      "Damit hast du das ganze Rechteck aus Grundseite und Höhe. Welchen Anteil nimmt das Dreieck ein?":"Ergänze das Dreieck zum Rechteck. Die Höhe zerlegt es in zwei kleinere Rechtecke. Wie viel von jedem gehört zum Dreieck?"}),
    number("excess","Wasser, das über den Rand läuft",sailPlan(1).water.overflow.number(),{unit:"l",wrong:raw=>{
      if(raw==="48")return "Diese Menge erreicht die Tonne. Wie viel davon kann sie behalten?";
      if(raw==="32")return "Diese Menge bleibt in der Tonne. Wie viel kommt darüber hinaus an?";
      return "1 mm Regen bringt pro Quadratmeter einen Liter. Wie viele Liter kommen vom ganzen Segel? Vergleiche mit dem Platz in der Tonne.";
    }})
  ],
  hint:"Beginne mit dem Messkasten. Bei einer Wasserhöhe von 1 cm wären es 150 ml. Vergleiche mit der gemessenen Menge. Wie viel bekommt dann jeder Quadratmeter?",
  solution:"Der Boden hat 150 cm². 120 cm³ : 150 cm² = 0,8 cm = 8 mm. Die Dreiecksfläche ist halb so groß wie das 4 m mal 3 m große Rechteck. Sie misst 6 m². Jeder Quadratmeter fängt 8 l auf. Es kommen 48 l an, davon bleiben 32 l in der Tonne. Also laufen 16 l über.",
  transfer:"Die Spitze des Dreiecks wandert parallel zur Grundseite. Verändert das die Menge? Welchen Abstand müsste die Spitze stattdessen von der 4 m langen Grundseite haben, damit die Tonne bei diesem Regen genau voll wird?",
  sample:"Beim Verschieben parallel zur Grundseite bleibt die Höhe gleich. In jedem der zwei kleinen Rechtecke gehört weiterhin die Hälfte zum Dreieck. Für 32 l bei 8 l je Quadratmeter brauchen wir 4 m². Das ganze Rechteck braucht dann 8 m². Bei 4 m Grundseite genügt eine Höhe von 2 m.",
  picture
};
