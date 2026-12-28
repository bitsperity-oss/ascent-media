import { stillDrawing } from "../../shared/math/models/solution-clip.js";

// Presentation only. Never submit the samples to a checker or write them
// into the work. Authored tours still need to cover custom answers and
// controls whose states cannot be inferred from fixed model solutions.
export function drawingClip(step){
  if(step.clip)return step.clip;
  if(step.widget)return step.widget.clip;
  if(step.paint)return stillDrawing(step);
}

export function sampleRecord(step,phase){
  if(!["start","hilfe","erfolg"].includes(phase))throw RangeError("Unbekannte Ansicht");
  const done=phase==="erfolg",assisted=phase==="hilfe";
  const values=done?Object.fromEntries((step.fields??[]).map(field=>[
    field.id,Array.isArray(field.answer)?field.answer.slice():String(field.answer??"")
  ])):{};
  return {assisted,done,self:false,attempts:done?1:0,values};
}
