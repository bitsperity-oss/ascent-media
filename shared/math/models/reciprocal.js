// y = k/(x−h) + v. Undefined and off-screen are two different things.
// Clip in the coordinates (|x−h|,|y−v|) before sampling. Equal log steps
// give both ends of a steep branch comparable visual resolution.
export function reciprocal(k,h=0,v=0){
  if(![k,h,v].every(Number.isFinite)||!k)throw new RangeError("Von null verschiedener Zähler benötigt");
  const at=x=>x===h?undefined:k/(x-h)+v;
  const inverse=y=>y===v?undefined:h+k/(y-v);
  function branches({x0,x1,y0,y1},steps=160){
    if(!Number.isSafeInteger(steps)||steps<2||steps>8000)throw new RangeError("Abtastung prüfen");
    const result=[];
    for(const sign of [-1,1]){
      const up=sign*Math.sign(k);
      const nearX=sign===1?x0-h:h-x1,farX=sign===1?x1-h:h-x0;
      const nearY=up===1?y0-v:v-y1,farY=up===1?y1-v:v-y0;
      if(farX<=0||farY<=0)continue;
      const lo=Math.max(nearX,Math.abs(k)/farY);
      const hi=Math.min(farX,nearY>0?Math.abs(k)/nearY:Infinity);
      if(hi<lo)continue;
      const points=Array.from({length:steps+1},(_,i)=>{
        const d=i===0?lo:i===steps?hi:lo*(hi/lo)**(i/steps);
        return [h+sign*d,v+sign*k/d];
      });
      result.push({sign,points});
    }
    return result;
  }
  return {at,inverse,k,h,v,branches};
}
