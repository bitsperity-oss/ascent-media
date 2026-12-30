# Die 39 Minuten

**Eine Filmreihe von bitsperity für Ascent · 19 Kurzfilme auf Deutsch und Englisch**

Vom Küchenfenster aus kann Nora die Backstube sehen. Der Weg dorthin dauert vierzig Minuten.
Zwischen beiden liegt eine Schlucht. Nora zeichnet einen Steg und schickt die Skizze an ihre Nachbarn.
Dann geht das Licht aus.

Bis zum letzten Film wandert die Zeichnung durch viele Hände. Wer kann sie noch sehen? Wer hat sie
unterschrieben? Wer besitzt das Holz, wer weiß vom Hochwasser und wessen Zeit spart der fertige Steg?

## Ansehen

Für die lokale Vorführung mit Ascent im Inhaltsrepository einmal `npm ci` mit Node.js ab 22.16
ausführen. Dann `npm run series` starten und die angezeigte lokale Adresse öffnen. Die Reihe läuft
in der geschützten Ascent-Ansicht. Sie folgt der Sprache des Browsers. Mit `?language=de` oder
`?language=en` lässt sich die Sprache vorgeben. Für einen einzelnen Film genügt zum Beispiel
`npm run show works/wave`. Über `?film=wave&language=de` beginnt die Reihe bei Film 15.

Die 19 Filme laufen nach dem Start ohne Aufgabe, Abstimmung oder Eingabe weiter. Wer möchte, kann
anhalten, den gesprochenen Text nachlesen, einzelne Stellen nachhören und eine Quelle öffnen.
Die Einstellung für reduzierte Bewegung im Betriebssystem gilt auch für die Ascent-Filme. In
Film 13 wird der Lichtblitz dann zu einem langsameren Leuchten.

Die lokale Videofassung hat eine eigene Startseite in `Filme/index.html`. Die Datei
`Filme/START.txt` erklärt den Einstieg auf Deutsch und Englisch. Beim Kopieren den ganzen
Ordner zusammenlassen. Beim Start jedes Films wählt die Seite das passende Bildformat. Dreht
man das Gerät während des Films, läuft die Aufnahme ununterbrochen weiter. Im Hochformat
wählt Ascent die Kamera und setzt die Beschriftung für ein schmales Bild neu. Beide Aufnahmen
haben dieselbe Tonspur und dieselben zuschaltbaren Untertitel.
Im Ordner `Filme/Kino` liegt die Geschichte je Sprache in einer durchgehenden Fassung.
Über dem See vereinen sich 19 Lichter zum Stern. Jedes Kapitel kehrt zu ihm zurück.
An diesen Stellen verbinden sich die Ufergeräusche. Die Stimmen bleiben in ihrer
ursprünglichen Lautstärke. Mit einem Videoplayer, der Kapitel unterstützt, kann man
direkt zu jeder der 19 Geschichten springen. Die 39 Minuten im Titel sind Noras
gewonnene Wegzeit. Im Programm der jeweiligen Sprache steht die tatsächliche Spielzeit.

Für eine Vorführung unterwegs reichen zwei Dateien aus `Filme/Kino`. Kopiere
`Die-39-Minuten.mp4` und `Die-39-Minuten.html` in denselben Ordner. Öffne dort die
HTML-Datei. Sie enthält ein Programmblatt mit Kapiteln, Untertiteln, Quellen und Abspann.
Der Film läuft bis zum Ende durch. Die englischen Dateien heißen `The-39-Minutes.mp4`
und `The-39-Minutes.html`. Für eine gemeinsame Vorführung liegen `Programm-DE.pdf` und
`Programme-EN.pdf` bereit. Auf einem Blatt stehen alle 19 Fragen und die Anfangszeiten
in der jeweiligen Kinofassung.

In Film 13 sind helle Blitze zu sehen. Die HTML-Fassung des Begleitbuchs führt direkt an die besprochenen
Stellen. In der Filmübersicht und im Begleitbuch findest du bei Film 18 den Link „Den Falken
selbst steuern“. Er öffnet das Ascent-Spiel „Such dir einen aus“ auch ohne Netz.
Im Bilderwörterbuch führen 24 Begriffe zurück
zu den entsprechenden Kapiteln.
Für den Druck gibt es je Sprache ein eigenes Buch mit 29 Seiten. Die Produktionsunterlagen im
Abspann enthalten ein Tonprotokoll und vier Bilder zu jeder Sprechpassage. Der Ordner `Filme` wird lokal aus den
Werken [hergestellt und geprüft](../tools/PRINTS.md). Im Git-Repository liegen die Ascent-Werke
mit allen für die Wiedergabe erforderlichen Medien.

## Deine Stimme

| Film | Was sichtbar wird |
| --- | --- |
| [01 · Ein Schalter](../src/switch) | Aus mehreren Fenstern verschwindet dasselbe Licht. Wie unabhängig sind zwei Kopien, wenn beide dieselbe Leitung brauchen? |
| [02 · Zieh eine Nummer](../src/number) | Bis zu 78 Stellen, erzählt mit Sandkörnern. Auf zwei Visitenkarten stimmen Name und Porträt überein. Nur eine trägt die bekannte öffentliche Kennung. |
| [03 · Sag etwas](../src/say) | Zwei Bildschirmfotos zeigen einen Punkt und ein Fragezeichen. Ida prüft die Originalnachricht. Für die Wahrheit über den Steg braucht sie zusätzlich den Blick ans Ufer. |
| [04 · Er war nie weg](../src/moonstone) | Nora erlaubt ihrer Schreib-App, kurze Beiträge unterschreiben zu lassen. Was passiert beim zweiten Text, wenn sie nach dem Gruß den Zugang entzieht? |
| [05 · Bring sie zum Schweigen](../src/silence) | Ida will mitsingen. Den Text der zweiten Strophe findet sie über die vorher gespeicherte Adresse einer weiteren Verteilstelle. |
| [06 · In Sand geschrieben](../src/sand) | Nora bekommt ihren Beitrag von Beacon zurück. Das Foto fehlt. Jonas hat die Datei gesichert. Nora macht die Probe ohne Netz. |

## Dein Geld

| Film | Was sichtbar wird |
| --- | --- |
| [07 · Nichts kam dazu](../src/trade) | Du brauchst neue Schuhe und hast Brot. Der Schuster ist satt und will eine Geige. Eine Muschel wandert von Hand zu Hand. |
| [08 · Halt das mal](../src/hold) | Mit 15,20 € kann Ida drei Briefe weniger verschicken. In der Backstube bekommt sie für 40 € ein Brot mehr. Auf das historische Porto folgt ein Rechenbeispiel zur Produktivität. |
| [09 · Der Stein am Meeresgrund](../src/seabed) | Eine Erzählung aus Yap führt zur Frage, wer über einen Wert verfügen kann. 10.000 Sats teilen sich in 3.000 für den Laden, 6.800 Wechselgeld und 200 Gebühr. |
| [10 · Nimm es zurück](../src/rewrite) | Eine Zahlung verliert ihre Bestätigung und gewinnt sie zurück. Zwei Äste zeigen, wie unabhängig prüfende Teilnehmer vorübergehend unterschiedliche gültige Ketten sehen können. |
| [11 · Der letzte Tropfen](../src/drop) | Der Wasserfall wird schmaler und der See steigt weiter. In der Backstube zählt, in welcher Einheit Tomás seine Kosten und den Brotpreis festlegt. |
| [12 · Wie Geld zerbricht](../src/breaks) | Der Brotpreis fällt von zehn auf acht Euro. Einmal bleibt der Umsatz gleich, einmal fehlt die halbe Kreditrate. Wer garantiert, dass ein Geld knapp bleibt? |
| [13 · Der Blitz läuft zurück](../src/flash) | Ida bindet sieben Punkte, Tomás bekommt fünf. Wo bleiben die anderen beiden? Warum läuft das Geheimnis in die Gegenrichtung? |
| [14 · Welche war ihre?](../src/hers) | Zwölf gleichwertige Cashu-Scheine, zwölf echte Stempel. Aus welchem Umschlag kam welcher Schein? |

## Was wir gemeinsam bauen

| Film | Was sichtbar wird |
| --- | --- |
| [15 · Eine Nacht für die Sterne](../src/wave) | Wie verabredet man sich mit einer Stadt? Auf Wave markiert das Theater Orion zwei Wörter im Vorschlag der Nachbarn. Um Mitternacht zeigt sich an der Treppe, was der Einwand bewirkt hat. |
| [16 · Wer hat das geplant?](../src/pencil) | Eine Werkstatt spart zwei Bretter pro 1.000 Stifte. Eine Nachbarin macht über Wave die fehlende Rechnung des Dorfs sichtbar. |
| [17 · Gib ihr Gewicht](../src/gravity) | Wie viel Platz wäre beim letzten Hochwasser unter dem Steg geblieben? Mira findet Noras Idee auf Horizon und liefert ein Modell. Die zweite Zeichnung zeigt den Abstand. |
| [18 · Greif hinein](../src/dont-read) | Wie würdest du als Falke durch den Schwarm fliegen? Das Papier wird zum Berg. Hinter jedem Licht lässt sich auf Ascent ein anderes Werk entdecken. |
| [19 · Am Morgen](../src/morning) | Fünf Stunden arbeiten, Geld zurücklegen und später noch einmal 75 Minuten arbeiten. Zwei Uhren zeigen, wann Bitcoin Ida Zeit schenken kann. Nora gewinnt 39 Minuten pro Weg. |

## Vom Regiebuch zu den Filmen

Die 39 Minuten sind der Unterschied zwischen zwei Wegen zur Bäckerei. Erst am Schluss sieht
man, was aus dieser Zeit geworden ist. Nora kann sie für Arbeit, für jemanden, der sie braucht,
oder für einen Spaziergang verwenden. Sie muss niemandem erklären, warum sie heute langsam geht.

### Was die fünf Anwendungen ermöglichen

- [**Moonstone**](https://github.com/Bitsperitybtc/umbrel-community-app-store/blob/master/bitsperity-moonstone/umbrel-app.yml) · Nora behält ihren geheimen Schlüssel zu Hause. Sie erlaubt einer Schreib-App, kurze Beiträge unterschreiben zu lassen. Wer diese Erlaubnis nach dem Gruß zurücknimmt, verhindert die nächste Unterschrift. Der erste Gruß bleibt gültig.
- [**Beacon**](https://github.com/Bitsperitybtc/umbrel-community-app-store/blob/master/bitsperity-beacon/umbrel-app.yml) · Nora bringt die Kopie eines Beitrags von ihrem Telefon auf einen eigenen Rechner. Erst als Jonas das Foto selbst beisteuert, kann sie beides sichern und später offline öffnen.
- [**Wave**](https://github.com/Bitsperitybtc/umbrel-community-app-store/blob/master/bitsperity-wave/umbrel-app.yml) · In Manhattan wollen Nachbarn für eine Stunde die Sterne sehen. Wenn alle Außenlichter ausgehen, liegt auch die Theatertreppe im Dunkeln. Auf der Karte kann eine Gruppe in London nachlesen, wie sich der Vorschlag durch diese Frage geändert hat, wer welche Aufgabe übernommen hat und was das Theater am Morgen berichtet. Zurück im Tal stellt eine Nachbarin im nächsten Film eine Frage zur Rechnung der Werkstatt. Die Werkstatt sagt einen Filtertest zu. Das Ergebnis steht noch aus.
- [**Horizon**](https://github.com/Bitsperitybtc/umbrel-community-app-store/blob/master/bitsperity-horizon/umbrel-app.yml) · Auf Noras Skizze scheint immer die Sonne. Beim letzten Hochwasser wäre der Fluss viel näher am Steg gewesen. Auf Horizon findet die Ingenieurin Mira die Idee und bietet ein digitales Modell an. Erst der zweite Entwurf zeigt den ungefähren Abstand. Die beiden können diese Fassung prüfen. Für den Bau braucht es eigene Messungen und Berechnungen vor Ort.
- [**Ascent**](https://github.com/Bitsperitybtc/umbrel-community-app-store/blob/master/bitsperity-ascent/umbrel-app.yml) · Ein Schwarm weicht einem Falken aus. Du willst wissen, wie die Vögel auf dich reagieren. Die Buchseite wird zum Berg. Hinter einem Licht liegt das [Spiel mit den Staren](../works/starlings). Dort steuerst du den Falken. Das Spiel kannst du über einen Link weitergeben.

Die Oberflächen der Anwendungen sind für die Geschichte gezeichnet. Die Filme erteilen
keine echten Berechtigungen, vergeben keine Aufträge und lösen keine Zahlungen aus.

### Eine Nacht in Manhattan

Das Theater Orion, die Nacht und die Beiträge auf der Karte sind erfunden. Die Gruppe spricht für sich.
Jedes Haus entscheidet selbst, welche Beleuchtung es ausschaltet. Das Foto im Bericht zeigt genau
einen Augenblick. Wie lange der Schriftzug dunkel blieb, erfahren wir vom Theater.

Der Himmel über der Stadt wird durch [Streulicht](https://www.nps.gov/subjects/nightskies/lightpollution.htm)
heller. Wie viele Sterne tatsächlich sichtbar wären, hängt unter anderem von Wetter, anderen Lichtquellen
und der Anpassung der Augen an die Dunkelheit ab. Für den Blick vom Dach berechnet der Film aus dem
[Bright Star Catalogue](https://cdsarc.cds.unistra.fr/viz-bin/cat/V/50) einen Winterhimmel über New York.
Die drei Sterne im [Gürtel des Orion](https://science.nasa.gov/asset/hubble/orion-constellation/) heißen
Alnitak, Alnilam und Mintaka.

### Wann wird aus Bitcoin Geld?

Noras kleiner Laib Brot kostet zweimal 3.000 Sats. Wie kann es sein, dass Tomás beim ersten
Mal noch in Euro rechnet? Vorne auf dem [Preisschild](../src/drop/price.js) stehen drei
Euro. Im Film rechnen wir zur Veranschaulichung mit 1.000 Sats je Euro. Auf der Rückseite
kalkuliert Tomás später direkt in Sats. 500 für Mehl, 1.700 für Arbeit und 800 für den
Rest ergeben wieder 3.000 Sats. Diesmal braucht er keinen Eurokurs. Damit hat sich die
Recheneinheit geändert. Das Blatt „Preisschild“ in den [Rechenwegen](Rechenwege.xlsx)
lässt dich beide Berechnungen selbst verändern.

Film 11 zeigt **Wertspeicher → Tauschmittel → Recheneinheit** als möglichen
[Verlauf der Monetarisierung](https://vijayboyapati.medium.com/the-bullish-case-for-bitcoin-part-3-of-4-2e2c002593f1).
Diese Funktionen können gleichzeitig auftreten. Der Wasserfall zeigt die zulässige Neuausgabe
je Block. Die Gebühren kommen aus bereits vorhandenen Beträgen. Der See wächst nach der
Halbierung des Zuflusses langsamer. Ein Bitcoin lässt sich weiter in 100 Millionen Sats teilen.
Die [Regel für die Neuausgabe](https://github.com/bitcoin/bitcoin/blob/v29.0/src/validation.cpp#L1940-L1953)
und die [Prüfung der Blockvergütung](https://github.com/bitcoin/bitcoin/blob/v29.0/src/validation.cpp#L2724-L2729)
lassen sich im Quelltext von Bitcoin Core nachvollziehen.

### Zweimal fällt der Preis. Was passiert mit der Rate?

Wir kehren zum großen Laib aus Film 8 zurück. Im [Modell der Backstube](../src/breaks/figures.js)
legt Ida jedes Mal 40 € auf die Theke.
An beiden möglichen Folgetagen erhält sie dafür fünf Brote. Hinter der Theke macht es
einen Unterschied, wie der Preis von acht Euro zustande kommt.

| Verkaufstag | Verkauf | Umsatz | Vor der Rate | Nach der Rate |
| --- | ---: | ---: | ---: | ---: |
| Gestern | 100 Brote zu 10 € | 1.000 € | 250 € | 150 € übrig |
| Heute mit besserem Ofen | 125 Brote zu 8 € | 1.000 € | offen | offen |
| Heute bei schwacher Nachfrage | 100 Brote zu 8 € | 800 € | 50 € | 50 € fehlen |

Der bessere Ofen ermöglicht mehr Brote in derselben Arbeitszeit. Tomás erzielt denselben
Umsatz wie gestern. Er verbraucht mehr Mehl. Wie viel ihm am Ende bleibt, ist offen.
Im Kassenbuch vergleichen wir nur die beiden Tage mit dem alten Ofen. Jeweils 750 €
sind fest verplant und 100 € werden bei der Bank fällig. Bei schwacher Nachfrage kann
Tomás ohne Rücklage oder Aufschub nur die halbe Rate zahlen. Er storniert einen Auftrag.
Das schmälert Noras Einkommen. Wenn viele zugleich ihre Ausgaben kürzen, können Preise
und Einkommen weiter fallen und die festen Raten noch schwerer zu tragen sein. So kann
sich Schuldendeflation verstärken. Entscheidend für die Rate
sind die Einnahmen in der Währung des Vertrags. Die [historische Untersuchung der BIZ](https://www.bis.org/publications/costs-deflations-historical-perspective)
unterscheidet zwischen sinkenden Güterpreisen und fallenden Vermögenspreisen. Für die Kombination
aus hoher Verschuldung und sinkenden Immobilienpreisen findet sie deutlichere Hinweise auf
wirtschaftliche Schäden als bei fallenden Güterpreisen. Die Backstube zeigt, unter welchen
Bedingungen Tomás die Rate verfehlt. Wie häufig daraus eine Krise wird, ist eine andere Frage.

Wer über Kredite neues Geld erhält, kann früh kaufen. In Film 12 vertauschen wir die Reihenfolge
der Zahlungen. Jetzt erwirbt die andere Werkstatt die Maschine zum alten Preis. Bei schnellem
Nachschub können beide zum Zug kommen. Später gibt es günstige Finanzierung für zwei Vorhaben,
aber nur einen geeigneten Balken. Das Dorf kann sich jetzt beide Raten leisten. Wenn es
den Schuppen verschiebt, wird der Balken für den Steg frei. Das Sägewerk braucht Zeit,
um für beide zu liefern.
[Cantillon über den Weg des Geldes](https://www.econlib.org/library/NPDBooks/Cantillon/cntNT.html?chapter_num=25)
und [Mises über Investitionsentscheidungen](https://mises.org/online-book/mises-reader/chapter-12-business-cycle)
liefern die Theorie. Die Werkstätten sind ein Modell.

Der Euro ist [Fiatgeld](https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.de.html).
Mit dem Zehn-Euro-Schein gibt die Zentralbank kein Versprechen, eine bestimmte Menge Gold
auszuhändigen. Wie kommt neues Geld auf ein Konto?

Bei der Kreditvergabe können Geschäftsbanken eine neue Einlage schaffen. Bei der Tilgung
aus einer solchen Einlage sinkt die Geldmenge wieder. Ein Kreditausfall mindert dagegen den
Wert der Forderung. Siehe die [Erklärung der Bank of England](https://www.bankofengland.co.uk/explainers/how-is-money-created).
Eine Geschäftsbank kann sich beim Eurosystem gegen Sicherheiten Zentralbankgeld leihen. Das
kann Zeit verschaffen. Die [Deutsche Bundesbank erklärt die Refinanzierung](https://www.bundesbank.de/dynamic/action/de/service/schule-und-bildung/unterrichtsmaterialien/faq-zum-thema-geldschoepfung/614428/haeufig-gestellte-fragen-zum-thema-geldschoepfung).
Über die Ziele der Geldpolitik kann es Streit
geben. Im Zweiten Weltkrieg stützte die US-Notenbank die Kurse staatlicher Anleihen.
Das Finanzministerium wollte günstige Finanzierung bewahren, die Notenbank wollte später
auf Inflation reagieren. Die Geschichte des [Treasury–Fed Accord von 1951](https://www.federalreservehistory.org/essays/treasury-fed-accord)
dokumentiert die gegensätzlichen Interessen der Beteiligten.

### Was würde die Knappheit aufheben?

Drei Gedankenexperimente trennen die knappe Sache vom Versprechen darauf.

1. Jede Werkstatt könnte echtes Gold für ein paar Cent in beliebiger Menge herstellen. Wenn die Menge schneller als die Nachfrage wächst, verliert Gold seinen Knappheitsvorteil.
2. Zehn Gramm Gold liegen im Tresor. Ein Staat gibt zwanzig Scheine mit Anspruch auf je ein Gramm aus. Bei gleichzeitiger Einlösung scheitert der elfte Anspruch. Das Gold selbst bleibt knapp.
3. Ein Fehler, der eine Ausgabe über 21 Millionen Bitcoin zuließe, würde die gemeinsame Grenze nur brechen, wenn die Überschreitung dauerhaft akzeptiert würde. Im Film fordert ein Miner einen Sat zu viel. Idas vollständig prüfender Rechner lehnt den Block nach den bestehenden Regeln ab.

Einen historischen Vergleich liefert [Federal Reserve History zu Bretton Woods](https://www.federalreservehistory.org/essays/great-inflation).
Ausländische Zentralbanken konnten US-Dollar zu einem festen Kurs gegen Gold eintauschen.
Schließlich überstiegen die Dollarreserven im Ausland den Wert des US-Goldbestands zu
diesem Kurs. Im August 1971 setzten die USA die Einlösung aus. Die zwanzig einzelnen
Besucher am Schalter gehören zu unserem Modell.

### Was spart Ida tatsächlich?

Ida legt pro Arbeitsstunde 20 € für den Hobel zurück. Beim alten Preis von 100 €
hat sie das Geld nach fünf Stunden beisammen.
Steigt der Preis auf 125 €, kostet er bei gleichem Lohn 6 Stunden und 15 Minuten. Kann sie
nach einer Lohnerhöhung 25 € je Stunde zurücklegen, ist sie wieder bei fünf Stunden.
Das frühere Ersparte von 100 € reicht immer noch nicht.

Für den Vergleich beider Sparwege gilt wieder der gleiche Betrag von 20 € pro Stunde.
Die unverzinsten 100 € lassen 25 € offen. Dafür arbeitet Ida weitere 75 Minuten. Im
Bitcoin-Beispiel sind ihre Ersparnisse nach Kosten 150 € wert. Ida kann den Hobel gleich
bezahlen. Die übrigen 25 € sind eine Rücklage. Die [Rechnung](../src/morning/measure.js)
zählt sie getrennt von den 75 Minuten, die sie jetzt frei hat. Das Beispiel setzt eine
gestiegene Nachfrage und einen Kaufkraftgewinn voraus.

**Eine unabhängige Beobachtung in US-Dollar.** Auf Bitstamp kostete ein Bitcoin am
31. Dezember 2015 zum Tagesschluss 430,89 US-Dollar und zehn Jahre später 87.496 US-Dollar.
Der US-Verbraucherpreisindex CPI-U, alle Güter, ohne Saisonbereinigung, betrug im
[Dezember 2015](https://www.bls.gov/news.release/archives/cpi_01202016.htm) 236,525 und im
[Dezember 2025](https://www.bls.gov/news.release/archives/cpi_01132026.htm) 324,054.
Für dieselbe Menge Bitcoin ergab das bezogen auf diesen Korb das 148,21-Fache der Kaufkraft
vor Kosten und Steuern. Rechnung 87.496 ÷ 430,89 × 236,525 ÷ 324,054. Die beiden Stichtage
beschreiben dieses Jahrzehnt. Der [Zahlentest](../tools/test-examples.js) rechnet den
Kursfaktor aus den [3.653 Tagesrenditen](Tagesbewegungen.csv) nach.

Die [deutsche Preisreihe](https://genesis.destatis.de/datenbank/online/statistic/61111/table/61111-0001)
aus Film 8 misst einen anderen Markt und Zeitraum. Von 2002 bis 2025 stieg der Index im
Jahresdurchschnitt von 78,1 auf 121,9. Unverzinste 100 € kauften zuletzt so viel wie 64,07 €
zu Beginn. Die Daten zum Briefporto bezeichnen einen einzelnen Preis. Das Begleitbuch trennt
diese Beobachtungen von den erfundenen Beträgen für Brot, Holz und Hobel.

Die [Rechenwege](Rechenwege.xlsx) lassen sich verändern. Wie viel fehlt Tomás, wenn er
50 € Reserve hat? Wie viele Minuten braucht Ida, wenn der Stundenlohn auf 25 € gestiegen
ist? Die Blätter „Kreditrate“ und „Lebenszeit“ rechnen diese Fragen getrennt nach. Im Blatt
„Jahrzehnt“ lässt sich die Kaufkraftbeobachtung mit den Tagesdaten vergleichen.

Zeit kann auch anderen zugutekommen. Wer Rücklagen hat, kann an einem längeren Vorhaben
arbeiten. Für das Tal zählen neben den 39 Minuten pro Überquerung auch die Stunden für
Planung, Bau und Pflege. In Film 16 hat die Rechnung der Werkstatt ebenfalls eine Grenze.
Das Sägewerk spart zwei Bretter zu je 18 € und braucht 24 € zusätzliche Arbeit. Die Ersparnis
gegenüber dem bisherigen Zuschnitt beträgt 12 €. Die Reinigung des Flusses bezahlt das Dorf.

### Wen kann eine Cashu-Mint erkennen?

Der Film zeigt zwölf gleichwertige Scheine. Beim blinden Ausstellen sieht die Mint den später
vorgelegten Schein noch nicht in seiner endgültigen Form. Aus dem Ausstellungsprotokoll allein
kann sie deshalb kein persönliches Guthaben „Ida“ auswählen und abbuchen. Wer den Schein
weitergibt, überträgt damit auch das Risiko der Deckung. Verschwindet die gesamte Deckung,
sind alle betroffen, die noch Scheine dieser Mint halten.

Tomás steht beim Einlösen aber mit einer konkreten Anfrage vor der Mint. Sie kann eine einzelne
Anfrage verweigern oder eine Gegenleistung schuldig bleiben. Ein Login, Zeitpunkt oder seltener
Betrag kann zusätzliche Hinweise geben. Die Privatsphäre beim Ausstellen und die Verlässlichkeit
beim Einlösen sind getrennte Eigenschaften. Die Gleichung „alle oder niemand“ wäre deshalb als
allgemeine Garantie zu weit gefasst.

Die Vorführung nutzt das [klassische Cashu-Verfahren](https://github.com/cashubtc/nuts/blob/main/legacy/00.md)
und einen [Tausch gegen neue Scheine](https://github.com/cashubtc/nuts/blob/main/legacy/03.md).
Die [aktuelle Spezifikation](https://github.com/cashubtc/nuts/blob/main/00.md) und die
[optionale Anmeldung](https://github.com/cashubtc/nuts/blob/main/21.md) sind gesondert verlinkt.

### Wie die Filme geprüft werden

Die Sprecherin ist eine [synthetische, fiktive Stimme](../ASSETS.md). Für deutsche und englische
Sätze gibt es eigene Aufnahmen und Zeitmarken. Das Verhältnis von Stimme und Musik lässt sich
in der fertigen Ausgabe nachmessen. Die Prüfung hört jede Sprachaufnahme, die stereofone
Ascent-Wiedergabe und die komprimierte Videodatei getrennt ab. Kurze Zeitfenster machen auch
einen Einbruch mitten in einem Satz sichtbar. Pausen, Atem und die Betonung einzelner Wörter
dürfen hörbar bleiben.

Für jede Passage suchen wir im fertigen Film dieselbe Aufnahme und messen die Stimme
in Fenstern von einer halben und anderthalb Sekunden. Die Lautheit in LUFS bezieht sich auf
den ganzen Film mit Musik, Geräuschen und Pausen. Die Messung endet am digitalen Ausgang.
Die Lautstärkeregelung eines Fernsehers oder Kopfhörers kann den Ton danach verändern.
In der lokalen Ausgabe enthält `Filme/Tonprotokoll.pdf` die Ergebnisse pro Film.
In `Filme/Daten/Tonspuren.csv` stehen die Einsätze und Werte jeder einzelnen Passage.

Als Gegenprobe senken wir in einer Kopie die Stimme drei Sekunden lang um 6 dB ab.
Ein anderes Geräusch füllt die fehlende Energie in jeder Viertelsekunde auf.
Ein Pegelmesser für den gesamten Ton übersieht die Änderung. Der Vergleich mit
der Einzelaufnahme findet sie. Der [Test](../tools/test-mix.py) erfasst auch
eine Absenkung um 1,5 dB und lässt natürliche Pausen stehen.

Auch zwischen den Sätzen kann der Ton abreißen. Für den [Stereovergleich](../tools/stereo.py)
lesen wir den linken und den rechten Kanal der fertigen Filme einzeln aus. Alle 50 Millisekunden
vergleichen wir eine Viertelsekunde mit der Mischung vor der Kompression. Das erfasst auch
die Musik und die Übergänge am See. In `Filme/Daten/Stereo.csv` stehen die größten Abweichungen
und die Zeitpunkte, an denen man nachhören kann.

[Die technischen Prüfungen](../tools/PRINTS.md) erfassen unter anderem Untertitel, Lautheit,
Bildausschnitte und Zeitverlauf. Ob Einsteiger die Begriffe am nächsten Tag mit eigenen Worten
erklären und welche Einstellung erfahrene Zuschauer überrascht, muss eine Vorführung mit
Menschen zeigen. Eine Lernwirkung oder eine körperliche Reaktion wurde hier nicht gemessen.
