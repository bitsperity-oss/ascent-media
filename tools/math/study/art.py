"""Illustrations for the study. All curves use the same units as the example."""

import math


def landscape():
    paths = []
    for x, y, h in [
        (40, 192, 55),
        (69, 181, 74),
        (100, 191, 42),
        (164, 205, 51),
        (188, 209, 36),
        (522, 185, 46),
        (568, 173, 54),
        (598, 180, 76),
        (621, 164, 50),
        (642, 187, 86),
        (532, 204, 73),
        (514, 219, 38),
        (120, 211, 89),
        (80, 208, 92),
        (18, 207, 110),
    ]:
        pts = [(x, y - h)]
        for sign, ind in [(1, [1, 2, 3]), (-1, [3, 2, 1])]:
            for i in ind:
                p = [
                    (x + sign * h * (0.045 * i + 0.04), y - h * (1 - 0.27 * i)),
                    (x + sign * h * 0.034 * i, y - h * (1 - 0.25 * i)),
                ]
                pts.extend(p if sign == 1 else p[::-1])
        paths.append(
            f'<polygon fill="#234f45" points="{" ".join(str(a)+","+str(b) for a,b in pts)}"/><path stroke="#234f45" stroke-width="2.4" d="M{x} {y}v-{h*.53}"/>'
        )
    return (
        """<svg viewBox="0 0 664 242" class="view" aria-hidden="true">
 <rect width="664" height="242" fill="#f3e8cd"/><circle cx="406" cy="68" r="44" fill="#dfa45c"/>
 <path fill="#d4cda9" d="M0 35L103 64 148 47 230 87 287 38 308 54 329 48 416 98 521 41 565 63 664 10V242H0Z"/>
 <path fill="#9ea885" d="M0 49Q57 54 130 90T296 114Q391 76 454 92T664 46V210H0Z"/>
 <path fill="#698971" d="M0 64Q119 80 202 118C237 137 317 146 360 130 Q516 69 664 98V229H0Z"/>
 <path fill="#406e60" d="M0 122Q141 93 227 144C329 204 427 101 664 119V223H0Z"/>
 <path fill="#94b7a8" d="M0 174Q125 185 220 166C269 153 346 166 410 151Q483 144 664 164V242H0Z"/>
 <path fill="#214d42" d="M0 162Q244 216 258 242H0ZM383 242Q488 182 664 152V242Z"/>"""
        + "".join(paths)
        + """
 <path stroke="#f8eaca" stroke-width="2" d="M266 189h95m-69 17h87m-93 17h39m33-45h40m-41 54h-20m-97-55h33"/>
 <g fill="none" stroke="#fdf1dc" stroke-width="1.6"><path d="M54 93L278 27 581 119M54 93L581 119" opacity=".8"/><path d="M199 49q6 18 2 50" stroke-dasharray="3 4"/></g>
 <g fill="#fdf1dc"><circle cx="54" cy="93" r="4"/><circle cx="278" cy="27" r="5"/><circle cx="581" cy="119" r="4"/></g>
 </svg>"""
    )


def water():
    return """<svg class="case" viewBox="0 0 660 138" role="img" aria-label="Bei halber Höhe stehen 20 Liter im Zylinder und 5 Liter im Kegel. Erst bei 79,4 Prozent der Höhe enthält der Kegel 20 Liter.">
 <path stroke="#e6d1b3" d="M0 0H660V138H0Z" fill="#faf2df"/>
 <g fill="#68a79e"><path d="M31 59h60.0444v43H31Z"/><path d="M242 59h52l-26 43Z"/><path d="M438.7 33.745h82.55L480 102Z"/></g>
 <g stroke="#274c43" fill="none" stroke-width="2"><path d="M31 16v86h60.0444V16M216 16l52 86 52-86M428 16l52 86 52-86"/></g>
 <path stroke="#ac5a38" stroke-width="1.5" stroke-dasharray="4 3" d="M21 59h81m120 0h90m124-25.255h95"/>
 <g font-size="15" font-weight="bold" fill="#234f46"><text x="114" y="52">½ Höhe</text><text x="114" y="73">20 l</text><text x="325" y="52">½ Höhe</text><text x="325" y="73">5 l</text><text x="543" y="52">79,4 % Höhe</text><text x="543" y="73">20 l</text></g>
 <g fill="#5e6251" font-size="13"><text x="30" y="124">Zylinder · 40 l</text><text x="224" y="124">Kegel · 40 l</text><text x="443" y="124">Kegel · 40 l</text></g></svg>"""


def curve():
    def volume(t, cap):
        free = 5 + 4 * t - 0.5 * t * t
        maximum = 5 + 4 * min(t, 4) - 0.5 * min(t, 4) ** 2
        return free - max(0, maximum - cap)

    def line(t, maxV):
        return f"{65+86*t:.2f},{126-(volume(t,maxV)-5)*12:.2f}"

    assert volume(0, 12) == 5 and volume(6, 12) == 10 and volume(6, 14) == 11
    assert all(
        abs(
            volume(t / 100, 12)
            - (
                5 + 4 * t / 100 - 0.5 * (t / 100) ** 2
                if t / 100 < 4 - math.sqrt(2)
                else 12
                if t <= 400
                else 12 - 0.5 * (t / 100 - 4) ** 2
            )
        )
        < 1e-10
        for t in range(601)
    )
    assert line(6, 12) == "581.00,66.00" and line(6, 14) == "581.00,54.00"
    paths = [" ".join(line(t / 100, m) for t in range(601)) for m in (14, 12)]
    return f"""<svg class="case" viewBox="0 0 660 158" role="img" aria-label="Mit einer Grenze von zwölf Litern endet die Kurve bei zehn statt elf Litern."><rect width="660" height="158" fill="#eef1e6"/>
 <path d="M65 16V126H581M65 42H581" fill="none" stroke="#9eab9e"/>
 <polyline stroke="#a9572e" fill="none" stroke-dasharray="5 4" stroke-width="2.5" points="{paths[0]}"/>
 <polyline stroke="#106a62" fill="none" stroke-width="3" points="{paths[1]}"/>
 <g font-size="13" fill="#234f46"><text x="12" y="46">12 l</text><text x="20" y="130">5 l</text>
 <text x="63" y="145">0</text><text x="405" y="145">4</text><text x="572" y="145">6 min</text>
 <text x="93" y="24">Grenze des Beckens</text><text x="364" y="20" fill="#994025">1 l Überlauf</text>
 <text x="592" y="56" fill="#994025">11 l</text><text x="592" y="74">10 l</text><text x="300" y="95">Mit Überlauf</text><text x="300" y="114" fill="#994025">Ohne Kapazitätsgrenze</text></g>
 <path d="M270 91h23" stroke="#106a62" stroke-width="3"/><path d="M270 110h23" stroke="#a9572e" stroke-dasharray="5 3" stroke-width="2.5"/></svg>"""


def stones():
    out = '<svg class="case" viewBox="0 0 660 112" role="img" aria-label="Ein Stein wechselt vom größten zum kleinsten Stapel. Alle drei Stapel enthalten jetzt fünf Steine."><rect width="660" height="112" fill="#f4eedf"/>'
    for j in range(6):
        x = 65 + 67 * j + (180 if j > 2 else 0)
        for n in range([4, 5, 6, 5, 5, 5][j]):
            fill = (
                "#ab562c"
                if (j, n) in [(2, 5), (3, 4)]
                else ["#3d7162", "#76a195", "#558575"][j % 3]
            )
            out += f'<rect x="{x-26}" y="{81-13*n}" width="52" height="11" rx="5.5" fill="{fill}"/>'
    return (
        out
        + '<path d="M207 14Q300 -9 442 24l-8-7m8 7l-11 3" fill="none" stroke="#ab562c" stroke-width="2"/><text font-size="19" x="283" y="76" fill="#234f46">4 + 5 + 6 = 3 · 5</text></svg>'
    )
