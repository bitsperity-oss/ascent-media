import { brassRule } from "../material/brass-rule.js";
import { forestTable } from "../material/bark.js";
import { gradient } from "../view/surface.js";
import { box,line,group,dot,label,polygon } from "../view/draw.js";
import { placeText } from "../models/decimal-lens.js";
import { clamp,mix } from "../core/numbers.js";

export function millimetre(){
  const width=624,x=68;
  const light="#fff3cd",ink="#20392e",red="#a12f15";
  const rule=brassRule(0,1,{width,minor:10,major:1});
  const table=forestTable();
  const project=i=>x+width*i/100;
  const section=u=>Math.floor((u-x)*10/width);
  const step=u=>Math.round((u-x)*10/width);
  function paint(ctx,q,{open=0,detail=0,caption,handles=false}={}){
    const a=project(q.left),b=project(q.right),mid=(a+b)/2,end=project(q.index);
    table(ctx);
    rule.paint(ctx,380,112,undefined);
    for(let i=1;i<10;i++)label(ctx,placeText(i,1),project(i*10),148,
      {size:28,color:"#160d03",weight:580,max:58});
    box(ctx,a,56,b-a,62,"#fff4c989",1,ink);
    for(let i=1;i<10;i++){
      group(ctx,{opacity:detail},()=>{
        const u=project(q.left+i);
        line(ctx,[[u,62],[u,i===5?90:78]],ink,1.8);
      });
    }
    const pin=(u,y,r=1)=>{
      group(ctx,{x:u,y,sy:r,sx:r},()=>{
        polygon(ctx,[[-11,15],[0,0],[11,15]],red,light,1.3);
        box(ctx,-4,14,8,17,red,2);
      });
    };
    pin(end,86);
    const dir=mid>536?-1:1;
    const arm=[[mid+dir*37,49],[mid+dir*84,13]];
    line(ctx,arm,"#29190e",20);line(ctx,arm,"#8d4823",15);line(ctx,arm,"#eaac60",4);
    const glass=gradient(ctx.createLinearGradient(mid-30,44,mid+23,123),"#faf1ab3f","#ffffff30","#91edde39");
    dot(ctx,mid,78,53,glass,ink,10);
    dot(ctx,mid,78,53,null,"#f2ce80",5.2);
    ctx.beginPath();ctx.arc(mid,78,44,3.54,4.59);ctx.lineWidth=4;ctx.strokeStyle="#fffbe4b5";ctx.stroke();

    const left=mix(a,x,open),right=mix(b,x+width,open),base=mix(85,270,open);
    const show=clamp(4*open-3);
    group(ctx,{opacity:clamp(4*open)},()=>{
      if(base>182){
        polygon(ctx,[[a,181],[b,181],[right,base],[left,base]],"#ffe7984a");
        for(const [u,v] of [[a,left],[b,right]])line(ctx,[[u,181],[v,base]],light,2.4,[7,5]);
      }
      box(ctx,left-42,base-22,right-left+84,101,gradient(ctx.createLinearGradient(left,base,right,base+68),
        "#f3ca84","#fff5c4","#e7ad61"),8,"#412615");
      line(ctx,[[left,base],[right,base]],ink,3);
      for(let i=0;i<=10;i++){
        const u=mix(left,right,i/10);
        line(ctx,[[u,base],[u,base+(i%5===0?36:20)]],ink,i%5===0?3.5:2.4);
        if(i%5===0)group(ctx,{opacity:show},()=>{
          label(ctx,placeText(q.left+i),u,base+56,{size:31,color:ink,weight:580});
        });
      }
      const u=mix(left,right,q.step/10);
      pin(u,base+1,.88);
      if(handles)dot(ctx,u,base-10,11,red,light,2);
    });
    if(open===0){
      box(ctx,79,249,602,85,ink,12,"#cfa353");
      label(ctx,caption,380,292,{size:37,max:557,color:light,weight:550});
    }else if(show>0)group(ctx,{opacity:show},()=>{
      box(ctx,246,196,268,44,ink,8);
      label(ctx,q.text+" cm",380,218,{size:31,color:light,weight:580});
    });
  }
  return {paint,section,step,project};
}
