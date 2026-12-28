import {clearing} from "../../shared/math/material/clearing.js";
import {fieldBook} from "../../shared/math/material/field-book.js";
import {layer,gradient} from "../../shared/math/view/surface.js";
import {dot,line,polygon,label,group,box} from "../../shared/math/view/draw.js";
import {sweep} from "../../shared/math/view/construction.js";
import {paperFold} from "../../shared/math/view/fold.js";
import {rightMark,wedge} from "../../shared/math/view/angles.js";
import {arc} from "../../shared/math/view/geometry.js";
import {plus,minus,times,unit as direction,polar,rad} from "../../shared/math/models/geometry.js";
import {interpolate} from "../../shared/math/models/plane.js";
import {equalDistance} from "../../shared/math/models/equal-distance.js";
import {random} from "../../shared/math/core/numbers.js";
import {trees,trail,seats,A,B,unit,marks,bisector,arms,paths,S,half,gaps} from "./geometry.js";

const dark="#103a32",milk="#fff8df",marigold="#ffcf56",red="#9d3614",blue="#0c586b";
const thread=(ctx,pts,color,width=4)=>{
  line(ctx,pts,"#112f28d4",width+4);
  line(ctx,pts,color,width);
};
function pin(ctx,[x,y],id,marked=false){
  if(marked)dot(ctx,x,y,35,dark,milk,2);
  dot(ctx,x,y,26,marked?marigold:milk,dark,3);
  label(ctx,id,x,y+1,{weight:650,size:33,color:dark});
}
function stem(ctx,[x,y],name){
  dot(ctx,x,y,24,"#19342d",milk,3.8);
  label(ctx,name,x,y+1,{size:31,color:milk,weight:600});
}
function linden(){
  const rand=random(6252);
  return layer(180,180,ctx=>{
    dot(ctx,97,102,70,"#102d2588");
    for(let i=40;i>=0;i--){
      const r=10+rand()*16,[x,y]=polar([90,90],Math.sqrt(i/40)*58,2.4*i);
      const greens=i%3?["#f2ce5a","#b69c27","#395d2b"]:["#d2da50","#7b972c","#254f30"];
      dot(ctx,x+5,y+5,r,"#071d215f");
      dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x-.43*r,y-.5*r,1,x,y,r),...greens));
      for(let j=0;j<20;j++){
        const [u,v]=polar([x,y],r*Math.sqrt(rand()),rand()*6.28);
        dot(ctx,u,v,1+rand()*2,j%2?"#fff24668":"#30551e70");
      }
    }
  },1.6);
}

function ruler(ctx,p){
  line(ctx,[A,B],dark,3,[5,6]);
  label(ctx,"8 cm",380,174,{size:34,color:dark,halo:milk,haloWidth:10});
}
function markCuts(ctx,radius){
  for(const u of bisector.cuts(radius))dot(ctx,...u,9,marigold,dark,4);
}
function extend(ctx,a,b,color){
  const u=times(direction(minus(a,b)),520);
  ctx.save();ctx.beginPath();ctx.rect(128,28,564,331);ctx.clip();
  line(ctx,[minus(a,u),plus(a,u)],color,5,[12,6]);
  ctx.restore();
}
export function lindenPlan(){
  const glade=clearing(622),page=fieldBook({seed:245}),crown=linden();
  function places({ctx,m,model:{show,values}}){
    glade(ctx,m.t);
    for(const [x,y] of trees)ctx.drawImage(crown,x-81,y-81,162,162);
    if(show){
      const k=m.range(.1,2.3);
      thread(ctx,[trail.at(-222*k),trail.at(222*k)],milk,4.5);
      const current=trail.at(-115+230*m.range(.1,4.4));
      thread(ctx,[trees[0],current,trees[1]],marigold,5);
      dot(ctx,...current,12,marigold,red,4);
    }else if(values.pins?.length){
      const last=seats[values.pins.at(-1)];
      thread(ctx,[trees[0],last,trees[1]],marigold,5);
    }
    trees.forEach((v,i)=>stem(ctx,v,"AB"[i]));
    for(const [id,at] of Object.entries(seats)){
      if(!show||["U","M","V"].includes(id))pin(ctx,at,id,show||values.pins?.includes(id));
    }
  }
  function circles({ctx,p,m,model}){
    page(ctx);
    const r=(model.show?5:model.pos??3)*unit;
    const k=model.show?m.range(.12,2.07):1,h=model.show?m.range(2.12,4.1):1;
    sweep(ctx,p,A,r,k,{start:Math.PI/2,color:blue});
    sweep(ctx,p,B,r,h,{start:Math.PI/2,color:red,span:-Math.PI*2});
    if(!model.show)sweep(ctx,p,A,r,.5,{color:blue,start:.38,span:.001});
    ruler(ctx,p);
    stem(ctx,A,"A");stem(ctx,B,"B");
    if(h===1)markCuts(ctx,r);
  }
  function crease({ctx,m,p,model}){
    page(ctx);
    const {P,Q}=marks;
    const selected=model.values.pins??[];
    for(const [center,ink] of [[A,blue],[B,red]])arc(ctx,center,5*unit,0,Math.PI*2,ink,3.5);
    line(ctx,[A,B],dark,3.5);
    if(model.show){
      const k=m.range(.83,3.91);
      polygon(ctx,[P,B,Q],"#f2a64053",red,2.7);
      polygon(ctx,[P,A,Q],"#11626516",blue,2.7);
      paperFold(ctx,P,Q,k,()=>{
        polygon(ctx,[P,A,Q],"#198d7d90",blue,3.4);
        dot(ctx,...A,16,dark,marigold,5);
      });
      extend(ctx,P,Q,dark);
      group(ctx,{opacity:m.range(3.91,4.51)},()=>{
        rightMark(ctx,p,P,bisector.middle,B,{size:24,ink:red,weight:4});
        dot(ctx,...bisector.middle,7,dark,milk,1.8);
        for(const x of [328,432])label(ctx,"4 cm",x,246,{size:30,color:dark,halo:milk,haloWidth:10});
      });
    }else if(selected.length===2)extend(ctx,...selected.map(id=>marks[id]),dark);
    for(const [id,point] of Object.entries(marks)){
      if(model.show)stem(ctx,point,id);
      else pin(ctx,point,id,selected.includes(id));
    }
  }
  function detour({ctx,m,model}){
    glade(ctx,m.t);
    const [a,b]=trees,x=seats.X,z=interpolate(x,b,.5);
    thread(ctx,[trail.at(-222),trail.at(222)],milk,4.5);
    thread(ctx,[x,z],marigold,5.5);
    const turn=model.show?m.range(.6,3.54):0;
    line(ctx,[z,b],milk,4,[8,7]);
    // The string is hinged at its true intersection with the bisector.
    // The two parts have equal length only for this particular X.
    paperFold(ctx,trail.at(222),trail.at(-222),turn,()=>{
      thread(ctx,[z,b],marigold,6);
      dot(ctx,...b,12,marigold,dark,3);
    });
    if(model.show){
      const straight=m.range(3.66,4.71);
      if(straight>0)thread(ctx,[x,interpolate(x,a,straight)],"#b7f7ef",7);
    }
    for(const [id,pt] of [["X",x],["A",a],["B",b],["Z",z]])stem(ctx,pt,id);
  }
  function fork({ctx,m,p,model}){
    glade(ctx,m.t);
    const selected=model.values.pins??[];
    const [upper,lower]=paths;
    for(const end of paths){
      line(ctx,[S,end],"#49361fc9",46);
      line(ctx,[S,end],"#ebcc8b",37);
      line(ctx,[S,end],"#ffebc1",4,[10,6]);
    }
    if(!model.show){
      wedge(ctx,p,upper,S,lower,{ink:dark,r:66,fill:.18,weight:4});
      if(selected.length===2)thread(ctx,selected.map(id=>arms[id]),marigold,5);
      box(ctx,489,143,166,112,dark,18,milk);
      label(ctx,"Winkel",572,174,{size:30,color:milk});
      label(ctx,"70°",572,221,{size:47,color:marigold});
      for(const [id,point] of Object.entries(arms))pin(ctx,point,id,selected.includes(id));
    }else{
      const used=selected.length===2?selected:["C","E"];
      const r=gaps(used)[0];
      const [u,v]=used.map(id=>arms[id]).sort((a,b)=>a[1]-b[1]);
      // Same radius again. One intersection is the vertex S, the
      // second lies on the interior bisector, beyond the chord.
      const other=equalDistance(u,v).cuts(r).find(a=>a[0]>u[0]);
      const first=m.range(0,1.25),second=m.range(1.33,2.89),last=m.range(3,4.76);
      sweep(ctx,p,S,r,first,{start:-rad(half),span:2*rad(half),color:dark});
      group(ctx,{opacity:first},()=>{
        thread(ctx,[u,v],milk,3);
        for(const [pt,angle] of [[u,rad(half)],[v,-rad(half)]])
          sweep(ctx,p,pt,r,second,{start:angle-.27,span:.54,color:dark,tool:false});
        if(second===1)dot(ctx,...other,9,marigold,dark,4);
      });
      group(ctx,{opacity:second},()=>{
        thread(ctx,[S,interpolate(S,[691,S[1]],last)],marigold,5);
      });
      if(last===1){
        wedge(ctx,p,upper,S,other,{r:70,ink:dark,weight:4,fill:.2});
        wedge(ctx,p,other,S,lower,{r:70,ink:dark,weight:4,fill:.2});
        for(const sign of [-1,1]){
          const [x,y]=polar(S,359,sign*rad(half/2));
          dot(ctx,x,y,46,dark,milk,2);
          label(ctx,"35°",x,y+1,{color:milk,size:34});
        }
      }
      for(const id of used)stem(ctx,arms[id],id);
    }
    stem(ctx,S,"S");
  }
  function garden({ctx,m,p,model}){
    page(ctx);
    const s=[236,324],tick=43,pt=(x,y)=>plus(s,[x*tick,-y*tick]);
    const a=pt(4,0),b=pt(0,6),t=pt(2,2);
    for(const last of [pt(9,0),pt(0,6.6)])line(ctx,[s,last],dark,5);
    for(let j=1;j<=6;j++){
      line(ctx,[pt(j,-.13),pt(j,.13)],dark,3.6);
      line(ctx,[pt(-.13,j),pt(.13,j)],dark,3.6);
    }
    line(ctx,[pt(0,2),t,pt(2,0)],blue,3.6,[7,6]);
    rightMark(ctx,p,t,pt(2,0),s,{size:16,ink:blue,weight:3});
    rightMark(ctx,p,t,pt(0,2),s,{size:16,ink:blue,weight:3});
    line(ctx,[s,pt(6,6)],red,4,[10,6]);
    label(ctx,"6 m",178,191,{size:33,color:dark});
    label(ctx,"4 m",319,353,{size:32,color:dark});
    label(ctx,"Abstand",569,228,{size:33,color:blue});
    label(ctx,"je 2 m",569,270,{size:38,color:blue});
    if(model.show){
      const k=m.range(.3,3.3);
      line(ctx,[a,t],blue,3);
      paperFold(ctx,pt(6,6),s,k,()=>{
        polygon(ctx,[s,a,t],"#64998868",blue,3.4);
        dot(ctx,...a,15,marigold,dark,4);
      });
      group(ctx,{opacity:m.range(3.36,3.93)},()=>{
        line(ctx,[pt(0,4),b],red,7);
        label(ctx,"2 m",307,107,{size:34,color:red,halo:milk});
      });
    }
    for(const [name,q] of [["S",s],["A",a],["B",b],["T",t]])stem(ctx,q,name);
  }
  return {places,circles,crease,detour,fork,garden};
}
