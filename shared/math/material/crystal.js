import { layer,gradient,ellipse } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { clamp } from "../core/numbers.js";

// Bake the environment only. The mathematical paths on the surface
// always use the undistorted orthographic camera. A parallel incident
// ray bends twice by (incidence − refraction) in the meridian section.
export function crystal(environment,{size=496,index=1.48}={}){
  if(!(index>1&&Number.isFinite(index)))throw RangeError("Brechzahl prüfen");
  const w=environment.width,h=environment.height;
  const pixels=environment.getContext("2d").getImageData(0,0,w,h).data;
  const at=(u,v)=>4*(Math.round((w-1)*clamp(u))+w*Math.round((h-1)*clamp(v)));
  const f0=((index-1)/(index+1))**2;
  const sphere=layer(size,size,ctx=>{
    const data=ctx.createImageData(size,size),out=data.data;
    for(let i=0;i<size*size;i++){
      const x=(i%size+.5)*2/size-1,y=(Math.floor(i/size)+.5)*2/size-1;
      const r=Math.sqrt(x*x+y*y);
      if(r>1)continue;
      const z=Math.sqrt(1-r*r),bend=2*(Math.asin(r)-Math.asin(r/index));
      const q=r?Math.sin(bend)/r:2*(1-1/index);
      const refraction=at(.5-.43*q*x,.46-.51*q*y);
      const reflection=at(.5+.91*z*x,.5+.94*z*y);
      const fresnel=f0+(1-f0)*(1-z)**5;
      const deep=(1-z)**1.6;
      const shade=.91-.24*deep;
      const spot=clamp(-.501*x-.644*y+.578*z)**105;
      const gold=clamp(.596*x+.717*y+.36*z)**48;
      const rim=clamp((r-.895)/.104)**3;
      const intensity=92*spot+197*rim;
      const k=i*4;
      out[k]=(pixels[refraction]*shade*.78)*(1-fresnel)+fresnel*pixels[reflection]+intensity+gold*196+12;
      out[k+1]=(pixels[refraction+1]*shade)*(1-fresnel)+fresnel*pixels[reflection+1]+intensity+gold*132+18+23*deep;
      out[k+2]=(pixels[refraction+2]*shade*1.07)*(1-fresnel)+fresnel*pixels[reflection+2]+intensity+gold*60+17+39*deep;
      out[k+3]=255*clamp((1-r)*size*.6);
    }
    ctx.putImageData(data,0,0);
    group(ctx,{x:size/2,y:size/2,sx:size/2},()=>{
      ellipse(ctx,0,0,1);ctx.clip();
      const ring=gradient(ctx.createRadialGradient(-.12,-.14,.28,0,0,1),
        "#effcf611","#0c273521","#28445210","#0d21383f","#c1ffff31");
      dot(ctx,0,0,1,ring);
      for(const [x,y,a,l,b] of [[-.48,-.62,-.66,.25,.043],[-.27,-.8,-.4,.09,.019],[.61,.62,-.8,.17,.025]]){
        group(ctx,{x,y,angle:a,sx:l,sy:b},()=>{
          dot(ctx,0,0,1,gradient(ctx.createRadialGradient(0,0,.03,0,0,1),"#fffff8ee","#fff9d8a2","#fff4bb00"));
        });
      }
      for(const [start,len,r,col,width] of [[3.46,1.05,.95,"#eafffbc9",.011],[3.25,.84,.891,"#b5effc69",.006],
        [4.72,.41,.979,"#fff8c991",.008],[.24,.97,.971,"#f7ffc5bd",.009],[.67,1.05,.919,"#8cffed9b",.007]]){
        line(ctx,Array.from({length:51},(_,i)=>[r*Math.cos(start+i*len/50),r*Math.sin(start+i*len/50)]),col,width);
      }
    });
  });
  return (ctx,x,y,r)=>ctx.drawImage(sphere,x-r,y-r,2*r,2*r);
}
