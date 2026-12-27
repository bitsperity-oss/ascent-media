import { gradient } from "../view/surface.js";
import { group,dot,box } from "../view/draw.js";
const materials={
  red:["#cc7041","#843625","#561f1c","#fff3d4"],
  blue:["#377b89","#175167","#0b353c","#f9f4d0"],
  ivory:["#fffae5","#ebd1a2","#a47a57","#233c3c"]
};
export function die(ctx,n,x,y,r,{tone="ivory",angle=0}={}){
  if(!Number.isInteger(n)||n<1||n>6)throw new RangeError("Augenzahl prüfen");
  const [light,shadow,dark,pips]=materials[tone];
  group(ctx,{x,y,sx:r,angle},()=>{
    box(ctx,-.96,-.88,2,2,"#15180846",.38);
    box(ctx,-1,-.97,2,2.04,dark,.31);
    box(ctx,-1,-1,2,1.98,gradient(ctx.createLinearGradient(-1,-1,1,1),light,shadow),.31);
    const pip=(u,v)=>{
      dot(ctx,u,v+.028,.175,"#fefad457");
      dot(ctx,u,v-.018,.157,dark);
      dot(ctx,u,v,.145,pips);
    };
    if(n%2)pip(0,0);
    if(n>=2){pip(-.52,.52);pip(.52,-.52);}
    if(n>=4){pip(-.52,-.52);pip(.52,.52);}
    if(n===6){pip(-.52,0);pip(.52,0);}
  });
}
