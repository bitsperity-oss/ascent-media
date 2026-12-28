// Horizontal elliptical sections in cm. Each station is a fraction of
// the height, a relative AREA and a sideways offset in cm. Linear area
// interpolation makes even a partial slice an exact trapezoid integral.
// The painted contour comes from the same sections as the water level.
export function sectionSolid(height,volume,stations,aspect=1){
  if(![height,volume,aspect].every(n=>Number.isFinite(n)&&n>0)||
    stations.length<2||stations[0][0]!==0||stations.at(-1)[0]!==1)
    throw RangeError("Höhe, Volumen und Querschnitte prüfen.");
  let total=0,maxArea=0,maxOffset=0;
  const levels=stations.map(([t,area,offset=0],i)=>{
    if(![t,area,offset].every(Number.isFinite)||area<0||i>0&&stations[i-1][0]>=t)
      throw RangeError("Querschnitte von unten nach oben angeben.");
    if(i)total+=(t-stations[i-1][0])*height*(area+stations[i-1][1])/2;
    maxOffset=Math.max(maxOffset,Math.abs(offset));
    maxArea=Math.max(maxArea,area);
    return {h:t*height,area,offset,below:total};
  });
  const factor=volume/total;
  if(!Number.isFinite(factor)||!(factor>0))throw RangeError("Der Körper braucht positive Querschnitte.");
  maxArea*=factor;
  // Conservative bounding rectangle, even where an offset and a radius
  // have extrema at different heights.
  const width=2*(maxOffset+Math.sqrt(maxArea*aspect/Math.PI));
  const depth=2*Math.sqrt(maxArea/(Math.PI*aspect));
  if(![width,depth].every(Number.isFinite))throw RangeError("Abmessungen prüfen.");
  for(const s of levels){
    s.area*=factor;
    s.below*=factor;
  }
  function section(h){
    if(!Number.isFinite(h)||h<0||h>height)throw RangeError("Höhe außerhalb des Körpers.");
    const j=levels.findIndex(s=>s.h>=h);
    const a=levels[Math.max(0,j-1)],b=levels[j];
    const f=j?(h-a.h)/(b.h-a.h):0;
    const area=a.area*(1-f)+b.area*f;
    return {area,offset:a.offset*(1-f)+b.offset*f,
      rx:Math.sqrt(area*aspect/Math.PI),rz:Math.sqrt(area/(Math.PI*aspect)),
      below:h===height?volume:a.below+(h-a.h)*(a.area+area)/2};
  }
  function below(h){
    if(!Number.isFinite(h))throw RangeError("Endliche Höhe angeben.");
    if(h<=0)return 0;
    if(h>=height)return volume;
    return section(h).below;
  }
  return {height,volume,width,depth,section,below};
}

// A vertical, open rectangular vessel. The solid is centered and held
// at a known height above its floor. Water is incompressible. The free
// capacity below h grows strictly because every section fits inside.
// Pass remaining (not the initial amount) when lifting after a spill.
export function immersion(tank,solid,bottom,water){
  const area=tank.floor.number(),limit=tank.volume.number(),rim=tank.height;
  if(!(Number.isFinite(bottom)&&bottom>=0&&Number.isFinite(water)&&water>=0&&water<=limit))
    throw RangeError("Bodenabstand oder Wassermenge prüfen.");
  if(!(solid.width<tank.width&&solid.depth<tank.depth))
    throw RangeError("Der Körper braucht Platz im Gefäß.");
  const filled=h=>solid.below(h-bottom);
  const atRim=filled(rim);
  const spill=Math.max(0,water+atRim-limit);
  const remaining=water-spill;
  let level=remaining/area;
  if(spill>0)level=rim;
  else if(level>bottom){
    const full=(water+solid.volume)/area;
    if(full>=bottom+solid.height)level=full;
    else{
      let lo=level,hi=Math.min(rim,full);
      for(let i=0;i<54;i++){
        const mid=(lo+hi)/2;
        if(area*mid-filled(mid)<water)lo=mid;
        else hi=mid;
      }
      level=(lo+hi)/2;
    }
  }
  const displaced=filled(level);
  return {bottom,level,remaining,displaced,reading:remaining+displaced,spill,
    covered:level>=bottom+solid.height};
}
