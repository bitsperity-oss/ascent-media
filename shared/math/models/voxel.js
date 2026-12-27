// Row zero is furthest away from the viewer. A height map represents
// connected columns with no floating cubes. Shared faces are internal.
export function voxelField(cols,values){
  if(!Number.isInteger(cols)||cols<1||values.length%cols||values.length<1||
    !values.every(h=>Number.isSafeInteger(h)&&h>=0&&h<=100))throw RangeError("Höhenraster prüfen");
  const rows=values.length/cols,blocks=[];
  const height=(x,y)=>x<0||y<0||x>=cols||y>=rows?0:values[(rows-1-y)*cols+x];
  let area=0,base=0;
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const n=height(x,y);
    if(!n)continue;
    base++;area+=2;
    for(const [a,b] of [[0,1],[0,-1],[1,0],[-1,0]])area+=Math.max(n-height(x+a,y+b),0);
    for(let z=0;z<n;z++)blocks.push([x,y,z]);
  }
  return {cols,rows,base,area,volume:blocks.length,height,blocks};
}
