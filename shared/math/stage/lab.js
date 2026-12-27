import { mount } from "./mount.js";
import { el,button,icon } from "./dom.js";
import { reel } from "../core/reel.js";
import { contacts } from "./sound.js";
import { picture } from "../view/picture.js";
import "./lab.css";

// A free experiment has parameters and observations, never a score or completion test.
// Its clock can be advanced by one whole unit without running the animation.
export function lab({lead,controls,paint,paper,duration,describe,observe,hit,start="Start",
  width=880,height=440,step=1,speed=1}){
  const ui=mount({lead,layout:"experiment",decoration:false});
  const {content,tools,calm}=ui;
  const time=reel(duration);
  time.speed(speed,performance.now());
  const sound=hit?contacts():null;
  const init=()=>Object.fromEntries(controls.map(c=>[c.id,c.value]));
  let values=init(),last=-1;
  const drawing=el("canvas",{role:"img"});
  const info=el("output",{class:"observation","aria-live":"off"});
  const strip=el("div",{class:"adjust"});
  const play=button(start,toggle,"play","primary");
  const tick=button("Ein Schritt",one,"next");
  const reset=button("Zurücksetzen",()=>{values=init();restart();},"reset","round");
  const labels=controls.map(({label,id,min,max,increment=1,format=String})=>{
    const change=by=>{values[id]=Math.min(max,Math.max(min,values[id]+by));restart();};
    const dec=button(label+" verringern",()=>change(-increment),"minus","round");
    const inc=button(label+" erhöhen",()=>change(increment),"plus","round");
    const value=el("output",{"aria-label":label});
    strip.append(el("div",{class:"parameter"},dec,el("div",{},el("span",{},label),value),inc));
    return ()=>{
      dec.disabled=values[id]<=min;
      inc.disabled=values[id]>=max;
      value.textContent=format(values[id]);
    };
  });
  const panel=el("div",{class:"fieldwork"},drawing);
  content.append(panel,strip,info);
  tools.append(play,tick,reset);
  if(sound){
    const mute=button("Geräusche",()=>{
      sound.toggle();
      mute.replaceChildren(icon(sound.enabled?"sound":"mute"));
      mute.setAttribute("aria-pressed",String(sound.enabled));
    },"sound","round");
    mute.setAttribute("aria-pressed","true");
    tools.append(mute);
  }
  function mark(){
    play.replaceChildren(icon(time.playing?"pause":"play"),time.playing?"Pause":start);
    tick.disabled=time.playing;
    labels.forEach(fn=>fn());
  }
  const screen=picture(drawing,now=>{
    const playing=time.playing;
    const t=time.read(now);
    const unit=Math.floor((t+1e-8)/step)*step;
    if(last!==unit){
      if(last>=0&&unit>last&&unit-last<step*1.1)hit?.(sound,values,unit);
      info.textContent=observe(values,unit);
      drawing.setAttribute("aria-label",describe(values,unit));
      last=unit;
    }
    if(playing&&!time.playing)mark();
    return {t:calm.matches?unit:t,playing:time.playing,model:values,width,height,paint,paper,reduced:calm.matches};
  });
  function toggle() {
    const now=performance.now();
    if(time.playing)time.pause(now);
    else {sound?.enable();time.play(now);}
    mark();screen.request();
  }
  function one(){
    sound?.enable();
    const now=performance.now();
    const t=time.read(now);
    const next=t>=duration?0:(Math.floor((t+1e-8)/step)+1)*step;
    time.seek(next,now);
    screen.request();
  }
  function restart(){
    const now=performance.now();
    time.pause(now);time.seek(0,now);last=-1;
    mark();screen.request();
  }
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&time.playing)toggle();});
  calm.addEventListener("change",screen.request);
  mark();
  return ui;
}
