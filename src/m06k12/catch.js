import { random } from "../../shared/math/core/numbers.js";
// A lake with 380 fish. The first fifty carry a mark. Every catch takes forty at random and puts them back.
export const FISH=380,MARKED=50,CATCH=40;
// The seed was picked so that the first catch comes out even. The later ones are as they fell.
const rng=random(105);
function haul(){
  const all=Array.from({length:FISH},(_,i)=>i);
  for(let i=0;i<CATCH;i++){const j=i+Math.floor(rng()*(FISH-i));[all[i],all[j]]=[all[j],all[i]];}
  return all.slice(0,CATCH).filter(i=>i<MARKED).length;
}
export const hauls=Array.from({length:12},haul);
export const estimate=k=>MARKED*CATCH/k;
