import { cylinder,prism } from "../models/nets.js";
import { squarePyramid } from "../models/paper-solid.js";
import { coneNet } from "../models/cone-net.js";
import { vesselNet } from "../view/nets.js";
import { openCone } from "../view/cone-net.js";
import { meshLayer } from "../view/mesh-buffer.js";
import { group,dot,box,line,label,polygon } from "../view/draw.js";
import { arc } from "../view/geometry.js";
import { gradient } from "../view/surface.js";
import { forestTable } from "../material/bark.js";

const ink="#103934",gold="#ffc766",teal="#6ebdaf",rim="#ffeccc",pi=Math.PI;
export function mantles(){
  const table=forestTable(),render=meshLayer([26,23,464,268],1.6);
  function stage(ctx){
    table(ctx);
    box(ctx,19,10,722,381,"#ffefd3ed",16,ink);
  }
  function note(ctx,text){
    box(ctx,54,312,652,59,ink,10);
    label(ctx,text,380,342,{size:31,max:633,color:rim});
  }
  function body(ctx,type,u){
    const t=1-u,can=type==="can",peak=type==="peak";
    const net=peak?squarePyramid(3,2.4,t):can?cylinder(2,5,t,48):prism([[0,0],[4,0],[4,3]],4,t);
    const c=vesselNet(ctx,net,t,{x:61,y:31,w:638,h:256,
      pitch:peak?.44*t+pi/2*u:.42*t,yaw:(can?-.87:peak?-.57:.64)*t,
      edge:ink,accent:gold,side:teal});
    if(can&&u===1){
      const ends=[net.point(0),net.point(net.U)].map(c.project);
      line(ctx,ends,ink,9);line(ctx,ends,"#feecd0",4);
      const [x,y]=c.project(net.point(net.U/2,2.5));
      label(ctx,"Mantel",x,y,{color:ink,size:30});
    }
  }
  function conical(ctx,p,t){
    const net=coneNet(2,Math.sqrt(12),t);
    const {c}=openCone(ctx,{...p,ink,mark:"#974413",glow:gold},render,net,t,
      {x:54,y:34,w:411,h:244,max:411/8,strips:t===1});
    const radius=2*c.scale;
    dot(ctx,595,159,radius,gold,ink,3.8);
    arc(ctx,[595,159],radius,-pi/2,-pi/2+t*2*pi,"#974413",5);
    line(ctx,[[595,159],[595+radius,159]],ink,4);
    label(ctx,"2 cm",643,132,{size:27,color:ink});
  }
  function globe(ctx,t){
    const x=217,y=161,r=122;
    const hue=gradient(ctx.createRadialGradient(164,104,4,216,160,129),"#ffe699","#faaa32","#b0431b","#752c18");
    dot(ctx,x,y,r,hue,ink,3.5);
    group(ctx,{opacity:t},()=>{
      // Orthographic meridians. The separate patterns on the right
      // approximate the orange peel. They are never presented as a net.
      for(let j=-2;j<=2;j++){
        line(ctx,Array.from({length:51},(_,i)=>{
          const a=pi*(i/50-.5);
          return [x+r*Math.cos(a)*Math.sin(j*pi/6),y+r*Math.sin(a)];
        }),rim,2.8);
      }
    });
    const strips=t>.5?6:1;
    for(let n=0;n<strips;n++){
      const left=547+(n-(strips-1)/2)*51;
      if(strips===1){
        box(ctx,439,77,215,168,teal,1,ink);
        label(ctx,"Papier",547,160,{size:32,color:ink});
      }else{
        const side=sign=>Array.from({length:37},(_,j)=>{
          const a=pi*(j/36-.5);
          return [left+sign*21*Math.cos(a),y+118*Math.sin(a)];
        });
        polygon(ctx,[...side(1),...side(-1).reverse()],gold,ink,2.4);
      }
    }
  }
  function diagram(kind,alt,explain,start,finish){
    return {duration:5.1,requireAnswer:true,alt,explain,
      paint({ctx,p,m,model}){
        stage(ctx);
        const t=model.show?m.range(.48,4.35):0;
        if(kind==="sphere")globe(ctx,t);
        else if(kind==="cone")conical(ctx,p,t);
        else body(ctx,kind,t);
        note(ctx,t===1?finish:start);
      }};
  }
  return diagram;
}
