import { mount } from "../../shared/math/stage/mount.js";
import { trayGame } from "../../shared/math/stage/tray.js";
import "../../shared/math/stage/tray.css";

const bench = mount({
  lead: "Verteile die fünfzehn Kiesel. Was verändert sich, was bleibt?",
  layout: "play"
});
trayGame(bench,[4,5,6]);
