// n×n tiles, gathered into n columns and then one stack. Move only
// above the occupied space and land on the previous layer before lifting
// the next one. Durations are relative to the start of each pass.
export function stackTiles(m,{count=10,side=10,thickness=.1,step=1.5,first=2,second=20}={}){
  if(!(step>0&&side>0&&thickness>0&&Number.isInteger(count)&&count>0&&second>=first+(count-1)*step))
    throw new RangeError("Stapelplan prüfen.");
  function phase(i,start,unit){
    if(i===0)return [0,0];
    const t=m.after(start+step*(i-1));
    const across=t.range(.24*step,.76*step);
    const lift=t.range(0,.24*step),land=t.range(.76*step,step);
    return [side*i*(1-across),(i*unit+.64*side)*lift-.64*side*land];
  }
  return Array.from({length:count**2},(_,id)=>{
    const col=Math.floor(id/count),row=id%count;
    const [y,a]=phase(row,first,thickness),[x,b]=phase(col,second,count*thickness);
    return {col,row,at:[x,y,a+b],size:[side,side,thickness]};
  });
}
