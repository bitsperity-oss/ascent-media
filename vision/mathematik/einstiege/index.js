import bridges from "./v.js";
import six from "./06.js";
import seven from "./07.js";
import eight from "./08.js";
import nine from "./09.js";
import ten from "./10.js";
import eleven from "./11.js";
import twelve from "./12.js";
import thirteen from "./13.js";

// A work carries only its own opening and its own cue times.
// Films: question, still in seconds, then [time, sound, pan, end pan, level, pitch].
// Questions remain separate from the teacher's brief and from solutions.
export const scripts={...bridges,...six,...seven,...eight,...nine,...ten,...eleven,...twelve,...thirteen};
export const scriptPath=id=>"vision/mathematik/einstiege/"+(id[1]==="v"?"v":id.slice(1,3))+".js";
export function direction(id){
  const item=scripts[id];
  if(typeof item==="string")return {intent:item};
  if(!item)return {};
  const [intent,still,...events]=item;
  return {intent,still,effects:JSON.stringify(events)};
}
