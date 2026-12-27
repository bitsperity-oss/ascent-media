// Stable arrangement in physical units. Piles retain the same order during a resize.
export function bowlsIn(w,h) {
  const sideways = w >= h * 1.4;
  const cells = [];
  for (let i=0; i<3; i++) {
    if(sideways) {
      const r = Math.min(w*0.143,h*0.411);
      cells.push({ x:w*(0.183+0.317*i), y:h*0.5, rx:r, ry:r*0.96 });
    } else {
      const ry=h*0.14;
      cells.push({ x:w*0.5, y:h*(0.18+0.32*i), rx:Math.min(w*0.43,ry*2.7), ry });
    }
  }
  return cells;
}

export function pile(p, n) {
  if (!n) return [];
  const {x,y,rx,ry} = p;
  if (n === 1) return [{x,y,r:Math.min(rx*0.41,ry*0.7)}];
  if (rx<ry*1.25 && n<=6) {
    const distance = ry * (n<4 ? 0.49 : n===4 ? 0.535 : 0.598);
    const r = Math.min(0.35*ry, distance*Math.sin(Math.PI/n)*0.955);
    const rotate = (n===4 ? Math.PI/4 : n===3 || n===5 ? -Math.PI/2 : 0) + 0.13*Math.sin(x);
    return Array.from({length:n},(_,i)=>{
      const theta = i*2*Math.PI/n+rotate;
      return {x:x+Math.cos(theta)*distance, y:y+Math.sin(theta)*distance, r};
    }).sort((a,b)=>a.y-b.y);
  }
  // Try a large hexagonal lattice first, then successively smaller stones.
  for(let size = Math.min(ry*0.73,rx*0.38);size>0.1;size*=0.959) {
    for(const [offsetX,offsetY] of [[0,0],[0.5,0.5],[1,0],[0.5,0]]) {
      const possible=[];
      const cols=Math.ceil(rx/size), rows=Math.ceil(ry/size);
      for(let j=-rows;j<=rows;j++) {
        const dy=(j+offsetY)*size*1.72;
        for(let i=-cols;i<=cols;i++) {
          const dx=(2*i+Math.abs(j%2)+offsetX)*size*1.02;
          // Require a margin on the four axes and at the intermediate support angles.
          if(Math.abs(dx)+size>rx*0.965 || Math.abs(dy)+size*0.91>ry*0.956) continue;
          let fits=true;
          for(let a=1;a<8;a++){
            const cos=Math.cos(a*Math.PI/16), sin=Math.sin(a*Math.PI/16);
            const reach=Math.abs(dx)*cos+Math.abs(dy)*sin+size*Math.hypot(cos,0.91*sin);
            if(reach>Math.hypot(rx*cos,ry*sin)*0.97){fits=false;break;}
          }
          if(fits) possible.push({x:x+dx,y:y+dy,r:size,dist:(dx/rx)**2+(dy/ry)**2});
        }
      }
      if(possible.length>=n) return possible.sort((a,b)=>a.dist-b.dist).slice(0,n).sort((a,b)=>a.y-b.y||a.x-b.x);
    }
  }
  return [];
}

export function layout(bowls, state) {
  const positions = new Map();
  state.forEach((ids,i)=>{
    const spots = pile(bowls[i],ids.length);
    ids.forEach((id,j)=>positions.set(id,spots[j]));
  });
  return positions;
}
