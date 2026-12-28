import { clamp } from "../core/numbers.js";

// A static exercise drawing receives the unchanged record. A short
// explanation reveals only what the current attempt has already unlocked.
// Nothing in the model writes progress, awards credit or asks for a hint.
const describe=(text,record)=>typeof text==="function"?text(record):text;
const aspect=(width=760,height=400)=>width/height;

export function stillDrawing({paint,width,height,paper,alt,title}){
  return {duration:0,aspect:aspect(width,height),frame:record=>({
    paint,width,height,paper,alt:describe(alt??title,record),t:0,model:record
  })};
}

export function solutionClip({paint,width,height,paper,alt,explain,duration=3.2,requireAnswer=false}){
  if(!(duration>0&&Number.isFinite(duration)))throw RangeError("Laufzeit der Erklärung prüfen");
  const visible=record=>Boolean(record.done||!requireAnswer&&record.assisted);
  function frame(record,seconds,reduced=false){
    const show=visible(record);
    const t=show?(reduced?duration:clamp(seconds,0,duration)):0;
    return {paint,width,height,paper,alt:describe(show&&explain?explain:alt,record),
      t,reduced,model:{...record,show}};
  }
  return {duration,aspect:aspect(width,height),frame,visible};
}

// Add e.g. a calculator next to an existing task. The author tools
// can still play the very same clip without constructing either UI.
export function withAccessory(widget,compose){
  const wrapped=args=>compose(args,()=>widget?.(args)??{});
  if(widget?.clip)wrapped.clip=widget.clip;
  return wrapped;
}
