import "./meadow.css";
import { mount } from "../../shared/math/stage/mount.js";
import { el,button,icon } from "../../shared/math/stage/dom.js";
import { picture } from "../../shared/math/view/picture.js";
import { tiles } from "../../shared/math/tasks/tiles.js";
import { nightGrass,glow } from "../../shared/math/material/fireflies.js";
import { arithmetic } from "../../shared/math/models/progression.js";
const ui=mount({layout:"fire",decoration:false,
  lead:"Zeichne im kleinen Feld mit Licht. Was musst du ändern, damit die fünf Zeichen wie eine Treppe über die Wiese steigen?"});
const meadow=nightGrass();
const canvas=el("canvas",{role:"img"});
const plot=el("div",{class:"sky"},canvas);
const stamp=tiles({cols:5,rows:5,label:"Lichtzeichen. Mit Pfeiltasten bewegen und mit Leertaste umschalten.",
  points:[[0,2],[1,1],[1,3],[2,0],[2,4],[3,1],[3,3],[4,2],[2,2]],change:sync});
const readout=el("output",{class:"count"});
const colors=["#ffe87e","#9afccb","#8fe0ff","#d4b8ff","#ffac72"];
const palette=["Honig","Minze","Eis","Flieder","Aprikose"];
let hue=0,model,running=!ui.calm.matches,clock=0,prev;
function range(title,min,max,value,describe){
  const read=el("output",{});
  const input=el("input",{type:"range","aria-label":title,min,max,step:1,value,oninput:sync});
  const node=el("label",{},title==="Höhe je Schritt"?"Schritt":title,read,input);
  return {node,reset(){input.value=value;},value(){
    const n=Number(input.value);
    read.textContent=describe(n);
    input.setAttribute("aria-valuetext",read.textContent);
    return n;
  }};
}
const gap=range("Abstand",6,10,9,v=>v+" Felder");
const step=range("Höhe je Schritt",-1,2,1,v=>v<0?"1 abwärts":v===0?"gleich hoch":v+" aufwärts");
const tint=button("",()=>{hue=(hue+1)%5;sync();});
const empty=button("Löschen",()=>stamp.clear());
const panel=el("div",{class:"light-tools"},stamp.board,el("div",{class:"switches"},gap.node,step.node,tint,empty));
ui.content.append(plot,panel);
plot.append(readout);
function paint({ctx,m,model}){
  meadow(ctx);
  const {points,centers}=model;
  for(const [i,[cx,cy]] of centers.entries()){
    if(!points.length)glow(ctx,cx,cy,20,"#c0d9eb",.22);
    for(const [u,v] of points){
      const phase=m.t*1.54-i*1.27+.1*u+.27*v;
      const intensity=m.reduced?1:.84+.16*Math.sin(phase);
      glow(ctx,cx+(u-2)*15,cy+(v-2)*15,27*intensity,colors[(i+hue)%5],intensity);
    }
  }
}
const view=picture(canvas,t=>{
  if(running&&prev!=null)clock+=Math.min(.075,(t-prev)/1000);
  prev=t;
  // Start with a steady glow under reduced motion. A deliberate start
  // still works, and pausing preserves the last visible constellation.
  return {paint,model,paper:"night",t:clock,playing:running,reduced:!running&&clock===0};
});
const pause=button("",()=>{running=!running;prev=null;sync();});
ui.tools.append(pause,button("Abstände zurücksetzen",()=>{step.reset();gap.reset();hue=0;sync();},"reset","round"));
ui.calm.addEventListener("change",()=>{running=!ui.calm.matches;prev=null;sync();});
function sync(){
  const points=stamp.read(),dx=gap.value(),dy=step.value();
  const x=arithmetic(380-30*dx,dx*15),y=arithmetic(231,-15*dy);
  model={points,centers:Array.from({length:5},(_,i)=>[x.term(i+1).number(),y.term(i+1).number()])};
  readout.textContent=points.length?"5 · "+points.length+" = "+points.length*5+" Lichter":"Tippe den ersten Punkt an.";
  canvas.setAttribute("aria-label",points.length?
    "Fünf gleiche Zeichen mit je "+points.length+" Punkten. Von Zeichen zu Zeichen "+dx+" Felder nach rechts und "+
      (dy===0?"gleich hoch.":dy<0?"ein Feld abwärts.":dy+" nach oben."):"Freie Wiese ohne Zeichen.");
  pause.replaceChildren(icon(running?"pause":"play"),running?"Pause":"Leuchten");
  tint.textContent=palette[hue];
  tint.setAttribute("aria-label","Erste Farbe ändern. Jetzt "+palette[hue]);
  tint.style.setProperty("--tint",colors[hue]);
  empty.disabled=!points.length;
  view.request();
}
sync();
