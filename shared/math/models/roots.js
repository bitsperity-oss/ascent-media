import { Fraction as Q } from "../core/numbers.js";
// Rational arithmetic is kept until the value is rendered. The geometric
// models use nonnegative lengths, independent of signed equation roots.
export function power(value,degree=2){
  if(![2,3].includes(degree))throw new RangeError("Quadrat oder Kubikzahl erwartet");
  const x=Q.from(value),square=x.mul(x);
  return degree===2?square:square.mul(x);
}
export function sideBounds(area,degree=2){
  if(!Number.isSafeInteger(area)||area<0||area>1e9)throw new RangeError("Inhalt prüfen");
  const guess=Math.floor(degree===2?Math.sqrt(area):Math.cbrt(area));
  const below=n=>power(n,degree).sub(area).n<=0n;
  const lo=below(guess+1)?guess+1:below(guess)?guess:guess-1;
  return [lo,power(lo,degree).equals(area)?lo:lo+1];
}
export function containsRoot(value,l,h,degree=2){
  const lo=Q.from(l),hi=Q.from(h);
  return lo.n>=0n&&power(lo,degree).sub(value).n<=0n&&power(hi,degree).sub(value).n>=0n&&hi.n>=0n;
}
export function bisectRoot(value,start,end,count){
  if(!Number.isSafeInteger(count)||count<0||count>110||!containsRoot(value,start,end))
    throw new RangeError("Intervall oder Schrittzahl prüfen");
  let lo=Q.from(start),hi=Q.from(end);
  const rows=[];
  for(let i=0;i<count;i++){
    const mid=lo.add(hi).div(2),test=power(mid).sub(value);
    rows.push({lo,hi,mid,test});
    if(test.n<=0n)lo=mid;
    if(test.n>=0n)hi=mid;
    if(!test.n)break;
  }
  return {lo,hi,rows};
}
export function heron(value,initial,count){
  if(!Number.isSafeInteger(count)||count<0||count>8||Q.from(value).n<=0n||Q.from(initial).n<=0n)
    throw new RangeError("Positive Seiten und höchstens acht Schritte erwartet");
  const rows=[];
  let x=Q.from(initial);
  for(let i=0;i<=count;i++){
    const other=Q.from(value).div(x),next=x.add(other).div(2);
    const [lo,hi]=x.sub(other).n<0n?[x,other]:[other,x];
    rows.push({x,other,lo,hi,next});
    x=next;
  }
  return rows;
}
// Half up, for nonnegative lengths. Equal rounded endpoints certify every
// number of the closed bracket without relying on floating point sqrt.
export function fixed(q,digits=3){
  if(!Number.isSafeInteger(digits)||digits<0||digits>16)throw new RangeError("Nachkommastellen prüfen");
  const {n,d}=Q.from(q);
  const num=((n<0n?-n:n)*10n**BigInt(digits)*2n+d)/(2n*d);
  const text=String(num).padStart(digits+1,"0");
  return (n<0n&&num?"−":"")+(digits?text.slice(0,-digits)+","+text.slice(-digits):text);
}
export function certified(value,lo,hi,digits=3){
  if(!containsRoot(value,lo,hi))return null;
  const a=fixed(lo,digits),b=fixed(hi,digits);
  return a===b?a:null;
}
