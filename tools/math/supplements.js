// Independent practice complements the standards crosswalk. Keep the two
// origins explicit so no author-created reference is attributed to a state.
export const supplements={
  "9I":[
    ["Ein Stamm hat heute 16 mm Radius. Modell A addiert 4 mm pro Jahr, Modell B nimmt jährlich um ein Viertel des bisherigen Radius zu. Nach welchem vollen Jahr trennen sich die Modelle erstmals? Wie groß ist dann der Abstand?",
     "Die Folge startet bei n = 0. Beide liefern nach einem Jahr 20 mm. Für n = 2 ergeben 16 + 4n und 16 · (5/4)ⁿ die Radien 24 bzw. 25 mm. Ein Millimeter Unterschied genügt nur dann zur Unterscheidung, wenn die Messung genau genug ist.",["8A","9C"]],
    ["Schreibe 5 + 9 + … + 45 mit Σ, einmal mit erstem Index 0 und einmal mit 1. Berechne die Summe und begründe, warum die ungerade Anzahl den Paartrick nicht stört.",
     "Addiere 5 + 4k für k von 0 bis 10 oder 1 + 4k für k von 1 bis 11. Die Kopie von rechts nach links liefert zusammen mit der ersten Zeile elf Paare zu 50. Auch die beiden mittleren 25 ergeben 50. Eine Zeile ergibt 275.",["8B"]],
    ["Eine Folge startet mit 48 und halbiert sich bei jedem Schritt. Berechne die Summe der ersten fünf Glieder auf zwei Wegen. Wie würde sich die Rechnung bei einem konstanten Faktor 1 ändern?",
     "48 + 24 + 12 + 6 + 3 = 93. Die Verschiebung der Summe um einen Schritt ergibt (1 − 1/2)S = 48(1 − (1/2)⁵), also S = 93. Beim Faktor 1 sind es fünf gleiche Glieder zu 48. Dann erhält man 240 durch Abzählen, der Bruch ist nicht definiert.",["9C","9H"]]
  ]
};
