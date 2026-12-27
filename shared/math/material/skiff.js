import { group,dot,line,box } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { rings } from "./ripple.js";
// Pencil-thin rowing skiff from above. Its centre mark is the actual
// observation point so that sight lines still end on the prescribed locus.
export function skiff(ctx,point,{angle=0,scale=1,t=0}={}){
  const [x,y]=point;
  rings(ctx,x,y,49*scale,t%4.5,{aspect:1,duration:3.3,color:"#f3ffd783"});
  group(ctx,{x,y,angle,sx:scale},()=>{
    function hull(v,fill,edge){
      ctx.beginPath();ctx.moveTo(-26,v);
      ctx.bezierCurveTo(-13,v-14,12,v-14,29,v);
      ctx.bezierCurveTo(12,v+14,-13,v+14,-26,v);ctx.closePath();
      ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=1.8;ctx.stroke();
    }
    hull(4,"#0a1e2c89","#18352f99");
    hull(0,gradient(ctx.createLinearGradient(-18,-10,14,9),"#f9d292","#b86b2d","#744321"),"#ffdc93");
    line(ctx,[[-19,0],[20,0]],"#7a401c",2.4);
    for(const n of [-1,1]){
      const u=n*9;
      box(ctx,u-1.6,-7.3,3.2,14.6,"#ffd595",1);
      const a=.23*Math.cos(t*2.1);
      line(ctx,[[0,6*n],[23*(.6+a),n*23]],"#f0d7a4",2.1);
      line(ctx,[[18*(.6+a),n*19],[27*(.6+a),n*26]],"#ffe6ac",4.4);
    }
    dot(ctx,0,0,4.7,"#ffef9f","#3d3621",1.3);
  });
}
