// An offline example for authors. The same point stays fixed in metres
// across all zoom levels. Click picks a point, numeric inputs work too.
import { el } from "../../shared/math/stage/dom.js";
import { mapWindow } from "../../shared/math/models/map-window.js";
import { mapLayers } from "../../shared/math/view/map-layers.js";
import { catchmentMap } from "../../shared/math/scenes/catchment-map.js";

export function mapPreview(){
  const view=el("details",{class:"map-demo"},el("summary",{},"Jahreskarte ausprobieren"));
  view.ontoggle=()=>{
    if(!view.open||view.querySelector("canvas"))return;
    const windowAt=mapWindow([4.5,2.5]);
    const map=mapLayers(windowAt,catchmentMap(),{last:6,resolution:1296});
    const canvas=el("canvas",{width:1080,height:600,role:"img"});
    const zoom=el("input",{type:"range",min:0,max:6,step:.01,value:0});
    const field=(min,max,value)=>el("input",{type:"number",min,max,step:.01,value});
    const east=field(-144,144,1.44),south=field(-80,80,.57);
    const count=el("output",{"aria-live":"polite"});
    const fmt=n=>n.toLocaleString("de-DE",{maximumFractionDigits:2});
    const label=(title,input)=>el("label",{},title,input);
    function draw(){
      const level=zoom.valueAsNumber,frame=windowAt(level);
      const ctx=canvas.getContext("2d");
      map.draw(ctx,canvas.width,canvas.height,level);
      const [x,y]=frame.at([east.valueAsNumber,south.valueAsNumber]);
      const shown=[east,south].every(field=>field.value&&field.validity.valid)&&x>=0&&x<=1&&y>=0&&y<=1;
      let text=(Number.isInteger(level)?"":"≈ ")+fmt(frame.width)+" m × "+fmt(frame.height)+" m · "+fmt(frame.area)+" m²";
      if(shown){
        ctx.beginPath();ctx.arc(x*canvas.width,y*canvas.height,17,0,Math.PI*2);
        ctx.strokeStyle="#092f27";ctx.lineWidth=7;ctx.stroke();
        ctx.strokeStyle="#fff6c1";ctx.lineWidth=3.5;ctx.stroke();
        text+=" · Markierung bei "+fmt(x*100)+" % von links, "+fmt(y*100)+" % von oben";
      }else text+=" · Punkt fehlt oder liegt außerhalb des Bildes";
      canvas.setAttribute("aria-label","Draufsicht auf den Garten. "+text);
      count.textContent=text;
    }
    canvas.onclick=e=>{
      const rect=canvas.getBoundingClientRect();
      const p=windowAt(zoom.valueAsNumber).world([(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height]);
      east.value=p[0].toFixed(2);
      south.value=p[1].toFixed(2);
      draw();
    };
    let frame;
    for(const input of [zoom,east,south])input.oninput=()=>{
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(draw);
    };
    view.append(el("p",{},"Anfangs markiert der Ring die große Regentonne. Wechsle den Maßstab oder wähle einen anderen Punkt. Der Ursprung liegt unter der Dachmitte."),
      canvas,label("Zoomstufe",zoom),el("div",{class:"row"},label("Ost in m",east),label("Süd in m",south)),count);
    draw();
  };
  return view;
}
