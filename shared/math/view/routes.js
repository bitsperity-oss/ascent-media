import { label,box,line,group,dot } from "./draw.js";

// Rows own the choices made at the first junction. Ragged ends
// distinguish genuinely missing routes from unrevealed routes.
export function routeTable(ctx,p,from,to,{x=80,y=54,w=570,h=310,show=()=>1,active=()=>false,
  allowed=()=>true,name=(a,b)=>a+b,s=25,summary=true}={}){
  const u=w/to.length,v=h/from.length;
  for(const [j,key] of to.entries())label(ctx,key,x+(j+.5)*u,y-22,{size:s,color:p.other});
  for(const [i,key] of from.entries()){
    const b=y+(i+.5)*v;
    label(ctx,key,x-20,b,{size:s,color:p.ink,align:"right"});
    let count=0;
    for(const [j,col] of to.entries()){
      const a=x+(j+.5)*u,hot=active(i,j),visible=show(i,j);
      const ok=allowed(i,j);
      box(ctx,x+j*u+3,y+i*v+3,u-6,v-6,hot?p.paper:p.soft,8,hot?p.mark:p.grid);
      if(!ok){line(ctx,[[a-11,b+8],[a+11,b-8]],p.mark,3);continue;}
      if(visible>=1)count++;
      group(ctx,{opacity:visible},()=>{
        label(ctx,name(key,col),a,b,{size:s,color:hot?p.mark:p.ink,max:u*.81});
      });
    }
    if(summary)label(ctx,"+"+count,x+w+44,b,{size:s,color:p.mark});
  }
}
export function splitRoutes(start,end,n,offset){
  if(!Number.isInteger(n)||n<1||n>40)throw Error("Anzahl der Wege prüfen");
  const [x,y]=start,[u,v]=end;
  return Array.from({length:n},(_,i)=>Array.from({length:61},(_,j)=>{
    const t=j/60,d=(i-(n-1)/2)*offset;
    return [x+(u-x)*t,y+(v-y)*t+d*Math.sin(t*Math.PI)];
  }));
}
export function junction(ctx,x,y,text){
  dot(ctx,x,y,23,"#163d32","#fff7d6",2.5);
  label(ctx,text,x,y,{color:"#fff9df",size:25});
}
