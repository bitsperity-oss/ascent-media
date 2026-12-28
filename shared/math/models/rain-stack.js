import { motion } from "../core/motion.js";
import { stackTiles } from "./stack.js";

// Reverse the litre demonstration. Metres in all three axes. The layer
// is only 3 mm high, so magnify just its thickness (and the stack spacing)
// while keeping the horizontal measures and vertical clearance intact.
export function rainStack(progress,exaggeration=1){
  if(!(Number.isFinite(progress)&&progress>=0&&progress<=1&&Number.isFinite(exaggeration)&&exaggeration>=1))
    throw new RangeError("Zeit und Höhenmaßstab prüfen");
  const side=.5,depth=.003;
  return stackTiles(motion(2*(1-progress)),{
    count:2,side,thickness:depth*exaggeration,step:1,first:0,second:1
  });
}
