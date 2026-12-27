// Numeric measurement only. A tolerance must be chosen by the author.
// Symbolic and rational questions keep their own exact grammars.
import { OutsideGrammar } from "./expression.js";
import { logarithm } from "../models/exp.js";

const direct=["sin","cos","tan"];
const inverse=["asin","acos","atan"];
const superscript="⁰¹²³⁴⁵⁶⁷⁸⁹";
const subscripts="₀₁₂₃₄₅₆₇₈₉";
export function measurement(raw,{mode="deg",angle=false}={}){
  if(mode!=="deg"&&mode!=="rad")throw TypeError("Winkelmodus fehlt");
  if(raw.length>160)throw new OutsideGrammar("Bitte kürze die Eingabe.");
  const source=raw.toLowerCase().replace(/arc(sin|cos|tan)/g,"a$1").replaceAll("−","-").replace(/[·⋅×]/g,"*")
    .replace(/[÷:]/g,"/").replaceAll(",",".").replaceAll("π","pi").replaceAll("√","sqrt")
    .replace(/log([₀₁₂₃₄₅₆₇₈₉]+)/g,(_,n)=>"log_"+[...n].map(c=>subscripts.indexOf(c)).join(""))
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,n=>"^"+[...n].map(c=>superscript.indexOf(c)).join(""));
  const v=source.match(/\d+(?:\.\d+)?|\.\d+|[a-z]+|[^\s]/gu)??[];
  let i=0;
  const take=s=>v[i]===s&&++i;
  const require=s=>{if(!take(s))throw new SyntaxError("Hier fehlt „"+s+"“.");};
  const finite=x=>{
    if(!Number.isFinite(x))throw new RangeError("Prüfe den Definitionsbereich und die Größe der Zahlen.");
    return x;
  };
  const degrees=()=>{
    if(take("°")&&mode!=="deg")throw new SyntaxError("Verwende hier Bogenmaß ohne Gradzeichen.");
  };
  function atom(){
    if(take("(")){
      const x=sum();
      require(")");
      return x;
    }
    if(take("pi"))return Math.PI;
    if(take("e"))return Math.E;
    const f=v[i++];
    if(/^[.\d]/.test(f))return finite(Number(f));
    if(f==="log"||f==="ln"||f==="lg"||f==="lb"){
      let base=f==="ln"?Math.E:f==="lb"?2:10;
      const explicit=f==="log"&&(take("_")||/^[.\d]/.test(v[i]));
      if(explicit)base=atom();
      require("(");
      let x=sum();
      if(f==="log"&&!explicit&&take(";")){
        base=x;
        x=sum();
      }
      require(")");
      return finite(logarithm(base,x));
    }
    if(f==="exp"){
      require("(");
      const x=sum();
      require(")");
      return finite(Math.exp(x));
    }
    const trig=direct.includes(f);
    if(!trig&&!inverse.includes(f)&&f!=="sqrt")throw new SyntaxError("Prüfe Zahlen, Funktionsnamen und Klammern.");
    require("(");
    const x=sum();
    if(trig)degrees();
    require(")");
    if(f==="sqrt"){
      if(x<0)throw new RangeError("Unter der Quadratwurzel darf hier keine negative Zahl stehen.");
      return Math.sqrt(x);
    }
    if(trig){
      const a=mode==="deg"?x*Math.PI/180:x;
      if(Math.abs(a)>1e6)throw new OutsideGrammar("Verkleinere den Winkel um ganze Umdrehungen.");
      const quarters=mode==="deg"?x/90:2*x/Math.PI;
      const q=Number.isInteger(quarters)?(quarters%4+4)%4:null;
      const c=q===null?Math.cos(a):[1,0,-1,0][q],s=q===null?Math.sin(a):[0,1,0,-1][q];
      if(f==="tan"&&Math.abs(c)<1e-14)throw new RangeError("Bei einem rechten Winkel ist der Tangens nicht definiert.");
      return f==="cos"?c:f==="sin"?s:s/c;
    }
    if(f!=="atan"&&Math.abs(x)>1)throw new RangeError("Der Wert für Arkussinus oder Arkuskosinus muss zwischen −1 und 1 liegen.");
    const a=f==="atan"?Math.atan(x):f==="asin"?Math.asin(x):Math.acos(x);
    return mode==="deg"?a*180/Math.PI:a;
  }
  function factor(){
    if(take("-"))return -factor();
    if(take("+"))return factor();
    const x=atom();
    if(!take("^"))return x;
    const y=factor();
    if(!x&&!y)throw new RangeError("Die nullte Potenz von null verwenden wir hier nicht.");
    return finite(x**y);
  }
  const adjacent=()=>v[i]==="("||/^[a-z]/.test(v[i]??"");
  function product(){
    let x=factor();
    while(i<v.length){
      if(take("/")){
        const y=factor();
        if(y===0)throw new RangeError("Division durch null ist nicht definiert.");
        if(adjacent())throw new SyntaxError("Setze Klammern um den Nenner oder schreibe ein Malzeichen.");
        x=finite(x/y);
      }else if(take("*")||adjacent())x=finite(x*factor());
      else break;
    }
    return x;
  }
  function sum(){
    let x=product();
    while(v[i]==="+"||v[i]==="-"){
      const sign=v[i++]==="+"?1:-1;
      x=finite(x+sign*product());
    }
    return x;
  }
  const x=sum();
  if(angle)degrees();
  if(i!==v.length)throw new SyntaxError("Prüfe die Einheit und die Klammern. Gib nur den Rechenwert ein.");
  return x;
}
