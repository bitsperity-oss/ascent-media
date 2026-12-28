import { adjust } from "./adjust.js";
import { withStroke,setTick } from "../stage/stroke.js";

// A handle can control several exact, keyboard-operable fields at once.
export function handles({points,width=760,height=400,axes="xy",...options}){
  const build=adjust({...options,width,height});
  return args=>{
    const view=build(args);
    const canvas=args.container.querySelector("canvas");
    const inputs=[...args.container.querySelectorAll('input[type="range"]')];
    const fields=Object.fromEntries(options.controls.map(({key},i)=>[key,inputs[i]]));
    const read=()=>Object.fromEntries(Object.entries(fields).map(([k,input])=>[k,input.valueAsNumber]));
    canvas.style.touchAction=axes==="x"?"pan-y":axes==="y"?"pan-x":"none";
    canvas.style.cursor=axes==="x"?"ew-resize":axes==="y"?"ns-resize":"crosshair";
    return withStroke(canvas,view,(x,y)=>{
      const distance=({at})=>Math.hypot(at[0]-x,at[1]-y);
      const active=points(read()).toSorted((a,b)=>distance(a)-distance(b))[0];
      if(!active)return;
      return (u,v)=>{
        const coords=active.pick(u,v,read());
        for(const [key,n] of Object.entries(coords))setTick(fields[key],n);
      };
    },{width,height});
  };
}
