// An area unit is a square on this board. Names belong to positions
// rather than to pigments or buttons. Edges connect cells, corners do not.
export function tileBoard(cols,rows){
  if(!Number.isInteger(cols)||cols<1||cols>26||!Number.isInteger(rows)||rows<1||rows>99)
    throw new RangeError("Spalten A bis Z, Zeilen 1 bis 99");
  const cells=Array.from({length:cols*rows},(_,i)=>{
    const x=i%cols,y=Math.floor(i/cols),id=String.fromCharCode(65+x)+(y+1);
    return Object.freeze({id,x,y,i});
  });
  const byName=new Map(cells.map(c=>[c.id,c]));
  function points(names){
    if(!Array.isArray(names)||new Set(names).size!==names.length||names.some(n=>!byName.has(n)))
      throw new RangeError("Jedes Feld muss einmalig auf dem Brett vorkommen.");
    return names.map(n=>byName.get(n));
  }
  function connected(names){
    const waiting=points(names),visit=[waiting.pop()];
    if(!visit[0])return false;
    for(const a of visit){
      for(let i=waiting.length-1;i>=0;i--){
        const b=waiting[i];
        if(Math.abs(a.x-b.x)+Math.abs(a.y-b.y)===1)
          visit.push(waiting.splice(i,1)[0]);
      }
    }
    return waiting.length===0;
  }
  // Normalize all eight orientations to their own top left corner, then
  // compare the occupied cells. The area and bounding box alone can tie.
  function shape(names){
    const group=points(names);
    if(!group.length)return "";
    const keys=[];
    for(const swap of [true,false])for(const sx of [-1,1])for(const sy of [-1,1]){
      const x=group.map(c=>sx*(swap?c.y:c.x)),y=group.map(c=>sy*(swap?c.x:c.y));
      const l=Math.min(...x),t=Math.min(...y);
      keys.push(x.map((v,i)=>(v-l)+","+(y[i]-t)).sort().join("/"));
    }
    return keys.sort()[0];
  }
  // Every moved tile has one source and one destination. Keep the
  // common part fixed and pair the rest in reading order.
  function moves(a,b){
    const from=points(a),to=points(b);
    if(from.length!==to.length)throw RangeError("Zu jedem Feld muss ein gleich großes Zielfeld gehören.");
    const fixed=new Set(b.filter(n=>a.includes(n))),order=(a,b)=>a.i-b.i;
    const free=to.filter(c=>!fixed.has(c.id)).sort(order);
    let next=0;
    return from.sort(order).map(c=>({from:c,to:fixed.has(c.id)?c:free[next++]}));
  }
  return {cols,rows,cells:Object.freeze(cells),points,connected,shape,moves};
}

// A schedule is independent of tap order. Every colour gets its own
// horizontal run. The rank within the run tells the artist where to land.
export function tileRows(board,design,inks){
  if(design.length!==board.cells.length||new Set(inks).size!==inks.length||
     !Array.from(design).every(code=>inks.includes(code)))
    throw RangeError("Das Muster muss genau eine bekannte Farbe pro Feld enthalten.");
  const sizes=Array(inks.length).fill(0);
  const tiles=board.cells.map(from=>{
    const code=design[from.i],row=inks.indexOf(code);
    return {from,code,row,col:sizes[row]++};
  });
  return {tiles,sizes};
}
