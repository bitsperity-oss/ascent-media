// Orthogonal axes. Geometry uses an isometric scale, data plots can fit each axis separately.
export function plane([x0,x1],[y0,y1],[left,top,w,h],sameScale=false) {
  if(![x0,x1,y0,y1,left,top,w,h].every(Number.isFinite)||x0>=x1||y0>=y1||w<=0||h<=0) throw new RangeError("Leerer Ausschnitt");
  let sx=w/(x1-x0), sy=h/(y1-y0);
  if(sameScale) sx=sy=Math.min(sx,sy);
  const xStart=left+(w-sx*(x1-x0))/2, yStart=top+(h-sy*(y1-y0))/2;
  const x=x=>xStart+(x-x0)*sx;
  const y=y=>yStart+(y1-y)*sy;
  return {x0,x1,y0,y1,x,y,sx,sy, point:(u,v)=>[x(u),y(v)],
    model:(u,v)=>[x0+(u-xStart)/sx,y1-(v-yStart)/sy] };
}
export function ticks(min,max,step) {
  if(!(step>0) || ![min,max,step].every(Number.isFinite) || (max-min)/step>2000) throw new RangeError("Unzulässige Teilung");
  const first=Math.ceil(min/step-1e-10), count=Math.floor(max/step+1e-10)-first+1;
  return Array.from({length:Math.max(0,count)},(_,i)=>Number(((i+first)*step).toPrecision(12)));
}

// The author supplies the excluded abscissae, including removable holes. Never interpolate over a break.
export function pieces(grid,fn,{start=grid.x0,end=grid.x1,exclude=[],steps}={}) {
  if(!(end>start)) return [];
  const n=steps ?? Math.max(2, Math.ceil((end-start)*grid.sx*1.1));
  if(!Number.isSafeInteger(n)||n>50000||n<1) throw new RangeError("Zu viele Stützstellen");
  const cuts=[start,...exclude.filter(v=>v>start&&v<end).sort((a,b)=>a-b),end];
  const result=[];
  for(let k=1;k<cuts.length;k++){
    const lo=cuts[k-1],hi=cuts[k],count=Math.max(2,Math.ceil(n*(hi-lo)/(end-start)));
    let segment=[];
    for(let i=0;i<=count;i++) {
      if((i===0&&exclude.includes(lo)) || (i===count&&exclude.includes(hi))) continue;
      const x=lo+(hi-lo)*i/count, y=fn(x);
      if(!Number.isFinite(y)) {
        if(segment.length) result.push(segment);
        segment=[];
      } else segment.push(grid.point(x,y));
    }
    if(segment.length) result.push(segment);
  }
  return result;
}
export function interpolate(a,b,t){return a.map((v,i)=>v+t*(b[i]-v));}
export const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
export const dotProduct=(a,b)=>a.reduce((x,v,i)=>x+v*b[i],0);
export const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
export function camera({center,scale,yaw=-0.65,pitch=0.46}) {
  // camera-space y points up. Depth is positive towards the viewer.
  const u=[Math.cos(yaw),Math.sin(yaw),0];
  const v=[-Math.sin(yaw)*Math.sin(pitch),Math.cos(yaw)*Math.sin(pitch),Math.cos(pitch)];
  const normal=cross(u,v);
  return {
    project:point=>[center[0]+scale*dotProduct(point,u),center[1]-scale*dotProduct(point,v)],
    depth:point=>dotProduct(point,normal),
    normal,
  };
}
