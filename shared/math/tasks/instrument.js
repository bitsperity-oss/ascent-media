import { transitions } from "../core/transitions.js";
import { el,button,icon } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import "./adjust.css";
import "./instrument.css";

// Numeric controls select exact model values. Rendering can approach them
// gradually. Feedback and submissions only ever see the requested target.
export function instrument({controls,paint,paper,ambient=false,describe,width=760,height=400}){
  return ({container,ui,record,update})=>{
    const values=Object.fromEntries(controls.map(c=>[c.key,record.values[c.key]??c.start]));
    let tracks=transitions(values),t=0,last,playing=!ui.calm.matches;
    const canvas=el("canvas",{role:"img"});
    container.append(canvas);
    const redraw=picture(canvas,now=>{
      if(playing&&last!=null)t+=Math.min(.1,Math.max(0,(now-last)/1000));
      last=now;
      const frame=tracks.sample(t,!playing);
      return {t,paper,paint,width,height,reduced:!playing,playing:playing&&(ambient||frame.moving),
        model:{...record,positions:frame.value,target:values,moving:frame.moving}};
    });
    function sync(){
      canvas.setAttribute("aria-label",describe(values));
      redraw.request();
    }
    const actions=el("div",{class:"instrument-actions"});
    for(const {key,label,start,min=0,max=1,toggle,format=String,duration=.55} of controls){
      if(![min,max,start].every(Number.isSafeInteger)||start<min||start>max||max<=min)throw Error("Stellbereich prüfen");
      function set(value){
        if(!Number.isSafeInteger(value)||value<min||value>max)return;
        values[key]=value;
        tracks.change(key,value,t,playing?duration:0);
        refresh();
        update(key,value);
        sync();
      }
      let refresh;
      if(toggle){
        const sw=button("",()=>set(values[key]===min?max:min));
        refresh=()=>{sw.textContent=toggle(values[key]);};
        actions.append(sw);
      }else{
        const down=button(label+" verringern",()=>set(values[key]-1),"minus","round");
        const up=button(label+" erhöhen",()=>set(values[key]+1),"plus","round");
        const slider=el("input",{type:"range","aria-label":label,min,max,step:1,oninput:()=>set(slider.valueAsNumber)});
        const out=el("output",{});
        refresh=()=>{
          out.textContent=format(values[key]);
          down.disabled=values[key]===min;up.disabled=values[key]===max;
          slider.value=values[key];
          slider.setAttribute("aria-valuetext",out.textContent);
        };
        container.append(el("div",{class:"adjust-row"},
          el("div",{},el("span",{},label),out),down,slider,up));
      }
      refresh();
    }
    function setPlaying(next){
      playing=next;last=null;
      tracks=transitions(values);
      pause.replaceChildren(icon(playing?"pause":"play"),playing?"Pause":"Bewegen");
      sync();
    }
    const pause=button("",()=>setPlaying(!playing));
    const onCalm=()=>setPlaying(!ui.calm.matches);
    const onVisible=()=>{last=null;};
    actions.append(pause);
    container.append(actions);
    ui.calm.addEventListener("change",onCalm);
    document.addEventListener("visibilitychange",onVisible);
    setPlaying(playing);
    return {request:redraw.request,destroy(){
      ui.calm.removeEventListener("change",onCalm);
      document.removeEventListener("visibilitychange",onVisible);
      redraw.destroy();
    }};
  };
}
