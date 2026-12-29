import { bundle } from "../../shared/together/build.js";

// This cut leaves the climb to the score. Bring the whole performance
// to screening level without riding the gain in those quiet passages.
await bundle("dont-read", { programmeDB: 0.9 });
