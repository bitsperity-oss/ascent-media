function check(n){
  if(!Number.isInteger(n)||n<1||n>100)throw RangeError("Eine bis hundert sichtbare Lagen erwartet.");
}
// From the leftmost tile of the new row through the corner down the
// outer column. Each tile has a unique address even after a camera move.
export function gnomon(n){
  check(n);
  return Array.from({length:2*n-1},(_,i)=>i<n?[i,n-1]:[n-1,2*n-2-i]);
}
export function staircase(n){
  check(n);
  return Array.from({length:n},(_,j)=>Array.from({length:j+1},(_,i)=>[i,j])).flat();
}
export function complement(n,[i,j]){
  return [n-i,n-1-j];
}
