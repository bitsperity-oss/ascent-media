"""Typeset the editorial study and build the accompanying workbook."""

import json
from pathlib import Path
import re
import sys
import markdown

import art
from workbook import compose

RUNNING_HEADS = {
    2: "Lehrplanstudie",
    5: "Historischer Vergleich",
    9: "Lehrpläne und Forschung",
    12: "Aufbau",
    20: "Jahrespläne",
    21: "Wege zum Abschluss",
    25: "Ausgearbeitete Beispiele",
    27: "Lerngestaltung",
    29: "Prüfung und Erprobung",
}
CONTENTS = {3: "Geschichte", 10: "Überblick", 13: "Jahrespläne", 22: "Beispiele", 28: "Abgleich"}


def document(data):
    pages = data["markdown"].strip().split("\n---\n")
    assert len(pages) == max(RUNNING_HEADS)
    css = Path(__file__).with_name("paper.css").read_text(encoding="utf-8")
    out = [
        '<!doctype html><html lang="de"><head><meta charset="UTF-8">'
        "<title>Mathematik im Tal · Ascent 6–13</title><style>",
        css,
        "</style></head><body>",
    ]
    for number, source in enumerate(pages, 1):
        title = next(t for last, t in RUNNING_HEADS.items() if number <= last)
        page_type = "grade" if 13 <= number <= 20 else "essay"
        text = markdown.markdown(source, extensions=["tables"])
        if number == 1:
            text = text.replace("</p>", "</p>" + art.landscape(), 1)
            text += (
                '<nav class="index">'
                + "".join(f'<a href="#p{i}">{s} · {i:02}</a>' for i, s in CONTENTS.items())
                + "</nav>"
            )
        if number == 22:
            assert "6A · Was verrät" in text
            images = "".join(
                f"<figure>{svg}<figcaption>{formula}</figcaption></figure>"
                for svg, formula in zip(data["beans"], ["7 · 5 + 2 = 37", "3 · 10 + 7 = 37"])
            )
            text = text.replace("</p>", '</p><div class="pair">' + images + "</div>", 1)
        if number == 23:
            assert "Drei" in text or "Stein" in text
            text = text.replace("</p>", "</p>" + art.stones(), 1)
        if number == 24:
            assert "Kerbe im Fass" in text
            text = text.replace("</h3>", "</h3>" + art.water(), 1)
        if number == 25:
            assert "Abschlussaufgabe" in text
            text = text.replace("</p>", "</p>" + art.curve(), 1)
        text = re.sub(r'<a href="Mathematik.xlsx">([^<]+)</a>', r"\1 „Mathematik.xlsx“", text)
        text = re.sub(r"<h2>Klasse (\d+) · ", r"<h2><span>Klasse \1</span>", text)
        out.append(
            f'<section id="p{number}" class="{page_type}">'
            f"<header><b>ASCENT &nbsp; / &nbsp; MATHEMATIK</b><span>{title}</span></header>"
            f'<main>{text}</main><footer><a href="#p1">Mathematik im Tal &nbsp; · &nbsp; 6–13</a>'
            f"<span>{number:02} &nbsp; / &nbsp; {len(pages)}</span></footer></section>"
        )
    return "".join(out) + "</body></html>"


if __name__ == "__main__":
    data = json.load(sys.stdin)
    directory = Path(sys.argv[1])
    html = document(data)
    (directory / "Mathematik.html").write_text(html, encoding="utf-8")
    compose(data, directory / "Mathematik.xlsx")
