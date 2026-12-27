import { spaceFrame } from "../models/space-frame.js";
import { group,dot,polygon,line,label,box } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { planeGrid } from "../view/space.js";
import { slate } from "../material/slate.js";

export const cube=spaceFrame({box:[[0,6],[0,6],[0,6]],view:[180,28,400,344],yaw:2.31,pitch:.52});
export const faceName={empty:"frei",point:"Punkt",segment:"Strecke",face:"ganze Fläche"};
function trace(ctx,points,ink){
  group(ctx,{},()=>{
    ctx.shadowColor=ink;ctx.shadowBlur=12;
    if(points.length===1)dot(ctx,...points[0],6,ink,"#ffffff",1.3);
    if(points.length===2){
      line(ctx,points,"#122435",8);
      line(ctx,points,ink,5.6);
      line(ctx,points,"#ffffff",1.5);
    }
    if(points.length>2)polygon(ctx,points,ink+"99",ink,3.8);
  });
}
function face(ctx,p,x,title,data,axis,ink,names){
  const at=q=>[x-63+q[axis[0]]*21,255-q[axis[1]]*21];
  label(ctx,title,x,79,{size:23,color:ink,weight:600});
  box(ctx,x-63,129,126,126,"#0e2031",1,p.grid);
  for(let i=0;i<7;i++){
    line(ctx,[[x-63+21*i,129],[x-63+21*i,255]],p.grid,1.3);
    line(ctx,[[x-63,129+21*i],[x+63,129+21*i]],p.grid,1.3);
  }
  trace(ctx,data.points.map(at),ink);
  for(const [x0,y0,t] of [[x-63,111,names[1]],[x-63,273,"0"],[x+63,273,names[0]]])
    label(ctx,t,x0,y0,{size:20,color:p.ink});
  label(ctx,faceName[data.kind],x,313,{size:22,color:ink});
}

export function slateCube(){
  const paint=slate();
  return function(ctx,p,w){
    const c=cube,q=c.project,at=w.section.points.map(q);
    box(ctx,0,0,760,400,gradient(ctx.createRadialGradient(321,170,16,361,240,456),
      "#547674","#1c4250","#122538","#0e1e2b"));
    for(const i of [0,1,2])planeGrid(ctx,p,c,i,{fill:"#aad5df15",edge:"#bde8e48f",stroke:1.55});
    const shadow=w.section.points.map(([x,y])=>q([x,y,0]));
    polygon(ctx,shadow,"#0e182fc9");
    paint(ctx,c,w.section,[3,3,3],11);
    line(ctx,[...at,at[0]],"#16293c",5.5);
    line(ctx,[...at,at[0]],"#fff2d6",2.4);
    for(const i of [0,1,2])planeGrid(ctx,p,c,i,{level:6,fill:"#dffaf608",ink:null,edge:"#b4e3e2aa",stroke:1.55});
    trace(ctx,w.wall.points.map(q),p.other);
    trace(ctx,w.floor.points.map(q),p.mark);
    for(const [i,Q] of w.anchors.entries()){
      const [x,y]=q(Q);
      const [u,v]=q([Q[0],Q[1],0]);
      const [,z]=q([Q[0],Q[1],6]);
      line(ctx,[[u,v],[u,z]],"#fff4c4a0",2.3,[5,6]);
      for(let j=0;j<=6;j++)dot(ctx,u,v+(z-v)*j/6,2.4,"#fff8dd");
      dot(ctx,x,y,17,"#12353b","#ffd77b",3);
      label(ctx,"ABC"[i],x,y,{color:"#fff3cf",size:21,weight:600});
    }
    face(ctx,p,96,"Boden",w.floor,[0,1],p.mark,"xy");
    face(ctx,p,664,"Wand x = 6",w.wall,[1,2],p.other,"yz");
  };
}
