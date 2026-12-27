import { polynomial } from "../core/expression.js";
import { Fraction as Q } from "../core/numbers.js";
import { multiple } from "../models/triple.js";
import { spaceLine } from "../models/space-line.js";

export function readParametric(input,dimension,variable="t"){
  if(!Number.isInteger(dimension)||dimension<1)throw RangeError("Dimension prüfen.");
  let s=input.trim();
  if(s.length>160)throw SyntaxError("Bitte kürze die Eingabe.");
  if(s.startsWith("[")&&s.endsWith("]"))s=s.slice(1,-1);
  if(s.startsWith("(")&&s.endsWith(")")){
    let d=0;
    for(let i=0;i<s.length;i++){
      if(s[i]==="(")d++;
      if(s[i]===")")d--;
      if(d===0){if(i===s.length-1)s=s.slice(1,-1);break;}
    }
  }
  const parts=s.split(/[|;]/);
  if(parts.length!==dimension||!parts.every(x=>x.trim()))
    throw SyntaxError("Trenne die "+dimension+" Koordinatenterme durch |. Das Komma gehört zur Dezimalzahl.");
  const terms=parts.map(x=>polynomial(x,variable));
  if(terms.some(q=>q.length>2))throw SyntaxError("Gib die Gerade mit linearen Termen in "+variable+" an.");
  const A=terms.map(p=>p[0]),u=terms.map(p=>p[1]??new Q(0));
  return {A,u};
}

export function readFamily(input,variable="t"){
  const {A,u}=readParametric(input,3,variable);
  return {A,u,line:u.some(v=>v.n)?spaceLine(A,u):null};
}

// Membership at t=0 plus a nonzero parallel direction is necessary and
// sufficient for equality of the two infinite affine lines over R.
export function lineFamily(id,label,target,{variable="t",start,direction,...props}={}){
  return {type:"line",id,label,placeholder:["x","y","z"].map(x=>x+"("+variable+")").join(" | "),...props,
    check(text){
      const {A,u,line}=readFamily(text,variable);
      if(!line)return "Das ist nur ein Punkt. In mindestens einer Koordinate muss sich "+variable+" auswirken.";
      if(target.parameter(A)===null)return start??"Bei "+variable+" = 0 liegt dein Punkt außerhalb der gesuchten Geraden.";
      if(multiple(target.u,u)===null)return direction??"Der Start passt. Prüfe, wie sich die drei Koordinaten bei einem Schritt gemeinsam ändern.";
      return true;
    }};
}
