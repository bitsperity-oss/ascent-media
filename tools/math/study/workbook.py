"""Make a filterable, editable workbook. The authoritative data lives in the player."""

from collections import defaultdict
from datetime import datetime, timedelta
import io
import re
from textwrap import wrap
from zipfile import ZipFile, ZIP_DEFLATED, ZipInfo

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.hyperlink import Hyperlink
from openpyxl.worksheet.page import PageMargins
from openpyxl.worksheet.properties import PageSetupProperties

PINE = "193E37"
TEAL = "236F64"
CLAY = "904E2A"
# Calc may use the system link colour. Preserve contrast there and in Excel.
BANDS = {"Z": "F3DEBD", "M": "CBE2F1", "R": "D8E9C9", "F": "C6E5DC", "D": "E8DAF0"}
AREAS = {
    "Z": "Zahl und Algebra",
    "M": "Größen und Messen",
    "R": "Raum und Form",
    "F": "Funktionen und Änderung",
    "D": "Daten und Zufall",
}
STAGES = {
    "3.1": "5/6",
    "3.2": "7/8",
    "3.3": "9/10",
    "3.4": "11",
    "3.5": "12/13 LF",
    "3.6": "12/13 BF",
}
PROCESSES = [
    "Argumentieren",
    "Probleme lösen",
    "Modellieren",
    "Darstellen",
    "Objekte nutzen",
    "Kommunizieren",
    "Mit Medien arbeiten",
]
STAMP = datetime(2026, 12, 1)
SOURCES = {
    "BW G9 V3.0": "https://www.bildungsplaene-bw.de/,Lde/DE_BW_BILDUNGSPLAENE_GEN2X_BPBW_ALLG_GYM_M%28V3.0%29",
    "BW 1994": "https://www.bildungsplaene-bw.de/site/bildungsplan-rebrush2024/get/documents_E236755753/lsbw/Bildungsplaene/Bildungsplaene-Archiv-Gymnasium/BP_1994_GYM_g9.pdf#page=137",
    "KMK Sek I": "https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2022/2022_06_23-Bista-ESA-MSA-Mathe.pdf",
    "KMK Abitur": "https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2012/2012_10_18-Bildungsstandards-Mathe-Abi.pdf",
}


def required_rows(value, width):
    # Leave room for margins and multi-line options in the question column.
    chars = max(6, int((width - 3) * 0.77))
    return sum(
        max(1, len(wrap(line, width=chars, break_on_hyphens=False)))
        for line in str(value).splitlines()
    )


def hyperlink(cell, target):
    if target.startswith("https://"):
        cell.hyperlink = target
    else:
        cell.hyperlink = Hyperlink(ref=cell.coordinate, location=target, display=str(cell.value))
    cell.font = Font(name="Lato", size=11, bold=True, color="175B55", underline="single")


def sheet(book, topics, name, title, subtitle, columns, rows, frozen="B5", color=TEAL):
    s = book.create_sheet(name)
    s.sheet_view.showGridLines = False
    s.sheet_view.zoomScale = 85
    s.sheet_properties.pageSetUpPr = PageSetupProperties(fitToPage=True)
    s.sheet_properties.tabColor = color
    s.page_setup.orientation = "landscape"
    s.page_setup.paperSize = s.PAPERSIZE_A3
    s.page_setup.fitToWidth = 1
    s.page_setup.fitToHeight = 1 if name in ("Start", "Jahresblicke") else 0
    s.page_margins = PageMargins(
        left=0.28, right=0.28, top=0.4, bottom=0.35, header=0.1, footer=0.15
    )
    s.oddFooter.left.text = "ASCENT   /   Mathematik im Tal     ·     " + name
    s.oddFooter.right.text = "&P  /  &N"
    s.print_title_rows = "$1:$4"
    for j, (label, width) in enumerate(columns, 1):
        s.column_dimensions[get_column_letter(j)].width = width
        c = s.cell(4, j, label)
        c.font = Font(name="Lato", size=11, color="FFFFFF", bold=True)
        c.fill = PatternFill("solid", fgColor=color)
        c.alignment = Alignment(vertical="center", wrap_text=True, indent=1)
    for i, value in [(1, title), (2, subtitle)]:
        s.merge_cells(start_row=i, end_row=i, start_column=1, end_column=len(columns))
        c = s.cell(i, 1, value)
        c.font = Font(
            name="Lato", size=18 if i == 1 else 11, color="FFFFFF" if i == 1 else PINE, bold=i == 1
        )
        c.fill = PatternFill("solid", fgColor=PINE if i == 1 else "E4EFE7")
        c.alignment = Alignment(vertical="center", indent=1, wrap_text=True)
        s.row_dimensions[i].height = 40
    s.row_dimensions[3].height = 6
    s.row_dimensions[4].height = 44
    for i, row in enumerate(rows, 5):
        assert len(row) == len(columns), row
        height = 1
        for j, value in enumerate(row, 1):
            c = s.cell(i, j, value)
            if isinstance(value, str):
                c.data_type = "s"
            group = topics.get(value) if j == 1 else None
            shade = (
                BANDS[group["focus"]]
                if group
                else "DCE8DF"
                if j == 1
                else ("F0F6F2", "FCFAF4")[i % 2]
            )
            c.fill = PatternFill("solid", fgColor=shade)
            # Keep mathematical letters on the same baseline when copying
            # text from a printout. Lato needs a fallback for these symbols.
            family = "DejaVu Sans" if re.search("[ₙℂℕℚℝℤ↦]", str(value)) else "Lato"
            c.font = Font(name=family, size=11, color=PINE, bold=j == 1)
            c.alignment = Alignment(vertical="center", horizontal="left", wrap_text=True, indent=1)
            height = max(height, required_rows(value, columns[j - 1][1]))
        pt = max(36, height * 16 + 12)
        assert pt < 405, (name, i, pt)
        s.row_dimensions[i].height = pt
    s.freeze_panes = frozen
    s.auto_filter.ref = "A4:" + get_column_letter(len(columns)) + str(len(rows) + 4)
    return s


def mapping(standards):
    result = {}
    for task in standards["prompts"]:
        section = task["section"]
        ids = task["topics"]
        group = task["numbers"].split("-")
        sequence = int(section[-1]) - 1
        area = PROCESSES[sequence] if section.startswith("2.") else list(AREAS.values())[sequence]
        lead = (
            next(id for id in ids if id.startswith("6")) if section.startswith("3.1.") else ids[0]
        )
        for n in range(int(group[0]), 1 + int(group[-1])):
            assert (section, n) not in result
            result[section, n] = [
                f"{section} ({n})",
                STAGES.get(section[:3], "Übergreifend"),
                area,
                section,
                "–".join(group),
                lead,
                ", ".join(ids),
                task["task"],
            ]
    keys = [(s, i) for s, count in standards["counts"].items() for i in range(1, count + 1)]
    assert set(keys) == result.keys()
    return [result[key] for key in keys]


def save(book, path, weeks):
    # Keep binary churn out of the repository on unchanged exports.
    book.properties.created = STAMP
    book.properties.modified = STAMP
    memory = io.BytesIO()
    book.save(memory)
    with ZipFile(memory) as src, ZipFile(path, "w") as dest:
        for name in sorted(src.namelist()):
            data = src.read(name)
            if name == "docProps/core.xml":
                # Some openpyxl versions set the modification date while saving.
                data = re.sub(
                    rb"(<dcterms:modified[^>]*>)[^<]*", rb"\g<1>2026-12-01T00:00:00Z", data
                )
            dest.writestr(ZipInfo(name, STAMP.timetuple()[:6]), data, compress_type=ZIP_DEFLATED)
    loaded = load_workbook(path)
    for i, week in enumerate(weeks, 5):
        for column, key in [(6, "fixed"), (7, "estimate")]:
            value = loaded["Klasse 6"].cell(i, column).value
            assert value == timedelta(seconds=week[key])
    count = 0
    for s in loaded:
        assert s.auto_filter.ref == f"A4:{get_column_letter(s.max_column)}{s.max_row}"
        for row in s:
            for c in row:
                assert c.data_type != "f"
                link = c.hyperlink
                if not link:
                    continue
                count += 1
                if link.location:
                    target, address = link.location.split("!")
                    dest = loaded[target.strip("'")][address]
                    assert dest.value is not None, link
                    if address != "A1":
                        assert str(dest.value) == str(c.value), (
                            s.title,
                            c.coordinate,
                            c.value,
                            dest.value,
                        )
                else:
                    assert link.target in SOURCES.values()
    print("Arbeitsmappe", [(s.title, s.max_row - 4) for s in loaded], count, "Links")


def compose(data, path):
    book = Workbook()
    book.remove(book.active)
    book.properties.title = "Mathematik im Tal · Ascent 6–13"
    book.properties.creator = "Ascent · Lehrplanstudie"
    topics = {t["id"]: t for t in data["topics"]}
    target = {id: i for i, id in enumerate(topics, 5)}
    media = {w["code"]: i for i, w in enumerate(data["works"], 5)}
    first = {w["topic"]: i for i, w in enumerate(data["works"], 5) if w["n"] == 1}
    after = defaultdict(list)
    for edge in data["edges"]:
        after[edge["from"]].append(edge["to"])
    bounds = mapping(data["standards"])
    years = data["years"]
    weeks = data["weeks"]
    add = lambda *args: sheet(book, topics, *args)

    def jump(c, code):
        hyperlink(c, "'Lernweg'!A" + str(target[code]))

    def grade(t):
        return "5/6" if t["grade"] == "V" else t["grade"]

    links = [
        [
            "Jahresblicke",
            f"{len(years)} Perspektiven auf dieselbe Landschaft",
            "Die Jahreszahl öffnet den ersten Baustein. Für die Schlussfrage sollte eine eigene Begründung ohne Vorlage möglich sein.",
        ],
        [
            "Klasse 6",
            f"{len(weeks)} Wochen mit eigenen Versuchen",
            "Ein verschiebbarer Vorschlag. Im lokalen Player #wochen/6 öffnen. Die Seiten beziehen sich auf das Werkheft. Das Feldheft hat eigene Seitenzahlen. Die Lösungsspalte lässt sich ausblenden.",
        ],
        [
            "Lernweg",
            f"{sum(t['grade']!='V' for t in topics.values())} Bausteine und neun kurze Brücken",
            "V1 bis V9 sind verfügbare Einstiege. A bis F und G bis L teilen die beiden Jahreshälften. Bei L laufen mehrere Wege zusammen. Die erste Spalte führt zur eigenen Aufgabe.",
        ],
        [
            "Werke",
            f"{len(media)} Medien unter Science → Mathematics",
            "Die Position in der Playlist und der feste Code sind getrennt. Ein Code wie 6A13 öffnet das Werk in der Suche des lokalen Players. Die fachliche Einordnung folgt den einzelnen Werken.",
        ],
        [
            "Aufgaben",
            "Eine spätere Probe pro Baustein",
            "Frage, Hilfe und Lösung getrennt nutzen. Die Zahlen in Beispielaufgaben sind erdacht. Ein weiterer Versuch mit neuen Daten zeigt, ob die Idee trägt.",
        ],
        [
            "Verbindungen",
            f"{len(data['edges'])} konkrete Vorwissensfragen",
            "Nach Ziel filtern, um einen Einstieg vorzubereiten. Die Spalte „Früheres Werk“ führt zur passenden Darstellung. Den Pfad hinter die Adresse des lokalen Players setzen.",
        ],
        [
            "Abgleich BW",
            f"{len(bounds)} nummerierte Anforderungen",
            f"{len(data['standards']['prompts'])} Prüfimpulse, teils über mehrere Nummern. Die Zuordnung ist eine Arbeitshypothese. Eine Fundstelle belegt keine erreichte Kompetenz.",
        ],
    ]
    intro = add(
        "Start",
        "Mathematik im Tal    /    Arbeitsplan für Ascent",
        "Dezember 2026     ·     Unterrichtsentwurf für Klasse 6–13     ·     Unterstrichene Einträge sind Links.",
        [("Öffnen", 28), ("Enthält", 48), ("So lässt sich damit arbeiten", 94)],
        links
        + [
            [
                "BW G9 V3.0",
                "Fachplan des Gymnasiums · amtlicher Volltext",
                "Maßgeblich für Inhalte und Umfang ist die jeweilige Nummer im Original. Abschnitt 3.2.2 hat keine eigene Inhaltsnummer.",
            ],
            [
                "BW 1994",
                "Das frühere G9 · Klasse 6 auf S. 137–138",
                "Die Richtwerte geben Aufschluss über die Gewichtung von Teilbarkeit, Brüchen, Geometrie und Anwendungen. Wahlinhalte sind in eckigen Klammern markiert.",
            ],
            [
                "KMK Sek I",
                "Erster und Mittlerer Schulabschluss",
                "Dieser Lernweg ist ein eigenständiges Angebot. Prüfungswege je Schulart separat konkretisieren.",
            ],
            [
                "KMK Abitur",
                "Grundlegendes und erhöhtes Niveau",
                "A1 und A2 bezeichnen Matrizen und Geometrie, B1 und B2 Schätzen und Testen. Die Kennzeichnung im Lernweg bezeichnet Schwerpunkte.",
            ],
            [
                "Testkonvention",
                "Für die Aufgaben zu 3.5.5",
                "Die Binomialtests gehen von unabhängigen Bernoulli-Versuchen mit konstantem p aus. Sofern nichts anderes angegeben ist, das Niveau bei zweiseitigen Tests gleich auf die beiden Enden verteilen.",
            ],
            [
                "Vertiefung",
                "Ein Baustein kann Kerngedanken und Zusatzstoff enthalten.",
                "Bei 11A ist ε–N eine Vertiefung. Die folgenden Bausteine setzen nur die Grenzwertidee voraus. Die Schuljahre sind ein Vorschlag für die Erprobung.",
            ],
        ],
    )
    for i, (name, *_) in enumerate(links, 5):
        hyperlink(intro.cell(i, 1), f"'{name}'!A1")
    for i, (name, url) in enumerate(SOURCES.items(), 5 + len(links)):
        assert intro.cell(i, 1).value == name
        hyperlink(intro.cell(i, 1), url)
    s = add(
        "Jahresblicke",
        "Acht Jahre    /    Was wird mit jedem Jahr sichtbar?",
        "Die Jahreszahl führt zum ersten Thema des Jahres. Frühere Fragen kehren in neuen Zusammenhängen wieder.",
        [
            ("Klasse", 14),
            ("Leitfrage", 30),
            ("Situation", 39),
            ("Einstiegsprobe", 40),
            ("Beweis oder Begründung", 41),
            ("Was man jetzt anders sieht", 52),
        ],
        [[y[k] for k in ("grade", "question", "intro", "entry", "proof", "zoom")] for y in years],
        "B5",
        CLAY,
    )
    for i, y in enumerate(years, 5):
        hyperlink(s.cell(i, 1), "'Lernweg'!B" + str(target[str(y["grade"]) + "A"]))

    def practice(w):
        lines = [f"Nr. {q['no']} · S. {q['folio']}" for q in w["sheets"]]
        if "field" in w:
            start, end = w["field"]
            lines.append(f"Feldheft S. {start}–{end}")
        return "\n".join(lines) or "–"

    s = add(
        "Klasse 6",
        "Ein Jahr im Tal    /    Ein Vorschlag für vier Unterrichtsstunden pro Woche",
        "Filmzeit und geschätzte Zeit für die Interaktion in Minuten und Sekunden. Erklären, Zeichnen und eigene Versuche brauchen zusätzliche Zeit. Die Karte 6L ist für einen späteren Tag gedacht.",
        [
            ("Woche", 12),
            ("Thema", 12),
            ("Wochenthema", 27),
            ("Erst ausprobieren", 42),
            ("Werkcodes in Reihenfolge", 20),
            ("Filme", 12),
            ("Interaktion ca.", 16),
            ("Heftseiten", 21),
            ("Karte", 12),
            ("Später", 12),
            ("Zum Schluss", 40),
            ("Lösungsweg für danach", 46),
        ],
        [
            [
                w["number"],
                w.get("topic", "Frei"),
                w["title"],
                w["explore"],
                ", ".join(w["works"]) or "–",
                w["fixed"] / 86400,
                w["estimate"] / 86400,
                practice(w),
                w.get("recall", "–"),
                w.get("later", "–"),
                w["question"],
                w["solution"],
            ]
            for w in weeks
        ],
        "C5",
        CLAY,
    )
    for i, w in enumerate(weeks, 5):
        if "topic" in w:
            jump(s.cell(i, 2), w["topic"])
        for j in (6, 7):
            s.cell(i, j).number_format = "[mm]:ss"
        for j, field in [(9, "recall"), (10, "later")]:
            if field in w:
                hyperlink(s.cell(i, j), "'Aufgaben'!A" + str(target[w[field]]))

    schedule = add(
        "Lernweg",
        "Aufbau    /    Fachliche Abhängigkeiten",
        "Der Code führt zur Aufgabe, die Spalte „Erstes Werk“ zum ersten Werk. Der Schwerpunkt hilft beim Sortieren. Die einzelnen Medien können zu verschiedenen Fachgebieten gehören.",
        [
            ("Code", 12),
            ("Klasse", 13),
            ("Halbjahr", 14),
            ("Schwerpunkt", 26),
            ("Thema", 30),
            ("Erarbeitung", 51),
            ("Zuvor", 21),
            ("Direkt danach möglich", 27),
            ("Weg", 20),
            ("Werke", 12),
            ("Erstes Werk", 16),
        ],
        [
            [
                id,
                grade(t),
                "–" if t["grade"] == "V" else (1 if id[-1] < "G" else 2),
                AREAS[t["focus"]],
                t["title"],
                t["scope"],
                ", ".join(t["requires"]) or "–",
                ", ".join(after[id]) or "Freier Transfer",
                t.get("track", "Brücke"),
                t["count"],
                data["works"][first[id] - 5]["code"],
            ]
            for id, t in topics.items()
        ],
    )
    s = add(
        "Werke",
        "Science → Mathematics    /    Die Playlists in Abspielreihenfolge",
        "Die Nummer bezeichnet die Position im Thema. Der Code bleibt auch nach Einfügungen bestehen. Sekunden entsprechen der festen Laufzeit der Filme oder einer Schätzung für eigene Eingaben.",
        [
            ("Thema", 12),
            ("Nr.", 10),
            ("Code", 14),
            ("Titel", 36),
            ("Absicht", 21),
            ("Format", 23),
            ("Dauer", 15),
            ("Sekunden", 15),
            ("Einordnung in Ascent", 44),
            ("MSC 2020", 15),
            ("Inhalt", 62),
        ],
        [
            [
                w["topic"],
                w["n"],
                w["code"],
                w["title"],
                w["mode"],
                w["name"],
                "Fest" if w["film"] else "Geschätzt",
                w["seconds"],
                w["path"],
                w["msc"],
                w["brief"],
            ]
            for w in data["works"]
        ],
        "D5",
    )
    for i, w in enumerate(data["works"], 5):
        jump(s.cell(i, 1), w["topic"])
    a = add(
        "Aufgaben",
        "Erproben    /    Kann ich es selbst erklären?",
        "Die Aufgabe prüft jeweils einen Ausschnitt. Die letzte Spalte enthält die Lösung. Der Code führt zurück zum Lernweg.",
        [
            ("Code", 12),
            ("Klasse", 13),
            ("Thema", 34),
            ("Frage oder Auftrag", 54),
            ("Bei Bedarf", 39),
            ("Ergebnis und Begründung", 62),
        ],
        [
            [id, grade(t), t["title"], t["task"], t["hint"], t["solution"]]
            for id, t in topics.items()
        ],
        "B5",
        CLAY,
    )
    for id, i in target.items():
        hyperlink(schedule.cell(i, 1), "'Aufgaben'!A" + str(i))
        hyperlink(schedule.cell(i, 11), "'Werke'!C" + str(first[id]))
        jump(a.cell(i, 1), id)
    s = add(
        "Verbindungen",
        "Vorwissen    /    Ein Gedanke trägt den nächsten",
        "Die Aufgabe prüft, welche Idee im Ziel gebraucht wird. Die frühere Darstellung ist über den Werkcode auffindbar. Die konkrete Animation und die Eingabefelder laufen im Player.",
        [
            ("Von", 12),
            ("Nach", 12),
            ("Früheres Werk", 16),
            ("Ziel der Frage", 32),
            ("Frage und Eingaben", 65),
            ("Bei Bedarf", 34),
            ("Begründung", 45),
            ("Was im nächsten Thema trägt", 43),
            ("Pfad im Player", 29),
        ],
        [
            [
                e[c]
                for c in (
                    "from",
                    "to",
                    "source",
                    "goal",
                    "task",
                    "hint",
                    "solution",
                    "transfer",
                    "key",
                )
            ]
            for e in data["edges"]
        ],
        "D5",
        CLAY,
    )
    for i, e in enumerate(data["edges"], 5):
        jump(s.cell(i, 1), e["from"])
        jump(s.cell(i, 2), e["to"])
        hyperlink(s.cell(i, 3), "'Werke'!C" + str(media[e["source"]]))
    s = add(
        "Abgleich BW",
        "Baden-Württemberg    /    Bildungsplan Gymnasium V3.0",
        "Jede Nummer erscheint einmal. Ein gemeinsamer Impuls wiederholt sich für die zugehörigen Nummern. Für die Stufe 5/6 führt der Einstieg direkt zum Thema der sechsten Klasse.",
        [
            ("Fundstelle", 20),
            ("Stufe", 19),
            ("Bereich", 28),
            ("Abschnitt", 16),
            ("Gruppe", 15),
            ("Einstieg", 14),
            ("Alle Bezüge", 27),
            ("Prüfimpuls für die Gruppe", 82),
        ],
        bounds,
        "C5",
    )
    for i, r in enumerate(bounds, 5):
        jump(s.cell(i, 6), r[5])
    save(book, path, weeks)
