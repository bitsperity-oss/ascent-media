import { triple,readTriple } from "../models/triple.js";

export function tripleField(id,label,target,{wrong,check,...options}={}){
  const expected=target&&triple(target);
  return {type:"triple",id,label,placeholder:"x | y | z",...options,check:(text,values)=>{
    const actual=readTriple(text);
    if(check)return check(actual,values);
    const i=actual.findIndex((x,i)=>!x.equals(expected[i]));
    if(i===-1)return true;
    return typeof wrong==="function"?wrong(actual,i):wrong??"Prüfe die "+"xyz"[i]+"-Koordinate.";
  }};
}
