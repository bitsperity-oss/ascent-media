// Split each graph at the origin. Equal logarithmic steps prevent
// poles from receiving a single long chord. Positive powers retain
// the origin as an endpoint on both sides.
export function integerPower(n){
  if(!Number.isSafeInteger(n)||!n||Math.abs(n)>64)throw RangeError("Nichtverschwindender ganzzahliger Exponent bis Betrag 64 erwartet");
  const even=n%2===0;
  const value=x=>x===0&&n<0?undefined:x**n;
  function branches({x0,x1,y0,y1},count=192){
    if(!Number.isSafeInteger(count)||count<=0||count>4096)throw RangeError("Auflösung prüfen");
    const result=[];
    for(const sign of [-1,1]){
      const positive=sign>0||even;
      const lo=Math.max(0,positive?y0:-y1),hi=positive?y1:-y0;
      if(hi<0||(!hi&&n<0))continue;
      const near=Math.max(0,sign===1?x0:-x1,(n<0?hi:lo)**(1/n));
      const far=Math.min(sign===1?x1:-x0,(n<0?lo:hi)**(1/n));
      if(!(near<=far))continue;
      const points=Array.from({length:count+1},(_,i)=>{
        const t=i/count;
        const u=t===0?near:t===1?far:n<0?near*(far/near)**t:near+(far-near)*t;
        return [sign*u||0,value(sign*u)||0];
      });
      result.push({sign,points});
    }
    return result;
  }
  return {n,value,even,branches};
}
