// Form fields return structured evidence, never a guessed grade for open prose.
import { polynomial, equivalent, OutsideGrammar } from "../core/expression.js";

export function checkAnswer(spec, raw, answers={}) {
  const text=typeof raw==="string" ? raw.trim() : raw;
  if (text===""||text==null|| (Array.isArray(text)&&!text.length)) return {state:"empty",message:"Ergänze deine Antwort."};
  if(spec.type==="open") return {state:"review",message:"Vergleiche deine Begründung mit den Kriterien."};
  let result;
  try {
    if(spec.check) result=spec.check(text,answers);
    else if(spec.type==="multi") result=text.length===spec.answer.length && spec.answer.every(v=>text.includes(v));
    else if(spec.type==="choice") result=text===spec.answer;
    else if(spec.type==="term") result=equivalent(text,String(spec.answer),spec.variable);
    else if(spec.type==="number"){
      const x=polynomial(text)[0];
      if(spec.tolerance!==undefined) {
        result=Math.abs(x.number()-Number(spec.answer))<=spec.tolerance+Number.EPSILON*Math.abs(Number(spec.answer));
      } else result=x.equals(polynomial(String(spec.answer))[0]);
    } else throw new Error("Unbekannter Feldtyp");
  } catch(e){
    if(e instanceof OutsideGrammar) return {state:"unsupported",message:e.message};
    if(e instanceof SyntaxError||e instanceof RangeError||e.message==="Zahl erwartet") {
      return {state:"syntax",message:e.message};
    }
    throw e;
  }
  if(result===true) return {state:"ok",message:spec.confirm??"Stimmt."};
  if(result && typeof result==="object" && result.state) return result;
  const message=typeof result==="string"?result:typeof spec.wrong==="function"?spec.wrong(text,answers):spec.wrong;
  return {state:"retry",message:message??"Prüfe diesen Schritt noch einmal."};
}

export const number=(id,label,answer,options={})=>({id,label,answer,type:"number",...options});
export const term=(id,label,variable,answer,options={})=>({id,label,variable,answer,type:"term",...options});
export const choice=(id,label,options,answer,settings={})=>({id,label,options,answer,type:"choice",...settings});
export const multi=(id,label,options,answer,settings={})=>({id,label,options,answer,type:"multi",...settings});
export const writing=(id,label,options={})=>({id,label,type:"open",...options});

export function evaluate(fields,values){
  // Feedback belongs to the values used in this particular attempt. Custom
  // checks and error messages may read a sibling field or a widget position.
  const reads=fields.map(f=>new Set([f.id]));
  const evidence=fields.map((f,i)=>{
    const answers=new Proxy(values,{
      get(target,key){reads[i].add(key);return target[key];},
      has(target,key){reads[i].add(key);return key in target;},
      getOwnPropertyDescriptor(target,key){reads[i].add(key);return Reflect.getOwnPropertyDescriptor(target,key);}
    });
    return checkAnswer(f,values[f.id],answers);
  });
  const pending=evidence.findIndex(v=>!["ok","review"].includes(v.state));
  const manual=evidence.some(v=>v.state==="review");
  return {evidence,reads,pending,manual,accepted:pending===-1&&!manual};
}
