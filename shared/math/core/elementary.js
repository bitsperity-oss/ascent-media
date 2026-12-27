import { OutsideGrammar,polynomial } from "./expression.js";
import { monomials } from "./formula.js";
import { Fraction as Q } from "./numbers.js";

// A deliberately small exact sublanguage. First lower each elementary
// function of a polynomial to a formal letter. Rational polynomial
// arithmetic handles the outer expression. Recombine exponential
// products by adding their actual exponents. No numerical probing.
const letters=[..."αβγδεζηθικλμνξορστυφχψω"];
const zero=new Q(0);
const trim=p=>{
  while(p.length>1&&!p.at(-1).n)p.pop();
  return p;
};
const key=p=>p.map(String).join(",");
const plus=(p,q,n)=>trim(Array.from({length:Math.max(p.length,q.length)},(_,i)=>
  (p[i]??zero).add((q[i]??zero).mul(n))));
function unsupported(x){
  throw new OutsideGrammar("Nutze "+x+", exp(…), sin(…) und cos(…) mit Polynomen in den Klammern. Setze längere Exponenten in Klammern.");
}
export function elementary(raw,variable="x",{primitive=false}={}){
  if(!["x","t","π"].includes(variable)||variable==="π"&&primitive)throw Error("Variable prüfen");
  let source=raw.toLowerCase().replaceAll("−","-").replace(/e([⁻⁺]?)([ˣᵗ])/gu,
    (_,sign,x)=>"e^("+(sign==="⁻"?"-":"")+(x==="ˣ"?"x":"t")+")")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>"^"+[...s].map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""));
  if(variable==="π")source=source.replaceAll("pi","π");
  if(source.length>160||letters.some(x=>source.includes(x)))unsupported(variable);
  const atoms=[],symbols=[variable],nonzero=[];
  let code="",i=0;
  function atom(name,inner){
    let poly=polynomial(inner,variable),negative=false;
    // At fixed endpoints π is a distinguished symbol. Reduce exact
    // quarter-turns only, without identifying nearby decimal angles.
    if(name!=="exp"&&!poly[0].n&&(poly.length===1||variable==="π"&&poly.length===2)){
      const quarter=(poly[1]??zero).mul(2);
      if(quarter.d===1n){
        const k=Number((quarter.n%4n+4n)%4n);
        return "("+[0,1,0,-1][(k+Number(name==="cos"))%4]+")";
      }
    }
    if(name!=="exp"&&poly.at(-1).n<0n){
      poly=poly.map(c=>c.mul(-1));negative=name==="sin";
    }
    const tag=name+":"+key(poly);
    let at=atoms.findIndex(a=>a.tag===tag);
    if(at<0){
      at=atoms.length;
      if(at>=letters.length)unsupported(variable);
      atoms.push({tag,name,poly});
      symbols.push(letters[at]);
      if(name==="exp")nonzero.push(letters[at]);
    }
    const letter=letters[at];
    return negative?"(-"+letter+")":letter;
  }
  while(i<source.length){
    const rest=source.slice(i);
    const match=/^(exp|sin|cos|e)\s*/.exec(rest);
    if(!match){
      if(/\p{L}/u.test(source[i])&&source[i]!==variable&&!(primitive&&source[i]==="c"))unsupported(variable);
      code+=source[i++];continue;
    }
    i+=match[0].length;
    const name=match[1];
    if(name==="e"){
      const power=/^\^\s*/.exec(source.slice(i));
      if(!power){code+=atom("exp","1");continue;}
      i+=power[0].length;
    }
    let arg;
    if(source[i]==="("){
      const start=++i;
      let depth=1;
      while(i<source.length&&depth){
        if(source[i]==="(")depth++;
        if(source[i]===")")depth--;
        i++;
      }
      if(depth)throw new SyntaxError("Eine schließende Klammer fehlt.");
      arg=source.slice(start,i-1);
    }else{
      const argMatch=/^[-+]?\s*(?:[xtπ]|\d+(?:[.,]\d+)?)/.exec(source.slice(i));
      if(!argMatch||name==="exp"||name!=="e"&&argMatch[0].trim()!==variable)unsupported(variable);
      arg=argMatch[0];
      i+=arg.length;
      if(/^\s*\^/.test(source.slice(i)))unsupported(variable);
    }
    code+=atom(name==="e"?"exp":name,arg);
  }
  const combined=new Map();
  if(primitive)symbols.push("c");
  for(const [[power,...powers],coefficient] of monomials(code,{symbols,nonzero})){
    const constantPower=primitive?powers.pop():0;
    let exponent=[zero];
    let variableAngle=false;
    const trig=[];
    for(const [j,n] of powers.entries()){
      if(!n)continue;
      const a=atoms[j];
      if(a.name==="exp")exponent=plus(exponent,a.poly,n);
      else {
        variableAngle||=a.poly.length>1;
        trig.push(a.tag+"^"+n);
      }
    }
    // Ignore only additive constants in a primitive. A factor C in
    // C·x or a product C·sin x remains a different formal coefficient.
    if(primitive&&!power&&exponent.length===1&&!variableAngle)continue;
    const tag=[power,key(exponent),...trig.sort(),constantPower].join("|");
    const v=(combined.get(tag)??zero).add(coefficient);
    if(v.n)combined.set(tag,v);else combined.delete(tag);
  }
  return [...combined].map(([k,v])=>k+":"+v).sort().join(";");
}
