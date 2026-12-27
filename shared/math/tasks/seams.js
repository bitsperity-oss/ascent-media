import { term } from "./answer.js";
import { edgeKey } from "../models/paper-solid.js";

export function pairKeys(text){
  const clean=text.toUpperCase().replace(/[\s,;+|=↔\/–-]/g,"");
  if(!/^[A-Z]{4}$/.test(clean))throw new SyntaxError("Nenne zwei Kanten mit je zwei Buchstaben, etwa AB CD.");
  return [edgeKey(clean[0],clean[1]),edgeKey(clean[2],clean[3])].sort();
}
export function seam(id,label,net,{other}={}){
  return term(id,label,"",null,{placeholder:"Zwei Kanten",check:(value,answers)=>{
    const [u,v]=pairKeys(value);
    if(u===v)return "Gib zwei verschiedene Randkanten an.";
    if(![u,v].every(k=>net.boundary.includes(k)))return "Wähle zwei Kanten am freien Rand des Netzes. Falzlinien sind bereits verbunden.";
    if(Math.abs(net.length(u)-net.length(v))>1e-8)return "Die beiden Kanten sind unterschiedlich lang. Zähle die Kästchen oder nutze Pythagoras.";
    if(!net.meet(u,v))return "Die Länge stimmt. Verfolge beide Endpunkte beim Falten. Diese Kanten landen an verschiedenen Stellen.";
    if(other&&answers[other]&&pairKeys(answers[other]).join() === [u,v].join())return "Dieses Kantenpaar hast du bereits markiert.";
    return true;
  }});
}
