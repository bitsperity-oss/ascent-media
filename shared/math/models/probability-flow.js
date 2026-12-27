// Stable source and destination intervals for a binary contingency table.
// No minimum ribbon width: even a rare outcome keeps its true measure.
export function massFlow(table){
  const u=[0,0],v=[0,0],links=[];
  for(const i of [0,1])for(const j of [0,1]){
    const count=table.cells[i][j];
    links.push({i,j,count,left:u[i],right:v[j]});
    u[i]+=count;v[j]+=count;
  }
  return {links,source:u,destination:v};
}
