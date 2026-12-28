import { solutionClip } from "../models/solution-clip.js";
import { illustration } from "../stage/illustration.js";

// A deliberate hint or substantive attempt changes the view. Neither
// review, seeking nor a replay writes anything to the answer record.
export function reveal(spec){
  const clip=solutionClip(spec);
  const widget=context=>illustration(clip,context);
  widget.clip=clip;
  return widget;
}
