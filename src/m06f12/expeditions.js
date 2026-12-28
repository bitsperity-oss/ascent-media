// All heights and movements in centimetres, read relative to the same
// fixed horizontal mark on a given sheet. A stop at zero counts.
export const expeditions=[
  {name:"Kristallhöhle",items:[
    ["arrival","Das blaue Band",[-150,75]],
    ["departure","Die zweite Nische",[125,-125]],
    ["difference","Der schmale Spalt",[150,-75]],
    ["fraction","Die erste Aufnahme",[-150,250],[1,4]],
    ["return","Zurück zum Quarz",[50,-150,50]]
  ]},
  {name:"Im Tannenwald",
    intent:"Eine Lampe hängt zwischen den Tannen. Die helle Kerbe am Stamm ist deine Null. Wann passt die Länge des Weges auch zur Änderung der Höhe?",
    items:[
      ["return","Ein Lichtsignal",[-75,125,-50]],
      ["fraction","Der nächste Zweig",[180,-120],[3,5]],
      ["departure","An der Rinde",[-90,75]],
      ["arrival","Das kleine Nest",[110,-10]],
      ["difference","Über die Kerbe hinweg",[-60,115]]
    ]},
  {name:"Am See",
    intent:"Über dem Wasser fährt eine Lampe an einem Mast auf und ab. Am Mast liegt die Nullmarke drei Meter über dem Wasser. Wie hoch über dem Wasser ist die Lampe beim letzten Foto?",
    items:[
      ["difference","Vorm Ablegen",[-70,-190]],
      ["arrival","Das Signal vom Steg",[-160,0]],
      ["return","Wind über dem Ufer",[40,190,-160]],
      ["departure","Über dem Ring",[45,170]],
      ["fraction","Ein Zeichen im Nebel",[175,-225],[3,4]]
    ]}
];
