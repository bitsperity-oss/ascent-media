import { orbit,brick } from "../view/solid.js";
import { line,box,label,group,polygon } from "../view/draw.js";
import { forestTable } from "../material/bark.js";
import { layer } from "../view/surface.js";

const gold="#ffcf63",mint="#a9f6e1",cream="#fff7d6",ink="#123b36";
export const letter=i=>String.fromCharCode(65+i);
export const placeName=(field,i)=>letter(Math.floor(i/field.cols))+(i%field.cols+1);
export function stackYard(){
  const table=forestTable();
  const base=layer(760,400,g=>{
    table(g);
    box(g,0,0,760,400,"#201f18a5");
    box(g,18,16,414,368,ink,13,cream);
    box(g,447,16,295,368,ink,13,cream);
    line(g,[[465,199],[722,199]],"#ffe6b270",2);
  },1.6);
  function word(ctx,s,x,y,color=cream,size=30,max=240){
    label(ctx,s,x,y,{size,color,max,halo:ink,haloWidth:5});
  }
  function stage(ctx){ctx.drawImage(base,0,0,760,400);}
  function model(ctx,field,{x=224,y=188,unit=73,selected=-1,pitch=.51,yaw=-.57,marked=true,levels=1}={}){
    const {cols,rows,blocks}=field;
    const c=orbit({yaw,pitch,target:[cols/2,rows/2,1.32],scale:unit,center:[x,y]});
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const rect=[[i,j,0],[i+1,j,0],[i+1,j+1,0],[i,j+1,0]];
      polygon(ctx,rect.map(c.project),selected===(rows-1-j)*cols+i?gold:"#a8bb87",ink,3);
    }
    const sorted=blocks.slice().sort((a,b)=>c.depth(a)-c.depth(b));
    for(const [i,j,z] of sorted){
      const chosen=(rows-1-j)*cols+i===selected;
      const colors=chosen?["#bb6025","#eb9844",gold]:z%2?
        ["#377063","#84b398","#ccf4ba"]:["#266666","#469c93","#a8efe4"];
      const h=Math.min(1,Math.max(0,levels*3-z));
      if(h>0)group(ctx,{opacity:h},()=>brick(ctx,c,[i,j,z],[1,1,1],{colors,edge:"#0e2c29",width:2.7}));
    }
    if(!marked)return;
    for(let i=0;i<cols;i++){
      const [x,y]=c.project([i+.5,0,0]);word(ctx,i+1,x+9,y+24);
    }
    for(let i=0;i<rows;i++){
      const [x,y]=c.project([0,rows-i-.5,0]);word(ctx,letter(i),x-24,y-6);
    }
  }
  function map(ctx,field,{digits=true,chosen=-1}={}){
    const k=85,x=225-k*field.cols/2,y=195-k*field.rows/2;
    word(ctx,"Grundriss mit Höhen",226,63,gold,32,357);
    field.values.forEach((v,i)=>{
      const a=x+i%field.cols*k,b=y+Math.floor(i/field.cols)*k;
      box(ctx,a,b,k,k,i===chosen?gold:v?"#3b776d":"#214943",2,cream);
      if(digits)word(ctx,v,a+k/2,b+k/2,i===chosen?gold:cream,39);
    });
    for(let i=0;i<field.rows;i++)word(ctx,letter(i),x-30,y+k*(i+.5));
    for(let i=0;i<field.cols;i++)word(ctx,i+1,x+k*(i+.5),y+k*field.rows+34);
  }
  function profiles(ctx,field,{target,show=true}={}){
    for(const [k,name,y] of [["front","Vorn",146],["right","Rechts",328]]){
      const row=field[k],goal=target?.[k],side=28,step=63;
      const x=595-step*(row.length-1)/2;
      word(ctx,name,595,y-102,mint,28);
      for(const [i,n] of row.entries()){
        const a=x+i*step;
        for(let z=0;z<3;z++){
          const fill=show&&z<n?"#8ad6b8":"#2b5147";
          box(ctx,a-side/2,y-(z+1)*side,side,side,fill,2,ink);
        }
        if(goal){
          const h=y-goal[i]*side;
          line(ctx,[[a-21,h],[a+21,h]],gold,4.7);
        }
        word(ctx,k==="front"?i+1:letter(field.rows-1-i),a,y+23,cream,26);
      }
    }
  }
  return {stage,model,map,profiles,word};
}
