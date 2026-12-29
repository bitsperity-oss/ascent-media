import {group} from "./draw.js";

// Use complementary weights (1-t and t) to set different inscriptions
// on the same baseline. The new letters wait for the old ones to clear.
export function labelFade(ctx,weight,draw){
  if(weight<=.5)return;
  group(ctx,{opacity:2*weight-1},draw);
}
