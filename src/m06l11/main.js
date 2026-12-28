import {variations} from "../../shared/math/tasks/variations.js";
import {illustrated} from "../../shared/math/models/practice-book.js";
import {spillStudy} from "../../shared/math/scenes/spill-study.js";
import {evidenceSheets} from "./cases.js";

const sheets=evidenceSheets().map(({steps,...sheet},i)=>{
  const scene=spillStudy(i);
  return {...sheet,steps:steps.map(step=>illustrated({...step,scene:scene(step)}))};
});
variations({sheets});
