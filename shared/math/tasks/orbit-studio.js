import { handles } from "./handles.js";
import { el,button,icon } from "../stage/dom.js";
import { decimal } from "../view/plot.js";
import { turnOrbit,orbitFrame } from "../models/turn-orbit.js";
import { orbitTrail } from "../view/orbit-trail.js";
import "./orbit-studio.css";

const defaults={angle:150,scale:100,x:27,y:28};
const controls=[
  {key:"angle",label:"Drehung",min:-180,max:180,format:n=>decimal(n)+"°"},
  {key:"scale",label:"Faktor",min:92,max:108,format:n=>decimal(n/100,2)},
  {key:"x",label:"Start x",min:-30,max:30,format:n=>decimal(n/10)},
  {key:"y",label:"Start y",min:-30,max:30,format:n=>decimal(n/10)}
].map(c=>({...c,start:defaults[c.key]}));
const point=z=>"("+z.map(v=>decimal(v,2)).join(" | ")+")";
const build=({x,y,angle,scale})=>turnOrbit([x/10,y/10],angle,scale/100);
const limit=o=>o.period??72;
const code=(s,t)=>[s.angle,s.scale,s.x,s.y,t].join("/");
const title=s=>decimal(s.angle)+"° · × "+decimal(s.scale/100);

// Keep each saved drawing as parameters, including the step number.
// A thumbnail can reproduce its start on a different pixel grid.
// No animation frames, identifiers or history leave the work.
export function orbitStudio({paint,frame,width,height,alt}){
  return args=>{
    const {ui,update,container}=args;
    const values={...defaults};
    let t=12,intent=t,playing=false,previous=null,plain=false,loading=false,clock=0,one=null;
    let orbit=build(values),saved=[];
    function points(v){
      const o=build(v),g=frame(o,t);
      return [{at:g.screen(o.start),pick:(x,y)=>{
        const [u,w]=g.snap(x,y);
        return {x:Math.round(u*10),y:Math.round(w*10)};
      }}];
    }
    const view=handles({paper:"night",controls,points,width,height,alt,paint({ctx}){
      if(playing||one!==null){
        const now=performance.now(),delta=previous==null?0:Math.min(.08,(now-previous)/1000);
        const end=one??limit(orbit),before=Math.floor(t);
        previous=now;
        if(!document.hidden){t=Math.min(end,t+delta*(ui.calm.matches?2:one===null?4:2.6));clock+=delta;}
        if(t===end){one=null;playing=false;previous=null;sync();}
        else{
          if(Math.floor(t)!==before)sync();
          view.request();
        }
      }
      paint(ctx,orbit,ui.calm.matches?Math.floor(t):t,{time:clock,plain});
    }})({...args,update:(key,value)=>{
      values[key]=value;
      if(loading)return;
      stop();
      orbit=build(values);
      // Crossing the origin or a shorter period only *hides* later steps.
      // Releasing on the far side must recover the whole chosen drawing.
      t=Math.min(intent,limit(orbit));
      sync(true);
    }});
    const canvas=container.querySelector("canvas");
    canvas.classList.add("orbit-canvas");
    canvas.style.aspectRatio=width+"/"+height;
    const sliders=[...container.querySelectorAll("input[type=range]")];
    const rows=[...container.querySelectorAll(".adjust-row")];
    const readout=el("output",{class:"orbit-readout","aria-live":"off"});
    const coords=el("details",{class:"orbit-position"},el("summary",{},"Startpunkt mit Tasten setzen"),...rows.slice(2));
    function stop(){
      previous=null;t=Math.floor(t);one=null;playing=false;
    }
    const home=button("Anfang",()=>{stop();t=0;sync();},"reset");
    const step=button("Ein Schritt",()=>{
      const next=Math.min(limit(orbit),(one??Math.floor(t))+1);
      previous=null;playing=false;
      if(ui.calm.matches){one=null;t=next;}else one=next;
      sync();
    },"next");
    const run=button("Zeichnen",()=>{
      if(playing||one!==null)stop();
      else{
        if(t>=limit(orbit))t=0;
        playing=true;previous=null;
      }
      sync();
    },"play","primary");
    const grid=button("Raster",()=>{
      plain=!plain;
      grid.setAttribute("aria-pressed",String(plain));
      view.request();
    });
    grid.setAttribute("aria-pressed","false");
    const list=el("div",{class:"orbit-collection","aria-label":"Gesammelte Spuren"});
    const save=button("Spur merken",()=>{
      stop();
      saved=[...saved,{key:code(values,t),settings:{...values},t,orbit}].slice(-3);
      thumbnails();sync(true);
    },"plus");
    function load(s,newTime){
      stop();loading=true;
      for(const [i,c] of controls.entries()){
        sliders[i].value=String(s[c.key]);sliders[i].dispatchEvent(new Event("input",{bubbles:true}));
      }
      loading=false;orbit=build(values);t=Math.min(newTime,limit(orbit));sync();
    }
    function thumbnails(){
      list.replaceChildren();
      for(const [i,pin] of saved.entries()){
        const c=el("canvas",{width:216,height:164,"aria-hidden":"true"});
        const ctx=c.getContext("2d");
        const radius=pin.orbit.radius*Math.max(1,pin.orbit.factor**pin.t);
        orbitTrail(ctx,pin.orbit,pin.t,orbitFrame([108,82],71/Math.max(radius,.01)),{ornaments:false,small:true});
        const item=button("",()=>load(pin.settings,pin.t));
        item.setAttribute("aria-label","Spur "+(i+1)+" laden · "+title(pin.settings)+" · Schritt "+pin.t);
        item.append(c,el("span",{},title(pin.settings)));
        const remove=button("Spur "+(i+1)+" löschen",()=>{
          saved=saved.filter(s=>s!==pin);
          thumbnails();sync(true);
          (list.querySelector("button")??save).focus();
        },"close","round");
        list.append(el("div",{},item,remove));
      }
    }
    const examples=el("div",{class:"orbit-gallery"},
      button("Stern",()=>load({x:0,y:30,angle:144,scale:100},5)),
      button("Wirbel",()=>load({x:26,y:27,angle:37,scale:96},40)),
      button("Blüte",()=>load(defaults,12)));
    const main=el("div",{class:"orbit-actions"},run,step,home,grid);
    canvas.after(readout,main);
    container.append(coords,examples,el("div",{class:"orbit-save"},save,
      el("span",{},"Die letzten drei Spuren bleiben hier zum Vergleichen.")),list);
    function sync(editing=false){
      const n=Math.floor(t),moving=playing||one!==null;
      if(!editing)intent=n;
      const snapshot={orbit,n,settings:{...values},moving};
      run.replaceChildren(icon(moving?"pause":"play"),moving?"Pause":n===limit(orbit)?"Noch einmal":"Zeichnen");
      home.disabled=!n&&!moving;
      step.disabled=(one??n)>=limit(orbit);
      const summary=point(orbit.start)+" → "+point(orbit.at(n))+"  ·  Schritt "+n;
      readout.textContent=summary;
      save.disabled=moving||saved.some(s=>s.key===code(values,n));
      canvas.setAttribute("aria-label",alt+" "+title(values)+". "+summary);
      update("trail",snapshot);
      view.request();
    }
    sync();
    return view;
  };
}
