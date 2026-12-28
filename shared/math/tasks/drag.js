import { withStroke,setTick } from "../stage/stroke.js";

// Add direct, continuous repositioning to a slider-backed instrument.
export function drag(build,{index=0,axis="x",toValue,width=760,height=400}){
  return args=>{
    const view=build(args),canvas=args.container.querySelector("canvas");
    const slider=args.container.querySelectorAll('input[type="range"]')[index];
    canvas.style.touchAction=axis==="x"?"pan-y":"pan-x";
    canvas.style.cursor=axis==="x"?"ew-resize":"ns-resize";
    return withStroke(canvas,view,()=>(x,y)=>setTick(slider,toValue(x,y)),{width,height});
  };
}
