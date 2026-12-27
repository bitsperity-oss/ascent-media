import { equationTerms } from "../core/equation-terms.js";
import { rational,squared } from "../models/triple.js";

// Read the expanded quadratic even when the learner uses centered
// brackets, a non-unit leading coefficient, or exchanges the sides.
export function readSphere(text){
  const terms=equationTerms(text,["x","y","z"]);
  const zero=rational(0),linear=[zero,zero,zero],square=linear.slice();
  let constant=zero;
  for(const [powers,q] of terms){
    const degree=powers.reduce((x,y)=>x+y);
    if(!degree)constant=q;
    else if(degree===1)linear[powers.indexOf(1)]=q;
    else if(degree===2&&powers.includes(2))square[powers.indexOf(2)]=q;
    else throw SyntaxError("Nach dem Ausmultiplizieren dürfen keine gemischten Produkte oder höheren Potenzen übrig bleiben.");
  }
  const a=square[0];
  if(!a.n||!square.every(q=>q.equals(a)))throw SyntaxError("Die Quadrate von x, y und z brauchen denselben Faktor ungleich null.");
  const M=linear.map(q=>q.div(a.mul(-2)));
  const radius2=squared(M).sub(constant.div(a));
  if(radius2.n<=0n)throw RangeError("Prüfe die konstante Zahl. Die Gleichung muss einen positiven Radius ergeben.");
  return {M,radius2};
}

export function sphereEquation(id,label,expected,{center,radius,...options}={}){
  return {type:"sphere",id,label,placeholder:"… = …",...options,check(text){
    const S=readSphere(text);
    if(!S.M.every((q,i)=>q.equals(expected.M[i])))return center??"Prüfe die Vorzeichen bei den Mittelpunktkoordinaten.";
    return S.radius2.equals(expected.radius2)||(radius??"Vergleiche das Quadrat des Radius mit der Summe der drei Abstandsquadrate.");
  }};
}
