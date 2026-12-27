import { polynomial } from "./expression.js";

// Ask for two measured factors explicitly. Equal totals alone do not identify their meaning.
export function productOf(text,a,b){
  const first=polynomial(String(a))[0],second=polynomial(String(b))[0];
  if(!polynomial(text)[0].equals(first.mul(second))) return false;
  let s=text.trim(),depth=0;
  while(s.startsWith("(")&&s.endsWith(")")){
    let end=0;
    for(const c of s){
      if(c==="(") depth++;
      if(c===")") depth--;
      end++;
      if(depth===0) break;
    }
    if(end!==s.length) break;
    s=s.slice(1,-1).trim();
  }
  for(let i=0;i<s.length;i++){
    if(s[i]==="(") depth++;
    if(s[i]===")") depth--;
    if(depth===0&&/[·⋅×*]/.test(s[i])){
      const x=polynomial(s.slice(0,i))[0],y=polynomial(s.slice(i+1))[0];
      if((x.equals(first)&&y.equals(second))||(x.equals(second)&&y.equals(first)))return true;
    }
  }
  return false;
}
