import { formulaAreas } from "../../shared/math/view/formula-scan.js";
import { filmClip } from "../../shared/math/models/film-clip.js";
import { openDetail } from "../../shared/math/stage/detail.js";
import { drawingClip,sampleRecord } from "./drawing-states.js";

// The index contains strings and timings only. Keep the actual renderer,
// closures and cached textures inside the selected work.
export function sceneDefinition(spec,duration){
  if(spec.cues){
    const clip=filmClip(spec,duration);
    const entries=clip.cues.map(({at,say,alt,math,paper},i)=>({
      step:i+1,at,title:say,math,alt,paper:paper??spec.paper??"linen",
      duration:(clip.cues[i+1]?.at??duration)-at
    }));
    function view({t,calm}){
      const shot=clip.frame(t,calm),{cue,index}=shot.model;
      return {shot,entry:entries[index],caption:cue.say,alt:cue.alt??cue.say,math:cue.math};
    }
    return {kind:"film",entries,view,openDetail,formulaAreas};
  }
  const clips=[],entries=[];
  // Number the whole book like its author tours. The same kind of
  // drawing can occur on each sheet, so name the sheet in the index.
  const steps=spec.sheets?.flatMap(sheet=>sheet.steps.map(step=>({
    ...step,title:sheet.name+" · "+step.title
  })))??spec.steps;
  for(const [i,step] of steps.entries()){
    const clip=drawingClip(step);
    if(!clip)continue;
    const record=sampleRecord(step,"start"),first=clip.frame(record,0);
    clips[i]=clip;
    entries.push({step:i+1,title:step.title,at:0,tag:step.tag,paper:first.paper??"linen",alt:first.alt,
      duration:clip.duration,question:step.question,hintOpens:clip.visible?.(sampleRecord(step,"hilfe"))??false});
  }
  function view({step,phase,t,calm}){
    const clip=clips[step-1];
    if(!clip)throw RangeError("Dieser Schritt erfordert eine Eingabe im Werk");
    const record=sampleRecord(steps[step-1],phase);
    const shot=clip.frame(record,t,calm),entry=entries.find(e=>e.step===step);
    return {shot,entry,caption:shot.alt,alt:shot.alt};
  }
  return {kind:"drawing",entries,view,openDetail,formulaAreas};
}
