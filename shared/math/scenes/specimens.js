import { forestTable } from "../material/bark.js";
import { notchedLeaf } from "../material/notched-leaf.js";
import { paperFold } from "../view/fold.js";
import { line,group,dot,box,label,arrow } from "../view/draw.js";
import { rightMark } from "../view/angles.js";
import { arc,segmentMarks } from "../view/geometry.js";
import { foot,plus,times,reflect,rotate } from "../models/geometry.js";
import { distance,interpolate } from "../models/plane.js";

export function specimens(){
  const ink="#123933",gold="#ffcb5b",paper="#fff7d8",red="#a53918",green="#0b6055";
  const table=forestTable(),leaf=notchedLeaf();
  const O=[292,252],Z=[380,200],a=[380,37],b=[380,317];
  const K=plus(O,times(leaf.notch,.8)),H=foot(K,a,b),axis=reflect(a,b),J=axis(K);
  const K2=rotate(Z,Math.PI)(K);
  function stage(ctx,text){
    table(ctx);
    box(ctx,37,19,686,362,ink,12,gold);
    box(ctx,51,31,658,292,paper,8);
    label(ctx,text,380,352,{size:31,max:633,color:paper});
  }
  function plant(ctx,point=O,mark=1){
    group(ctx,{x:point[0]+3,y:point[1]+4,sx:.8,opacity:.2},()=>leaf.draw(ctx));
    group(ctx,{x:point[0],y:point[1],sx:.8},()=>leaf.draw(ctx,{mark}));
  }
  function named(ctx,o,text,d=-38,dy=0){
    dot(ctx,...o,9,gold,ink,3.8);
    label(ctx,text,o[0]+d,o[1]+dy,{size:31,color:ink,halo:paper,haloWidth:7});
  }
  function join(ctx,A,B,t,color=red){
    if(t<=0)return;
    const end=interpolate(A,B,t);
    line(ctx,[A,end],paper,8);
    line(ctx,[A,end],color,4);
  }
  function mirror({ctx,p,m,index}){
    stage(ctx,["die Kerbe K","Lot auf die Achse","gleich weit auf der anderen Seite",
      "Mittelsenkrechte","Faltprobe","Punkte auf der Achse bleiben fest"][index]);
    const g=m.range(0,2.4),l=m.range(9.5,13),r=m.range(18.9,22.4);
    const v=m.range(36.8,43),proof=m.range(29,31)-m.range(35,37);
    group(ctx,{opacity:g},()=>{
      line(ctx,[a,b],green,4.2,[11,7]);
      label(ctx,"Achse",456,63,{size:28,color:green});
    });
    plant(ctx);
    group(ctx,{opacity:m.range(23.8,26.8)*.29},()=>paperFold(ctx,a,b,1,()=>plant(ctx)));
    group(ctx,{opacity:1-m.range(35,37)},()=>{
      join(ctx,K,H,l);join(ctx,H,J,r);
      if(l===1)rightMark(ctx,p,K,H,b,{ink:red,size:21,weight:3.4});
      if(r===1){
        segmentMarks(ctx,K,H,ink,1,13);segmentMarks(ctx,H,J,ink,1,13);
        named(ctx,J,"K′",43);
      }
      group(ctx,{opacity:proof},()=>{
        for(const x of [319,441])label(ctx,"gleich",x,114,{size:27,color:ink,halo:paper});
      });
    });
    if(v>0)paperFold(ctx,a,b,v,()=>{
      box(ctx,113,102,267,177,"#af986a21",0,"#a68345");
      plant(ctx);
    },{lift:[.065,-.19]});
    named(ctx,K,"K");
    if(v===1)named(ctx,J,"K′",43);
    group(ctx,{opacity:m.range(46.4,48.3)},()=>{
      for(const y of [106,176,253])dot(ctx,380,y,9,gold,ink,3);
    });
  }
  function turn({ctx,m,index}){
    stage(ctx,["halbe Drehung","Punktspiegelung am Zentrum Z","Z halbiert die Verbindung","Verschiebung","alle Punkte gleich weit und gleich gerichtet"][index]);
    const k=m.range(2.2,9),change=m.range(29.6,32.4),slide=m.range(34,39.5);
    plant(ctx);
    group(ctx,{opacity:1-change},()=>{
      const theta=Math.PI*k,at=Math.atan2(K[1]-Z[1],K[0]-Z[0]);
      arc(ctx,Z,distance(K,Z),at,at+theta,red,4,[8,6]);
      group(ctx,{x:Z[0],y:Z[1],angle:theta},()=>plant(ctx,[O[0]-Z[0],O[1]-Z[1]]));
      join(ctx,K,Z,m.range(10.8,13));join(ctx,Z,K2,m.range(13,15.2));
      if(k===1)named(ctx,K2,"K′",42);
      group(ctx,{opacity:m.range(19,22)},()=>{
        segmentMarks(ctx,K,Z,ink,2,14);
        segmentMarks(ctx,Z,K2,ink,2,14);
      });
      named(ctx,Z,"Z",0,38);
    });
    group(ctx,{opacity:change},()=>{
      const delta=[(axis(O)[0]-O[0])*slide,0];
      plant(ctx,plus(O,delta));
      for(const origin of [O,K,plus(O,[0,-137.6])]){
        const end=plus(origin,delta);
        line(ctx,[origin,end],paper,7.3);
        arrow(ctx,origin,end,red,4.4,18);
      }
      if(slide===1)named(ctx,plus(K,delta),"K′",36);
    });
    named(ctx,K,"K");
  }
  function compare({ctx,m}){
    stage(ctx,"Drei Bilder derselben Kerbe");
    for(let i=0;i<3;i++){
      const x=172+i*208;
      if(i)line(ctx,[[x-104,56],[x-104,297]],"#96a687",2.5);
      const mid=i===1;
      group(ctx,{x,y:mid?81:222,angle:mid?Math.PI:0,sx:i===2?-.8:.8,sy:.8},()=>{
        leaf.draw(ctx,{mark:1});
      });
      label(ctx,["verschoben","gedreht","gespiegelt"][i],x,275,{size:29,color:ink,max:189});
      group(ctx,{opacity:m.stagger(i,1.8,.7,1.15)},()=>{
        const [u,v]=leaf.notch;
        dot(ctx,x+(i===0?u:-u)*.8,mid?81-v*.8:222+v*.8,18,null,red,4);
      });
    }
  }
  return {mirror,turn,compare};
}
