import { voxelField } from "./voxel.js";

// Heights are stored in plan order, rear row first. Viewed from
// the right the frontmost row is the leftmost stack on the page.
export function silhouettes(cols,values){
  const field=voxelField(cols,values);
  const {rows,height}=field;
  const front=Array.from({length:cols},(_,x)=>Math.max(...Array.from({length:rows},(_,y)=>height(x,y))));
  const right=Array.from({length:rows},(_,y)=>Math.max(...Array.from({length:cols},(_,x)=>height(x,y))));
  return {...field,values:values.slice(),front,right};
}
export function fitsProfile(plan,goal){
  if(plan.cols!==goal.cols||plan.rows!==goal.rows)return false;
  return ["front","right"].every(k=>plan[k].every((v,i)=>v===goal[k][i]));
}
