import { landscape } from "../material/valley.js";
import { mirrorWater } from "../material/mirror.js";
import { boards } from "../material/jetty.js";
import { line,group,dot,box } from "../view/draw.js";
import { rad } from "../models/geometry.js";
import { ramp,slopeTriangle } from "../view/trig.js";

// Side elevation. The lower surface of the walkway is the measured segment.
// Scale both axes equally and keep marks and text separate from the reflection.
export function dock(run,rise,{seed=622,sky="dawn"}={}){
  const k=Math.min(436/run,232/rise);
  const x=(720-run*k)*.5,y=297;
  const shape=ramp(x,y,run,rise,k);
  const {A,B,C,values}=shape;
  const length=k*values.distance;
  const plank=boards(length,17,{planks:1,seed});
  const sill=boards(400,18,{planks:1,seed:seed+1});
  const backdrop=landscape(),water=mirrorWater({bank:336,seed});
  return (ctx,p,t,options={})=>{
    water(ctx,g=>{
      backdrop(g,760,400,sky,seed);
      for(const [a,b] of [[x-17,y],[B[0]+23,B[1]],[B[0]+145,B[1]],[x-122,y]]){
        line(g,[[a,b-33],[a,360]],"#422714",15);
        line(g,[[a-2,b-32],[a-2,356]],"#9d683e",7);
        dot(g,a,b-29,3.8,"#ecc688");
      }
      sill(g,x-400,y-18);sill(g,B[0],B[1]-18);
      group(g,{x,y,angle:-rad(values.angle)},()=>plank(g,0,-17));
    },{time:t,tint:"#244550",wave:.58});
    box(ctx,B[0]+17,(B[1]+y)/2-22,109,44,"#103937",7);
    slopeTriangle(ctx,p,shape,{fill:"#0f312ee0",base:run+" m",height:rise+" m",heightOffset:35,
      baseOffset:-30,colors:{base:"#fff6de",height:"#9cf1d6",side:"#f8c064"},angleColor:"#fff6de",radius:67,
      ...options});
    for(const v of [A,B,C])dot(ctx,...v,5,"#fdda87","#143e34",1.5);
    return shape;
  };
}
