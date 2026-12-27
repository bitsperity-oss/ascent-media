import { observe } from "../../shared/math/stage/observe.js";
import { instrument } from "../../shared/math/tasks/instrument.js";
import { drag } from "../../shared/math/tasks/drag.js";
import { button } from "../../shared/math/stage/dom.js";
import { house } from "../../shared/math/models/hinges.js";
import { bark,forestTable } from "../../shared/math/material/bark.js";
import { fit,groundShadow,paintPanels } from "../../shared/math/view/panels.js";
import { polygon,line } from "../../shared/math/view/draw.js";

const table=forestTable(),net=house(0);
const surfaces=new Map(net.map((f,i)=>[f.name,bark(f.name.replace(/-?1$/,""),613+i*19)]));
function note({fold=100,top=0}){
  if(fold===0)return "Im Netz liegen sieben Teile. Von innen nach außen findest du an jeder langen Bodenkante erst eine Wand und dann eine Dachhälfte.";
  if(fold<70)return "Die goldenen Abdrücke bleiben liegen. Welche Kante einer Fensterwand bewegt sich überhaupt nicht?";
  if(fold===70)return "Vier Wände stehen. Vergleiche die oberen Kanten der Giebel mit den kurzen Seiten der beiden Dachflächen.";
  if(fold<100)return "Nur die Dachflächen drehen sich noch. Je eine ihrer langen Kanten bleibt an der Wand. Wo landen die beiden anderen?";
  return top?"Von oben verdeckt das Dach den Boden. Verfolge beim Öffnen, welche zwei Kanten am First zusammenlagen.":
    "Die Dachhälften treffen sich genau am First. Was glaubst du, wie viele einzelne Flächen gleich auf dem Tisch liegen?";
}
function draw({ctx,model}){
  const {fold,turn,top}=model.positions,t=fold/100;
  const panels=house(t);
  const c=fit(panels,{yaw:Math.PI*turn/180,pitch:(1-top)*(.73-.26*t)+top*Math.PI/2,max:84});
  table(ctx);
  for(const plate of net){
    const pts=plate.vertices.map(c.project);
    polygon(ctx,pts,"#ffd57f24");
    line(ctx,[...pts,pts[0]],"#ffda89bd",1.9,[8,5]);
  }
  groundShadow(ctx,c,panels,{dx:.89,dy:.32});
  paintPanels(ctx,c,panels,(f,d)=>({texture:surfaces.get(f.name),glaze:"rgba(49,17,5,"+(.32*(1-Math.abs(d)))+")",
    stroke:"#4c2614",width:1.55}));
}
const desk=drag(instrument({paper:"dusk",paint:draw,describe:note,controls:[
  {key:"fold",label:"Faltung",min:0,max:100,start:100,duration:.72,format:n=>n+" %"},
  {key:"turn",label:"Blickrichtung",min:-180,max:180,start:-34,duration:.22,format:n=>n+"°"},
  {key:"top",start:0,toggle:on=>on?"Schräg ansehen":"Von oben"}
]}),{toValue:x=>(x-50)/6.6});
function widget(args){
  const view=desk(args),slider=args.container.querySelector("input");
  const swap=button("",()=>{
    slider.value=slider.valueAsNumber===0?"100":"0";
    slider.dispatchEvent(new Event("input",{bubbles:true}));
  });
  const sync=()=>{swap.textContent=slider.valueAsNumber===0?"Haus schließen":"Auffalten";};
  slider.addEventListener("input",sync);sync();
  args.container.querySelector(".instrument-actions").prepend(swap);
  return view;
}
observe({lead:"Zieh auf dem Tisch nach links, um das Haus zu öffnen. Nach rechts faltest du es wieder zusammen. Behalte dabei ein Fenster im Blick.",widget,comment:note});
