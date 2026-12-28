import { places,stock,exchange,borrow } from "./place-value.js";

// A row can have 13 ones before regrouping. Keep it separate from
// the written digits throughout. After a subtraction step the inventory
// is exactly a minus the part of b already dealt with.
export function columnWork(a,op,b){
  if(op!=="+"&&op!=="−")throw RangeError("Rechenart prüfen");
  const add=op==="+";
  const answer=add?a+b:a-b;
  const width=Math.max(places(a).length,places(b).length,places(answer).length);
  const left=places(a,10,width),right=places(b,10,width);
  const start=left.map((n,k)=>n+(add?right[k]:0));
  let current=start;
  const steps=[];
  for(let place=0;place<width;place++){
    const before=current;
    const changes=[];
    function trade(to,level){
      changes.push({before:current,after:to,level,open:!add});
      current=to;
    }
    if(add&&current[place]>=10)trade(exchange(current,place),place);
    if(!add&&current[place]<right[place]){
      for(const row of borrow(current,place).slice(1)){
        const level=row.findIndex((n,i)=>n===current[i]+10);
        trade(row,level);
      }
    }
    const ready=current;
    if(!add)current=current.map((n,i)=>i===place?n-right[i]:n);
    steps.push({place,before,changes,ready,after:current,digit:current[place]});
  }
  if(stock(current)!==answer)throw RangeError("Die Stellen stimmen nicht");
  return {a,op,b,left,right,width,answer,start,steps};
}
