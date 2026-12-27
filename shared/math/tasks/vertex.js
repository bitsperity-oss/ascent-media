import { polynomial,equivalent } from "../core/expression.js";
import { term } from "./answer.js";

// Equivalence fixes the coefficients. To expose the vertex as well, x
// must occur exactly once inside a squared monic linear factor (its
// negation squares to the same value). Keep the additive shift outside.
export function vertexShape(raw){
  const s=raw.replace(/\s+/g,"").replaceAll("−","-").replace(/[·⋅×]/g,"*").replaceAll("²","^2");
  const poly=polynomial(s,"x");
  if(poly.length!==3||s.split("x").length!==2)return false;
  const [c,b,a]=poly;
  const h=b.div(a).div(-2);
  if(!h.n&&s.includes("x^2"))return true;
  const token=s.match(/\(([^()]*)\)\^2(?!\d)/g)?.find(t=>t.includes("x"));
  if(!token)return false;
  const inside=polynomial(token.slice(1,-3),"x");
  if(inside.length!==2||!inside[1].mul(inside[1]).equals(1))return false;
  if(!inside[0].add(h.mul(inside[1])).equals(0))return false;
  if(c.equals(a.mul(h).mul(h)))return true;
  // A nonzero vertex ordinate needs a top-level additive constant.
  let depth=0;
  let t=s;
  while(t.startsWith("(")&&t.endsWith(")")){
    let end=0;
    for(let i=0;i<t.length;i++){
      depth+=Number(t[i]==="(")-Number(t[i]===")");
      if(!depth){end=i;break;}
    }
    if(end!==t.length-1)break;
    t=t.slice(1,-1);
  }
  for(let i=0;i<t.length;i++){
    depth+=Number(t[i]==="(")-Number(t[i]===")");
    if(!depth&&i>0&&"+-".includes(t[i])&&!"+-*/".includes(t[i-1]))return true;
  }
  return false;
}

export function asVertex(id,label,answer,{wrong,...options}={}){
  return term(id,label,"x",answer,{...options,check:(input,values)=>{
    if(!equivalent(input,answer,"x"))return typeof wrong==="function"?wrong(input,values):wrong??"Prüfe durch Ausmultiplizieren.";
    if(!vertexShape(input))return "Die Funktion stimmt. Zeige den Scheitel direkt in der Form a · (x − h)² + k mit der Verschiebung k außerhalb.";
    return true;
  }});
}
