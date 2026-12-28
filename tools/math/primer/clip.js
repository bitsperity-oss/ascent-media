import { solutionClip,stillDrawing } from "../../../shared/math/models/solution-clip.js";

export function primerClip(picture){
  if(!picture)return;
  return picture.duration?solutionClip({...picture,requireAnswer:true}):stillDrawing(picture);
}
