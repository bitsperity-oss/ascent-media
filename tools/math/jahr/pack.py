"""Package the pupil's offline year and printable sheets after both exports succeed."""

from io import BytesIO
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

# Never walk the output folder. It also contains the adult guide and may
# hold personal notes or older editions on the machine preparing the copy.
PAPER = ("Erste-Runde", "Werkheft-6", "Karten-6", "Feldheft-6")

START = """Mathematik im Tal   ·   Klasse 6
Ascent   ·   Science → Mathematics

Öffne nach dem Entpacken die Datei Klasse-6.html in deinem Browser.
Du kannst ohne Internet loslegen. Ein Blatt und ein Stift genügen.

Mit den Bohnen beginnen

Nimm eine Handvoll Bohnen oder kleine Steine. Wie könntest du sie so
hinlegen, dass jemand anderes die Anzahl leicht prüfen kann?
Probier es aus. Wähle dann „Mit den Bohnen beginnen“.

Hören und mitlesen

Wähle „Film starten“, wenn du bereit bist. Siehst du die Taste „Stimme“?
Damit schaltest du die Erzählerin ein oder aus. Mit dem Lautsprecher
schaltest du alle Töne aus oder wieder ein.

Manche Szenen erzählen nur mit Bild und Geräuschen. Unter „Mitlesen“
kannst du die Erklärung nachlesen und an eine Stelle im Film springen.
Bei Aufgaben mit „Anhören“ liest dir die Erzählerin die Einstiegsfrage vor.

Du hast eine Frage aus der Schule?

Gib in der Suche ein Wort aus deinem Heft ein, zum Beispiel „Brüche“.
Schreib vor dem Schließen das kurze Kürzel wie 6A02 auf dein Blatt.
Die Suche führt dich wieder dorthin. Wenn du das Fenster schließt
oder die Seite neu lädst, verschwinden deine Antworten.

Wenn du auf Papier arbeiten möchtest

Für heute reicht Seite 1 von Erste-Runde.pdf. Heb die zweite für
einen anderen Tag auf. Im Werkheft findest du Aufgaben zu allen Themen,
im Feldheft Versuche und in Karten-6.pdf zwölf Rätsel zum Ausschneiden.

Drucke die Seiten, die du brauchst, auf A4 in Originalgröße (100 %).
Erste Runde, Karten und Feldheft am besten einseitig drucken.
"""


def pack(folder):
    files = {
        "Klasse-6.html": (folder / "Klasse-6.html").read_bytes(),
        "Zum Einstieg.txt": START.replace("\n", "\r\n").encode("utf-8-sig"),
    }
    for name in PAPER:
        files[f"Papier/{name}.pdf"] = (folder / f"{name}.pdf").read_bytes()

    # Fixed ZIP metadata keeps local paths, file permissions and times out.
    data = BytesIO()
    with ZipFile(data, "w") as archive:
        for name, content in files.items():
            entry = ZipInfo(name)
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, content, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(data) as archive:
        if archive.namelist() != list(files) or any(archive.read(k) != v for k, v in files.items()):
            raise ValueError("Die Ausgabe stimmt nicht mit den Vorlagen überein.")

    output = folder / "Mathematik-6.zip"
    output.write_bytes(data.getvalue())
    return output


if __name__ == "__main__":
    path = pack(Path(__file__).resolve().parents[3] / ".look" / "math" / "Klasse6")
    print(f"{path} · {path.stat().st_size} Bytes")
