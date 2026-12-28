// Seek the original film positions, follow any observation, or compose
// another permutation with the same routing library. No autoplay.
import { el,button } from "../../shared/math/stage/dom.js";
import { motion } from "../../shared/math/core/motion.js";
import { boxClearance,pickBox } from "../../shared/math/core/footprints.js";
import { daySortScene } from "../../shared/math/scenes/sort-days.js";
import { bedSortScene } from "../../shared/math/scenes/sort-trays.js";
import { calendar } from "../../shared/math/scenes/weather.js";
import { palette } from "../../shared/math/material/editions.js";
import { routeBoard } from "./route-board.js";

function days(){
  const draw=daySortScene();
  return {duration:18,initial:0,names:calendar.map(e=>"Tag "+e.id),
    where:i=>{
      const e=calendar[i];
      return "Tag "+e.id+" · "+(e.rain?"Regen":"trocken")+" und "+(e.wind?"Wind":"windstill");
    },
    draw:(shot,i)=>draw(shot,i,true).map(([x,y,d])=>[x,y,119*d,74*d])};
}

function beds(){
  const {columns,gather}=bedSortScene();
  return {duration:9,initial:10,names:columns.paths.map(row=>"Beet "+(row.index+1)),
    where:i=>{
      const row=columns.paths[i],places=row.bits.flatMap((bit,j)=>bit?[j+1]:[]);
      return "Beet "+(i+1)+" · "+(places.length?"Grün an "+places.join(", "):"Keine Keimlinge")+
        " → X = "+row.k+" · "+columns.totals[row.k]+(columns.totals[row.k]===1?" Möglichkeit":" Möglichkeiten");
    },
    draw:(shot,i)=>gather(shot,i,true).map(([x,y,w])=>[x,y,1.04*w,.358*w])};
}

const select=(key,...values)=>el("select",{"data-part":key},...values.map(([value,name])=>el("option",{value},name)));
const numbers=(key,lo,hi,value)=>{
  const choices=Array.from({length:hi-lo+1},(_,i)=>[i+lo,String(i+lo)]);
  const control=select(key,...choices);
  control.value=String(value);
  return control;
};
const field=(name,input)=>el("label",{},name,input);
const row=(...children)=>el("div",{class:"row"},...children);
const fmt=n=>n.toLocaleString("de-DE",{maximumFractionDigits:2});

export function sortPreview(){
  const panel=el("details",{class:"sort-demo"},el("summary",{},"Sortierwege ausprobieren"));
  let stop=()=>{};
  panel.ontoggle=()=>{
    if(!panel.open){stop();return;}
    if(panel.querySelector("canvas"))return;
    const canvas=el("canvas",{width:1520,height:800,role:"img"});
    const ctx=canvas.getContext("2d");
    ctx.scale(2,2);
    const mode=select("scene",["days","10G · Wettertage"],["beds","11H · Saatkästen"],["custom","Eigene Anordnung"]);
    const choice=select("selected"),slot=select("target");
    const width=numbers("width",2,7,4),height=numbers("height",1,4,2);
    const reverse=button("Umkehren",()=>reset(true)),same=button("Gleiche Plätze",()=>reset(false));
    const format=row(field("Spalten",width),field("Zeilen",height),field("Zielplatz",slot));
    const config=el("div",{class:"sort-config"},format,row(reverse,same),
      el("p",{},"Plätze pro Zeile von links nach rechts zählen. Wähle einen Stein und tausche seinen Zielplatz mit dem eines anderen Steins."));
    const code=el("code");
    const example=el("details",{},el("summary",{},"Koordinaten für den Quelltext"),code);
    const readout=el("output",{"aria-live":"off"});
    const selected=el("p",{class:"sort-name","aria-live":"polite"});
    const bounds=el("input",{type:"checkbox"}),steps=el("input",{type:"checkbox"});
    steps.checked=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progress=el("input",{type:"range",min:0,value:0,step:20,"aria-label":"Zeitpunkt"});
    const back=button("Rückwärts",()=>play(-1)),forward=button("Vorwärts",()=>play(1),null,"primary");
    const clock=el("span",{class:"sort-time","aria-hidden":"true"});
    const cache=new Map(),saved=new Map();
    const p=palette("linen");
    let scene,boxes,dir=0,frame,kind;
    function actions(){
      back.textContent=dir===-1?"Pause":steps.checked?"Schritt zurück":"Rückwärts";
      forward.textContent=dir===1?"Pause":steps.checked?"Schritt vor":"Vorwärts";
      back.disabled=steps.checked?+progress.value===0:!scene.duration;
      forward.disabled=steps.checked?progress.value===progress.max:!scene.duration;
      progress.disabled=!scene.duration;
    }
    function draw(){
      const i=+choice.value;
      const t=+progress.value/1000;
      ctx.fillStyle=p.paper;
      ctx.fillRect(0,0,760,400);
      boxes=scene.draw({ctx,p,m:motion(t)},i);
      const {gap,pair}=boxClearance(boxes);
      const timestamp=fmt(t)+" / "+scene.duration+" s";
      clock.textContent=timestamp;
      progress.setAttribute("aria-valuetext",timestamp);
      canvas.setAttribute("aria-label",selected.textContent+" · "+timestamp);
      if(bounds.checked){
        ctx.save();
        for(const [j,[x,y,w,h]] of boxes.entries()){
          const hot=pair.includes(j);
          ctx.lineWidth=hot?3.5:1.75;
          ctx.strokeStyle="#123735e8";
          ctx.strokeRect(x-w/2,y-h/2,w,h);
          ctx.strokeStyle=hot?"#ffd274":"#fffcdb";
          ctx.lineWidth=hot?2:1;
          ctx.setLineDash([5,4]);
          ctx.strokeRect(x-w/2,y-h/2,w,h);
          ctx.setLineDash([]);
        }
        ctx.restore();
        readout.textContent="Engstes Paar im Bild · "+pair.map(j=>scene.names[j]).join(" und ")+
          " · Abstand auf der trennenden Achse "+fmt(gap)+" bei einer Bildbreite von 760. Die Rahmen schließen den Ring ein. Schatten bleiben frei.";
      }
      actions();
    }
    stop=()=>{
      cancelAnimationFrame(frame);
      dir=0;
      actions();
    };
    function play(direction){
      const pause=dir===direction;
      stop();
      if(pause)return;
      const end=+progress.max;
      if(steps.checked){
        progress.value=+progress.value+direction*500;
        draw();return;
      }
      if(+progress.value===(direction===1?end:0))progress.value=direction===1?0:end;
      dir=direction;
      const start=+progress.value,clock=performance.now();
      function tick(now){
        if(!panel.open||!panel.isConnected||document.hidden){stop();return;}
        const t=start+dir*Math.max(0,now-clock);
        progress.value=t;
        if(dir===1?t>=end:t<=0)stop();
        draw();
        if(dir)frame=requestAnimationFrame(tick);
      }
      tick(clock);
    }
    function highlight(){
      saved.set(kind,+choice.value);
      selected.textContent=scene.where(+choice.value);
      if(scene.target)slot.value=scene.target(+choice.value);
      draw();
    }
    function setup(){
      progress.max=1000*scene.duration;
      progress.value=0;
      if(scene.snippet)code.textContent=scene.snippet();
      highlight();
    }
    function reset(reversed){
      stop();
      scene.reset(reversed);
      setup();
    }
    function show(){
      if(scene)stop();
      kind=mode.value;
      if(!cache.has(kind))cache.set(kind,kind==="days"?days():kind==="beds"?beds():routeBoard(+width.value,+height.value));
      scene=cache.get(kind);
      config.hidden=example.hidden=kind!=="custom";
      const names=scene.names;
      choice.replaceChildren(...names.map((name,i)=>el("option",{value:i},name)));
      choice.value=saved.get(kind)??scene.initial;
      if(scene.target)slot.replaceChildren(...names.map((_,i)=>el("option",{value:i},String(i+1))));
      setup();
    }
    mode.oninput=show;
    width.oninput=height.oninput=()=>{cache.delete("custom");saved.delete("custom");show();};
    slot.oninput=()=>{stop();scene.exchange(+choice.value,+slot.value);setup();};
    choice.oninput=()=>{stop();highlight();};
    progress.oninput=steps.onchange=()=>{stop();draw();};
    bounds.onchange=()=>{readout.hidden=!bounds.checked;draw();};
    readout.hidden=true;
    canvas.onclick=e=>{
      stop();
      const r=canvas.getBoundingClientRect();
      const index=pickBox(boxes,760*(e.clientX-r.left)/r.width,400*(e.clientY-r.top)/r.height);
      if(index<0)return;
      choice.value=index;
      highlight();
    };
    panel.append(el("p",{},"Folge einem Stück bis zu seinem Ziel. Wähle es in der Liste oder direkt im Bild."),
      row(field("Szene",mode),field("Folgen",choice)),config,canvas,selected,row(progress,clock),
      row(back,forward,field("Einzelschritte",steps),field("Rahmen",bounds)),readout,example);
    show();
  };
  return panel;
}
