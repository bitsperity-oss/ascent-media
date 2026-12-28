import { box,line,label } from "./draw.js";

// Written arithmetic uses place indices. Zero is always the units
// column, even when the working row is longer than either operand.
export function columnPaper(ctx,p,{x=717,top=46,pitch=68,cols=3,active=-1,rows,lines=[],height=315}){
  const at=k=>x-pitch*k;
  const left=at(cols-1)-pitch*.5,right=x+pitch*.45;
  for(let k=0;k<cols;k++){
    box(ctx,at(k)-pitch*.48,top,pitch*.96,height,active===k?p.glow:p.paper,6);
    if(k)line(ctx,[[at(k)+pitch*.5,top],[at(k)+pitch*.5,top+height]],p.grid,1.8);
  }
  for(const {values,y,sign,size=47,color=p.ink,cross=[],weight=550} of rows){
    if(sign)label(ctx,sign,left-pitch*.36,y,{size,color,weight});
    for(const [k,n] of values.entries())if(n!==null&&n!==undefined){
      const cx=at(k);
      label(ctx,n,cx,y,{size,color,max:pitch*.91,weight});
      if(cross[k])line(ctx,[[cx-size*.35,y+size*.36],[cx+size*.35,y-size*.38]],p.mark,3.8);
    }
  }
  for(const y of lines)line(ctx,[[left-pitch*.69,y],[right,y]],p.ink,3.3);
}

export function writtenPair(ctx,p,work,{active=-1,written=0,notes=[],cross=[]}={}){
  const digits=work.steps.map(({digit},i)=>i<written?digit:null);
  const row=xs=>xs.map((d,i)=>i===0||xs.slice(i).some(Boolean)?d:null);
  columnPaper(ctx,p,{active,cols:work.width,rows:[
    {values:notes,y:83,size:34,color:p.mark},
    {values:row(work.left),y:147,cross},
    {values:row(work.right),y:216,sign:work.op},
    {values:digits,y:308,color:p.mark,size:53}
  ],lines:[260]});
}
