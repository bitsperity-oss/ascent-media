// The rivers have a common meander, so their vertical difference is
// (x² − d) (1 − x²/9). The endpoints stay fixed. Interior zeros are
// known analytically, including the double zero at d = 0.
export function islands(a,b){
  if(!(Math.abs(a)<=2.5&&Math.abs(b)<=2.5))throw RangeError("Uferhöhe prüfen");
  const weight=x=>1-x*x/9,meander=x=>.27*Math.sin(1.59*x)-.1*Math.sin(3.21*x);
  const ordinate=(x,s,value)=>meander(x)+weight(x)*(s*x*x/2+value);
  const read=(x,s,y)=>(y-meander(x))/weight(x)-s*x*x/2;
  const f=x=>ordinate(x,1,a),g=x=>ordinate(x,-1,b);
  const d=b-a,r=Math.sqrt(Math.max(0,d));
  const cuts=d>0?[-3,-r,r,3]:d===0?[-3,0,3]:[-3,3];
  const primitive=x=>x*(-d+x*x*((1+d/9)/3-x*x/45));
  const parts=cuts.slice(1).map((end,i)=>{
    const start=cuts[i],mid=(start+end)/2;
    const signed=primitive(end)-primitive(start);
    return {i,a:start,b:end,top:mid*mid>d?1:-1,signed,area:Math.abs(signed)};
  });
  return {f,g,d,read,cuts,parts,area:parts.reduce((s,v)=>s+v.area,0),balance:primitive(3)-primitive(-3)};
}
