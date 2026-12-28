import {Fraction as Q} from "../core/numbers.js";

// The prefix ends immediately before the bar. Leading zeroes still
// count. A tail of nines carries one unit into that prefix. No 9 can
// ever be the remainder on dividing by nine.
export function repeatingDigit(digit,whole=0,prefix=""){
  if(!Number.isSafeInteger(whole)||whole<0||!Number.isInteger(digit)||digit<0||digit>9||
    typeof prefix!=="string"||!/^\d{0,80}$/.test(prefix))throw RangeError("Ziffer und Stellen vor dem Strich prüfen");
  const unit=10n**BigInt(prefix.length);
  const base=BigInt(whole)*unit+BigInt(prefix);
  const ninths=base*9n+BigInt(digit);
  const value=new Q(ninths,unit*9n);
  // After cutting nine pieces at a finite precision the total
  // leftover is measured in ticks on the new scale and in metres.
  function stop(count){
    if(!Number.isSafeInteger(count)||count<0||count>4096)throw RangeError("Anzahl der Wiederholungen prüfen");
    const scale=unit*10n**BigInt(count);
    const ticks=base*(scale/unit)+BigInt(String(digit).repeat(count));
    const leftoverTicks=ninths*(scale/unit)-ticks*9n;
    return {scale,ticks,piece:new Q(ticks,scale),leftoverTicks,leftover:new Q(leftoverTicks,scale)};
  }
  const cycle=digit>0&&digit<9?{available:digit*10,taken:digit*9,rest:digit}:null;
  return {digit,whole,prefix,ninths,value,unit,cycle,stop};
}
