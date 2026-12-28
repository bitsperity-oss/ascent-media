import { fourTiles } from "../models/pythagoras.js";
import { rightMark,wedge } from "./angles.js";
import { ceramic } from "../material/mosaic.js";
import { group,box,label,line,polygon } from "./draw.js";
import { interpolate } from "../models/plane.js";

export function frameTiles(ctx,p,{a=4,b=3,x=222,y=42,size=316,phase=0,count=4,
  lengths=false,seams=0,squares=0,labels=[],marked=false,ink="#432b18"}={}){
  const {L,triangles,inner,left,right}=fourTiles(a,b,phase);
  const k=size/L;
  const point=([u,v])=>[x+u*k,y+v*k];
  const tiles=triangles.map(t=>t.map(point));
  box(ctx,x-8,y-8,size+16,size+16,"#69492e",4,"#ffe1a0");
  box(ctx,x,y,size,size,"#153f3f");
  group(ctx,{opacity:squares},()=>{
    for(const [i,t] of (phase===0?[inner]:[left,right]).entries()){
      const pts=t.map(point);
      if(phase===1&&i===1)polygon(ctx,pts,"#6b4724");
      label(ctx,labels[i]??(phase===0?"c²":i?"b²":"a²"),...interpolate(pts[0],pts[2],.5),
        {color:"#fff9df",size:36,face:"Fraunces"});
    }
  });
  tiles.forEach(([o,v,w],i)=>{
    const opacity=count-i;
    if(opacity<=0)return;
    group(ctx,{opacity},()=>{
      ceramic(ctx,[o,v,w],{mode:i%2?"amber":"pearl",shadow:0,edge:ink});
      if(marked)rightMark(ctx,p,v,o,w,{size:size*.042,ink});
      if(lengths){
        const slot=(a,b,s,dx,dy)=>label(ctx,s,...interpolate(a,b,.5).map((u,i)=>u+(i?dy:dx)),{size:24,color:ink,halo:"#ffe3a8"});
        const dx=[1,0,-1,0][i],dy=[0,1,0,-1][i];
        slot(o,v,"a",-dy*20,dx*20);
        slot(o,w,"b",dx*20,dy*20);
      }
    });
    group(ctx,{opacity:seams},()=>{
      line(ctx,[v,w],"#fff3af",4.4);
      const mid=interpolate(v,w,.5),near=interpolate(mid,o,.23);
      label(ctx,"c",...near,{size:25,color:ink,weight:600});
    });
  });
  return {point,tiles};
}

// Draw all corresponding labels from the same projected endpoints.
export function footDiagram(ctx,p,shape,{x=130,y=300,w=500,showNames=true,showLegs=true,
  projection=1,height=1,arcs=0,fill=1,names={},showC=false}={}){
  const project=([u,v])=>[x+w*u/shape.c,y+w*v/shape.c];
  const [A,B,C,H]=[shape.A,shape.B,shape.C,shape.H].map(project);
  const mark=(key,a,b,dx,dy,ink=p.ink,size=26)=>{
    const [u,v]=interpolate(a,b,.5);
    label(ctx,names[key]??key,u+dx,v+dy,{size,color:ink,weight:550});
  };
  group(ctx,{opacity:fill},()=>{
    polygon(ctx,[B,C,H],p.other+"31");polygon(ctx,[A,H,C],p.mark+"32");
  });
  line(ctx,[B,A],p.ink,3);line(ctx,[B,C],p.other,4);line(ctx,[A,C],p.mark,4);
  rightMark(ctx,p,B,C,A,{ink:p.ink,size:21});
  group(ctx,{opacity:height},()=>{
    line(ctx,[C,H],p.ink,2.7,[7,5]);
    rightMark(ctx,p,B,H,C,{size:16,ink:p.ink});
    mark("h",C,H,19,10);
    if(showNames)mark("H",H,H,0,24);
  });
  group(ctx,{opacity:projection},()=>{
    line(ctx,[B,H],p.other,5);line(ctx,[H,A],p.mark,5);
    mark("p",B,H,0,24,p.other);
    mark("q",A,H,0,24,p.mark);
  });
  if(showLegs){
    mark("a",B,C,-22,-19,p.other);mark("b",C,A,22,-19,p.mark);
  }
  if(showC)mark("c",A,B,0,projection?61:27);
  if(showNames){
    mark("A",A,A,24,0);mark("B",B,B,-24,0);mark("C",C,C,0,-24);
  }
  group(ctx,{opacity:arcs},()=>{
    wedge(ctx,p,A,B,C,{r:38,text:"α",ink:p.other,size:22});
    wedge(ctx,p,C,A,B,{r:38,text:"β",ink:p.mark,size:22});
  });
  return {A,B,H,C};
}
