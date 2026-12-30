// The clock, stack and number of remaining tickets all use this release.
export const release=.336,seconds=4;
export function claimed(t){
  return Math.min(100,Math.floor(Math.max(0,(t-release)/seconds)*100+1e-7));
}
