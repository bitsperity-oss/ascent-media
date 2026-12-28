import { forestTable } from "../material/bark.js";
import { seedbed } from "../material/seedbed.js";
import { box,line,group,dot,label,polygon } from "../view/draw.js";
import { fractionMark } from "../view/marks.js";
import { mix } from "../core/numbers.js";

// The frame and plants never move. Golden boundaries enclose columns,
// the blue awning covers rows and a cream ring marks each shared cell.
export function shadeBed(){
  const table=forestTable(),s=94,x=192,y=59,w=s*4,h=s*3;
  const patch=seedbed(4,3,i=>["poppy","sky","pearl","violet"][i%4],{seed:3,side:s});
  const gold="#ffcf66",navy="#113648",sky="#91e5ff",cream="#fff7d5",pine="#183e35";
  function handle(ctx,u,v,vertical){
    group(ctx,{x:u,y:v,angle:vertical?Math.PI/2:0},()=>{
      const ink=vertical?navy:pine;
      dot(ctx,0,0,23,vertical?sky:gold,ink,3);
      for(const d of [1,-1])polygon(ctx,[[16*d,0],[5*d,-9],[5*d,9]],ink);
    });
  }
  function show(ctx,p,q,{fence=1,shade=1,focus=0,combined=0,showCount=1,handles=false,
    labels=true,numbered=0}={}){
    if(q.columns!==4||q.rows!==3)throw RangeError("Dieses Beet enthält vier mal drei Felder");
    table(ctx);
    const right=x+q.wide*s,low=y+q.deep*s;
    box(ctx,x-11,y-11,w+22,h+22,"#412915",7,"#ffdf9a");
    group(ctx,{x,y},()=>patch.draw(ctx));
    for(const c of q.cells){
      const u=x+c.x*s,v=y+c.y*s;
      if(c.shade)group(ctx,{opacity:shade},()=>box(ctx,u,v,s,s,"#06294c91"));
      if(!c.both){
        const muted=mix(c.inside?0:fence,c.shade?0:shade,focus);
        group(ctx,{opacity:mix(.52*muted,.78,combined)},()=>box(ctx,u,v,s,s,"#1b1913"));
      }
      if(c.both)group(ctx,{opacity:showCount},()=>{
        dot(ctx,u+s/2,v+s/2,36,null,cream,3.8);
        const j=c.y*q.wide+c.x;
        if(numbered>=j+1){
          dot(ctx,u+s/2,v+s/2,26,pine,cream,2.4);
          label(ctx,j+1,u+s/2,v+s/2,{size:35,color:cream});
        }
      });
    }
    group(ctx,{opacity:fence},()=>{
      box(ctx,x,y,right-x,h,null,1,"#492812");
      for(const u of [x,right]){
        line(ctx,[[u,y],[u,y+h]],"#452814",10);line(ctx,[[u,y],[u,y+h]],gold,5);
        for(let j=0;j<=3;j++)dot(ctx,u,y+j*s,6.6,gold,"#562b0b",2);
      }
      for(const v of [y,y+h])line(ctx,[[x,v],[right,v]],gold,4);
    });
    group(ctx,{opacity:shade},()=>{
      line(ctx,[[x,low],[x+w,low]],navy,9);
      line(ctx,[[x,low],[x+w,low]],sky,4,[10,7]);
    });
    if(handles){
      line(ctx,[[x,373],[x+w,373]],gold,3.5);
      line(ctx,[[602,y],[602,y+h]],sky,3.5);
      handle(ctx,right,373,false);handle(ctx,602,low,true);
    }
    if(!labels)return;
    for(const [u,title,k,d,color,visible] of [[91,"Zaun",q.wide,4,pine,fence],[688,"Schatten",q.deep,3,navy,shade]]){
      group(ctx,{opacity:visible},()=>{
        box(ctx,u-64,112,128,175,cream,14,color);
        label(ctx,title,u,147,{size:29,color,max:118,weight:580});
        fractionMark(ctx,p,k,d,u,219,{size:43,color});
      });
    }
  }
  return {x,y,s,show};
}
