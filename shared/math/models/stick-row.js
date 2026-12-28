// Name a physical side by its lattice endpoints. The same side may
// belong to two cells. The first owner is the cell that adds the stick.
export function stickRow(n){
  if(!Number.isInteger(n)||n<1||n>250)throw RangeError("Länge der Quadratreihe prüfen");
  const sticks=[];
  for(let i=0;i<n;i++){
    for(let j=0;j<2;j++)sticks.push({i,j,owner:i,vertical:false,shared:false});
  }
  for(let i=0;i<=n;i++)sticks.push({i,j:0,owner:Math.max(i-1,0),vertical:true,shared:i!==0&&i!==n});
  return sticks;
}
