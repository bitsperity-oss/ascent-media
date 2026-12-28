import { Fraction as Q } from "../core/numbers.js";

// Keep the written count and the physical unit beside the reduced value.
// In the picture 6/8 still needs six tiles and eight marks, even though
// its exact magnitude is already 3/4. An amount may exceed one whole.
export function equalParts(count,parts,whole=1){
  const unit=Q.from(whole);
  if(![count,parts].every(Number.isSafeInteger)||count<0||parts<=0||unit.n<=0n)
    throw RangeError("Anzahl, Einteilung und Ganzes prüfen");
  const piece=unit.div(parts),ratio=new Q(count,parts);
  const full=Number(BigInt(count)/BigInt(parts)),left=count%parts;
  const at=t=>piece.mul(t);
  const refine=k=>{
    if(!Number.isSafeInteger(k)||k<=0)throw RangeError("Teilungsfaktor prüfen");
    return equalParts(count*k,parts*k,unit);
  };
  return {count,parts,unit,piece,ratio,full,left,at,total:at(count),refine};
}
export function recoverWhole(known,count,parts){
  const ratio=equalParts(count,parts).ratio;
  if(!count)throw RangeError("Null Teile bestimmen das Ganze nicht");
  return equalParts(count,parts,Q.from(known).div(ratio));
}
