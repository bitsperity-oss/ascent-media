// Static diagrams. Use the exact observations and denominators in the films.
import { prices, oven, inBasket, postage, letters, missingCents } from "../../src/hold/figures.js";
import { cashbook, days } from "../../src/breaks/figures.js";
import { baskets, bitcoin, crossing, decade, euros, saved, tools } from "../../src/morning/measure.js";

export function appendix({ de, extras, extraKeys, page, heading, link, passage, count }) {
  const num = (n, digits = 1) => n.toLocaleString(de ? "de-DE" : "en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const diagram = (id, label, values, start, top, tags, unit, step = 1) => {
    const w = 720, h = 234, left = 54, width = 632, base = 193, height = 145;
    const px = i => left + width * i / (values.length - 1);
    const py = n => base - height * n / top;
    const path = values.map((n, i) => (i ? "L" : "M") + px(i) + " " + py(n)).join(" ");
    const ticks = Array.from({ length: 5 }, (_, i) => i * top / 4);
    return `<figure>
      <figcaption>${label}<span>${unit}</span></figcaption>
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}, ${unit}">
        <desc>${values.map((n, i) => start + i + " · " + num(n, 1)).join(", ")}</desc>
        <defs>
          <linearGradient id="${id}${de}" x2="0" y2="1">
            <stop offset="0" stop-color="#83d8c8" stop-opacity=".55"/>
            <stop offset="1" stop-color="#347c80" stop-opacity=".065"/>
          </linearGradient>
        </defs>
        ${ticks.map(n => `<path d="M${left} ${py(n)}h${width}" stroke="#c3e3db" stroke-opacity=".22"/>
          <text x="${left - 10}" y="${py(n) + 5}" text-anchor="end">${n}</text>`).join("")}
        <path d="${path}L${px(values.length - 1)} ${base}L${left} ${base}Z" fill="url(#${id}${de})"/>
        <path d="${path}" fill="none" stroke="#aadacb" stroke-linejoin="round" stroke-width="2.8"/>
        ${values.map((n, i) => {
          const key = tags.includes(i + start);
          const at = i === 0 ? "start" : i === values.length - 1 ? "end" : "middle";
          return `<circle cx="${px(i)}" cy="${py(n)}" r="${key ? 5 : 2.5}" fill="${key ? "#ffd28c" : "#c5eae0"}"/>
            ${key ? `<text x="${px(i)}" y="${py(n) + -13}" class="peak" text-anchor="${at}">${num(n, 1)}</text>` : ""}
            ${!(i % step) || i === values.length - 1 ? `<text x="${px(i)}" y="219"  text-anchor="middle">${start + i}</text>` : ""}`;
        }).join("")}
      </svg></figure>`;
  };
  const make = (i, intro, picture, paragraphs, references) => page(extraKeys[i], count + 3 + i,
    heading("ABC"[i], de ? "Rechenwege" : "The numbers") +
    `<h2>${extras[i]}</h2><p class="lead">${intro}</p>${picture}
      <div class="explain">${paragraphs.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join("")}</div>
      <div class="sources"><strong>${de ? "Zum Nachprüfen" : "Check the work"}</strong>${references}</div>`, "appendix");
  const workbook = de ? '<a href="Daten/Rechenwege.xlsx" download>Rechenwege · XLSX ↓</a>' : '<a href="Daten/Rechenwege.xlsx" download>Workbook in German · XLSX ↓</a>';
  const at = (name, n) => link(name, `Film ${n} · ${de ? "Quellen" : "sources"}`);
  const a = make(0, de
    ? "Auf dem Schein steht noch hundert. Wie viel von der alten Einkaufsliste passt heute in den Korb?"
    : "The note still says one hundred. How much of the old shopping list will fit into the basket today?",
    diagram("cpi", de ? "Deutschland · Verbraucherpreisindex" : "Germany · Consumer price index", prices, 2002, 140, [2002, 2010, 2020, 2025], "2020 = 100", 4), de ? [
      ["Ein Umschlag", `Im Jahr 2021 reichten 15,20 € für ${letters(postage.first)} Standardbriefe zu ${postage.first} Cent. 2025 kostete das Porto ${postage.later} Cent. Für dieselben Briefe fehlten dann ${num(missingCents / 100, 2)} €. Ein einzelner Preis verrät noch wenig über den ganzen Einkauf.`],
      ["Der Warenkorb", `Was im deutschen Durchschnitt 2002 für 100 € zu haben war, kostete 2025 rund ${num(prices.at(-1) / prices[0] * 100, 2)} €. Umgekehrt kauften unverzinste 100 € zuletzt so viel wie ${num(100 * prices[0] / prices.at(-1), 2)} € zu Beginn. Das sind 100 × 78,1 ÷ 121,9. Jeder Haushalt gewichtet die einzelnen Preise anders.`],
      ["Noch einmal sparen", "Steigen die Preise um ein Viertel, muss auch der Stundenlohn um ein Viertel zulegen, damit eine Stunde denselben Einkauf bezahlt. Das frühere Ersparte bekommt keine Lohnerhöhung. Wer Zinsen erhält, rechnet sie nach Kosten und Steuern dazu."],
    ] : [
      ["An envelope", `In 2021, €15.20 paid for ${letters(postage.first)} standard letters in Germany at ${postage.first} cents apiece. In 2025 postage was ${postage.later} cents. To post the same letters you needed another €${num(missingCents / 100, 2)}. One price tells us little about the whole basket.`],
      ["A basket of goods", `On average in Germany a basket costing €100 in 2002 would cost about €${num(prices.at(-1) / prices[0] * 100, 2)} in 2025. Go the other way and €100 held without interest bought as much as €${num(100 * prices[0] / prices.at(-1), 2)} at the start. That is 100 × 78.1 ÷ 121.9. Each household has its own mix.`],
      ["Saving again", "If prices rise by a quarter, the hourly wage must rise by a quarter too for an hour to buy the same shopping. Past savings get no pay rise. If you earn interest, add it after costs and tax."],
    ], at("hold", "08") + passage("morning", "raise", de ? "Die Lohnerhöhung" : "The pay rise") + workbook);

  // The two old-oven days share a bill. A higher output has a different,
  // unknown flour bill. Don't extend the payment line or its colours to it.
  const compare = (title, limit, label, rows, measured = rows.length) => {
    const start = 206, x = n => start + n * 468 / Math.max(limit, ...rows.map(row => row[1]));
    return `<figure><figcaption>${title}<span>${label}</span></figcaption>
      <svg viewBox="0 -8 720 226" role="img" aria-label="${title}">
        <desc>${rows.map(([text, value, note]) => [text, note, num(value, 0) + " €"].filter(Boolean).join(" · ")).join(", ")}. ${label} · ${num(limit, 0)} €</desc>
        ${rows.map(([text, value, note], i) => {
          const y = 44 + i * 64;
          const fill = i >= measured ? "#486782" : value >= limit ? "#519589" : "#915e51";
          return `<text x="0" y="${y + (note ? 11 : 23)}">${text}</text>
            ${note ? `<text x="0" y="${y + 35}">${note}</text>` : ""}
            <rect x="${start}" y="${y}" width="${x(value) - start}" height="31" rx="3" fill="${fill}"/>
            <text class="peak" x="${start + 13}" y="${y + 22}">${num(value, 0)} €</text>`;
        }).join("")}
        <path stroke="#fff0bd" stroke-width="2.5" stroke-dasharray="4 5" d="M${x(limit)} 32V${17 + measured * 64}"/>
        <text class="peak" x="${x(limit)}" y="24" text-anchor="middle">${num(limit, 0)} €</text>
      </svg></figure>`;
  };
  const last = cashbook(days.demand);
  const sales = (title, d) => [title, d.sales, `${d.count} × ${d.price} €`];
  const b = make(1, de
    ? "Zweimal sinkt der Brotpreis auf acht Euro. Ida bekommt für ihr Geld mehr Brot. Wie viel nimmt Tomás ein?"
    : "Twice the price falls to eight euros. Ida gets more bread for her money. How much does Tomás take in?",
    compare(de ? "Tageseinnahmen" : "Daily sales", last.fixed + last.due,
      de ? "Kosten und Rate · alter Ofen" : "Bills and payment · old oven", [
        sales(de ? "Gestern" : "Yesterday", days.yesterday),
        sales(de ? "Weniger Nachfrage" : "Lower demand", days.demand),
        sales(de ? "Neuer Ofen" : "New oven", days.output),
      ], 2), de ? [
      ["Der alte Ofen", `Gestern blieben nach ${last.fixed} € Ausgaben und ${last.due} € Rate noch ${cashbook(days.yesterday).surplus} € übrig. Heute nimmt Tomás nur ${last.sales} € ein. Für die Rate bleiben ${last.available} €. Ohne Puffer fehlen ihm ${last.missing} €. Er storniert seine Bestellung bei Nora. Jetzt fehlen ihr Einnahmen.`],
      ["Der neue Ofen", `Mit dem neuen Ofen backt Tomás in derselben Zeit ${days.output.count} Brote. Für ${oven.purse} € kann Ida ${inBasket(oven.improved)} Brote statt ${inBasket(oven.initial)} kaufen. Der Umsatz bleibt gleich. Was nach der Rate übrig bleibt, hängt auch vom Preis des zusätzlichen Mehls ab.`],
      ["Wer entscheidet über den Zins?", "Ab 1942 hielt die US-Notenbank die Zinsen für Staatsanleihen niedrig. Das Finanzministerium wollte weiter günstig Geld leihen. Die Notenbank wollte die Inflation bremsen. 1951 einigten sie sich im Treasury–Fed Accord auf das Ende der Zinsbindung."],
    ] : [
      ["The old oven", `Yesterday, Tomás had €${cashbook(days.yesterday).surplus} left after €${last.fixed} in bills and a €${last.due} loan payment. Today he takes in only €${last.sales}. Just €${last.available} is left for the payment. Without savings he’s €${last.missing} short. He cancels his order with Nora. Now she loses income too.`],
      ["The new oven", `With a better oven Tomás makes ${days.output.count} loaves in the same time. For €${oven.purse} Ida can now buy ${inBasket(oven.improved)} loaves instead of ${inBasket(oven.initial)}. Revenue stays the same. How much is left after the payment also depends on the price of the extra flour.`],
      ["Who sets the interest rate?", "From 1942 the Federal Reserve kept interest rates on US government debt low. The Treasury wanted to keep borrowing cheaply. The Fed wanted to curb inflation. In the 1951 Treasury–Fed Accord, they agreed to end the rate peg."],
    ], at("breaks", "12") + passage("breaks", "shock", de ? "Der alte Ofen" : "The old oven") + workbook);

  const { start, end } = decade, power = baskets();
  const c = make(2, de
    ? "Ida hat fünf Stunden Arbeit zurückgelegt. Der Hobel kostet inzwischen 125 €. Was muss sie noch verdienen?"
    : "Ida has put aside five hours of work. The plane now costs €125. How much more does she need to earn?",
    compare(de ? "Idas Rücklage · Modell" : "Ida’s savings · Model", tools.dearer.price,
      de ? "Gestrichelt · neuer Preis" : "Dashes · new price", [
        [de ? "Am Anfang" : "At the start", tools.first.price],
        [de ? "Euro ohne Zins" : "No interest", euros.savings],
        [de ? "Bitcoin netto" : "Bitcoin, net", bitcoin.savings],
      ]), de ? [
      ["Zwei getrennte Wege", `Bei ${euros.wage} € je Stunde braucht Ida für die fehlenden ${euros.short} € noch ${saved} Minuten. Im Bitcoin-Beispiel hat sie nach Kosten ${bitcoin.savings} €. Sie spart die Nacharbeit und behält ${bitcoin.left} € übrig. Die Reserve ist kein zweites Mal gesparte Arbeitszeit.`],
      ["Ein beobachtetes Jahrzehnt", `An den Jahresenden 2015 und 2025 kostete ein Bitcoin auf Bitstamp ${num(start.usd, 2)} und ${num(end.usd, 2)} US-Dollar. Der US-Preisindex stieg von ${num(start.cpi, 3)} auf ${num(end.cpi, 3)}. Ein Dollar behielt gemessen an diesem Korb ${num(100 * power.dollar)} % seiner Kaufkraft. Ein Bitcoin kaufte das ${num(power.btc, 2)}-Fache. Das sind zwei Stichtage vor Kosten und Steuern. Idas Eurobeträge sind erfunden.`],
      ["Wem gehört der Morgen?", `Zehn Wege sparen Nora ${crossing(10).saved} Minuten. Für das ganze Tal zählen auch Planung, Bau und Pflege. Ob Nora länger schläft, jemanden pflegt oder selbst etwas baut, entscheidet sie.`],
    ] : [
      ["Two separate paths", `At €${euros.wage} an hour, Ida needs another ${saved} minutes to earn the missing €${euros.short}. In the bitcoin example, she has €${bitcoin.savings} after costs. She saves that extra work and has €${bitcoin.left} left. The reserve does not count as a second saving of working time.`],
      ["One observed decade", `At year-end 2015 and 2025, one bitcoin cost US$${num(start.usd, 2)} and US$${num(end.usd, 2)} on Bitstamp. US CPI rose from ${num(start.cpi, 3)} to ${num(end.cpi, 3)}. In terms of that basket a dollar retained ${num(power.dollar * 100)}% of its purchasing power. A bitcoin bought ${num(power.btc, 2)} times as much. These are two dates before costs and tax. Ida’s euro amounts are fictional.`],
      ["Whose morning?", `Ten crossings save Nora ${crossing(10).saved} minutes. For the village we must also count design, construction and upkeep. Nora decides whether to sleep in, care for someone or build something of her own.`],
    ], at("morning", "19") + passage("morning", "choice", de ? "Idas Wahl" : "Ida’s choice") + passage("drop", "unit", de ? "Das Preisschild" : "The price tag"));
  return a + b + c;
}
