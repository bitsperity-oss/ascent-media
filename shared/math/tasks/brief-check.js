import { evaluate } from "./answer.js";

// One short, optional check. Each has its own record. A previous hint,
// worked example or substantive correction travels with the question,
// even when the learner goes away to watch the prerequisite and returns.
export function briefCheck(fields){
  if(!fields.length||fields.some(field=>field.type==="open")||
     new Set(fields.map(f=>f.id)).size!==fields.length)
    throw Error("Eindeutige, prüfbare Antwortfelder angeben.");
  const values=Object.fromEntries(fields.map(f=>[f.id,f.type==="multi"?[]:undefined]));
  let assisted=false,hint=false,viewed=false,result;
  const solved=()=>result?.accepted===true;
  function status(){
    if(solved())return assisted?"assisted":"solo";
    if(viewed)return "viewed";
    return assisted?"practice":"open";
  }
  function help(){
    if(!solved())assisted=true;
  }
  function edit(key,value){
    if(!Object.hasOwn(values,key))throw RangeError("Unbekanntes Antwortfeld");
    const last=values[key];
    if(last===value||Array.isArray(last)&&Array.isArray(value)&&
      last.length===value.length&&last.every((x,i)=>value[i]===x))return false;
    if(solved()||viewed)assisted=true;
    values[key]=Array.isArray(value)?value.slice():value;
    result=undefined;viewed=false;
    return true;
  }
  function check(){
    if(solved()||viewed)return result;
    result=evaluate(fields,values);
    if(result.evidence.some(e=>e.state==="retry"))assisted=true;
    return result;
  }
  function compare(){
    if(!assisted||solved())return false;
    viewed=true;result=undefined;return true;
  }
  return {
    values,edit,check,help,compare,status,
    showHint(){help();hint=true;},
    get result(){return result;},
    get hint(){return hint;},
    get assisted(){return assisted;},
    get shown(){return solved()||viewed;},
    get solved(){return solved();}
  };
}
