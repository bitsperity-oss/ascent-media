// Orthographic, double-sided triangles. Depth and RGB vary affinely over
// each triangle. A local depth buffer avoids sorting intersecting faces
// and keeps the view usable in a media frame without WebGL.
export function depthBuffer(w,h,pixels=new Uint8ClampedArray(w*h*4)){
  if(!Number.isInteger(w)||!Number.isInteger(h)||w<=0||h<=0||pixels.length!==4*w*h)throw Error("Bildgröße prüfen");
  const depths=new Float64Array(w*h);
  function clear(){depths.fill(-Infinity);pixels.fill(0);}
  clear();
  function triangle(a,b,c){
    const x0=a[0],y0=a[1],x1=b[0]-x0,y1=b[1]-y0,x2=c[0]-x0,y2=c[1]-y0;
    const den=x1*y2-x2*y1;
    if(Math.abs(den)<1e-10)return;
    const left=Math.max(0,Math.floor(Math.min(x0,b[0],c[0]))),right=Math.min(w-1,Math.floor(Math.max(x0,b[0],c[0])));
    const top=Math.max(0,Math.floor(Math.min(y0,b[1],c[1]))),bottom=Math.min(h-1,Math.floor(Math.max(y0,b[1],c[1])));
    const du=y2/den,dv=-y1/den,dx=left+.5-x0;
    for(let y=top;y<=bottom;y++){
      const dy=y+.5-y0;
      let u=dx*du-dy*x2/den,v=dx*dv+dy*x1/den;
      for(let x=left,i=y*w+x;x<=right;x++,i++,u+=du,v+=dv){
        const t=1-u-v;
        if(t< -1e-8||u< -1e-8||v< -1e-8)continue;
        const z=a[2]*t+b[2]*u+c[2]*v;
        if(z<depths[i])continue;
        depths[i]=z;
        const k=i*4;
        pixels[k]=a[3]*t+b[3]*u+c[3]*v;
        pixels[k+1]=a[4]*t+b[4]*u+c[4]*v;
        pixels[k+2]=a[5]*t+b[5]*u+c[5]*v;
        pixels[k+3]=255;
      }
    }
  }
  function quad(a,b,c,d){triangle(a,b,c);triangle(a,c,d);}
  return {triangle,quad,clear,depths,pixels};
}

// Instantiate once per scene, not per frame. Coordinates for labels
// and paths stay in the same camera as the triangle surface.
export function meshLayer([l=0,t=0,w=760,h=400]=[],density=1.5){
  const canvas=document.createElement("canvas");
  const W=canvas.width=Math.ceil(w*density),H=canvas.height=Math.ceil(h*density);
  const ctx=canvas.getContext("2d"),image=ctx.createImageData(W,H);
  const buffer=depthBuffer(W,H,image.data);
  return (target,c,render)=>{
    buffer.clear();
    const vertex=(q,rgb)=>{
      const [x,y]=c.project(q);
      return [(x-l)*W/w,(y-t)*H/h,c.depth(q),...rgb];
    };
    render({...buffer,vertex,c});
    ctx.putImageData(image,0,0);
    target.drawImage(canvas,l,t,w,h);
  };
}
