import { pair } from "../models/coordinates.js";
import { rational } from "../models/triple.js";

// A witness is chosen by the learner. Dependent fields must be checked
// against the same witness, including after an earlier answer is edited.
export const equalPair=(u,v)=>u.length===2&&v.length===2&&u.every((x,j)=>rational(x).equals(rational(v[j])));
export function witness(id,label,test=()=>true){
  return {id,label,type:"pair",placeholder:"x | y",check(text,values){
    const value=pair(text);
    const read=key=>pair(values[key]??"");
    return test(value,read);
  }};
}
export function basedOn(id,label,expected,wrong){
  return witness(id,label,(q,read)=>equalPair(q,expected(read))||wrong);
}
