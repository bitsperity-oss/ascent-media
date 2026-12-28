import { mount } from "./mount.js";
import { el,button } from "./dom.js";
import { picture } from "../view/picture.js";
import { withStroke,setTick } from "./stroke.js";
import { clamp,ease,mix } from "../core/numbers.js";
import "./comparison.css";
import "./bench.css";

// A playground with independently adjustable quantities and a small set
// of reversible views. Sliders and finger gestures use the same integer
// input path. A parameter can belong to selected views. Its value
// survives a switch, while its hidden controls leave the tab order.
// No clock runs at rest, and no response is ever graded.
export function bench({parameters,views,read,paint,select,aria,effect,
  width=900,height=500,travel=900,touch="pan-y"}){
  const {content,tools,sound,calm}=mount({layout:"comparison bench",decoration:false});
  const canvas=el("canvas",{role:"img"});
  canvas.style.aspectRatio=width+" / "+height;
  canvas.style.touchAction=touch;
  const panel=el("div",{class:"compare-frame"},canvas);
  const title=el("strong"),text=el("p");
  const controls=el("div",{class:"bench-scales"});
  const aside=el("div",{class:"compare-reading"},controls,el("div",{role:"status"},title,text));
  const menu=el("div",{class:"compare-modes",role:"group","aria-label":aria});
  let mode=0,position=0,motion=null;
  const model={},ranges={},updates=[];
  for(const [i,spec] of parameters.entries()){
    const {id,label,min,max,value,format=String}=spec;
    const field=el("input",{type:"range","aria-label":label,min,max,step:1,value});
    const number=el("output",{"aria-label":"Wert für "+label});
    const change=by=>setTick(field,model[id]+by);
    const meter=el("div",{class:"bench-meter"},
      el("div",{},el("span",{},label),number),
      el("div",{},button(label+" verringern",()=>change(-1),"minus","round"),field,
        button(label+" erhöhen",()=>change(1),"plus","round")));
    controls.append(meter);
    ranges[id]=field;
    model[id]=value;
    field.oninput=()=>{
      const next=field.valueAsNumber;
      if(next===model[id])return;
      model[id]=next;
      const now=performance.now();
      if(now-(field.lastSound??-Infinity)>76){
        field.lastSound=now;
        sound.act("tap",{level:.43,pan:i?.24:-.24,speed:.83+.37*(next-min)/(max-min)});
      }
      sync();
    };
    updates.push(()=>{
      if(spec.views)meter.hidden=!spec.views.includes(mode);
      const reading=format(model[id],model);
      field.value=String(model[id]);
      field.setAttribute("aria-valuetext",reading);
      number.textContent=reading;
      const [less,more]=field.parentNode.querySelectorAll("button");
      less.disabled=model[id]===min;more.disabled=model[id]===max;
    });
  }
  const buttons=views.map((name,i)=>{
    const node=button(name,()=>go(i));
    menu.append(node);return node;
  });
  menu.onkeydown=e=>{
    const i={ArrowLeft:mode-1,ArrowRight:mode+1,Home:0,End:views.length-1}[e.key];
    if(!Number.isInteger(i))return;
    e.preventDefault();
    const target=clamp(i,0,views.length-1);
    buttons[target].focus();go(target);
  };
  content.append(panel,menu,aside);
  tools.append(button("Ausgangslage",()=>{
    sound.stop();sound.act("turn",{level:.65});
    for(const {id,value} of parameters)model[id]=value;
    mode=position=0;motion=null;sync();
  },"reset"));
  function update(now){
    if(!motion)return;
    const u=calm.matches?1:clamp((now-motion.start)/motion.duration);
    position=mix(motion.from,mode,ease(u));
    if(u>=1){position=mode;motion=null;}
  }
  const screen=picture(canvas,now=>{
    update(now);
    return {width,height,model,paint,t:position,playing:!!motion,reduced:calm.matches};
  });
  function go(target){
    if(target===mode)return;
    const start=performance.now();
    update(start);
    // Non-adjacent views may call for a direct cut instead of a pass through every stop.
    const duration=typeof travel==="function"?travel(position,target):Math.abs(position-target)*travel;
    sound.stop();sound.enable();
    if(effect)effect(sound,mode,target,calm.matches?0:duration/1000);
    else sound.cue("paper",{level:.57});
    mode=target;
    motion=duration&&!calm.matches?{from:position,start,duration}:null;
    if(!motion)position=target;
    sync();
  }
  function sync(){
    for(const update of updates)update();
    const info=read(model,mode);
    title.textContent=info.title;text.textContent=info.text;
    canvas.setAttribute("aria-label",info.description);
    for(const [i,node] of buttons.entries())node.setAttribute("aria-pressed",String(i===mode));
    screen.request();
  }
  // A fast horizontal drag can leave a kinetic browser gesture active
  // inside the host, consuming the next tap. Keep vertical scrolling
  // and zoom native, and only claim the actual movement of the tool.
  let start;
  canvas.addEventListener("touchstart",e=>{start=e.touches.length===1?e.touches[0]:null;},{passive:true});
  canvas.addEventListener("touchmove",e=>{
    if(!select||!start||!e.cancelable||e.touches.length!==1)return;
    const t=e.touches[0],x=Math.abs(t.clientX-start.clientX),y=Math.abs(t.clientY-start.clientY);
    if(touch==="none"||(touch==="pan-y"?x>y:y>x))e.preventDefault();
  },{passive:false});
  if(select)withStroke(canvas,screen,(x,y)=>select({model,x,y,mode,set:(id,n)=>setTick(ranges[id],n)}),{width,height});
  sync();
}
