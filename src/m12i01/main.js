import { sequence } from "../../shared/math/stage/sequence.js";
import { waterSkin } from "../../shared/math/scenes/water-skin.js";

const pond=waterSkin();
sequence([{paper:"night",paint:({ctx,p,m})=>pond(ctx,p,m),lines:[
  [0,"Am Schilf steht eine Libelle in der Luft. In Zeitlupe sehen wir noch eine zweite unter der Wasserhaut."],
  [8,"Folge der Spitze des langen Hinterleibs. Das Licht setzt ihr ein Gegenüber ins Wasser."],
  [16,"Zwischen beiden Spitzen liegt genau auf halbem Weg ein Punkt der stillen Oberfläche."],
  [24,"Die Libelle sinkt. Ihr Bild steigt. Beide legen dabei gleich viel Höhe zurück."],
  [33,"In welchem Augenblick werden die zwei Spitzen zu einem Punkt?"],
  [42,"Jetzt. An der Berührungsstelle zieht der erste Ring seine Kreise."],
  [49,"Wir denken uns das Wasser wieder vollkommen eben. Die Höhe der Spitze ist h, die ihres Bildes ist minus h."],
  [57,"Die beiden Punkte trennen jetzt zwei gleich lange Wege. Jeder davon steht senkrecht auf der Wasserfläche."],
  [64,"Am stillen See ist diese Richtung leicht zu sehen. Wie findest du sie an einem schrägen Hang?"]
]}],{cover:42.55});
