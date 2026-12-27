// Orthographic map, coordinates in metres (east, south). The origin is a
// fixed landmark. Increasing the level changes the extent, never the units.
export function mapWindow([width,height],factor=2) {
  if(![width,height,factor].every(Number.isFinite)||width<=0||height<=0||factor<=1)
    throw new RangeError("Maße und Vergrößerungsfaktor prüfen");
  return level=>{
    const power=factor**level,w=width*power,h=height*power;
    if(!Number.isFinite(level)||!Number.isFinite(w*h)||!(w*h>0))throw new RangeError("Unzulässige Kartenstufe");
    return {level,width:w,height:h,area:w*h,factor,
      at:([x,y])=>[.5+x/w,.5+y/h],
      world:([u,v])=>[(u-.5)*w,(v-.5)*h]};
  };
}

// A tile extends past the frame. Blend only in this margin: both drawings
// cover the entire screen and the same feature stays at the same coordinate.
export function mapTiles(level,last,factor=2,margin=1.16){
  if(![level,factor,margin].every(Number.isFinite)||!(level>=0&&level<=last&&Number.isInteger(last)&&factor>1&&margin>1))throw new RangeError("Kartenrand prüfen");
  const lower=Math.floor(level);
  if(level===lower)return [{key:lower,size:margin,alpha:1}];
  const d=level-lower,extent=factor**d;
  const u=Math.min(1,d*Math.log(factor)/Math.log(margin));
  const result=[];
  if(u<1)result.push({key:lower,size:margin/extent,alpha:1});
  result.push({key:lower+1,size:margin*factor/extent,alpha:u*u*(3-2*u)});
  return result;
}
