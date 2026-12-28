import {variations} from "../../shared/math/tasks/variations.js";
import {illustrated} from "../../shared/math/models/practice-book.js";
import {shadeStudy} from "../../shared/math/scenes/shade-study.js";
import {awningSheets} from "./cuts.js";

const sheets=awningSheets().map(({steps,...sheet},i)=>{
  const scene=shadeStudy(i);
  return {...sheet,steps:steps.map(step=>illustrated({...step,scene:scene(step)}))};
});
variations({sheets});
