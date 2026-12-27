// Orthographic intersection of parallel camera rays with the sweep
// of a sphere. Coordinates, depth and radius use the same pixel unit.
// We visit a narrow band along each projected wire. A tilted cylinder
// need not rasterize hundreds of thin triangles around its perimeter.
export function roundBuffer(width,height){
  if(![width,height].every(x=>Number.isSafeInteger(x)&&x>0))throw RangeError("Bildgröße prüfen");
  const depths=new Float32Array(width*height);
  const clear=()=>depths.fill(-Infinity);
  clear();
  function sphere([x,y,z],r,ink){
    const from=Math.max(0,Math.floor(y-r)),to=Math.min(height,Math.ceil(y+r));
    for(let j=from;j<to;j++){
      const v=j+.5-y,h=r*r-v*v;
      if(h<0)continue;
      const w=Math.sqrt(h);
      const left=Math.max(0,Math.floor(x-w)),right=Math.min(width,Math.ceil(x+w));
      for(let i=left,k=j*width+left;i<right;i++,k++){
        const u=i+.5-x,t=h-u*u;
        if(t<0)continue;
        const s=Math.sqrt(t);
        if(z+s<=depths[k])continue;
        depths[k]=z+s;
        ink(k,u/r,v/r,s/r);
      }
    }
  }
  function sweep(a,b,r,ink){
    const swap=Math.abs(a[0]-b[0])<Math.abs(a[1]-b[1]);
    const [x,y,z]=swap?[a[1],a[0],a[2]]:a;
    const dx=b[swap?1:0]-x,dy=b[swap?0:1]-y,dz=b[2]-z;
    const length=Math.hypot(dx,dy);
    if(length<1e-7)return sphere(dz<0?a:b,r,ink);
    const total=Math.hypot(length,dz);
    const u=dx/length,v=dy/length,t=dz/total,q=length/total;
    const w=swap?height:width,h=swap?width:height;
    const left=Math.max(0,Math.floor(x+Math.min(dx,0)-r)),right=Math.min(w,Math.ceil(x+Math.max(dx,0)+r));
    const thick=r/Math.abs(u);
    for(let i=left;i<right;i++){
      const px=i+.5-x,mid=y+px*v/u;
      const top=Math.max(0,Math.floor(mid-thick)),bottom=Math.min(h,Math.ceil(mid+thick));
      for(let j=top;j<bottom;j++){
        const py=j+.5-y,across=py*u-px*v;
        const disc=r*r-across*across;
        if(disc<0)continue;
        const s=px*u+py*v,m=Math.sqrt(disc);
        // The front intersection sits over this point of the projected
        // centreline. Clamp at the endpoints to obtain the spherical caps.
        const along=Math.min(length,Math.max(0,s+t*m));
        const X=px-u*along,Y=py-v*along,Z2=r*r-X*X-Y*Y;
        if(Z2<0)continue;
        const Z=along>0&&along<length?q*m:Math.sqrt(Z2);
        const depth=z+dz*along/length+Z;
        const k=swap?i*width+j:j*width+i;
        if(depth<=depths[k])continue;
        depths[k]=depth;
        ink(k,(swap?Y:X)/r,(swap?X:Y)/r,Z/r);
      }
    }
  }
  return {sphere,sweep,depths,clear};
}
