import { beans,jars } from "./beans.js";
import { bread,walkAround } from "./bread.js";
import { pier,snail } from "./pier.js";
import { pour,journey } from "./pour.js";
import { lens,hike } from "./lens.js";
import { lake,lift } from "./lake.js";

// Plain data and imported pictures stay out of the media packages. The
// transfer prompt, hint and answer come from exactly the same printed card.
export const scenes={"6A":beans,
  "6B":bread,
  "6C":pier,
  "6D":pour,
  "6E":lens,
  "6F":lake};
export const later={"6A":jars,
  "6B":walkAround,
  "6C":snail,
  "6D":journey,
  "6E":hike,
  "6F":lift};
export function challenge(topic){
  return {...later[topic.id](),...topic.paper.recall};
}
