import { label,box,group,dot } from "./draw.js";
import { gridLayout } from "./book.js";
import { chanceTree } from "./chance-tree.js";

// Headers at index -1, totals at index 2. A condition accents a row
// or a column, the numerator a cell within that same slice.
export function fourFields(ctx,p,table,{x=35,y=42,width=690,h=76,rows=["A","ohne A"],
  columns=["B","ohne B"],size=32,unit="",sum="Summe",row,column,numerator,
  reveal=()=>1,amount=(i,j)=>table.cells[i][j],opacity=1,weights=[1.28,1,1,1]}={}){
  const layout=gridLayout(weights,4,{x,y,width,h});
  const center=(i,j)=>layout.cell(i+1,j+1);
  const {edges}=layout;
  for(let i=-1;i<3;i++)for(let j=-1;j<3;j++){
    const [u,v]=center(i,j),w=edges[j+2]-edges[j+1];
    const head=i===-1||j===-1,margin=i===2||j===2;
    const on=row===i||column===j;
    const picked=numerator&&numerator[0]===i&&numerator[1]===j;
    const condition=row!==undefined||column!==undefined;
    const value=i<0?(j<0?unit:j===2?sum:columns[j]):j<0?(i===2?sum:rows[i]):amount(i,j);
    group(ctx,{opacity:opacity*(!head&&condition&&!on ? .32 : 1)},()=>{
      const ink=picked?p.mark:on?p.other:head?p.ink:margin?p.other:p.ink;
      const back=head?ink:picked?p.paper:on?p.other+"1f":margin?p.soft:p.paper;
      box(ctx,edges[j+1]+2,v-h/2+2,w-4,h-4,back,8,head?null:p.grid);
      if(picked||on&&margin){
        ctx.strokeStyle=ink;ctx.lineWidth=3.3;ctx.stroke();
      }
      group(ctx,{opacity:head?1:reveal(i,j)},()=>label(ctx,value??"?",u,v,{size:head?size*.83:size,max:w-13,
        color:head?p.paper:ink,weight:head||margin||picked?600:500}));
    });
  }
  return center;
}
export function binaryTree(ctx,p,table,{firstNames=["A","¬A"],secondNames=["B","¬B"],...options}={}){
  const tree=table.tree();
  chanceTree(ctx,p,tree,{letters:false,token(g,colors,point,node){
    const first=node.path.length===1;
    const k=node.path.at(-1),name=(first?firstNames:secondNames)[k];
    const color=k?colors.other:colors.mark;
    dot(g,...point,first?30:26,colors.paper,color,3);
    label(g,name,...point,{size:23,weight:600,color,max:first?49:43});
  },...options});
}
