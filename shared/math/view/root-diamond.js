import { ceramic } from "../material/mosaic.js";
import { group,line,polygon,trace } from "./draw.js";
import { rightMark } from "./angles.js";

// Four rigid halves of unit squares. The unit stays the original leg
// length during a turn. In the closed position the new side is √2 units.
export function rootDiamond(ctx,p,{x=380,y=200,unit:L=122,slit=1,leave=1,fit=1,turn=0,
  rightAngles=0,corners=1}={}){
  const inner=[[0,0],[L,0],[0,L]],outer=[[L,L],[0,L],[L,0]];
  const square=[[0,0],[L,0],[L,L],[0,L]],modes=["pearl","blue","pearl","blue"];
  group(ctx,{x,y,angle:turn*Math.PI/4},()=>{
    for(let i=0;i<4;i++){
      group(ctx,{angle:i*Math.PI/2},()=>{
        const gap=(1-fit)*38;
        if(!leave){
          group(ctx,{x:gap,y:gap},()=>{
            ceramic(ctx,square,{mode:modes[i]});
            line(ctx,trace([[0,L],[L,0]],slit),"#774b26",3);
          });
        }else{
          group(ctx,{x:38+leave*55,y:38+leave*55,opacity:1-leave},()=>ceramic(ctx,outer,{mode:modes[i]}));
          group(ctx,{x:gap,y:gap},()=>{
            ceramic(ctx,inner,{mode:modes[i],shadow:5*(1-fit)});
            const alpha=rightAngles;
            group(ctx,{opacity:alpha},()=>rightMark(ctx,p,[L,0],[0,0],[0,L],{size:20,ink:"#584527",weight:2.4}));
          });
        }
      });
    }
    group(ctx,{opacity:corners},()=>{
      const contour=[[0,-L],[L,0],[0,L],[-L,0]];
      polygon(ctx,contour,null,"#ffecaf",4.2);
      for(const [i,c] of contour.entries())
        rightMark(ctx,p,contour[(i+3)%4],c,contour[(i+1)%4],{size:14,ink:"#715939"});
    });
  });
  return L*Math.SQRT2;
}
