import { exercise } from "./exercise.js";
import { reveal } from "./reveal.js";

// Each return visit opens the first diagnostic. The retry has no inherited help.
export function bridge({lead,first,retry,ending,decoration=true}){
  return exercise({lead,ending,decoration,steps:[first,retry].map((step,i)=>({
    tag:i?"Neue Situation":"Erster Versuch",...step,widget:step.widget??reveal(step)
  }))});
}
