import { sceneDefinition } from "../scene-definition.js";
import { primerClip } from "./clip.js";

// The local player and the scene book use the very same answer gate.
export function primerDefinition({goal,task,fields,picture}){
  const widget={clip:primerClip(picture)};
  return sceneDefinition({steps:[{title:goal,question:task,fields,widget}]});
}
