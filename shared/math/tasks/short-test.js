import { exercise } from "./exercise.js";
import "./short-test.css";

// A separate step means separate evidence. An aided attempt can never
// confer independent success. Keep the new case accessible even to a
// learner who wants to start there, or skip it after an unaided answer.
export function shortTest({steps,ending,...options},newCase){
  const first=steps.map((s,i)=>{
    const step={tag:"Versuch",...s};
    if(ending&&i===steps.length-1)step.success=(s.success??s.solution)+" "+ending;
    return step;
  });
  const layout=(options.layout??"")+" short-test";
  return exercise({...options,layout,steps:[...first,{tag:"Neue Probe",...newCase}]});
}
