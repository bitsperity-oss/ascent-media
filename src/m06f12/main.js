import {variations} from "../../shared/math/tasks/variations.js";
import {illustrated} from "../../shared/math/models/practice-book.js";
import {lampStudy} from "../../shared/math/scenes/lamp-study.js";
import {winchSheets} from "./tracks.js";

const sheets=winchSheets().map(({steps,...sheet},i)=>{
  const scene=lampStudy(i);
  return {...sheet,steps:steps.map(step=>illustrated({...step,scene:scene(step)}))};
});
variations({sheets});
