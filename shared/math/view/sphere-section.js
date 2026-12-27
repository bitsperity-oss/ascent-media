import { globeView } from "./globe.js";
import { group,dot,polygon,line } from "./draw.js";
import { haloLabel } from "./halo.js";
import { gradient } from "./surface.js";

// Use coordinates centered at M with the third axis along the unit
// normal. A meridian through the screen-right direction exposes the
// right triangle without changing the model as the camera tilts.
export function sphereSection(ctx,p,{R=5,h=3,x=248,y=200,unit=26,pitch=.29,yaw=.16,plate=1,
  circle=1,drop=1,triangle=1,point=1,letters=true,heights=true,labels={},span=1.48}={}){
  const G=globeView(x,y,R,h,{unit,pitch,yaw});
  const {level,section,origin:M,center:F,radius:r}=G;
  const [u,v]=F,sign=h<0?-1:1;
  const rim=section.kind==="circle"&&G.project(section.point(yaw));
  const tag=(name,a,b,ink=p.ink)=>haloLabel(ctx,p,name,a,b,{color:ink});
  const mark=(a,b,s=4.5,ink=p.mark)=>{
    line(ctx,[a,b],p.paper,s+3);
    line(ctx,[a,b],ink,s);
  };
  dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x-.35*r,y-.32*r,.05*r,x,y,r),
    p.paper,p.other+"16",p.other+"3b"),p.other,2.4);
  if(plate)G.paintPlate(ctx,()=>group(ctx,{opacity:plate},()=>{
    const a=R*span,b=1.14*R;
    polygon(ctx,[level(-a,-b),level(a,-b),level(a,b),level(-a,b)],p.mark+"22",p.mark,2.5);
    for(let i=-2;i<=2;i++){
      const n=i/3;
      line(ctx,[level(-a,n*b),level(a,n*b)],p.mark+"56",1);
      line(ctx,[level(n*a,-b),level(n*a,b)],p.mark+"56",1);
    }
  }),{transmission:.32});
  if(circle)group(ctx,{opacity:circle},()=>G.rim(ctx,{ink:p.other,weight:4.7,fill:p.other+"11",hidden:.76}));
  if(drop&&Math.abs(h)>1e-10)group(ctx,{opacity:drop},()=>{
    mark(M,F,4,p.mark);
    if(heights&&Math.abs(y-v)>57)tag(labels.d??"d",u-21,(v+y)/2,p.mark);
    if(Math.abs(y-v)>23){
      const size=Math.min(.115*r,Math.abs(y-v)*.28);
      const a=size*sign*Math.cos(pitch);
      if(!rim||!triangle)line(ctx,[F,[u+.38*r,v]],p.ink,2.4);
      line(ctx,[[u,v+a],[u+size,v+a],[u+size,v]],p.ink,2.5);
    }
    if(letters&&Math.abs(y-v)>32)tag(section.kind==="tangent"?labels.T??"T":labels.F??"F",u-21,v-17*sign);
    dot(ctx,...F,5.6,p.ink,p.paper,1.8);
  });
  if(rim&&triangle)group(ctx,{opacity:triangle},()=>{
    mark(M,rim,4.4,p.ink);mark(F,rim,4.5,p.other);
    dot(ctx,...rim,6.2,p.mark,p.paper,1.8);
    if(letters)tag(labels.P??"P",rim[0]+22,rim[1]-13*sign,p.mark);
    if(heights&&rim[0]-x>63&&Math.abs(v-y)>45){
      tag(labels.R??"R",(x+rim[0])/2+18,(v+y)/2+18*sign);
      tag(labels.r??"r",(x+rim[0])/2,v-20*sign,p.other);
    }
  });
  if(point)group(ctx,{opacity:point},()=>{
    dot(ctx,x,y,6.7,p.ink,p.paper,2);
    if(letters)tag(labels.M??"M",x-19,y+20*sign);
  });
  return G;
}
