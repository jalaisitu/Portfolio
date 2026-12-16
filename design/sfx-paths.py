"""Turn manga sound effects (katakana) into SVG paths for src/data/sfx.js.

The site draws each sound effect as a path, so no font file ships. The
glyphs come from Yuji Boku (SIL Open Font License 1.1, Google Fonts:
github.com/google/fonts/tree/main/ofl/yujiboku), which allows this use.

Needs fontTools (pip install fonttools). Run:
  python3 design/sfx-paths.py YujiBoku-Regular.ttf out.json ドン ゴゴゴ バッ シーン

The JSON maps each word to {viewBox, d}; paste it into src/data/sfx.js.

With --vertical each word becomes one top-to-bottom column, all with the same
width, as used by the quote in src/data/quote.js:
  python3 design/sfx-paths.py --vertical YujiBoku-Regular.ttf out.json 天下無双とは ただの言葉
"""

import json, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

args = [a for a in sys.argv[1:] if a != "--vertical"]
vertical = "--vertical" in sys.argv
font_path, out_path = args[0], args[1]
words = args[2:]
font = TTFont(font_path)
cmap = font.getBestCmap(); gs = font.getGlyphSet(); upm = font["head"].unitsPerEm
result = {}
for word in words:
    pen = SVGPathPen(gs); bounds = BoundsPen(gs); x = 0
    if vertical:
        for row, ch in enumerate(word):
            name = cmap.get(ord(ch))
            if name is None:
                raise SystemExit(f"missing glyph {ch!r}")
            offset = ((upm - gs[name].width) / 2, (row + 0.88) * upm)
            gs[name].draw(TransformPen(pen, (1, 0, 0, -1, *offset)))
        result[word] = {"viewBox": f"0 0 {upm} {len(word) * upm}", "d": pen.getCommands()}
        continue
    for ch in word:
        name = cmap.get(ord(ch))
        if name is None:
            raise SystemExit(f"missing glyph {ch!r}")
        # Flip Y (fonts are y-up, SVG is y-down) and advance along x.
        gs[name].draw(TransformPen(pen, (1, 0, 0, -1, x, 0)))
        gs[name].draw(TransformPen(bounds, (1, 0, 0, -1, x, 0)))
        x += gs[name].width * 0.92  # Slightly tighter than the font's spacing.
    xmin, ymin, xmax, ymax = bounds.bounds
    pad = upm * 0.04
    result[word] = {"viewBox": f"{xmin - pad:.0f} {ymin - pad:.0f} {xmax - xmin + 2 * pad:.0f} {ymax - ymin + 2 * pad:.0f}", "d": pen.getCommands()}
json.dump(result, open(out_path, "w"), ensure_ascii=False)
print({w: (len(v["d"]), v["viewBox"]) for w, v in result.items()})
