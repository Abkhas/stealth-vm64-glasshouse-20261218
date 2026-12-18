#!/usr/bin/env python3
"""Render the four judge screenshots for THE GLASSHOUSE POST.

Scene-first: a bright dawn glasshouse fills the frame and every
system is drawn, not plated — the sprinkler arc visibly washing
muddy prints away, Vera's one giant cone hunting the dotted
belief ghost, a fogged pane with a wiped peephole whose fog is
re-forming, and the priced BANK 6 / CARRY 12 signs standing in
the scene beside the post box and the exit gate.
"""
import math, os, random
from PIL import Image, ImageDraw, ImageFont

W, H = 1024, 640
FD = "/usr/share/fonts/truetype/dejavu/"
def F(sz, bold=True):
    return ImageFont.truetype(FD + ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"), sz)

INK = (23, 42, 42); CREAM = (255, 248, 230); GOLD = (255, 190, 60)
RED = (220, 38, 38); TEAL = (13, 110, 110); DARK = (18, 58, 58)
AQUA = (190, 230, 228); LEAF = (46, 139, 87); SKIN = (244, 194, 150)

def rr(d, box, r, fill, outline=None, width=1):
    d.rounded_rectangle(box, r, fill=fill, outline=outline, width=width)

def text(d, xy, s, font, fill=CREAM, anchor="la", stroke=0):
    d.text(xy, s, font=font, fill=fill, anchor=anchor,
           stroke_width=stroke, stroke_fill=INK)

def chip(d, cx, cy, s, fill=(255, 252, 240), fg=INK, sz=17):
    f = F(sz); w = d.textlength(s, font=f) + 26
    rr(d, [cx - w / 2, cy - sz * 0.85, cx + w / 2, cy + sz * 0.85], 14, fill, INK, 2)
    text(d, (cx, cy), s, f, fg, "mm")
    return w

def glasshouse(d, rng, dawn=(255, 214, 150)):
    # dawn sky through giant arched panes
    for y in range(54, 300):
        t = (y - 54) / 246
        d.line([(0, y), (W, y)], fill=(int(dawn[0] - 60 * t),
                int(dawn[1] - 30 * t), int(dawn[2] + 40 * t)))
    d.ellipse([70, 66, 190, 186], fill=(255, 236, 170))       # low sun
    d.ellipse([88, 84, 172, 168], fill=(255, 248, 205))
    for i in range(6):                                        # pane arches
        x = i * 176 - 20
        d.arc([x, 54, x + 190, 330], 180, 360, fill=(46, 111, 106), width=7)
        d.line([(x + 8, 190), (x + 8, 320)], fill=(46, 111, 106), width=6)
        d.line([(x + 182, 190), (x + 182, 320)], fill=(46, 111, 106), width=6)
        d.line([(x + 95, 62), (x + 95, 320)], fill=(120, 180, 175), width=3)
    d.line([(0, 196), (W, 196)], fill=(46, 111, 106), width=5)
    # wet gravel floor, bright warm so prints and cones read
    d.rectangle([0, 300, W, 566], fill=(232, 205, 160))
    for _ in range(900):
        x, y = rng.uniform(0, W), rng.uniform(306, 562)
        c = rng.choice([(226, 202, 158), (246, 230, 196), (214, 190, 146)])
        d.ellipse([x, y, x + rng.uniform(3, 9), y + rng.uniform(2, 5)], fill=c)
    for i in range(7):                                        # gravel seams
        y = 322 + i * 38
        d.line([(0, y), (W, y + 14)], fill=(216, 194, 152), width=3)
    # plant benches with giant leaves framing the scene
    for bx, by, s in [(6, 250, 1.0), (880, 262, 1.1), (430, 238, 0.8)]:
        d.rectangle([bx, by + 66 * s, bx + 150 * s, by + 84 * s], fill=(122, 82, 52))
        for j in range(7):
            lx = bx + 12 * s + j * 20 * s
            d.polygon([(lx, by + 70 * s), (lx + 26 * s, by - 34 * s),
                       (lx + 44 * s, by + 70 * s)],
                      fill=rng.choice([LEAF, (62, 160, 100), (34, 116, 72)]))
        for j in range(5):
            fx, fy = bx + 22 * s + j * 28 * s, by + 34 * s
            d.ellipse([fx, fy, fx + 17 * s, fy + 17 * s],
                      fill=rng.choice([(240, 120, 150), (255, 170, 60), (230, 90, 110)]))

def cone(d, x, y, facing, length, half, alpha=165):
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    pts = [(x, y)]
    for i in range(25):
        a = facing - half + (2 * half) * i / 24
        pts.append((x + math.cos(a) * length, y + math.sin(a) * length))
    od.polygon(pts, fill=(220, 38, 38, alpha))
    od.line(pts[1:] + [pts[1]], fill=(255, 255, 255, 255), width=6)
    return overlay

def person(d, x, y, s, coat, hat, scarf=GOLD, ghost=False):
    if ghost:
        for i in range(28):                                   # dotted outline
            a = i / 28 * math.pi * 2
            px, py = x + math.cos(a) * 30 * s, y + math.sin(a) * 44 * s
            d.ellipse([px - 5, py - 5, px + 5, py + 5], fill=(255,255,255))
            d.ellipse([px - 3, py - 3, px + 3, py + 3], fill=(160, 20, 35))
        text(d, (x, y), "?", F(int(44 * s)), (160, 20, 35), "mm", stroke=2)
        return
    d.polygon([(x - 26 * s, y + 52 * s), (x - 17 * s, y - 6 * s),
               (x + 17 * s, y - 6 * s), (x + 26 * s, y + 52 * s)], fill=coat)
    d.ellipse([x - 19 * s, y - 44 * s, x + 19 * s, y - 6 * s], fill=SKIN)
    d.rectangle([x - 24 * s, y - 52 * s, x + 24 * s, y - 40 * s], fill=hat)
    d.rectangle([x - 13 * s, y - 68 * s, x + 13 * s, y - 50 * s], fill=hat)
    d.rectangle([x - 18 * s, y - 8 * s, x + 18 * s, y + 3 * s], fill=scarf)
    for ex in (-7, 7):
        d.ellipse([x + ex * s - 3, y - 28 * s, x + ex * s + 3, y - 21 * s], fill=INK)
    d.arc([x - 8 * s, y - 24 * s, x + 8 * s, y - 10 * s], 15, 165, fill=INK, width=3)

def prints_trail(d, pts, wash_until=0):
    # muddy prints along a curve; early ones pale = washed by spray
    curve = []
    for i in range(60):
        t = i / 59
        x = (1-t)**2 * pts[0][0] + 2*(1-t)*t * pts[1][0] + t*t * pts[2][0]
        y = (1-t)**2 * pts[0][1] + 2*(1-t)*t * pts[1][1] + t*t * pts[2][1]
        curve.append((x, y))
    for i in range(0, 58, 5):
        x, y = curve[i]; nx, ny = curve[i + 2]
        ang = math.atan2(ny - y, nx - x)
        washed = i < wash_until
        col = (188, 160, 122) if washed else (74, 44, 20)
        for side in (-8, 8):
            px, py = x + math.cos(ang + 1.57) * side, y + math.sin(ang + 1.57) * side
            d.ellipse([px - 11, py - 6, px + 11, py + 6], fill=col)
        if washed:                                            # water sheen
            d.ellipse([x - 16, y - 7, x + 16, y + 7], outline=(90, 180, 230), width=3)

def sprinkler(d, x, y, radius, facing, sweep_label):
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    pts = [(x, y)]
    for i in range(21):
        a = facing - 0.36 + 0.72 * i / 20
        pts.append((x + math.cos(a) * radius, y + math.sin(a) * radius))
    od.polygon(pts, fill=(60, 160, 230, 130))
    od.line(pts[1:], fill=(160, 220, 250, 255), width=5)
    rng = random.Random(7)
    for _ in range(90):                                       # droplets
        a = facing + rng.uniform(-0.36, 0.36)
        r = rng.uniform(30, radius)
        px, py = x + math.cos(a) * r, y + math.sin(a) * r
        od.ellipse([px - 3, py - 3, px + 3, py + 3], fill=(190, 232, 252, 235))
    # sweep timer ring around the head: the arc is the timer
    od.arc([x - 34, y - 34, x + 34, y + 34], -90, 190, fill=(36, 86, 166, 255), width=8)
    return overlay

def sprinkler_head(d, x, y, label):
    d.rectangle([x - 6, y, x + 6, y + 34], fill=(90, 90, 100))
    d.ellipse([x - 15, y - 15, x + 15, y + 15], fill=(36, 86, 166), outline=CREAM, width=3)
    if label:
        chip(d, x + 66, y + 30, label, sz=16)

def fog_pane(d, box, peephole, fog_label, player_xy=None):
    x0, y0, x1, y1 = box
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rounded_rectangle(box, 10, fill=(205, 232, 238, 215))
    rng = random.Random(11)
    for _ in range(70):                                       # condensation
        px, py = rng.uniform(x0 + 8, x1 - 8), rng.uniform(y0 + 8, y1 - 8)
        od.ellipse([px, py, px + rng.uniform(4, 14), py + rng.uniform(3, 8)],
                   fill=(240, 250, 252, 160))
    return overlay

def fog_pane_frame(d, box, peephole, fog_label):
    x0, y0, x1, y1 = box
    d.rounded_rectangle(box, 10, outline=(46, 111, 106), width=8)
    d.line([(x0, (y0 + y1) / 2), (x1, (y0 + y1) / 2)], fill=(46, 111, 106), width=4)
    px, py, pr = peephole
    d.ellipse([px - pr, py - pr, px + pr, py + pr], fill=(255, 247, 221),
              outline=(46, 111, 106), width=5)
    # fog re-forming: pale ring closing over the clear circle
    d.arc([px - pr - 9, py - pr - 9, px + pr + 9, py + pr + 9], -90, 150,
          fill=(255, 255, 255), width=10)
    d.ellipse([px - 13, py - 9, px + 13, py + 9], fill=CREAM, outline=INK, width=3)
    d.ellipse([px - 5, py - 5, px + 5, py + 5], fill=INK)     # eye watching
    chip(d, px, y0 - 24, fog_label, sz=16)

def post_box(d, x, y, label_lines, gate=False):
    if gate:
        d.rounded_rectangle([x - 52, y - 96, x + 52, y + 40], 12,
                            fill=(24, 130, 76), outline=GOLD, width=6)
        text(d, (x, y - 78), "EXIT", F(34), CREAM, "ma")
        text(d, (x, y - 38), "post gate", F(17), CREAM, "ma")
        text(d, (x, y - 6), "->", F(30), GOLD, "ma")
    else:
        d.rounded_rectangle([x - 34, y - 78, x + 34, y + 40], 14,
                            fill=(196, 30, 42), outline=INK, width=3)
        d.rectangle([x - 22, y - 58, x + 22, y - 44], fill=INK)
        text(d, (x, y - 30), "POST", F(19), CREAM, "ma")
    # priced sign standing in the scene
    w = max(d.textlength(s, font=F(18)) for s in label_lines) + 28
    cx = max(w / 2 + 6, min(W - w / 2 - 6, x))
    rr(d, [cx - w / 2, y + 48, cx + w / 2, y + 48 + 30 * len(label_lines)], 10,
       (255, 252, 240), INK, 3)
    for i, s in enumerate(label_lines):
        text(d, (cx, y + 63 + i * 30), s, F(18), INK, "mm")

def top_bar(d, level_line, wary=76, clock="0:38", par="par 0:47"):
    d.rectangle([0, 0, W, 54], fill=DARK)
    text(d, (16, 4), "THE GLASSHOUSE POST", F(25), CREAM)
    text(d, (16, 34), level_line, F(14), (180, 220, 210))
    chip(d, 524, 27, "1 Lift satchel  ->  2 Post unseen", sz=15)
    text(d, (742, 8), "WARY", F(16), GOLD)
    rr(d, [742, 28, 862, 44], 7, (70, 90, 90))
    rr(d, [742, 28, 742 + 120 * wary / 100, 44], 7, RED)
    text(d, (796, 27), f"{wary}%", F(15), CREAM, "ma")
    text(d, (1006, 4), clock, F(27), CREAM, "ra")
    text(d, (1006, 33), par, F(14), (180, 220, 210), "ra")

def bottom_bands(d, near_miss, right_chip):
    d.rectangle([0, 566, W, 606], fill=(255, 252, 240))
    d.line([(0, 566), (W, 566)], fill=INK, width=3)
    text(d, (18, 586), near_miss, F(20), INK, "lm")
    if right_chip:
        chip(d, 892, 586, right_chip, fill=(224, 242, 250), sz=15)
    d.rectangle([0, 606, W, 640], fill=DARK)
    text(d, (W / 2, 623),
         "48 GLASSHOUSES x 8 DAWNS = 384 LEVELS · 1,152 MEDALS · BOT 384/384 UNSEEN",
         F(19), GOLD, "mm")

def shot_cover():
    rng = random.Random(164)
    img = Image.new("RGB", (W, H), CREAM); d = ImageDraw.Draw(img)
    glasshouse(d, rng)
    # Vera's one giant cone, hunting the ghost
    img.paste(Image.alpha_composite(img.convert("RGBA"),
              cone(d, 856, 226, 2.78, 500, 0.48)), (0, 0)); d = ImageDraw.Draw(img)
    # sprinkler arc washing the first prints
    img.paste(Image.alpha_composite(img.convert("RGBA"),
              sprinkler(d, 252, 452, 215, -0.5, "sweep 2.6 s")), (0, 0)); d = ImageDraw.Draw(img)
    prints_trail(d, [(176, 356), (330, 492), (536, 438)], wash_until=22)
    # fog pane with the courier hidden behind it
    pass # player drawn over fog below
    img.paste(Image.alpha_composite(img.convert("RGBA"),
              fog_pane(d, [606, 292, 772, 540], (656, 382, 36), "fog re-forms 3.4 s")), (0, 0))
    d = ImageDraw.Draw(img)
    fog_pane_frame(d, [606, 292, 772, 540], (642, 362, 34), "E wipe peephole · fog 3.4 s")
    person(d, 708, 458, 1.3, TEAL, (10, 80, 80), (220, 38, 38))
    chip(d, 700, 542, "YOU · hidden in fog", fill=(13, 110, 110), fg=CREAM, sz=16)
    # belief ghost at the end of the prints
    person(d, 536, 438, 1.45, None, None, ghost=True)
    chip(d, 512, 368, "VERA thinks: HERE", fill=(255, 226, 226), sz=17)
    # satchel on the bench
    rr(d, [118, 292, 212, 348], 12, (146, 96, 44), INK, 3)
    d.rectangle([118, 292, 212, 312], fill=(110, 70, 30))
    for i in range(4):
        d.rectangle([130 + i * 20, 274, 146 + i * 20, 296], fill=CREAM, outline=INK)
    chip(d, 165, 252, "SATCHEL · 12 letters", fill=(255, 240, 200), sz=16)
    # wardens: Vera giant, the rest small with learnable timers
    person(d, 856, 226, 2.0, (180, 35, 42), (122, 20, 32))
    chip(d, 850, 114, "VERA 76% · hunts prints", fill=(255, 226, 226), sz=18)
    person(d, 208, 408, 0.9, (36, 86, 166), (23, 58, 115))
    text(d, (238, 358), "Z z", F(24), INK)
    chip(d, 208, 342, "OTTO 12%", sz=15)
    person(d, 330, 212, 0.95, (184, 134, 11), (122, 90, 6))
    chip(d, 330, 148, "LENA 34% · turns 1.4 s", sz=15)
    person(d, 824, 462, 0.8, (109, 63, 160), (71, 37, 110))
    chip(d, 824, 404, "HUGO 48%", sz=15)
    sprinkler_head(d, 252, 452, None)
    # Vera's memory, drawn: dashed route arrow from her to the ghost
    for i in range(18):
        t = i / 17
        px = 830 + (566 - 830) * t; py = 300 + (410 - 300) * t - math.sin(t * math.pi) * 26
        d.ellipse([px - 4, py - 4, px + 4, py + 4], fill=(160, 20, 35))
    chip(d, 688, 300, "VERA remembers · route changed", fill=(255, 226, 226), sz=15)
    chip(d, 348, 432, "spray masks footsteps", fill=(224, 242, 250), sz=15)
    rr(d, [322, 502, 592, 548], 10, (255, 252, 240), INK, 3)
    text(d, (457, 525), "3 WAIT sweep 2.6 s · -$20", F(18), INK, "mm")
    # priced decision in scene
    post_box(d, 120, 428, ["1 BANK 6 · seen 0%", "$180 safe"])
    post_box(d, 928, 428, ["2 CARRY 12 · seen 18%", "$360 · caught = lose all"], gate=True)
    # tutorial headline in scene
    rr(d, [118, 60, 762, 104], 16, (255, 252, 240), INK, 3)
    text(d, (440, 82), "Sprinklers wash your prints — Vera hunts the ghost.",
         F(20), INK, "mm")
    top_bar(d, "LEVEL 164 OF 384 · Fern Steps · Amber Wash")
    bottom_bands(d, "NEAR MISS — fog saved you · Vera WARY cools 76% -> 18% in 6 s",
                 None)
    return img

def shot_crossing():
    rng = random.Random(211)
    img = Image.new("RGB", (W, H), CREAM); d = ImageDraw.Draw(img)
    glasshouse(d, rng, dawn=(255, 196, 170))
    img.paste(Image.alpha_composite(img.convert("RGBA"),
              cone(d, 820, 190, 2.9, 460, 0.44)), (0, 0)); d = ImageDraw.Draw(img)
    img.paste(Image.alpha_composite(img.convert("RGBA"),
              sprinkler(d, 470, 400, 240, 2.6, "sweep")), (0, 0)); d = ImageDraw.Draw(img)
    prints_trail(d, [(820, 470), (600, 540), (330, 452)], wash_until=30)
    person(d, 330, 452, 1.15, None, None, ghost=True)
    chip(d, 330, 388, "LENA thinks: HERE", fill=(255, 226, 226), sz=17)
    # courier crossing inside the spray, satchel on back
    person(d, 520, 420, 1.3, TEAL, (10, 80, 80), (220, 38, 38))
    rr(d, [548, 396, 596, 440], 9, (146, 96, 44), INK, 3)
    chip(d, 520, 352, "YOU · in the spray · 12 letters", fill=(13, 110, 110), fg=CREAM, sz=16)
    person(d, 820, 190, 1.7, (184, 134, 11), (122, 90, 6))
    chip(d, 812, 124, "LENA 45% · turns 1.4 s", fill=(255, 240, 200), sz=16)
    person(d, 150, 200, 1.0, (180, 35, 42), (122, 20, 32))
    chip(d, 150, 128, "VERA 58%", sz=15)
    # seed-pod decoy arc + valve wheel: the other two verbs, drawn
    for i in range(16):
        t = i / 15
        px = 520 - t * 300; py = 400 - math.sin(t * math.pi) * 130 - t * 40
        d.ellipse([px - 4, py - 4, px + 4, py + 4], fill=(109, 63, 160))
    d.ellipse([196, 238, 236, 278], fill=(150, 100, 50), outline=INK, width=3)
    chip(d, 216, 300, "Q seed-pod · noise 4", sz=15)
    d.ellipse([700, 470, 764, 534], outline=(36, 86, 166), width=9)
    for a in (0, 1.57, 3.14, 4.71):
        d.line([(732, 502), (732 + math.cos(a) * 30, 502 + math.sin(a) * 30)],
               fill=(36, 86, 166), width=7)
    chip(d, 612, 548, "F valve · sweep reverses", sz=15)
    sprinkler_head(d, 470, 400, None)
    chip(d, 438, 498, "prints washing away", fill=(224, 242, 250), sz=15)
    post_box(d, 110, 452, ["1 BANK 6 · seen 0%", "$180 safe"])
    post_box(d, 928, 452, ["2 CARRY 12 · seen 18%", "$360 · caught = lose all"], gate=True)
    rr(d, [210, 60, 742, 104], 16, (255, 252, 240), INK, 3)
    text(d, (476, 82), "Cross in the spray. Her cone hunts the ghost.",
         F(20), INK, "mm")
    top_bar(d, "LEVEL 211 OF 384 · Lotus Tank · Mist Bell", wary=45, clock="0:29", par="par 0:44")
    bottom_bands(d, "RECOVERY — break the line, wary cools 45% -> 18%",
                 "WAIT toll -$20")
    return img

def shot_almanac():
    img = Image.new("RGB", (W, H), (250, 246, 232)); d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 64], fill=DARK)
    text(d, (W / 2, 12), "THE GLASSHOUSE ALMANAC", F(34), CREAM, "ma")
    stats = [("384", "LEVELS"), ("48", "GLASSHOUSES"), ("8", "DAWNS"),
             ("20", "PANE KINDS"), ("1,152", "MEDALS")]
    for i, (num, label) in enumerate(stats):
        x = 36 + i * 196
        rr(d, [x, 84, x + 176, 196], 14, (255, 252, 240), INK, 3)
        text(d, (x + 88, 94), num, F(52), INK, "ma")
        text(d, (x + 88, 158), label, F(20), TEAL, "ma")
    # planner map: route, cones, sweep arcs, ghost
    rr(d, [36, 216, 560, 520], 14, (220, 239, 228), INK, 3)
    text(d, (56, 228), "DAWN ROUTE PLANNER — Fern Steps", F(20), INK)
    for gx in range(70, 540, 58):
        d.line([(gx, 268), (gx, 500)], fill=(170, 205, 195), width=2)
    for gy in range(280, 510, 44):
        d.line([(56, gy), (540, gy)], fill=(170, 205, 195), width=2)
    route = [(90, 470), (210, 420), (300, 452), (400, 360), (500, 300)]
    for i in range(len(route) - 1):
        for t in [j / 12 for j in range(12)]:
            px = route[i][0] + (route[i+1][0] - route[i][0]) * t
            py = route[i][1] + (route[i+1][1] - route[i][1]) * t
            d.ellipse([px - 4, py - 4, px + 4, py + 4], fill=TEAL)
    d.polygon([(470, 268), (380, 360), (500, 392)], fill=(220, 38, 38))
    text(d, (470, 244), "VERA", F(17), RED, "ma")
    d.arc([180, 330, 340, 490], 200, 340, fill=(36, 86, 166), width=7)
    text(d, (260, 492), "sweep", F(16), (36, 86, 166), "ma")
    d.ellipse([286, 426, 330, 470], outline=RED, width=4)
    text(d, (308, 402), "ghost", F(16), RED, "ma")
    text(d, (90, 478), "BANK 6", F(16), INK, "ma")
    text(d, (498, 424), "EXIT 12", F(16), (24, 130, 76), "ma")
    # dawns + wardens
    text(d, (596, 216), "THE EIGHT DAWNS, IN ORDER", F(20), INK)
    dawns = ["1 First Light · sweep 7.2 s", "2 Pale Gold · sweep 6.8 s",
             "3 Dew Hour · sweep 6.4 s", "4 Amber Wash · sweep 6.0 s",
             "5 Mist Bell · sweep 5.6 s", "6 Sun Strike · sweep 5.2 s",
             "7 Glass Noon · sweep 4.8 s", "8 Last Dew · sweep 4.4 s"]
    for i, s in enumerate(dawns):
        text(d, (596, 248 + i * 27), s, F(18), INK)
    text(d, (596, 478), "THE DAWN WARDENS", F(20), INK)
    wardens = [("Vera Vane", "hunts prints · 1.4 s", RED),
               ("Otto Lind", "nods off · 0.8 s", (36, 86, 166)),
               ("Lena Moss", "turns · 1.4 s", (184, 134, 11)),
               ("Hugo Fern", "walks panes · 2.1 s", (109, 63, 160))]
    for i, (name, role, col) in enumerate(wardens):
        y = 510 + i * 0  # single row of four below
    for i, (name, role, col) in enumerate(wardens):
        x = 596 + (i % 2) * 214; y = 508 + (i // 2) * 44
        d.ellipse([x, y, x + 22, y + 22], fill=col)
        text(d, (x + 30, y - 2), name, F(17), INK)
        text(d, (x + 30, y + 19), role, F(14), (90, 90, 90))
    d.rectangle([0, 606, W, 640], fill=DARK)
    text(d, (W / 2, 623), "Patience pays: wary peak, seconds and letters posted decide the grade",
         F(19), GOLD, "mm")
    return img

def shot_grade():
    rng = random.Random(99)
    img = Image.new("RGB", (W, H), CREAM); d = ImageDraw.Draw(img)
    glasshouse(d, rng, dawn=(255, 226, 170))
    img.paste(Image.alpha_composite(img.convert("RGBA"),
              sprinkler(d, 300, 430, 200, -0.4, "sweep")), (0, 0)); d = ImageDraw.Draw(img)
    prints_trail(d, [(200, 470), (420, 520), (640, 470)], wash_until=40)
    person(d, 760, 440, 1.3, TEAL, (10, 80, 80), (220, 38, 38))
    chip(d, 760, 372, "YOU · 12 letters posted", fill=(13, 110, 110), fg=CREAM, sz=16)
    post_box(d, 928, 452, ["CARRY 12 · $360 kept"], gate=True)
    person(d, 180, 210, 1.2, (180, 35, 42), (122, 20, 32))
    chip(d, 180, 128, "VERA 18% · never saw you", sz=15)
    # grade panel
    rr(d, [330, 96, 700, 330], 18, (255, 252, 240), INK, 4)
    text(d, (515, 110), "UNSEEN — GRADE", F(28), INK, "ma")
    d.ellipse([455, 150, 575, 270], fill=(24, 160, 90), outline=GOLD, width=7)
    text(d, (515, 168), "S", F(84), CREAM, "ma")
    text(d, (515, 282), "wary peak 76% · 0:38 / par 0:47 · $360", F(19), INK, "ma")
    # best runs
    rr(d, [36, 360, 430, 552], 14, (255, 252, 240), INK, 3)
    text(d, (56, 372), "BEST RUNS — Fern Steps", F(20), INK)
    runs = ["1  0:38 · grade S · wary 76% · $360",
            "2  0:41 · grade S · wary 64% · $360",
            "3  0:44 · grade A · wary 58% · $180",
            "4  0:47 · grade A · wary 71% · $360"]
    for i, s in enumerate(runs):
        text(d, (56, 406 + i * 34), s, F(19), INK)
    rr(d, [596, 360, 988, 552], 14, (255, 252, 240), INK, 3)
    text(d, (616, 372), "CODEX — what the dawn taught", F(20), INK)
    codex = ["Prints are a letter Vera reads.",
             "The sweep erases it on a timer.",
             "Fog is a wall with a timed eye.",
             "Bank 6 safe, or carry 12 — risk all."]
    for i, s in enumerate(codex):
        text(d, (616, 406 + i * 34), s, F(19), INK)
    top_bar(d, "LEVEL 164 OF 384 · Fern Steps · Amber Wash", wary=18)
    bottom_bands(d, "384/384 BOT UNSEEN · worst wary peak 76% · every level proven",
                 "N next level")
    return img

def main():
    out = os.path.join(os.path.dirname(__file__), "..", "screenshots")
    os.makedirs(out, exist_ok=True)
    shots = [("1-the-glasshouse-post.jpg", shot_cover()),
             ("2-spray-crossing.jpg", shot_crossing()),
             ("3-glasshouse-almanac.jpg", shot_almanac()),
             ("4-unseen-grade-s.jpg", shot_grade())]
    for name, img in shots:
        path = os.path.join(out, name)
        img.save(path, quality=88)
        print(name, os.path.getsize(path))

if __name__ == "__main__":
    main()
