import { mount } from "../../shared/math/stage/mount.js";
import { trayGame } from "../../shared/math/stage/tray.js";

const stage=mount({lead:"Wie viele Wege findest du, die fünfzehn Kiesel zu verteilen?",layout:"play"});
trayGame(stage,[4,5,6]);
