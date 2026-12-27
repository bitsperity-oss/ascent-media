import { statistics } from "./chance.js";

// School convention: for odd n the central observation is in neither half.
// Tukey fences flag values strictly beyond them. A whisker stops at an
// observed value, never automatically at the fence.
export function boxplot(values,{whiskers="range"}={}){
  if(values.length<2||!["range","adjacent"].includes(whiskers))throw new RangeError("Mindestens zwei Werte und eine bekannte Konvention erwartet");
  const {sorted,median,range}=statistics(values);
  const mid=Math.floor(values.length/2);
  const lower=sorted.slice(0,mid),upper=sorted.slice(-mid);
  const q1=statistics(lower).median,q3=statistics(upper).median;
  const iqr=q3-q1;
  const low=q1-1.5*iqr,high=q3+1.5*iqr;
  const outside=x=>x<low||x>high;
  const outliers=sorted.filter(outside);
  const kept=whiskers==="range"?sorted:sorted.filter(x=>!outside(x));
  const min=sorted[0],max=sorted.at(-1),left=kept[0],right=kept.at(-1);
  return {sorted,lower,upper,median,range,q1,q3,iqr,low,high,outliers,min,max,left,right,whiskers,marks:[left,q1,median,q3,right]};
}
export function dots(values){
  const count=new Map();
  return values.map(x=>{
    const row=count.get(x)??0;
    count.set(x,row+1);
    return {x,row};
  });
}
