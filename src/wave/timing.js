// Movement follows phrase onset, action follows the recording. Only the
// unvoiced flight and the pause at the switch have an absolute duration.
export const MIDNIGHT=21.6;
const after={
  stars:.85, turn:.63, cab:1.26, up:.77, city:1.11, plan:.57, wave:.71, first:.72, door:.55,
  steps:.89, anchor:.88, edit:.92, agree:.83, promise:1.44, hands:1.48, midnight:.3, report:1.02,
  elsewhere:.91, choice:1.23, back:2.56, three:2.47, again:2.66,
};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));

export function take(key, seconds, cue) {
  const rest=after[key];
  const span=key==="midnight"?MIDNIGHT:seconds+rest+.6;
  const on=(name,low,high)=>clamp(cue(name)/span,low,high);
  return {
    span,rest,
    bend:key==="turn"?on("bend",.27,.64):.43,
    map:key==="wave"?on("map",.34,.71):.5,
    select:key==="door"?on("select",.31,.79):.56,
    replies:key==="anchor"?on("replies",.21,.64):.38,
    crew:key==="hands"?on("crew",.38,.67):.53,
    travel:key==="choice"?on("sydney",.32,.68):.47,
  };
}
