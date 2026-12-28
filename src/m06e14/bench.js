import {brassDesk,text,key,times,twins,lot,ink,white,pine,gold,brick} from "../../shared/math/scenes/decimal-pairs.js";
import {sluiceGauge,sky,brass,dark} from "../../shared/math/scenes/sluice-gauge.js";
import {box,dot,group,line} from "../../shared/math/view/draw.js";
import {frac,notation} from "../../shared/math/view/notation.js";
import {decimalMarks} from "../../shared/math/models/ten-pairs.js";
import {decimalStaff} from "../../shared/math/models/decimal-staff.js";
import {sample,fine,selection,keep,factorsOfSample,falseThird,ruler} from "./parts.js";

const page=brassDesk();
const {staff,shore,mark,badge}=sluiceGauge();
function foot(ctx,s,t,color=pine,width=590){
  group(ctx,{opacity:t},()=>{
    box(ctx,380-width/2,300,width,51,ink,11);
    text(ctx,s,380,327,color,32,width-19);
  });
}
export function split({ctx,p,m,model}){
  page(ctx);
  notation(ctx,p,frac(sample.n,sample.d),134,180,{size:59,height:163,width:119,ink:gold});
  text(ctx,"=",208,181,white,37);
  line(ctx,[[245,181],[666,181]],white,3);
  const show=model.show;
  const chosen=show?["Z1","N4"]:model.values.pins??[];
  const gone=show&&m.t>=2.2;
  for(const s of factorsOfSample){
    const [x,y]=s.point,focus=chosen.includes(s.id);
    key(ctx,focus&&gone?1:s.value,x,y,{r:37,focus});
    if(s.id[1]!=="1")times(ctx,x-59.5,y);
  }
  if(show){
    foot(ctx,"oben und unten durch 3",1-m.range(2,2.52),gold);
    foot(ctx,"15/24 = "+sample.q,m.range(2.6,3.54));
  }
}
function zoomPlate(ctx,q,entered){
  const k=q.places-1;
  const slot=Number(decimalMarks(q.q,k).lower);
  const held=slot*10,one=held+10;
  box(ctx,283,45,437,307,dark,23,"#efc378");
  text(ctx,"Ein Zentimeter",501,89,white,35);
  box(ctx,325,146,352,78,"#ffdda0",4,"#fff5ce");
  const x=i=>341+32*i;
  for(let i=0;i<=10;i++)
    line(ctx,[[x(i),146],[x(i),i%10===0?222:i===5?204:185]],"#543313",3.9);
  for(const [j,n] of [held,one].entries())text(ctx,n+" mm",j?611:393,264,white,34,168);
  const u=x(Number(q.end.numerator)-held);
  line(ctx,[[u,130],[u,228]],dark,11);
  line(ctx,[[u,130],[u,228]],sky,4);
  dot(ctx,u,133,11,sky,dark,3);
  group(ctx,{opacity:entered},()=>text(ctx,q.end.numerator+" mm",493,315,sky,37,240));
}
export function precision({ctx,m,model}){
  shore(ctx,m);
  const x=171;
  staff(ctx,x,8);
  mark(ctx,x,sample.q);
  badge(ctx,String(sample.q),x-97,164,92,brass);
  zoomPlate(ctx,sample,model.show?m.range(1,2.3):0);
}
export function fives({ctx,m,model}){
  page(ctx);
  const t=model.show?m.range(3.2,4):0;
  text(ctx,"125 = 5 · 5 · 5",380,79,white,41);
  twins(ctx,fine.rows,{y:160,highlight:true,
    fill:i=>model.show?m.stagger(i,.75,.22,.72):0,totals:model.show?m.range(2.29,3.09):0});
  foot(ctx,model.show?"3/125 = 24/1000 = "+fine.end.text:"3/125 = ?",model.show?t:1);
}

export const cards=selection.map(({n,d},i)=>({
  id:String(n),name:"Kerbe "+n+" von "+d,point:[152+152*(i%4),132+134*Math.floor(i/4)],size:127
}));
export function samples({ctx,p,m,model}){
  page(ctx);
  const show=model.show,chosen=show?keep:model.values.pins??[];
  for(const [i,c] of cards.entries()){
    const [x,y]=c.point,t=show?m.stagger(i,.41,.42,.67):0;
    const picked=chosen.includes(c.id),color=picked?gold:white;
    const q=selection[i];
    box(ctx,x-59,y-61,118,121,picked?"#61401d":ink,11,color);
    if(picked)box(ctx,x-51,y-54,102,107,null,9,gold);
    if(t<.5)notation(ctx,p,frac(q.n,q.d),x,y,{size:41,ink:color,width:92,height:94});
    else{
      text(ctx,String(q.q),x,y-19,white,32,89);
      text(ctx,q.end?.text??"Rest",x,y+21,picked?gold:brick,31,86);
    }
  }
}
export function proof({values}){
  const q=falseThird(values.n);
  return q&&!q.finite?q:falseThird(6);
}
export function thirds({ctx,m,model}){
  page(ctx);
  const show=model.show;
  text(ctx,"18 = 2 · 3 · 3",380,81,white,40);
  if(!show){
    const xs=[3,6,9,12,15];
    xs.forEach((v,i)=>{
      const x=144+118*i;
      key(ctx,v,x,194,{r:37});
    });
    text(ctx,"Vielfache von 3",380,302,gold,34);
    return;
  }
  const q=proof(model),clean=m.range(.71,1.52);
  text(ctx,q.n+"/18",154,174,white,39);
  group(ctx,{opacity:clean},()=>text(ctx,"=  "+q.q,311,174,gold,39));
  group(ctx,{opacity:m.range(1.59,2.68)},()=>{
    const parts=q.parts;
    lot(ctx,parts,542,174,{r:29,focus:[parts.indexOf(3)]});
    text(ctx,"Nenner",542,245,white,29);
  });
  foot(ctx,"Nur 9/18 = 1/2 = 0,5 passt.",m.range(3.21,4.27));
}
export const layout=state=>{
  const trial=ruler(state.values.d);
  if((state.show??state.done)&&trial?.count!==3)return decimalStaff(28);
  return trial;
};
export function own({ctx,m,model}){
  shore(ctx,m,5);
  const scale=layout(model),show=model.show;
  const x=i=>86+588*i/(scale?.divisions??1);
  badge(ctx,scale?scale.divisions+" Abschnitte":"Dein Entwurf",380,71,363,white,58,37);
  box(ctx,57,159,646,93,"#6e391c",8,dark);
  box(ctx,57,153,646,93,"#ffdc92",8,dark);
  if(scale)for(let i=0;i<=scale.divisions;i++){
    const u=x(i),edge=!i||i===scale.divisions;
    line(ctx,[[u,155],[u,edge?239:207]],"#703512",edge?5:3.3);
  }
  if(!show){
    badge(ctx,"0",86,298,67);
    badge(ctx,"1",674,298,67);
    return;
  }
  for(const i of [1,2,3]){
    const q=scale.mark(i),u=x(q.n);
    group(ctx,{opacity:m.stagger(i-1,.87,.4,.5)},()=>{
      line(ctx,[[u,134],[u,256]],dark,11);
      line(ctx,[[u,134],[u,256]],sky,4);
      dot(ctx,u,158,10,sky,dark,3);
      badge(ctx,q.n+"/"+q.d,u,283,129,brass,43,30);
      badge(ctx,q.end.text,u,333,119,sky,43,30);
    });
  }
}
