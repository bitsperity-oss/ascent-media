import {number,choice} from "../../../shared/math/tasks/answer.js";
import {group,line,dot,label,box} from "../../../shared/math/view/draw.js";
import {frac,notation} from "../../../shared/math/view/notation.js";
import {gradient} from "../../../shared/math/view/surface.js";
import {wedge} from "../../../shared/math/view/angles.js";
import {unfold} from "../../../shared/math/scenes/unfold.js";
import {clamp} from "../../../shared/math/core/numbers.js";

const o=[380,341],unit=64,theta=34*Math.PI/180;
// Orthographic view of translucent paper turning around the vertical crease.
// The length of the three-dimensional strip is invariant at every frame.
export function stripAt(eighths,turn=0){
  const dx=unit*eighths*Math.sin(theta);
  return [o[0]-dx*Math.cos(turn),o[1]-unit*eighths*Math.cos(theta),dx*Math.sin(turn)];
}
function wing(ctx,project,turning){
  if(Math.abs(project)<.003)return;
  group(ctx,{x:o[0],y:o[1],sx:project,sy:1},()=>{
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.bezierCurveTo(20,-110,61,-287,231,-311);
    ctx.bezierCurveTo(265,-208,193,-109,83,-91);
    ctx.bezierCurveTo(146,-103,182,-64,193,-34);
    ctx.bezierCurveTo(130,20,55,11,0,0);
    const rim=turning?"#91e4db99":"#f8cb888f";
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,-35,200,-267),"#3b537553","#3b918b83",rim);
    ctx.fill();ctx.strokeStyle=rim;ctx.lineWidth=2;ctx.stroke();
    for(let i=0;i<5;i++){
      const y=-269+i*25,x=212-5*(i-2)**2;
      dot(ctx,x,y,8-i*.8,"#ffdd9e8a");
    }
    for(const [x,y] of [[191,-35],[79,-91],[221,-264],[157,-146]]){
      line(ctx,[[0,0],[x,y]],"#fde1a046",1.9);
    }
    for(let j=0;j<4;j++)dot(ctx,109+18*j,-11-3*j-j*j,5,"#84cac894");
  });
}
function stick(ctx,turn,length,color,show){
  const tip=stripAt(length,turn);
  const a=tip.slice(0,2);
  line(ctx,[o,a],"#241e2a",18);
  line(ctx,[o,a],color,13);
  line(ctx,[o,a],"#ffffff55",4);
  group(ctx,{opacity:show},()=>{
    for(let j=1;j<length;j++){
      const [x,y]=stripAt(j,turn);
      dot(ctx,x,y,6.6,"#153f45");
      dot(ctx,x,y,3.8,"#fff4d3");
    }
  });
  dot(ctx,...a,10,color,"#132a3c",3);
}
const picture=unfold({
  alt:"Ein Nachtfalter aus Papier. Zwei gerade Streifen starten am selben Punkt und bilden einen Winkel von 68 Grad. Die Faltlinie liegt genau dazwischen.",
  explain:"Die Faltlinie halbiert den Winkel. Der linke Streifen liegt nach dem Falten genau über den ersten vier Achtelmetern des rechten Streifens. Vom längeren rechten Streifen ragt ein Achtelmeter heraus.",
  body:377,foot:110,paper:"night",develop:5.1,rest:2.4,size:41,
  start:"Treffen sich beide Enden?",finish:[frac(5,8)," m − ",frac(4,8)," m = ",frac(1,8)," m"],
  draw({ctx,p,progress}){
    const show=clamp((progress-.06)/.155),v=clamp((progress-.29)/.58);
    const turn=Math.PI*v*v*(3-2*v),final=clamp((progress-.88)/.12);
    wing(ctx,1,false);
    stick(ctx,Math.PI,5,p.mark,show);
    wing(ctx,-Math.cos(turn),true);
    stick(ctx,turn,4,p.other,show);
    line(ctx,[[380,20],o],"#f8f6cd",2.5,[9,8]);
    const top=[380,35],left=stripAt(4).slice(0,2),right=stripAt(5,Math.PI).slice(0,2);
    group(ctx,{opacity:clamp(1-2*show)},()=>{
      wedge(ctx,p,left,o,right,{r:89,ink:p.ink,text:"68°",size:35,distance:135,halo:p.paper});
      const names=[[108,[frac(3,4)," von ",frac(2,3)," m"],p.other],
        [652,[frac(1,2)," m + ",frac(1,8)," m"],p.mark]];
      for(const [x,text,ink] of names){
        box(ctx,x-94,165,188,89,"#12283d",15,ink);
        notation(ctx,p,text,x,209,{width:169,size:29,ink});
      }
    });
    group(ctx,{opacity:clamp(show*2-1)},()=>{
      group(ctx,{opacity:1-clamp(v*5)+final},()=>{
        wedge(ctx,p,top,o,right,{r:111,ink:p.mark,text:"34°",size:32,distance:171,halo:p.paper});
      });
      group(ctx,{opacity:1-clamp(v*5)},()=>{
        wedge(ctx,p,left,o,top,{r:111,ink:p.other,text:"34°",size:32,distance:171,halo:p.paper});
        label(ctx,"4 Achtel",118,146,{color:p.other,size:34,halo:p.paper});
        label(ctx,"5 Achtel",644,147,{color:p.mark,size:34,halo:p.paper});
      });
    });
    group(ctx,{opacity:final},()=>{
      // Read the two lengths on a common scale, also in the still version.
      for(const [n,y,color] of [[4,137,p.other],[5,247,p.mark]]){
        label(ctx,n+" Achtel",157,y-48,{color,size:34});
        for(let i=0;i<n;i++)box(ctx,41+i*55,y-11,51,22,color,5);
      }
      line(ctx,[[259,114],[259,272]],p.ink,2,[5,6]);
      const [x,y]=stripAt(4.5,Math.PI);
      const end=stripAt(4,Math.PI).slice(0,2);
      line(ctx,[end,right],p.paper,19);
      line(ctx,[end,right],p.mark,13);
      dot(ctx,...end,10,p.other,p.paper,3);
      dot(ctx,...right,10,p.mark,p.paper,3);
      label(ctx,"1 Achtel",660,61,{color:p.ink,size:32,halo:p.paper});
      line(ctx,[[602,78],[x,y]],p.paper,6);
      line(ctx,[[602,78],[x,y]],p.ink,2.4);
      dot(ctx,x,y,5,p.ink,p.paper,2);
    });
    dot(ctx,...o,14,"#d18b53","#280f24",3);
    dot(ctx,o[0]-2,o[1]-2,7,"#ffdda0");
  }
});

export const moth={
  name:"Der Nachtfalter aus Papier",from:["6B","6C","6H"],field:"angles",
  invite:"Zwei Streifen klappen aufeinander. Treffen sich ihre Spitzen?",
  goal:"Was ragt beim Falten heraus?",
  task:"Zwei gerade Streifen beginnen im selben Punkt. Der linke ist drei Viertel von 2/3 m lang. Rechts liegen 1/2 m und 1/8 m ohne Überlappung hintereinander. Zwischen den Streifen liegen 68°. Falte die linke Seite entlang der Winkelhalbierenden nach rechts. Wie weit liegen die äußeren Enden danach auseinander?",
  fields:[
    number("half","Winkel zwischen Falte und rechtem Streifen",34,{unit:"°",wrong:"Beide Richtungen sollen aufeinanderfallen. Welchen Teil des ganzen Winkels misst du bis zur Falte?"}),
    number("gap","Abstand der Enden nach dem Falten", "1/8",{unit:"m",wrong:raw=>raw==="0"?
      "Die Falte bringt beide Richtungen zur Deckung. Prüfe getrennt, wie weit jeder Streifen vom gemeinsamen Anfang reicht.":"Vergleiche die Längen in Achtelmetern. Beim linken Streifen bezieht sich „drei Viertel“ auf zwei Drittel eines Meters."}),
    choice("why","Was garantiert die Faltung?",{
      same:"Bei gleichen Teilwinkeln treffen sich immer beide Enden.",
      line:"Beide Streifen zeigen nach dem Falten in dieselbe Richtung. Für die Enden zählen auch ihre Längen.",
      shorter:"Beim Falten halbiert sich die Länge des linken Streifens."
    },"line",{wrong:"Verfolge ein Ende beim Falten. Ändert sich dabei seine Entfernung vom gemeinsamen Anfang?"})
  ],
  hint:"Schneide in Gedanken 2/3 m in vier gleich lange Stücke. Nimm drei davon. Vergleiche erst danach mit den beiden rechten Stücken zusammen.",
  solution:"Die Falte teilt 68° in zweimal 34°. Ein Viertel der 2/3 m ist 1/6 m. Links liegen also 3/6 m oder 4/8 m. Rechts sind es 4/8 m + 1/8 m = 5/8 m. Vom rechten Streifen bleibt 1/8 m sichtbar, also 12,5 cm.",
  transfer:"Wie kannst du die Enden passend machen, wenn du links genau einen Bruchteil der bisherigen linken Länge anfügen darfst? Wie groß ist das fehlende Stück als Anteil der rechten Länge?",
  sample:"Links fehlt eine von vier bisherigen Einheiten. Ein Viertel von 1/2 m ergibt 1/8 m. Rechts gibt es fünf solche Einheiten, daher ist derselbe Überstand ein Fünftel der rechten Länge.",
  picture
};
