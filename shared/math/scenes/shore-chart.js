import {line,box,dot,label,group,polygon,trace} from "../view/draw.js";
import {mix} from "../core/numbers.js";
import {labelFade} from "../view/label-fade.js";

export const ink="#0a302f",milk="#fffae5",gold="#ffcf70",ice="#91f7e0",rose="#ffab98";
export function plaque(ctx,s,x,y,{color=milk,w=120,size=30,bg=ink,h=size+16}={}){
  box(ctx,x-w/2,y-h/2,w,h,bg,9);
  label(ctx,String(s),x,y,{color,size,weight:600,max:w-10,read:true});
}

// One metre has the same length along both axes. Values passed here
// are already in metres. Only the drawing uses floating-point numbers.
export function shoreChart({length,scale=37,bottom=326,cx=380}){
  const x=s=>cx+scale*(s-length/2),y=w=>bottom-scale*w;
  const point=({x:s,w})=>[x(s.number()),y(w.number())];
  const vertices=survey=>survey.points.map(point);
  function stroke(ctx,survey,progress=1,{color=milk,dash=[],size=4,pins=true}={}){
    const path=trace(vertices(survey),progress);
    line(ctx,path,ink,size+3,dash);
    line(ctx,path,color,size,dash);
    if(pins)for(const [u,v] of path)dot(ctx,u,v,6.1,color,ink,2.4);
  }
  function strip(ctx,piece,fill,edge=milk){
    const [u,v]=[point(piece.a),point(piece.b)];
    polygon(ctx,[[u[0],bottom],u,v,[v[0],bottom]],fill,edge,2.8);
  }
  function plumb(ctx,s,w,progress=1,{color=milk,sign=true,dash=[],size=31,foot=true}={}){
    if(progress<=0)return;
    const u=x(s),v=mix(bottom,y(w),progress);
    if(foot&&v<bottom-20)line(ctx,[[u+14,bottom],[u+14,bottom-14],[u,bottom-14]],color,2.3);
    line(ctx,[[u,bottom],[u,v]],ink,6,dash);
    line(ctx,[[u,bottom],[u,v]],color,3.8,dash);
    dot(ctx,u,v,6.2,color,ink,2.3);
    if(sign)labelFade(ctx,progress,()=>plaque(ctx,w+" m",u,v-32,{color,size,w:86}));
  }
  function stations(ctx,marks,{r=7,show=true,color=gold}={}){
    for(const s of marks){
      const u=x(s);
      line(ctx,[[u,bottom],[u,bottom+13]],ink,3.5);
      dot(ctx,u,bottom,r,color,ink,2);
      if(show)plaque(ctx,s+"",u,bottom+40,{w:57,h:41,size:29,color});
    }
  }
  function axes(ctx,{units=true}={}){
    box(ctx,0,0,760,400,ink);
    for(let i=0;i<=length;i++)line(ctx,[[x(i),y(0)],[x(i),24]],"#a0d4c137",1);
    for(let j=1;y(j)>18;j++)line(ctx,[[x(0),y(j)],[x(length),y(j)]],"#a0d4c137",1);
    line(ctx,[[x(0),bottom],[x(length),bottom]],milk,3.5);
    if(units)plaque(ctx,"m",x(length)+39,bottom+40,{size:29,color:gold,w:38});
  }
  function correction(ctx,survey,station,width,t=1,{color=gold}={}){
    const piece=survey.strips.find(p=>p.a.x.number()<station&&p.b.x.number()>station);
    const a=point(piece.a),b=point(piece.b),pred=survey.at(station).number();
    const tip=[x(station),y(mix(pred,width,t))];
    group(ctx,{opacity:t},()=>{
      polygon(ctx,[a,tip,b],color+"bd",ink,3);
      line(ctx,[a,b],milk,3,[7,7]);
      line(ctx,[a,tip,b],color,4.3);
      line(ctx,[[x(station),y(pred)],tip],ink,4.2);
      dot(ctx,...tip,6,color,ink,2);
    });
  }
  return {x,y,point,vertices,stroke,strip,plumb,stations,axes,correction};
}
