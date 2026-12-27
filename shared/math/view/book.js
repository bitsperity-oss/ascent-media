import { label,box,line,group } from "./draw.js";

// Columns carry units or headings. The cell centres also serve as anchors
// for gestures and for paths between one period's end and the next start.
export function gridLayout(weights,count,{x=32,y=48,width=696,h=62}={}){
  const total=weights.reduce((a,b)=>a+b,0);
  if(!weights.length||weights.some(w=>!(w>0))||!(h>0&&width>0&&count>0))throw Error("Ungültige Tabelle");
  const edges=[x];
  for(const w of weights)edges.push(edges.at(-1)+w/total*width);
  const cell=(i,j)=>[(edges[j]+edges[j+1])*.5,y+(i+.5)*h];
  function pick(px,py){
    const row=Math.floor((py-y)/h),col=edges.findIndex(e=>e>px)-1;
    return row>=0&&row<count&&col>=0?[row,col]:null;
  }
  return {x,y,width,h,edges,cell,pick,count};
}

export function book(ctx,p,rows,{weights=rows[0].map(()=>1),active=()=>false,
  show=()=>1,color=()=>null,size=29,missing="?",...options}={}){
  if(rows.some(row=>row.length!==weights.length))throw Error("Unvollständige Buchzeile");
  const layout=gridLayout(weights,rows.length,options);
  const {x,y,width,h,edges,cell}=layout;
  for(const [i,row] of rows.entries()){
    box(ctx,x,y+i*h,width,h-2,i===0?p.ink:i%2?p.soft:p.grid,7);
    for(const [j,text] of row.entries()){
      const w=edges[j+1]-edges[j],hot=active(i,j),xy=cell(i,j);
      if(j)line(ctx,[[edges[j],y+i*h+6],[edges[j],y+(i+1)*h-8]],i?p.grid:p.paper+"70",2);
      if(hot)box(ctx,edges[j]+5,y+i*h+4,w-10,h-10,p.paper,6,p.mark);
      group(ctx,{opacity:show(i,j)},()=>label(ctx,text??missing,...xy,{
        color:color(i,j)??(hot?p.mark:i===0?p.paper:p.ink),size:i?size:.87*size,
        weight:i===0||hot?600:500,max:w-20}));
    }
  }
  return layout;
}
