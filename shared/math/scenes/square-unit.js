import { convert } from "../core/units.js";
import { group,dot,line,label,box,arrow } from "../view/draw.js";
import { forestTable } from "../material/bark.js";
import { gardenFloor } from "./tied-bed.js";

// The same 10 by 10 tessellation appears as tiles or land parcels.
// Every step on the ladder must agree with the exact unit model.
export const areas=["mm²","cm²","dm²","m²","a","ha","km²"];
export function squareUnit(){
  const ink="#0d3a33",cream="#fff4cc",gold="#ffcd69";
  const garden=gardenFloor(19),desk=forestTable(),s=30,x=58,y=54;
  const point=(i,j)=>[x+i*s,y+j*s];
  function draw(ctx,{i=10,j=10,large="m²",side="1 m",show=0,handle=false}={}){
    const k=areas.indexOf(large),small=areas[k-1];
    if(k<1||!convert(1,large,small).equals(100))throw new Error("Flächeneinheiten müssen sich um Faktor 100 unterscheiden.");
    const land=k>3;
    (land?garden:desk)(ctx);
    box(ctx,x-8,y-8,316,316,ink,8,cream);
    for(let b=0;b<10;b++)for(let a=0;a<10;a++){
      const [u,v]=point(a,b);
      const lit=a<i&&b<j;
      const tones=land?["#84a13d","#c0b954","#94b650"]:["#e2a04b","#ffca70","#f6ba65"];
      box(ctx,u+.9,v+.9,s-1.8,s-1.8,lit?tones[(a+b*2)%3]:"#fff6da",land?0:3);
      if(land&&lit)for(let z=0;z<4;z++){
        const d=u+4+z*7;
        line(ctx,[[d,v+4],[d,v+26]],"#46592079",2.5);
      }
    }
    const [u,v]=point(i,j);
    line(ctx,[[x,y],[u,y],[u,v],[x,v],[x,y]],ink,3.2);
    if(handle)dot(ctx,u,v,13,"#af4015",cream,4.2);
    label(ctx,side,x+150,y-29,{size:31,color:cream,halo:ink,haloWidth:7});
    group(ctx,{x:x-33,y:y+150,angle:-Math.PI/2},()=>{
      label(ctx,side,0,0,{size:31,color:cream,halo:ink,haloWidth:7});
    });
    box(ctx,400,44,333,315,ink,13,cream);
    label(ctx,"1 "+large,566,103,{size:46,color:cream});
    label(ctx,"1 Kästchen = 1 "+small,566,175,{size:30,max:311,color:cream});
    const note=handle?i+" Spalten · "+j+" Reihen":"10 mal 10";
    label(ctx,note,566,246,{size:30,color:gold,max:305});
    if(show===0)label(ctx,"? "+small,566,310,{size:37,color:gold});
    group(ctx,{opacity:show},()=>label(ctx,"100 "+small,566,310,{size:39,color:gold}));
  }
  function ladder(ctx,first,last,k){
    if(first<=last||last<0||first>=areas.length)throw RangeError("Größere Einheit nach links");
    (first>3?garden:desk)(ctx);
    box(ctx,16,24,728,352,ink,15,cream);
    const n=first-last,d=590/n;
    for(let i=0;i<=n;i++){
      const X=85+i*d;
      const u=areas[first-i];
      box(ctx,X-53,135,106,108,cream,12);
      label(ctx,u,X,191,{size:39,color:ink,max:96});
      if(!i)continue;
      arrow(ctx,[X-d+58,175],[X-59,175],gold,4,13);
      arrow(ctx,[X-58,212],[X-d+59,212],"#a4f6df",4,13);
      label(ctx,"· 100",X-d/2,120,{size:28,color:gold});
      label(ctx,": 100",X-d/2,259,{size:28,color:"#a4f6df"});
    }
    group(ctx,{opacity:k},()=>{
      const total=convert(1,areas[first],areas[last]).toString().replace(/\B(?=(\d{3})+(?!\d))/g," ");
      label(ctx,"1 "+areas[first]+" = "+total+" "+areas[last],380,326,{size:34,color:gold});
    });
  }
  return {draw,point,ladder};
}
