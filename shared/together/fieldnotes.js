// One idea to follow from each film. Sources are shared by both languages.
export const fieldnotes = {
  switch: {
    de: {
      question: "Was, wenn alle Lampen dieselbe Leitung haben?",
      simple: "In jedem Haus brennt ein eigenes Licht. Hängen alle Häuser an einer Leitung, kann ein einziger Fehler das ganze Tal verdunkeln.",
      detail: "Facebooks Adressauskunft, das DNS, lief beim Ausfall 2021 noch. Als ihre Rechner den Kontakt zu den Rechenzentren verloren, meldeten sie automatisch die Wege zu sich ab. So war auch die Auskunft selbst unerreichbar.",
      tryIt: "Zwei Freunde bewahren deine Fotos auf. Was ändert sich, wenn beide denselben Speicherdienst nutzen?",
    },
    en: {
      question: "What if every lamp shares one wire?",
      simple: "Every house has its own light. If the houses all draw power from one line, a single fault can darken the valley.",
      detail: "During the 2021 outage, Facebook’s address directory was still running. When its servers lost contact with the data centres, they automatically withdrew the routes leading to them. That made the directory itself unreachable.",
      tryIt: "Two friends keep copies of your photos. What changes if both use the same storage service?",
    },
    sources: [["Meta Engineering · 2021", "https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/"]],
  },
  number: {
    de: {
      question: "Welche Nummer gehört auf die Visitenkarte?",
      simple: "Eine Freundin kann dir ihre öffentliche Kennung persönlich zeigen. Dann erkennst du sie in verschiedenen Nostr-Apps wieder. Der private Schlüssel bleibt geheim. Wer ihn hat, kann in ihrem Namen unterschreiben.",
      detail: "Nostr beschreibt, wie Apps Nachrichten austauschen. Eine Kennung mit npub ist öffentlich, ein nsec enthält den geheimen Schlüssel. Eine App kann am Anfang erkennen, welche Art von Zeichenfolge sie liest. Für den Vergleich mit deiner gespeicherten Kennung zählt jedes Zeichen.",
      tryIt: "Welchen Teil konnte Amara schon beim Frühstück prüfen? Wofür braucht sie zusätzlich die Unterschrift unter dem Beitrag?",
    },
    en: {
      question: "Which number goes on a calling card?",
      simple: "A friend can show you her public key in person. You can then recognise it across different Nostr apps. The private key stays secret. Anyone who has it can sign in her name.",
      detail: "Nostr describes how apps exchange messages. An npub is public. An nsec contains a private key. The first letters tell an app which type it’s reading. Every character matters when it compares a key with the one you saved.",
      tryIt: "What could Amara check over breakfast? What does she still need the signature on the post for?",
    },
    sources: [
      ["Nostr · NIP-19", "https://github.com/nostr-protocol/nips/blob/master/19.md"],
      ["Nostr · NIP-01", "https://github.com/nostr-protocol/nips/blob/master/01.md"],
    ],
  },
  say: {
    de: {
      question: "Kann eine Unterschrift unter einer Lüge stimmen?",
      simple: "Der Knoten hält auch dann, wenn Jonas flunkert. Die Signatur zeigt, mit welchem Schlüssel jemand genau diese Nachricht unterschrieben hat.",
      detail: "Bei Nostr gehört sogar die angegebene Uhrzeit zur Unterschrift. Ändert jemand die Zeit nachträglich, fällt das auf. Schon beim Schreiben könnte die Uhr aber falsch gegangen sein.",
      tryIt: "Jonas hat seine Nachricht auf gestern datiert. Wer könnte bestätigen, dass sie gestern schon zu lesen war?",
    },
    en: {
      question: "Can a lie have a valid signature?",
      simple: "The knot holds even if Jonas tells a lie. A signature shows which key signed this exact message.",
      detail: "A Nostr signature covers the time on the post, too. Changing the time afterwards breaks the signature. The writer’s clock could have been wrong to begin with.",
      tryIt: "Jonas dated his message yesterday. Who could confirm that it was already there to read yesterday?",
    },
    sources: [["Nostr · NIP-01", "https://github.com/nostr-protocol/nips/blob/master/01.md"]],
  },
  moonstone: {
    de: {
      question: "Wie weit reicht ein einziges Ja?",
      simple: "Moonstone kann für eine App unterschreiben, während dein Schlüssel zu Hause bleibt. Wie viel die App darf, hängt von deiner Freigabe ab.",
      detail: "Auf Nostr kann eine App um Erlaubnis für eine ganze Art von Beiträgen bitten. „Kind 1“ steht für kurze Textbeiträge. Eine dauerhafte Freigabe dafür kann auch den nächsten Text der App abdecken.",
      tryIt: "Eine App soll ein einziges Gedicht veröffentlichen. Welche Erlaubnis wäre dafür zu weit gefasst?",
    },
    en: {
      question: "How far does one yes go?",
      simple: "Moonstone can sign for an app while your key stays at home. What the app can do depends on what you allow.",
      detail: "A Nostr app can ask to sign a whole class of posts. For example, “kind 1” means a short text note. A standing permission for that kind can cover the next note the app writes, too.",
      tryIt: "An app is meant to publish a single poem. Which permission would give it more freedom than it needs?",
    },
    sources: [
      ["Nostr · NIP-46", "https://github.com/nostr-protocol/nips/blob/master/46.md"],
      ["Nostr · NIP-01", "https://github.com/nostr-protocol/nips/blob/master/01.md"],
      ["bitsperity · Moonstone", "https://github.com/Bitsperitybtc/umbrel-community-app-store/blob/master/bitsperity-moonstone/umbrel-app.yml"],
    ],
  },
  silence: {
    de: {
      question: "Wo kann Ida die zweite Strophe nachlesen?",
      simple: "Ein Relay ist ein Rechner, der Beiträge annimmt und weitergibt. Selbst wenn dort noch eine Kopie liegt, muss deine App wissen, wo sie suchen soll.",
      detail: "Auf Nostr kannst du zwei Listen in einer Nachricht veröffentlichen. Auf deinen Schreibrelays suchen andere nach deinen Beiträgen. An deine Leserelays schicken sie Beiträge, in denen sie dich erwähnen.",
      tryIt: "Die Sängerin zieht ans andere Ende des Tals. Wo müsste sie ihre neue Adresse hinterlassen, damit ihr Publikum sie findet?",
    },
    en: {
      question: "Where can Ida find the second verse?",
      simple: "A relay is a computer that accepts posts and passes them on. Even if a copy survives there, your app needs to know where to look.",
      detail: "On Nostr you can publish two lists in a single message. Other apps look for your posts on your write relays. They send posts that mention you to your read relays.",
      tryIt: "The singer moves across the valley. Where could she leave her new address so her listeners can find her?",
    },
    sources: [
      ["Nostr · NIP-65", "https://github.com/nostr-protocol/nips/blob/master/65.md"],
      ["Nostr · NIP-01", "https://github.com/nostr-protocol/nips/blob/master/01.md"],
    ],
  },
  sand: {
    de: {
      question: "Was bleibt vom Foto, wenn die Flut kommt?",
      simple: "In einem Beitrag steckt oft nur ein Link zum Foto. Beacon kann den ganzen Beitrag aufbewahren, während das Bild selbst woanders liegt.",
      detail: "Nostr erlaubt mehrere Adressen für dasselbe Bild. Fällt der erste Speicherort aus, kann eine App die nächste Adresse versuchen. Dafür muss dort schon jemand eine Kopie abgelegt haben.",
      tryIt: "Stell dir dein Archiv ohne Internet vor. Welches Bild könntest du daraus noch ausdrucken?",
    },
    en: {
      question: "Does the photo survive the tide?",
      simple: "A post often contains just a link to a photo. Beacon can keep the entire post while the picture itself lives somewhere else.",
      detail: "Nostr lets a post list several addresses for the same image. If the first one fails, an app can try the next. Someone has to put a copy there first.",
      tryIt: "Imagine opening your archive with the internet down. Which photos could you still print?",
    },
    sources: [
      ["Nostr · NIP-92", "https://github.com/nostr-protocol/nips/blob/master/92.md"],
      ["bitsperity · Beacon", "https://github.com/Bitsperitybtc/umbrel-community-app-store/blob/master/bitsperity-beacon/umbrel-app.yml"],
    ],
  },
  trade: {
    de: {
      question: "Wie viele Preise passen auf den Marktplatz?",
      simple: "Nora will Schuhe, der Schuster will eine Geige. Nehmen beide Muscheln an, können sie ihre Waren zu verschiedenen Zeiten an verschiedene Menschen verkaufen.",
      detail: "Zehn Waren ergeben 10 × 9 ÷ 2 = 45 Paare. Wenn An- und Verkauf zum gleichen Preis ohne Gebühren möglich sind, reichen zehn Muschelpreise für alle Vergleiche. So dient Geld als Recheneinheit.",
      tryIt: "Stell dir andere Preise vor. Schuhe kosten zehn Muscheln, ein Brot kostet zwei. Wie viele Brote müsste Nora für ein Paar verkaufen?",
    },
    en: {
      question: "How many prices does a market need?",
      simple: "Nora needs shoes. The shoemaker wants a fiddle. Accepting shells lets them sell their goods to different people at different times.",
      detail: "Ten goods make 10 × 9 ÷ 2 = 45 pairs. If people can buy and sell at the same prices without fees, ten prices in shells cover every comparison. The shell serves as a unit of account.",
      tryIt: "Try different prices. Shoes cost ten shells, a loaf costs two. How many loaves must Nora sell for one pair?",
    },
    sources: [
      ["Carl Menger · 1892", "https://doi.org/10.2307/2956146"],
      ["Caroline Humphrey · 1985", "https://www.jstor.org/stable/2802221"],
    ],
  },
  hold: {
    de: {
      question: "Wie viel kauft das Geld in Idas Schublade noch?",
      simple: "Der Schein in der Schublade bleibt gleich. Seine Kaufkraft misst du daran, wie viel du dafür bekommst.",
      detail: "Steigt der Preis eines Korbs von 100 auf 125 Euro, kostet er 25 Prozent mehr. Deine 100 Euro reichen jetzt für vier Fünftel des Korbs. Die Kaufkraft ist also um 20 Prozent gesunken.",
      tryIt: "Welche drei Dinge kaufst du so oft, dass ihre Preise für dich besonders ins Gewicht fallen?",
    },
    en: {
      question: "What can the money in Ida’s drawer still buy?",
      simple: "The note in the drawer stays the same. Its purchasing power is how much you can buy with it.",
      detail: "If a basket goes from €100 to €125, the price rises by 25 percent. Your €100 now buys four fifths of the basket. That’s a 20 percent loss of purchasing power.",
      tryIt: "Which three things do you buy so often that their prices matter most to you?",
    },
    sources: [
      ["Deutsche Post · 2021", "https://group.dhl.com/de/presse/pressemitteilungen/2021/preiswertes-porto.html"],
      ["Deutsche Post · 2025", "https://group.dhl.com/de/presse/pressemitteilungen/2024/neue-brief-und-paketpreise-ab-januar-2025-bestaetigt.html"],
      ["Destatis · 61111-0001", "https://genesis.destatis.de/datenbank/online/statistic/61111/table/61111-0001"],
      ["Destatis · 12 Kategorien", "https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Verbraucherpreisindex/Tabellen/Verbraucherpreise-12Kategorien.html"],
    ],
  },
  seabed: {
    de: {
      question: "Wem gehört der Stein, wenn er unten bleibt?",
      simple: "Ida gibt den Stein an Amara weiter. Wer das Buch aufschlägt, sucht die Übergabe. Wer bloß seinen eigenen Namen hineinschreibt, kann die Übergabe von Amara nicht belegen.",
      detail: "Bei Bitcoin kann ein Rechner für jeden Betrag selbst prüfen, ob er noch frei ist und die nötige Freigabe vorliegt. Namen stehen hier zur Orientierung. Der frühere Betrag von 10.000 Sats ist ganz ausgegeben, der neue von 6.800 steht Ida zur Verfügung. 3.000 gehen an den Laden. Die Differenz von 200 ist die Gebühr.",
      tryIt: "Leg hundert Perlen hin. Schieb dreißig zum Laden und achtundsechzig zu Ida. Was bedeuten die zwei dazwischen?",
    },
    en: {
      question: "Whose stone is it if it stays on the seabed?",
      simple: "Ida passes the stone to Amara. Look in the book for the transfer. Writing your own name there won’t show that Amara passed the stone on to you.",
      detail: "On Bitcoin a computer can check that each amount is still available and the conditions to spend it are met. The names are our labels. The original 10,000 sats are spent in full. Ida can now spend the new 6,800. The shop receives 3,000. The 200 left over are the fee.",
      tryIt: "Lay out a hundred pearls. Slide thirty over to the shop and sixty-eight to Ida. What do the two between them represent?",
    },
    sources: [
      ["William H. Furness · 1910", "https://www.gutenberg.org/cache/epub/72830/pg72830-images.html"],
      ["Bitcoin · Transactions", "https://developer.bitcoin.org/devguide/transactions.html"],
      ["Bitcoin · Block chain", "https://developer.bitcoin.org/devguide/block_chain.html"],
    ],
  },
  rewrite: {
    de: {
      question: "Kann das Buch zwei letzte Seiten haben?",
      simple: "Manchmal finden zwei Miner fast gleichzeitig einen gültigen Block. Dann lesen zwei Rechner für kurze Zeit verschiedene letzte Seiten.",
      detail: "Jeder Rechner folgt der gültigen Kette mit der meisten angesammelten Arbeit. Im Film kommt die Zahlung auf der gemeinsamen Seite erneut ins Buch. Jeder weitere Block macht es aufwendiger, diese Seite zu ersetzen. Der Anruf ändert daran nichts.",
      tryIt: "Wie kann die Zahlung fürs Auto auf einmal eine Bestätigung weniger haben, obwohl alle ehrlich waren?",
    },
    en: {
      question: "Can the book have two last pages?",
      simple: "Sometimes two miners find valid blocks almost simultaneously. For a little while, two computers can be reading different last pages.",
      detail: "Each computer follows the valid chain with the most accumulated work. In the film the payment is included again on a page they agree on. Each new block adds to the work needed to replace that page. A phone call makes no difference.",
      tryIt: "How could the car payment lose a confirmation even if everyone played fair?",
    },
    sources: [
      ["Bitcoin · Block chain", "https://developer.bitcoin.org/devguide/block_chain.html"],
      ["Bitcoin · Payment processing", "https://developer.bitcoin.org/devguide/payment_processing.html"],
    ],
  },
  drop: {
    de: {
      question: "Wenn sich der Zufluss halbiert, was geschieht mit dem See?",
      simple: "Die Halbierung betrifft die neuen Bitcoin je Block. Der See steigt langsamer. Ein Bitcoin besteht weiterhin aus hundert Millionen Sats.",
      detail: "Der höchstmögliche Zuschuss beginnt bei 50 Bitcoin. Nach jeweils 210.000 Blöcken wird die Hälfte abgerundet auf ganze Sats. Vollständig prüfende Rechner lehnen Blöcke ab, die mehr als Zuschuss und Gebühren beanspruchen. Der Betrag der Gebühren stammt aus den Zahlungen. Ob ein Bäcker in Sats kalkuliert oder nur den Europreis umrechnet, entscheiden Menschen.",
      tryIt: "Wenn der Eurokurs wegfällt, welche der beiden Rechnungen funktioniert dann noch?",
    },
    en: {
      question: "When the inflow halves, what happens to the lake?",
      simple: "The halving applies to the new bitcoin allowed per block. The lake rises more slowly. A bitcoin still contains one hundred million sats.",
      detail: "The maximum subsidy starts at 50 bitcoin. Every 210,000 blocks it halves, rounded down to whole sats. A fully validating node rejects a block claiming more than the subsidy and fees. Fees come out of the payments. Whether a baker prices goods in sats or converts a euro price is a choice people make.",
      tryIt: "If the euro exchange rate disappeared, which of the baker’s calculations would still work?",
    },
    sources: [
      ["Bitcoin Core · GetBlockSubsidy", "https://github.com/bitcoin/bitcoin/blob/v29.0/src/validation.cpp#L1940-L1953"],
      ["Vijay Boyapati · 2018", "https://vijayboyapati.medium.com/the-bullish-case-for-bitcoin-part-3-of-4-2e2c002593f1"],
      ["Bitcoin · Block chain", "https://developer.bitcoin.org/devguide/block_chain.html"],
    ],
  },
  breaks: {
    de: {
      question: "Brot für acht Euro. Wie viel bleibt Tomás für die Bank?",
      simple: "Mit dem besseren Ofen verkauft er 125 Brote. Das bringt 1.000 €. Beim Nachfrageeinbruch verkauft er 100. Von den 800 € bleiben ihm nach festen Ausgaben von 750 € noch 50 €. Seine Rate beträgt 100 €.",
      detail: "Zahlungsschwierigkeiten können sich über ausbleibende Aufträge ausbreiten. Eine Zentralbank kann Banken Zeit verschaffen. Dabei können Ziele in Konflikt geraten. Die US-Regierung wollte nach dem Krieg niedrige Renditen für Staatsanleihen bewahren. Die Fed wollte gegen die Inflation vorgehen. Die Vereinbarung von 1951 beendete die feste Zinsstützung. Die Quelle berichtet über diesen konkreten Konflikt.",
      tryIt: "Gib zehn Gramm Gold für zehn Scheine aus. Wiederhole den Versuch mit zwanzig Scheinen. Was müsste sich ändern, damit auch der Elfte sein Gold bekommt? Wer weist bei Bitcoin einen einzigen unzulässig erzeugten Sat zurück?",
    },
    en: {
      question: "Eight euros a loaf. How much does Tomás have left for the bank?",
      simple: "With the better oven he sells 125 loaves for €1,000. When demand falls, he sells 100 for €800. After €750 in bills he has €50 for a €100 payment.",
      detail: "A lost order can spread a cash shortage. A central bank can buy time for banks. Its aims can clash with those of a government. After the war the US Treasury wanted to keep government bond yields down. The Fed wanted to fight inflation. Their 1951 agreement ended the interest rate peg. The source documents this particular conflict.",
      tryIt: "Redeem ten notes against ten grams of gold. Repeat with twenty notes. What would let the eleventh person get their gold? Who would reject a single unauthorised sat in a Bitcoin block?",
    },
    sources: [
      ["BIS · The costs of deflations", "https://www.bis.org/publications/costs-deflations-historical-perspective"],
      ["Cantillon · Essai", "https://www.econlib.org/library/NPDBooks/Cantillon/cntNT.html?chapter_num=25"],
      ["Mises · The Business Cycle", "https://mises.org/online-book/mises-reader/chapter-12-business-cycle"],
      ["Federal Reserve History · Treasury–Fed Accord", "https://www.federalreservehistory.org/essays/treasury-fed-accord"],
      ["Bitcoin Core · bad-cb-amount", "https://github.com/bitcoin/bitcoin/blob/v29.0/src/validation.cpp#L2724-L2729"],
      ["Bank of England · How is money created?", "https://www.bankofengland.co.uk/explainers/how-is-money-created"],
      ["US H.6 · M2NS", "https://fred.stlouisfed.org/data/M2NS"],
      ["Deutsche Bundesbank · Zentralbankgeld und Refinanzierung", "https://www.bundesbank.de/dynamic/action/de/service/schule-und-bildung/unterrichtsmaterialien/faq-zum-thema-geldschoepfung/614428/haeufig-gestellte-fragen-zum-thema-geldschoepfung"],
      ["EZB · Der Euro als Fiatgeld", "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.de.html"],
      ["Federal Reserve History · The Great Inflation", "https://www.federalreservehistory.org/essays/great-inflation"],
    ],
  },
  flash: {
    de: {
      question: "Warum kann Tomás das Brot schon herausgeben?",
      simple: "Auf Lightning ändern beide Seiten eines schon finanzierten Kanals ihre Anteile. Für eine solche Zahlung brauchen sie keinen neuen Bitcoin-Block. Ida hat auf dem direkten Weg zwei Punkte. Von den neun im zweiten Kanal setzt sie sieben ein.",
      detail: "Erst wird auf jedem Abschnitt ein eigener Betrag gebunden. Das passende Geheimnis löst die Zusage ein. Jede Station kann danach mit demselben Geheimnis ihren Anspruch geltend machen. Wenn es zum Streit kommt, läuft die Frist nahe bei Tomás zuerst ab. Die Station davor hat mehr Zeit, um ihren Betrag einzufordern.",
      tryIt: "Folge zuerst der Sieben, dann dem Zimtstern. Wer gibt fünf und bekommt sechs? Zähle vor und nach der Zahlung die Punkte in einem einzigen Kanal.",
    },
    en: {
      question: "Why can Tomás hand the bread over already?",
      simple: "On Lightning the two sides of an existing funded channel update their balances. Such a payment needs no new Bitcoin block. Ida has two points on the direct route. In her second channel she can use seven of her nine.",
      detail: "Each step locks a separate amount. When the right secret fulfils the last promise, each stop in turn can use the same secret to claim its payment. In a dispute the deadline nearest to Tomás comes first. The previous stop has more time to collect its share.",
      tryIt: "Follow the seven first. Then follow the cinnamon star. Who gives five and receives six? Count the lights in one channel before and after the payment.",
    },
    sources: [
      ["Lightning Labs · Liquidity", "https://docs.lightning.engineering/the-lightning-network/liquidity/manage-liquidity"],
      ["BOLT 2 · HTLCs", "https://github.com/lightning/bolts/blob/master/02-peer-protocol.md"],
      ["NOAA · Return stroke", "https://www.weather.gov/safety/lightning-science-return-stroke"],
      ["BOLT 7 · Fees", "https://github.com/lightning/bolts/blob/master/07-routing-gossip.md"],
      ["Lightning Labs · HTLC", "https://docs.lightning.engineering/the-lightning-network/multihop-payments/hash-time-lock-contract-htlc"],
      ["Lightning Labs · Channels", "https://docs.lightning.engineering/the-lightning-network/payment-channels/etymology"],
    ],
  },
  hers: {
    de: {
      question: "Was kann die Mint am Stempel erkennen?",
      simple: "Die Mint kann prüfen, ob der Schein echt ist. Bei zwölf gleichwertigen Scheinen verrät ihr der Stempel allein nicht, aus welchem Umschlag der Schein stammt. Beim Einlösen sieht sie die Nummer und prüft, ob sie schon benutzt wurde.",
      detail: "Die Umschläge stehen für eine blinde Signatur. Betrag, Zeitpunkt und Netzwerkdaten können weitere Hinweise liefern. Die Mint verwahrt die Bitcoin und muss ihre Scheine einlösen. Wer den Schein nur als Datei empfangen hat, will ihn bei der Mint gegen einen frischen tauschen, bevor eine Kopie benutzt wird.",
      tryIt: "Überlege dir zwei verschiedene Geschichten, die zu genau denselben drei Zeilen auf Idas Kontoauszug passen. Was davon weißt du wirklich?",
    },
    en: {
      question: "What can the mint tell from a stamp?",
      simple: "The mint can check that a note is genuine. With twelve notes of equal value, the stamp alone does not tell it which envelope a note came from. At redemption it sees the number and checks whether it has been used.",
      detail: "The envelopes illustrate a blind signature. Amount, timing and network data can provide clues. The mint holds the bitcoin and must redeem its notes. A recipient who has only received the file wants to swap it for a fresh note before someone else uses a copy.",
      tryIt: "Think of two different stories that fit the very same three entries on Ida’s bank statement. How much do you actually know?",
    },
    sources: [
      ["Cashu · FAQ", "https://docs.cashu.space/faq"],
      ["Cashu · NUT-00 · pre-v3", "https://github.com/cashubtc/nuts/blob/main/legacy/00.md"],
      ["Cashu · NUT-03 · pre-v3", "https://github.com/cashubtc/nuts/blob/main/legacy/03.md"],
      ["Cashu · NUT-00 · v3", "https://github.com/cashubtc/nuts/blob/main/00.md"],
      ["Cashu · NUT-09", "https://github.com/cashubtc/nuts/blob/main/09.md"],
      ["Cashu · NUT-03", "https://github.com/cashubtc/nuts/blob/main/03.md"],
      ["Cashu · NUT-21", "https://github.com/cashubtc/nuts/blob/main/21.md"],
    ],
  },
  wave: {
    de: {
      question: "Was ist aus der Frage nach den Stufen geworden?",
      simple: "Auf Wave können Menschen einen Vorschlag für ihren Ort machen. Das Theater markiert „alle Außenlichter“. Jetzt lässt sich direkt am Satz nachlesen, warum die Nachbarn ihren Plan ändern.",
      detail: "Zwei Gruppen unterstützen die neue Fassung. Erst danach verspricht das Theater, die Schrift auszuschalten. Am Morgen berichtet es, was es getan hat. Zustimmung, Zusage und Bericht lassen sich getrennt prüfen.",
      tryIt: "Du hast nur das Foto der beleuchteten Treppe. Was weißt du jetzt über diese Nacht? Was müsstest du noch fragen?",
    },
    en: {
      question: "What happened to the question about the steps?",
      simple: "On Wave, people can make a proposal for a place. The theatre picks out “all outdoor lights”. Go back to those words to see why the neighbours changed the plan.",
      detail: "Two groups back the new version. Then the theatre promises to turn off its sign. The next morning it reports what it did. You can check the support, the promise and the report separately.",
      tryIt: "All you have is a photo of the lit steps. What do you know about that night? What would you still need to ask?",
    },
    sources: [
      ["bitsperity · Wave", "https://github.com/Bitsperitybtc/umbrel-community-app-store/blob/master/bitsperity-wave/umbrel-app.yml"],
      ["National Park Service · Light pollution", "https://www.nps.gov/subjects/nightskies/lightpollution.htm"],
      ["NASA · Orion", "https://science.nasa.gov/asset/hubble/orion-constellation/"],
      ["NASA · Blue Marble", "https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/"],
      ["Solar System Scope · Clouds", "https://www.solarsystemscope.com/textures/"],
      ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
    ],
  },
  pencil: {
    de: {
      question: "Warum zahlen für Noras Stift auch Leute, die keinen bestellt haben?",
      simple: "Die Werkstatt sieht den Preis für Holz. Die Rechnung für die Wasserreinigung geht aber an die Nachbarn flussabwärts. Dieser Schaden fehlt in ihrer Kalkulation. Die Anwohnerin macht ihn mit einem öffentlichen Einwand sichtbar.",
      detail: "Preise können Wissen über Knappheit vermitteln. Bei 18 € je Brett spart der andere Schnitt zwei Bretter im Wert von 36 €. Nach 24 € zusätzlicher Arbeit bleiben 12 € gegenüber dem alten Schnitt bei denselben neuen Preisen. In der Wave-Vorschau bleiben der ursprüngliche Einwand und die Zusage der Werkstatt miteinander verbunden. Ein Bericht über das Ergebnis fehlt noch.",
      tryIt: "Ein Brett kostet zwölf Euro. Welchen Schnitt würdest du jetzt wählen? Was müsstest du nach einem Filtertest im Dorf prüfen, bevor du den Einwand für erledigt hältst?",
    },
    en: {
      question: "Why do people who never ordered a pencil pay for Nora’s?",
      simple: "The workshop sees the price of timber. The bill for cleaning the water reaches the neighbours downstream. The workshop’s calculation leaves this cost out. A resident makes it visible in a public objection.",
      detail: "Prices can convey knowledge about scarcity. At €18 each, the new cut saves two boards worth €36. Deduct €24 in extra labour to get €12 saved over the old cut at the same new prices. In the Wave preview the original objection and the promise by the workshop stay linked. There is no report of an outcome yet.",
      tryIt: "Suppose a board costs twelve euros. Which cut would you choose? What would you check in the village after a filter test before treating the issue as resolved?",
    },
    sources: [
      ["Read · I, Pencil", "https://fee.org/ebooks/i-pencil/"],
      ["Hayek · 1945", "https://www.econlib.org/library/Essays/hykKnw.html"],
      ["Econlib · Externalities", "https://www.econlib.org/library/Enc/Externalities.html"],
    ],
  },
  gravity: {
    de: {
      question: "Was hat Nora eigentlich gekauft?",
      simple: "Ein digitales Modell. Erst im zweiten Entwurf kann sie den ungefähren Abstand zum Wasser bei der letzten Flut sehen. Eine Messung vor Ort steht noch aus.",
      detail: "Auf Horizon kann Mira eine öffentliche Änderung oder eine private Lieferung einreichen. Nora kann um eine Korrektur bitten, eine bestimmte Fassung annehmen und dann bezahlen. Eine signierte Bewertung beschreibt die Erfahrung einer Vertragsseite. Wer sie prüft, kann sehen, ob sie verändert wurde. Über die Qualität der Arbeit muss er selbst urteilen.",
      tryIt: "Was würdest du vorab in den Auftrag schreiben, damit ihr beide die fertige Arbeit prüfen könnt?",
    },
    en: {
      question: "What did Nora actually buy?",
      simple: "A digital model. Only the second draft lets her see the approximate gap above the water at the last flood. A site survey is still needed.",
      detail: "On Horizon, Mira can submit a public change or deliver privately. Nora can ask for a revision, accept a particular version and then pay. A signed review describes one party’s experience. A reader can check for changes and must still judge the quality of the work.",
      tryIt: "What would you put in the job description so you can both check the finished work?",
    },
    sources: [
      ["GitHub · Pull requests", "https://docs.github.com/en/pull-requests/reference/pull-requests"],
      ["Nostr · NIP-01", "https://github.com/nostr-protocol/nips/blob/master/01.md"],
      ["bitsperity · Horizon", "https://github.com/Bitsperitybtc/umbrel-community-app-store/blob/master/bitsperity-horizon/umbrel-app.yml"],
    ],
  },
  "dont-read": {
    de: {
      question: "Kann ich den Falken selbst steuern?",
      simple: "Der Film zeigt dir einen Ausschnitt. Öffne auf Ascent das Spiel „Such dir einen aus“. Du bestimmst, wie der Falke durch den Schwarm fliegt.",
      detail: "Ein Spiel reagiert auf deine Bewegung. Die Flugbahnen ergeben sich auf deinem Gerät aus Regeln und deinen Eingaben. Wer ein Werk auf Ascent teilt, kann anderen dafür einen Link schicken. Die Signatur lässt sich überprüfen.",
      tryIt: "Versuche, einen einzigen Star im Blick zu behalten. Was tun die anderen, wenn du näher kommst?",
    },
    en: {
      question: "Can I steer the falcon?",
      simple: "The film shows a preview. Open the game Pick One on Ascent. You choose how the falcon flies through the flock.",
      detail: "A game responds to your movement. Your device calculates the flight paths using rules and your input. Someone sharing a work on Ascent can send you a link to it. You can check the signature on the work.",
      tryIt: "Try keeping track of one starling. What do the others do as you get closer?",
    },
    sources: [
      ["Ballerini et al. · PNAS, 2008", "https://pubmed.ncbi.nlm.nih.gov/18227508/"],
      ["NASA · Saturn", "https://science.nasa.gov/saturn/facts/"],
      ["NASA · Stars", "https://science.nasa.gov/universe/stars/"],
      ["NOAA · Waves", "https://oceanservice.noaa.gov/facts/wavesinocean.html"],
      ["NHLBI · Blood flow", "https://www.nhlbi.nih.gov/health/heart/blood-flow"],
      ["Penn State · Germination", "https://extension.psu.edu/seed-and-seedling-biology"],
      ["Such dir einen aus · Pick One", "https://github.com/bitsperity-oss/ascent-media/tree/main/works/starlings"],
    ],
  },
  morning: {
    de: {
      question: "Wann erspart Bitcoin Ida Arbeit?",
      simple: "Für Ida zählt, wie viel Werkzeug sie für ihre Ersparnisse bekommt. Wenn die Bitcoin stärker im Wert steigen als der Hobel im Preis, muss sie für ihn nichts nachverdienen.",
      detail: "Idas Uhren verwenden erfundene Eurobeträge. Für einen historischen Vergleich nehmen wir einen US-Warenkorb. Vom 31.12.2015 bis zum 31.12.2025 stieg der Bitstamp-Kurs von 430,89 auf 87.496 US-Dollar. Der US-Preisindex CPI-U stieg von 236,525 auf 324,054. Dieselbe BTC-Menge kaufte damit rund 148,21-mal so viel. Ein unverzinster Dollar behielt etwa 73 % seiner Kaufkraft. Steuern und Gebühren bleiben hier außen vor.",
      tryIt: "Wie viel Zeit fehlt Ida, wenn ihr bei 25 € Stundenlohn noch 25 € zum Kauf fehlen? Wie verändert sich die Rechnung, wenn der Hobel selbst günstiger wird?",
    },
    en: {
      question: "When does bitcoin save Ida work?",
      simple: "What matters to Ida is how much her savings buy. If the value of her bitcoin rises faster than the price of the plane, she can buy it without working extra hours.",
      detail: "Ida’s euro amounts are fictional. For a historical comparison we use a US consumer basket. From 31 December 2015 to 31 December 2025, the Bitstamp price rose from $430.89 to $87,496. CPI-U rose from 236.525 to 324.054. The same bitcoin bought roughly 148.21 times as much. A dollar held without interest kept about 73% of its purchasing power. This comparison excludes taxes and fees.",
      tryIt: "How much more time does Ida need at €25 an hour if she is €25 short? What changes if the plane itself becomes cheaper?",
    },
    sources: [
      ["Destatis · Kaufkraft und Lohn", "https://www.destatis.de/DE/Themen/Arbeit/Verdienste/Realloehne-Nominalloehne/Methoden/Erlaeuterungen/methodenpapier-nominal-reallohnindex.html"],
      ["Bitcoin · Supply and demand", "https://bitcoin.org/en/faq#why-do-bitcoins-have-value"],
      ["Bitstamp · BTC/USD", "https://www.bitstamp.net/api/"],
      ["BLS · CPI-U, December 2015", "https://www.bls.gov/news.release/archives/cpi_01202016.htm"],
      ["BLS · CPI-U, December 2025", "https://www.bls.gov/news.release/archives/cpi_01132026.htm"],
      ["Bitstamp · Tagesdaten / Daily data", "https://github.com/bitsperity-oss/ascent-media/blob/main/vision/Tagesbewegungen.csv"],
    ],
  },
};
