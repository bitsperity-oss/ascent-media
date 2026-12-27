import { pairs,sum,frequency } from "./outcomes.js";

const outcomes=pairs();
export const sumWeights=frequency(outcomes,sum);
export const sums=[...sumWeights.keys()];
// All ordered pairs carry the same mass here. The number of sums a player
// owns can differ even when the game is fair.
export function allocation(assigned){
  const count={A:0,B:0,open:0};
  for(const [key,n] of sumWeights){
    const who=assigned[key];
    count[who==="A"||who==="B"?who:"open"]+=n;
  }
  return {...count,fair:!count.open&&count.A===count.B};
}
