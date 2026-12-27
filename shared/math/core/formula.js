import { Fraction } from "./numbers.js";
import { OutsideGrammar } from "./expression.js";

// Sparse multivariate school expressions. Negative powers are legal only
// for factors known nonzero throughout the domain chosen by the author.
// Never prove equality by trying a few favourite values.
const ZERO=new Fraction(0),ONE=new Fraction(1);
export function monomials(raw,{symbols,nonzero=[]}){
  if(!Array.isArray(symbols)||new Set(symbols).size!==symbols.length||
    symbols.some(x=>!/^\p{L}$/u.test(x))||nonzero.some(x=>!symbols.includes(x)))
    throw Error("Falsche Variablenliste");
  const source=raw.trim().replaceAll("−","-").replace(/[·⋅×]/g,"*").replace(/[÷:]/g,"/")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,s=>"^"+[...s].map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""));
  if(source.length>160)throw new OutsideGrammar("Bitte kürze die Eingabe.");
  const tokens=source.match(/\d+(?:[.,]\d+)?|[.,]\d+|[^\s]/gu)??[];
  const empty=symbols.map(()=>0);
  let i=0,budget=15000;
  const fail=()=>{throw new SyntaxError("Prüfe Zahlen, Klammern und Rechenzeichen.");};
  const take=s=>tokens[i]===s&&++i;
  function collect(items){
    const map=new Map();
    for(const [powers,coefficient] of items){
      if(--budget<0||powers.some(e=>Math.abs(e)>16)||map.size>128||
        String(coefficient.n).length>170||String(coefficient.d).length>170)
        throw new OutsideGrammar("Dieser Term ist für die automatische Prüfung zu groß.");
      const key=powers.join(",");
      const sum=(map.get(key)?.[1]??ZERO).add(coefficient);
      if(sum.n)map.set(key,[powers,sum]);else map.delete(key);
    }
    return [...map.values()];
  }
  function times(a,b){
    if(a.length*b.length>budget)throw new OutsideGrammar("Bitte vereinfache den Term zuerst.");
    return collect(a.flatMap(([p,c])=>b.map(([q,d])=>[p.map((e,j)=>e+q[j]),c.mul(d)])));
  }
  function nonzeroTerm(a){
    if(!a.length)throw new RangeError("Division durch null ist nicht definiert.");
    if(a.length!==1||a[0][0].some((e,k)=>e!==0&&!nonzero.includes(symbols[k])))
      throw new OutsideGrammar("Prüfe, wann dieser Nenner null werden kann. Vergleiche deinen Weg mit der Lösung.");
    return a[0];
  }
  function inverse(a){
    const [p,c]=nonzeroTerm(a);
    return [[p.map(e=>-e),ONE.div(c)]];
  }
  const negative=a=>a.map(([p,c])=>[p,c.mul(-1)]);
  const unit=()=>[[empty,ONE]];
  function factor(){
    if(take("-"))return negative(factor());
    if(take("+"))return factor();
    let a;
    if(take("(")){
      a=sum();
      if(!take(")"))fail();
    }else if(symbols.includes(tokens[i])){
      const s=tokens[i++];
      a=[[symbols.map(k=>Number(s===k)),ONE]];
    }else if(/^[.,0-9]/.test(tokens[i])){
      a=collect([[empty,Fraction.decimal(tokens[i++])]]);
    }else if(/^\p{L}$/u.test(tokens[i])){
      throw new OutsideGrammar("Zulässige Variablen sind "+symbols.join(", ")+".");
    }else fail();
    if(!take("^"))return a;
    const paren=take("(");
    const minus=take("-");
    if(!/^\d+$/.test(tokens[i]??""))fail();
    const n=Number(tokens[i++]);
    if(paren&&!take(")"))fail();
    if(n>12)throw new OutsideGrammar("Für höhere Potenzen bitte den Rechenweg vergleichen.");
    if(n===0){
      if(!a.length)throw new RangeError("Die nullte Potenz von null wird hier nicht benutzt.");
      nonzeroTerm(a);
      return unit();
    }
    if(minus)a=inverse(a);
    let b=unit();
    for(let k=0;k<n;k++)b=times(b,a);
    return b;
  }
  function product(){
    let a=factor();
    while(i<tokens.length){
      if(take("/")){
        const b=factor();
        if(tokens[i]==="("||symbols.includes(tokens[i]))throw new SyntaxError("Setze Klammern um den Nenner oder schreibe ein Malzeichen.");
        a=times(a,inverse(b));
      }else if(take("*")||tokens[i]==="("||symbols.includes(tokens[i]))a=times(a,factor());
      else break;
    }
    return a;
  }
  function sum(){
    let a=product();
    while(tokens[i]==="+"||tokens[i]==="-"){
      const sub=tokens[i++]==="-",b=product();
      a=collect([...a,...(sub?negative(b):b)]);
    }
    return a;
  }
  const result=sum();
  if(i<tokens.length)fail();
  return result;
}
export function formula(raw,domain){
  return monomials(raw,domain).map(([powers,value])=>powers.join(",")+":"+String(value)).sort().join("|");
}
