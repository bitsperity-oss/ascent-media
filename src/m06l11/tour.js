import {variationsTour} from "../../tools/math/variations-tour.js";

const trial=(value,extra)=>({value,extra});
const sheets=[
  [trial(6,12),trial(9,"1/4"),trial(8,4),trial(10,2),trial(0,"exact")],
  [trial(6,"0,2"),trial("4½",3),trial(5,"15/2"),trial("4,5",3),trial("1 1/2","short")],
  [trial("6.5","3½"),trial(4,10),trial("7,5","1/4"),trial("−1/2","excess"),trial(8,2)]
];
export default context=>variationsTour(context,{
  sheets,key:"value",wrong:trial(3,6),correction:sheets[0][0],edit:"9",
  other:7,second:sheets[1][2],expected:{0:/3000 ml/,2:/Beide Fotos/,4:/ausgeglichen/,8:/0 l schließt/,9:/stehen/,13:/−0,5 l/}
});
