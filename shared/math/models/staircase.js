import { clamp,ease,mix } from "../core/numbers.js";

// Column i always contains the same (possibly negative) base plus i units.
// Transfer only the positive units. Pair the outer columns first. Each
// completed pair has q + q units for odd n or q + q + 1 for even n.
export function staircase(count){
  if(!Number.isInteger(count)||count<1||count>64)throw RangeError("1 bis 64 Spalten erwartet");
  const extra=count*(count-1)/2;
  const q=Math.floor(extra/count),rest=extra-count*q;
  const moves=[],tokens=[];
  for(let col=count-1;col>=0;col--){
    const opposite=count-1-col;
    // The top unit leaves first. Its opposing column grows from below.
    for(let row=col-1;row>=0;row--){
      const id=tokens.length;
      const take=opposite<q&&col-row<=q-opposite;
      const target=take?[opposite,opposite+col-1-row]:[col,row];
      const index=take?moves.length:-1;
      const unit={id,source:[col,row],target,spare:target[1]>=q,index};
      tokens.push(unit);
      if(take)moves.push(unit);
    }
  }

  function divide(start){
    const value=start+q,total=count*start+extra;
    if(![start,start+count-1,value,count*start,total,count*value].every(Number.isSafeInteger))
      throw RangeError("Startzahl oder Summe außerhalb des ganzzahligen Bereichs");
    return {start,total,value,rest};
  }

  // Time in moves. At every instant there is at most one unit in hand.
  // The travelling lane is the top row that the first unit just vacated.
  function at(time){
    if(!Number.isFinite(time))throw RangeError("Zeitpunkt beim Umlegen prüfen");
    const roof=count-2;
    return tokens.map(({id,source,target,spare,index})=>{
      const t=index<0?0:clamp(time-index);
      const moving=t>0&&t<1;
      const raise=source[1]===roof?0:.19;
      const x=mix(source[0],target[0],ease((t-raise)/(.66-raise)));
      const y=!moving?(t===0?source[1]:target[1]):t<raise?
        mix(source[1],roof,ease(t/raise)):mix(roof,target[1],ease((t-.66)/.34));
      return {id,x,y,moving,spare,index};
    });
  }
  return {count,extra,q,rest,steps:moves.length,divide,at};
}
