import { tableWashes } from "../material/table-washes.js";
import { entry } from "./matrix-product.js";
import { notation } from "./notation.js";
import { box,line,label,group } from "./draw.js";

// Source labels never move between row and column conventions.
export function transitionBoard(ctx,p,M,{visible=()=>1,source=-1,destination=-1,totals=false,
  names=["A","B"],width=180,x=438,y=196,row=89}={}){
  const X=j=>x+(j-.5)*width,Y=i=>y+(i-.5)*row;
  const labels=source>=0||destination>=0;
  label(ctx,"von",x,y-row-65,{size:24,color:p.ink});
  for(const j of [0,1]){
    const here=source===j,ink=here?p.mark:p.ink;
    label(ctx,names[j],X(j),y-row-28,{size:29,color:ink,weight:600});
    label(ctx,"nach "+names[j],x-width-30,Y(j),{size:25,color:destination===j?p.other:p.ink,align:"right"});
    if(totals)label(ctx,"Summe "+M[0][j].add(M[1][j]),X(j),y+row+47,{color:ink,size:25,max:width*.95});
  }
  const wash=tableWashes(p);
  box(ctx,x-width,y-row,2*width,2*row,wash.ground,15);
  if(source>=0)box(ctx,X(source)-width/2+2,y-row+3,width-4,2*row-6,wash.column(p.mark),13,p.mark);
  if(destination>=0)box(ctx,x-width+2,Y(destination)-row/2+2,2*width-4,row-4,wash.row(p.other),13,p.other);
  for(const [i,values] of M.entries())for(const [j,q] of values.entries()){
    const k=visible(i,j),hot=i===destination||j===source;
    if(!k)label(ctx,"?",X(j),Y(i),{size:33,color:p.ink});
    else group(ctx,{opacity:k,y:9*(1-k)},()=>notation(ctx,p,entry(q),X(j),Y(i),
      {ink:!labels||!hot?p.ink:i===destination?p.other:p.mark,size:43,width:width*.87,height:row*.82}));
  }
  line(ctx,[[x-width,y],[x+width,y]],p.grid,1.8);
  line(ctx,[[x,y-row],[x,y+row]],p.grid,1.8);
}
