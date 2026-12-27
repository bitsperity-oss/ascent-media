// Place a name once, then reuse its group even when a twin occurs far
// from the first folder. Never let a missing work.json drop a folder.
export function checkerGroups(inputs,limit){
  if(!Number.isSafeInteger(limit)||limit<1)throw RangeError("Invalid checker count");
  const groups=Array.from({length:Math.min(limit,inputs.length)},()=>[]);
  const names=new Map();
  for(const {folder,name} of inputs){
    const group=names.get(name)??groups.reduce((a,b)=>a.length<=b.length?a:b);
    if(name)names.set(name,group);
    group.push(folder);
  }
  return groups.filter(group=>group.length);
}
