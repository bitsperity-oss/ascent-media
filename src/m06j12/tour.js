import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"base":24,"top":8,"house":32},"mistake":{"base":12,"top":4,"house":16}},
  {"answer":{"base":52,"top":24},"mistake":{"base":26,"top":12}},
  {"answer":{"one":4,"faces":"b"},"mistake":{"one":8,"faces":"a"}},
  {"answer":{"hidden":8,"outside":68},"mistake":{"hidden":4,"outside":72}},
  {"answer":{"wood":32,"surface":64,"letter":"Das neue Obergeschoss enthält ebenfalls 8 cm³ Holz. Seine Oberfläche ist zweimal die Summe aus 8, 4 und 2 cm². Nach Abzug von zweimal 8 cm² bleiben am Haus 52 + 28 − 16 = 64 cm². Mit der Platte spare ich 4 cm² Anstrich."},"self":true}
]);
