import { group,box,line,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";

// Local origin is the exact writing tip. The height affects only shadow,
// parallax and shaft angle. Never translate data to simulate the hand.
export function pencil(ctx,[x,y],{angle=-.92,lift=0,ink="#17473e",size=1}={}){
  group(ctx,{x:x+2+lift*.48,y:y+4+lift*.58,angle,sx:size},()=>{
    polygon(ctx,[[0,0],[33,-10],[238,-15],[238,15],[33,10]],"#512b1035");
  });
  group(ctx,{x,y:y-lift,angle,sx:size},()=>{
    polygon(ctx,[[0,0],[38,-11],[46,0],[38,11]],gradient(ctx.createLinearGradient(0,-11,0,11),"#d19c65","#ffd6a2","#a96335"),"#733f20");
    polygon(ctx,[[0,0],[10,-3],[11,2.6]],"#232e2e");
    polygon(ctx,[[37,-11],[211,-11],[211,11],[37,11],[31,6],[36,0],[31,-6]],ink);
    box(ctx,37,-11,175,5,"#ffdfb745");
    line(ctx,[[37,-6],[210,-6]],"#fff2c885",1.5);
    box(ctx,37,5,175,6,"#101a2390");
    box(ctx,208,-11,28,22,"#ce7050",4,"#814125");
    const band=gradient(ctx.createLinearGradient(0,-11,0,11),"#673920","#ebc983","#fae7b5","#ab7637","#5b341d");
    box(ctx,204,-11,18,22,band);
    for(const x of [206,210,217,220])line(ctx,[[x,-10],[x,10]],"#50261491",1.7);
    for(const x of [48,155,160])line(ctx,[[x,-10],[x,10]],"#efc36e",2);
  });
}
