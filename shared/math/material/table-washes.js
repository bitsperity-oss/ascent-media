// Transparent bands can cross. These strengths are calibrated together
// over each edition's paper, including the intersection of two highlights.
// Keep an outline or a shape as a second way to locate the active row.
export function tableWashes(p){
  return {
    ground:p.soft+"4d",
    column:ink=>ink+"0f",
    row:ink=>ink+"12",
    cell:(ink,active)=>ink+(active?"28":"0e")
  };
}
