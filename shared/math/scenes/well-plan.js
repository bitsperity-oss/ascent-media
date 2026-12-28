import { setSquare } from "../material/set-square.js";
import { fieldBook } from "../material/field-book.js";
import { group,dot,label,line } from "../view/draw.js";
import { measure,vertex,sweep } from "../view/construction.js";
import { normal } from "../view/loci.js";
import { parallelMark,rightMark } from "../view/angles.js";
import { interpolate } from "../models/plane.js";

export function wellPlan(){
  const ink="#143c37",mark="#a23716",blue="#135c6a",halo="#fff5df";
  const page=fieldBook(),unit=30,M=[380,250],F=[380,130],A=[145,130],B=[660,130];
  const ground=(ctx,through=false)=>{
    page(ctx);
    line(ctx,[A,B],ink,4);
    if(through)line(ctx,[[145,M[1]],[660,M[1]]],blue,3.8);
  };
  function fixed(ctx,p){
    vertex(ctx,p,M,"M",{ink:mark,halo,r:8,offset:[-32,26],size:31});
    label(ctx,"g",640,99,{size:35,color:ink,halo});
  }
  function ruler(ctx,p,n,lot,m){
    ground(ctx,lot);
    const u=m.range(0,1.35),v=m.range(1.3,2.4);
    const center=lot?[F[0]+unit*n,F[1]]:[M[0],F[1]+unit*n];
    group(ctx,{opacity:1-v},()=>{
      setSquare(ctx,{center,protractor:false,guides:true,tilt:lot?180:0,scale:.75});
      if(lot){
        const x=center[0];
        line(ctx,[[x,F[1]],[x,340]],mark,4.4);
        dot(ctx,...center,11,halo,mark,4);
      }else{
        line(ctx,[[155,center[1]],[605,center[1]]],mark,5);
        dot(ctx,575,center[1],11,mark,halo,3);
      }
    });
    line(ctx,[A,B],ink,3.4);
    if(lot)line(ctx,[[145,M[1]],[660,M[1]]],blue,3.5);
    group(ctx,{opacity:u},()=>{
      if(lot){
        normal(ctx,p,M,A,B,{ink:mark,t:u,n:0,size:24});
        vertex(ctx,p,F,"F",{size:30,offset:[25,-32],ink:mark,halo,r:7});
      }else{
        const start=[145,M[1]],end=[660,M[1]];
        line(ctx,[start,interpolate(start,end,u)],blue,5);
        if(u===1)for(const y of [A[1],M[1]])parallelMark(ctx,[180,y],[280,y],ink);
      }
    });
    fixed(ctx,p);
  }
  function compass(ctx,p,radius,m){
    ground(ctx);
    const r=unit*radius,k=m.range(0,2.65),v=m.range(2.65,3.25);
    for(let i=0;i<=6;i++){
      const x=M[0]+unit*i;
      line(ctx,[[x,240],[x,260]],ink,2.7);
      if(i%2===0)label(ctx,i,x,285,{size:27,color:ink,halo});
    }
    line(ctx,[M,[M[0]+6*unit,250]],ink,2.6);
    label(ctx,"cm",611,285,{size:27,color:ink});
    sweep(ctx,p,M,r,Math.max(k,1e-6),{color:mark,span:-2*Math.PI});
    const tip=[M[0]+r,250];
    if(k===0)dot(ctx,...tip,10,mark,halo,3);
    group(ctx,{opacity:v},()=>{
      measure(ctx,p,[M[0]-r,250],tip,"6 cm",{ink:blue,size:30,offset:-35,halo});
      dot(ctx,...tip,8,blue,halo,3);
    });
    fixed(ctx,p);
  }
  function pool(ctx,p,k){
    ground(ctx);
    const r=3*unit;
    dot(ctx,...M,r,"#60bca456",ink,4);
    const pts=[[M,"M"],[[350,250],"A"],[[470,250],"B"],[[230,250],"C"]];
    line(ctx,[pts[2][0],pts[3][0]],ink,2.1,[7,6]);
    for(const [[x,y],name] of pts)vertex(ctx,p,[x,y],name,{ink,halo,size:30,r:6.5,
      offset:name==="M"?[9,33]:[0,-32]});
    group(ctx,{opacity:k},()=>{
      dot(ctx,...M,r+unit*k,null,mark,3.4);
      line(ctx,[M,F],mark,4);
      rightMark(ctx,p,M,F,A,{ink:mark,size:19,weight:3});
      label(ctx,"4 cm",326,184,{size:28,color:mark,halo});
    });
    for(const [i,n] of [1,3,5].entries())label(ctx,"M"+"ABC"[i]+" = "+n+" cm",596,187+i*54,{size:29,color:ink,halo,max:163});
    label(ctx,"g",640,99,{size:35,color:ink});
  }
  return {ruler,compass,pool};
}
