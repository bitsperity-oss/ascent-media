"""Produce the two OFL subsets for the German mathematics edition only.

Run from repository root with fontTools 4.59.1 + Brotli. Not a build dependency.
The URLs are stable. The family names of the modified faces are Tal Sans
and Tal Text. Keep the two original copyright and OFL files with the work.
"""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

source = Path("shared/together/public/fonts")
target = Path("shared/math/type")
target.mkdir(parents=True, exist_ok=True)

for filename, family in (("plex-sans", "Tal Sans"), ("fraunces", "Tal Text")):
    path = source / (filename + ".woff2")
    face = TTFont(path, recalcTimestamp=False)
    # Keep German, other western European accents, Greek, punctuation,
    # combining marks and every symbol or mathematical sign in the source.
    keep = {n for n in face.getBestCmap() if n <= 0xff or 0x300 <= n <= 0x3ff or n >= 0x2000}
    keep.update(map(ord, "ıŒœŠšŸŽžƒŁłČčğřİŃńŚśŻżŹźŰűŶŷŴŵĈĉĜĝĤĥĴĵŜŝẞ"))
    options = subset.Options()
    options.name_IDs = ["*"]
    options.name_languages = ["*"]
    options.layout_features = ["*"]
    options.recalc_timestamp = False
    cut = subset.Subsetter(options)
    cut.populate(unicodes=keep)
    cut.subset(face)
    if filename == "plex-sans":
        # CSS in the player only ever asks for the native width.
        instantiateVariableFont(face, {"wdth": 100}, inplace=True)
    compact = family.replace(" ", "")
    names = {1: family, 2: "Regular", 3: "1.0;Tal;" + compact,
             4: family, 6: compact, 16: family, 17: "Regular", 25: compact}
    for record in face["name"].names:
        if record.nameID in names:
            record.string = names[record.nameID].encode(record.getEncoding())
    dest = target / path.name
    face.save(dest)
    test = TTFont(dest)
    assert test["name"].getDebugName(1) == family
    assert set(test.getBestCmap()) == set(face.getBestCmap())
    missing = set(TTFont(path).getBestCmap()) - set(test.getBestCmap())
    for glob in ("src/m[01v]*/**/*.js", "src/m[01v]*/about.json", "shared/math/**/*.js",
                 "tools/math/**/*.js", "vision/mathematik/**/*.json"):
        for src in Path(".").glob(glob):
            used = set(map(ord, src.read_text("utf-8")))
            assert not used.intersection(missing), (str(src), used.intersection(missing))
    print(f"{family}: {path.stat().st_size} → {dest.stat().st_size} Bytes")
