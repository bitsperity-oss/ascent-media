import { beans,jars } from "./beans.js";
import { bread,walkAround } from "./bread.js";
import { pier,snail } from "./pier.js";
import { pour,journey } from "./pour.js";
import { lens,hike } from "./lens.js";
import { lake,lift } from "./lake.js";
import { sowing,faucets } from "./sowing.js";
import { leaf,imagePoint } from "./reflection.js";
import { cut,doubleArea } from "./cut.js";
import { timber,takeApart } from "./timber.js";
import { rain,running } from "./rain.js";
import { collector,missingRain } from "./collector.js";

// Plain data and imported pictures stay out of the media packages. The
// transfer prompt, hint and answer come from exactly the same printed card.
export const scenes={
  "6A":beans,
  "6B":bread,
  "6C":pier,
  "6D":pour,
  "6E":lens,
  "6F":lake,
  "6G":sowing,
  "6H":leaf,
  "6I":cut,
  "6J":timber,
  "6K":rain,
  "6L":collector
};
export const later={
  "6A":jars,
  "6B":walkAround,
  "6C":snail,
  "6D":journey,
  "6E":hike,
  "6F":lift,
  "6G":faucets,
  "6H":imagePoint,
  "6I":doubleArea,
  "6J":takeApart,
  "6K":running,
  "6L":missingRain
};
export function challenge(topic){
  return {...later[topic.id](),...topic.paper.recall};
}
