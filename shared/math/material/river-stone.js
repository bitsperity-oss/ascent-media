import {random,clamp} from "../core/numbers.js";
import {layer} from "../view/surface.js";

// Orthographic projection along z. Normals follow the same ellipse
// field as the displacement. The stony veins and highlight are fixed
// in the stone, never in the window. Bake once for all animation cuts.
export function polished(solid,seed=354){
  const {width:w,height:h}=solid;
  const nx=Math.ceil(w*83),ny=Math.ceil(h*83);
  const texture=layer(nx,ny,g=>{
    const rand=random(seed);
    const pixels=g.createImageData(nx,ny);
    const data=pixels.data;
    const dh=h/ny;
    for(let i=0;i<ny;i++){
      const y=h-(i+.5)*dh;
      const {rx,rz,offset}=solid.section(y);
      if(!rx||!rz)continue;
      const d=Math.min(y,h-y,.094*h);
      const a=solid.section(y-d),b=solid.section(y+d);
      const dx=(b.offset-a.offset)/(2*d),dr=(b.rx-a.rx)/(2*d),dz=(b.rz-a.rz)/(2*d);
      for(let j=0;j<nx;j++){
        const x=((j+.5)/nx-.5)*w;
        const u=(x-offset)/rx;
        if(Math.abs(u)>=1)continue;
        const v=Math.sqrt(1-u*u),z=rz*v;
        const X=u/rx,Y=-u*dx/rx-u*u*dr/rx-v*v*dz/rz,Z=v/rz;
        const length=Math.hypot(X,Y,Z);
        const sun=clamp((-.53*X+.71*Y+.46*Z)/length);
        const light=clamp((-.314*X+.42*Y+.851*Z)/length);
        const s=y-.31*x+.26*z+.14*Math.sin(1.7*x+1.6*y)+.047*Math.sin(8.7*z-9*y)+.016*Math.sin(17*x+12*y);
        const band=Math.abs(s-h*.54);
        const mica=Math.sin(13*s+2*z)+Math.sin(7*s+3*x)+.67*Math.sin(47*s+z)+.33*Math.sin(31*x-12*y);
        const vein=clamp(1.5-9*band+.15*mica)+clamp(1.1-30*Math.abs(band-.37+.07*mica));
        const grit=(rand()+rand()-1)*30+rand()**28*68;
        const l=.34+.74*sun+.13*y/h+.13*v;
        const white=light**26*56+light**163*89+grit+mica*7;
        const k=4*(i*nx+j);
        data[k]=(106+vein*124+mica*6)*l+white;
        data[k+1]=(113+vein*84)*l+white;
        data[k+2]=(116+vein*48-mica*2)*l+white;
        data[k+3]=255;
      }
    }
    g.putImageData(pixels,0,0);
  });
  return (ctx,x,bottom,unit)=>ctx.drawImage(texture,x-w*unit/2,bottom-h*unit,w*unit,h*unit);
}
