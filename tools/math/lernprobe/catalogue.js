import { beans,jars } from "./beans.js";
import { bread,walkAround } from "./bread.js";

// Plain data and imported pictures stay out of the media packages. The
// transfer prompt, hint and answer come from exactly the same printed card.
export const scenes={"6A":beans,
  "6B":bread};
export const later={"6A":jars,
  "6B":walkAround};
export function challenge(topic){
  return {...later[topic.id](),...topic.paper.recall};
}
