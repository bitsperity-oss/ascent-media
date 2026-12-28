import { places } from "./place-value.js";

// Split each decimal place into complete groups of nine plus one.
// The loose units are the digit sum, not necessarily a remainder.
export function digitGroups(total){
  const digits=places(total);
  const sum=digits.reduce((s,n)=>s+n,0);
  const nines=(total-sum)/9;
  const last=digits[0];
  const even=last%2===0,three=sum%3===0;
  return {total,digits,last,sum,nines,
    fits:{2:even,3:three,5:last%5===0,6:even&&three,9:sum%9===0,10:last===0}};
}
