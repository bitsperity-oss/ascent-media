import { orbitOfRule } from "./iteration.js";

function finite(x){
  if(!Number.isFinite(x))throw RangeError("Endlichen Modellwert wählen");
  return x;
}

// Each law is autonomous. A discrete update is deliberately distinct
// from the exact time map. Neither operation clips to the capacity.
export function growth(kind,k,S){
  const limited=kind==="limited",logistic=kind==="logistic";
  if(!(finite(k)>0)||(!limited&&!logistic&&kind!=="exponential"))throw RangeError("Wachstumsgesetz prüfen");
  if((limited||logistic)&&!(finite(S)>0))throw RangeError("Positive Kapazität wählen");
  const equilibria=limited?[S]:logistic?[0,S]:[0];
  const rate=B=>finite(limited?k*(S-B):logistic?k*B*(1-B/S):k*B);
  const step=(B,h)=>finite(B+finite(h)*rate(B));
  function at(B,t){
    if(finite(t)<0||finite(B)<0)throw RangeError("Nichtnegative Anfangsmenge und Zeit erwartet");
    if(t===0||equilibria.includes(B))return B;
    const u=k*t;
    if(limited)return B<S?S*(-Math.expm1(-u))+B*Math.exp(-u):S+(B-S)*Math.exp(-u);
    if(logistic){
      // Stable at both endpoints. For large initial values the usual
      // 1 + (S/B-1) exp(-kt) loses the tiny initial denominator.
      const e=Math.exp(-u),q=-Math.expm1(-u);
      return finite(B<=S?B/(e+(B/S)*q):S/((S/B)*e+q));
    }
    return finite(B*Math.exp(u));
  }
  return {kind,k,S,equilibria,rate,step,at,peak:logistic?{B:S/2,rate:k*S/4}:null};
}

// Polygonal approximation with the actual tangent at each left node.
// The next node and the exact solution share time, not necessarily height.
export function eulerPath(law,initial,duration,n){
  if(!(finite(duration)>0&&Number.isSafeInteger(n)&&n>=1&&n<=5000))throw RangeError("Zeitraum oder Schrittzahl prüfen");
  const h=duration/n;
  const values=orbitOfRule(B=>law.step(B,h),initial,n);
  const nodes=values.map((B,i)=>{
    const t=i===n?duration:i*h,exact=law.at(initial,t);
    return {i,t,B,exact,error:B-exact,rate:law.rate(B)};
  });
  const point=s=>{
    if(!Number.isFinite(s)||s<0||s>n)throw RangeError("Schritt liegt außerhalb des Intervalls");
    const i=Math.floor(s);
    if(s===i)return [nodes[i].t,nodes[i].B];
    return [s*h,values[i]+h*(s-i)*nodes[i].rate];
  };
  return {h,n,duration,nodes,point,last:nodes.at(-1),start:initial};
}
