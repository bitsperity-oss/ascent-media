import {workedPicture} from "./worked-picture.js";
import {illustration} from "../stage/illustration.js";
import {stillDrawing} from "../models/solution-clip.js";

// One illustration for the question and its short explanation. The
// artist can supply a real construction in place of the still drawing.
export function workedScene(paint,alt,explain,duration,{width,height,paper,instrument}={}){
  const scene={paint,width,height,paper,alt};
  const source=instrument??(ctx=>illustration(stillDrawing(scene),ctx));
  return workedPicture(source,{...scene,explain,duration});
}
