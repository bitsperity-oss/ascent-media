import {boxplot} from "./boxplot.js";

// Record the original slots as well as the values. For an odd sample
// the central observation contributes to neither half. Two identical
// readings still occupy two places in the sorted row.
export function boxSources(values){
  const summary=boxplot([...values]);
  const order=values.map((_,i)=>i).sort((a,b)=>values[a]-values[b]);
  const n=order.length;
  function middle(start,length){
    const j=start+Math.floor(length/2);
    return length%2?[j]:[j-1,j];
  }
  const half=Math.floor(n/2);
  const ranks=[[0],middle(0,half),middle(0,n),middle(n-half,half),[n-1]];
  const marks=ranks.map((slots,i)=>({
    value:summary.marks[i],slots,indices:slots.map(j=>order[j])
  }));
  return {order,marks,summary};
}
