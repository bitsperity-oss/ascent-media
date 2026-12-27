import { monomials } from "./formula.js";

// Parse sides independently: no unmatched bracket may consume the '='.
// Collect the polynomial left − right, so a term on both sides cancels.
export function equationTerms(raw,symbols){
  const pair=raw.split("=").map(v=>v.trim());
  if(pair.length!==2||pair.some(v=>!v))throw new SyntaxError("Schreibe eine Gleichung mit einer linken und einer rechten Seite.");
  const parts=new Map();
  for(const [i,side] of pair.entries())for(const [powers,value] of monomials(side,{symbols})){
    const k=powers.join(","),coeff=i?value.mul(-1):value;
    const sum=parts.has(k)?parts.get(k)[1].add(coeff):coeff;
    if(sum.n)parts.set(k,[powers,sum]);else parts.delete(k);
  }
  return [...parts.values()];
}
