import { beans,jars } from "./beans.js";

// Plain data and imported pictures stay out of the media packages. The
// transfer prompt, hint and answer come from exactly the same printed card.
export const scenes={"6A":beans};
export const later={"6A":jars};
export function challenge(topic){
  return {...later[topic.id](),...topic.paper.recall};
}
