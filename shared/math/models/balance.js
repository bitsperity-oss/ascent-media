import { Fraction } from "../core/numbers.js";
import { portionOf } from "./percent.js";

// Round half away from zero without binary intermediate rounding.
export function rounded(value,scale=100){
  const {n,d}=Fraction.from(value);
  if(!Number.isSafeInteger(scale)||scale<1)throw Error("Rundungsschritt prüfen");
  const a=n<0n?-n:n;
  return new Fraction((n<0n?-1n:1n)*((2n*a*BigInt(scale)+d)/(2n*d)),scale);
}
export function euros(value){
  const n=rounded(value).mul(100).n;
  const a=n<0n?-n:n;
  return (n<0n?"−":"")+String(a/100n)+","+String(a%100n).padStart(2,"0")+" €";
}

// The initial principal belongs to row zero. Interest accrues before each
// contribution. A capped repayment may not push a debt below zero.
export function ledger({initial,rate,periods,deposit=0,payment,roundEach=false}){
  if(!Number.isSafeInteger(periods)||periods<0||periods>600)throw Error("Zu viele Perioden");
  if(payment!==undefined&&(!Fraction.from(deposit).equals(0)||Fraction.from(payment).n<0n))
    throw Error("Rate prüfen");
  let value=Fraction.from(initial);
  const rows=[];
  for(let i=1;i<=periods;i++){
    const start=value;
    const unrounded=portionOf(start,rate);
    const interest=roundEach?rounded(unrounded):unrounded;
    const subtotal=start.add(interest);
    let transfer=Fraction.from(deposit);
    if(payment!==undefined){
      if(start.n<0n||subtotal.n<0n)throw Error("Schuldbetrag prüfen");
      transfer=subtotal.sub(payment).n<0n?subtotal.mul(-1):Fraction.from(payment).mul(-1);
    }
    value=subtotal.add(transfer);
    rows.push({period:i,start,interest,subtotal,transfer,value});
  }
  return rows;
}
