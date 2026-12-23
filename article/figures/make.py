"""Regenerate the original SVGs or compare them with the copies on disk.

Usage: python3 make.py [--check]
Python 3.8+, standard library. The SVG coordinates are display approximations.
See geometry.py for the inputs and exact checks.
"""
import argparse
import math
from html import escape
from pathlib import Path

from geometry import (DIAMETERS, F, Q, WEDGES, WINDOWS, TOUCH, Tile, examples,
                      eight, gap, reflected, rows, shadows, sliding, trial, triangle, turn)

HERE = Path(__file__).resolve().parent
R = math.sqrt(float(Q))
PAPER, WHITE, INK, GREY = '#faf8f1', '#ffffff', '#13333e', '#536971'
LINE, PALE, DEEP, ICE = '#186459', '#c9e7df', '#07574f', '#e9f4f1'
GOLD, HONEY, RED = '#f9d58c', '#884d05', '#b43b24'
BLUE, LIGHT, PINK = '#235286', '#e3edf6', '#f9d2c9'


def fmt(x):
    s = f'{float(x):.5f}'.rstrip('0').rstrip('.')
    return '0' if s == '-0' else s


def par(x, y):
    return f'{fmt(x)},{fmt(y)}'


def attrs(**kwargs):
    return ''.join(f' {k.replace("_", "-")}="{v}"' for k, v in kwargs.items() if v is not None)


class Drawing:
    def __init__(self, name, title, desc, height, width=720):
        self.filename = name + '.svg'
        self.width, self.height = width, height
        self.parts = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<svg xmlns="http://www.w3.org/2000/svg" '
            f'viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc" '
            'font-family="DejaVu Sans, Arial, sans-serif">',
            f'<title id="title">{escape(title)}</title>',
            f'<desc id="desc">{escape(desc)}</desc>',
            f'<rect width="{width}" height="{height}" rx="12" fill="{PAPER}"/>']
        self.add = self.parts.append

    def code(self):
        return '\n'.join(self.parts + ['</svg>', ''])

    def line(self, a, b, col=INK, sw=2, dash=None, **kw):
        self.add(f'<line x1="{fmt(a[0])}" y1="{fmt(a[1])}" x2="{fmt(b[0])}" y2="{fmt(b[1])}"' +
                 attrs(stroke=col, stroke_width=sw, stroke_dasharray=dash, **kw) + '/>')

    def circle(self, p, r, fill=WHITE, col=INK, sw=2, **kw):
        self.add(f'<circle cx="{fmt(p[0])}" cy="{fmt(p[1])}" r="{fmt(r)}"' +
                 attrs(fill=fill, stroke=col, stroke_width=sw, **kw) + '/>')

    def poly(self, pts, fill, col='none', sw=2, **kw):
        points = ' '.join(par(*p) for p in pts)
        self.add(f'<polygon points="{points}"' + attrs(fill=fill, stroke=col, stroke_width=sw, **kw) + '/>')

    def label(self, x, y, txt, col=INK, size=23, align='middle', weight=600, halo=None, **kw):
        self.add(f'<text x="{fmt(x)}" y="{fmt(y)}"' +
                 attrs(text_anchor=align, font_size=size, font_weight=weight, fill=col,
                       stroke=halo, stroke_width=6 if halo else None, stroke_linejoin='round' if halo else None,
                       paint_order='stroke' if halo else None, **kw) + '>' + escape(txt) + '</text>')

    def arrow(self, a, b, col=INK, sw=2.5, head=12, both=False):
        dx, dy = b[0]-a[0], b[1]-a[1]
        u = head/math.hypot(dx, dy)
        x, y = dx*u, dy*u

        def tip(p, v):
            self.poly([p, (p[0]-x*v+y*.5, p[1]-y*v-x*.5),
                       (p[0]-x*v-y*.5, p[1]-y*v+x*.5)], col)

        self.line((a[0]+x*.5, a[1]+y*.5) if both else a, (b[0]-x*.5, b[1]-y*.5), col, sw)
        tip(b, 1)
        if both:
            tip(a, -1)

    def cross(self, p, r=8, col=INK, sw=2.5):
        x, y = p
        for dx, dy in ((r, 0), (0, r)):
            self.line((x-dx, y-dy), (x+dx, y+dy), col, sw)

    def contact(self, p):
        self.circle(p, 7, RED, WHITE, 2.4)


class View:
    """Transform length units into SVG pixels, reversing the vertical axis."""
    def __init__(self, d, x, y, scale):
        self.d, self.x, self.y, self.s = d, x, y, scale

    def __call__(self, x, y):
        return self.x + self.s*float(x), self.y - self.s*float(y)

    def disk(self, sw=3):
        self.d.circle(self(0, 0), R*self.s, WHITE, INK, sw, data_disk='unit')

    def tiles(self, tiles, fill=lambda i: PALE, col=LINE, sw=2):
        for i, t in enumerate(tiles):
            self.d.poly([self(x, y) for x, y in t.vertices()], fill(i), col, sw, data_tile=i)

    def rect(self, a, b, c, d, fill, col, sw=2, **kw):
        self.d.poly([self(a, c), self(b, c), self(b, d), self(a, d)], fill, col, sw, **kw)

    def contacts(self, flip=False):
        for x, y in sorted(TOUCH):
            self.d.contact(self(x, -y if flip else y))


def packing():
    d = Drawing('packing', 'Two right triangles, one circle',
                'Four red dots mark the contacts. From the center the upper left contact '
                'is 32 mm left and 9 mm up. The lower right one is 24 mm right and 23 mm down. '
                'The top two squares do not reach the rim.', 656)
    v = View(d, 360, 328, 144)
    v.disk()
    v.tiles(rows(), lambda i: GOLD if i >= 7 else PALE if i >= 3 else ICE)
    o = v(0, 0)
    for s, t in ((-32, 9), (24, -23)):
        a, b = v(s/16, 0), v(s/16, t/16)
        d.line(o, a, INK, 2.5, '8 5')
        d.line(a, b, INK, 2.5, '8 5')
        d.line(o, b, RED, 3.6)
        h, k = (13 if s < 0 else -13), (-13 if t > 0 else 13)
        x, y = a
        d.line((x+h, y), (x+h, y+k))
        d.line((x, y+k), (x+h, y+k))
    d.label(171, 362, '32', size=26, halo=PALE)
    d.label(97, 283, '9', size=26, halo=PALE)
    d.label(470, 314, '24', size=26, halo=PALE)
    d.label(604, 443, '23', size=26, halo=WHITE)
    d.label(36, 54, 'mm', GREY, 23, 'start')
    d.circle(o, 6, INK, WHITE)
    d.label(340, 362, 'O', size=22, halo=PALE)
    v.contacts(flip=True)
    return d


def loose():
    d = Drawing('loose', 'Room to turn',
                'Two 16 mm squares are centered in adjacent 18 mm square boxes. '
                'Their axes turn in opposite directions by about 6.03 degrees.', 452)
    v = View(d, 360, 560, 256)
    v.disk()
    v.tiles(rows(loose=True), lambda i: GOLD if i >= 7 else PALE, sw=1.65)
    for a, s in ((-18, -1), (0, 1)):
        v.rect(a/16, (a+18)/16, 9/16, 27/16, 'none', HONEY, 1.7, stroke_dasharray='8 6')
        o = v(9*s/16, 18/16)
        d.cross(o, 9, HONEY, 3)
    d.arrow((72, 108), (360, 108), HONEY, both=True)
    d.arrow((360, 108), (648, 108), HONEY, both=True)
    for x in (72, 360, 648):
        d.line((x, 98), (x, 122), HONEY)
    for x in (216, 504):
        d.label(x, 90, '18 mm', HONEY, 23, halo=WHITE)
    return d


def trials_pic():
    d = Drawing('trials', 'Two close competitors',
                'Nine tiles with a staggered middle row on the left, and three nearly diamond-shaped '
                'orientations on the right. Each blue triangle joins three corners and encloses '
                'the center of its disk. The disks measure 66.705 and 66.855 mm across.', 404)
    for n, x in enumerate((181, 539)):
        v = View(d, x, 183, 77)
        d.circle(v(0, 0), v.s * DIAMETERS[n]/32000, WHITE, INK, 2.5, data_disk='trial')
        tiles = trial(n)
        v.tiles(tiles, lambda i: GOLD if tiles[i].s else ICE, LINE, 1.65)
        tri = [v(*p) for p in triangle(n)]
        d.poly(tri, 'none', BLUE, 2.6, stroke_dasharray='8 5', data_triangle=n)
        for p in tri:
            d.circle(p, 6.2, BLUE, WHITE, 1.7)
        d.circle(v(0, 0), 8, WHITE, 'none', 0)
        d.cross(v(0, 0), 6.2, INK, 2.5)
        d.label(x, 383, f'{DIAMETERS[n]/1000:.3f} mm', size=26)
    return d


def slide():
    d = Drawing('slide', 'Changing the count in the same disk',
                'Two packings differ only in the height of the gold square. Three '
                'centers lie inside the dashed circle on the left and two on the right.', 444)
    for x, w, name in ((181, '.69', '3 inside'), (539, '1.40', '2 inside')):
        v = View(d, x, 220, 77)
        p = sliding(F(w))
        v.disk(2.5)
        v.tiles(p, lambda i: GOLD if i == 5 else ICE, LINE, 1.6)
        d.circle(v(0, 0), .75*v.s, 'none', INK, 2.6, stroke_dasharray='7 5')
        for t in p:
            inner = t.x**2+t.y**2 < F(9, 16)
            d.circle(v(t.x, t.y), 6 if inner else 5, RED if inner else DEEP, WHITE, 1.4)
        d.cross(v(0, 0), 5, INK, 2)
        d.label(x, 38, 'Height ' + ('0' if w[0] == '.' else '') + w, size=24)
        d.label(x, 421, name, RED, 26)
    return d


def rays():
    d = Drawing('rays', 'The rays miss the centers on purpose',
                'The two centers on the right are 1.3 units across and half a unit above '
                'and below the origin. Solid rays open a larger angle than the dashed center lines.', 655)
    v = View(d, 78, 318, 264)
    v.disk()
    # In the upper branch of the ray construction, 1.2 sin(t) - .49 cos(t) = .01.
    t = math.atan2(.49, 1.2) + math.asin(.01/math.hypot(1.2, .49))
    c, s = math.cos(t), math.sin(t)
    assert abs(1.2*s+.49*(1-c)-.5) < 1e-14
    a = math.atan2(.5, 1.3)
    assert 2*a < math.pi/4 < 2*t
    v.tiles([Tile(F('1.3'), sign*F('.5')) for sign in (-1, 1)], lambda i: ICE)
    for sign in (-1, 1):
        p, z = v(0, 0), v(1.3, sign*.5)
        d.line(p, v(R*c, sign*R*s), RED, 3.5)
        d.line(p, z, INK, 3.3, '10 6')
        d.circle(z, 6.4, INK, WHITE)
    d.circle(v(0, 0), 6, INK, WHITE)
    d.label(51, 326, 'O')
    d.add(f'<rect x="0" y="594" width="720" height="61" fill="{PAPER}"/>')
    d.line((48, 616), (108, 616), INK, 3.3, '10 6')
    d.label(118, 624, f'Centers  {2*math.degrees(a):.2f}°', INK, 22, 'start')
    d.line((382, 616), (442, 616), RED, 3.5)
    d.label(452, 624, f'Rays  {2*math.degrees(t):.2f}°', RED, 22, 'start')
    return d


def ruler():
    d = Drawing('ruler', 'Measuring the gap between two shadows',
                'On a horizontal ruler the upright green square spans minus 0.90 to 0.10. '
                'The tilted gold square spans 0.25 to 1.65. The gap between the shadows is 0.15.', 508)
    v = View(d, 277.5, 375, 220)
    p = shadows()
    spans = []
    for t, col in zip(p, (LINE, HONEY)):
        vertices = t.vertices()
        ends = min(x for x, y in vertices), max(x for x, y in vertices)
        spans.append(ends)
        heights = [min(h for x0, h in vertices if x0 == x) for x in ends]
        d.poly([v(ends[0], 0), v(ends[1], 0), v(ends[1], heights[1]),
                v(t.x, t.y), v(ends[0], heights[0])], col, fill_opacity='.065')
        for x, y in zip(ends, heights):
            d.line(v(x, y), v(x, 0), col, 2.4, '6 5')
    v.tiles(p, lambda i: GOLD if i else PALE, LINE, 2.5)
    for t in p:
        d.cross(v(t.x, t.y), 8)
    d.arrow((30, 375), (699, 375), INK, 2.5, 14)
    for (a, b), col in zip(spans, (LINE, HONEY)):
        d.line(v(a, 0), v(b, 0), col, 11)
        for z in (a, b):
            x = v(z, 0)[0]
            d.line((x, 363), (x, 387), col, 3)
            label = f'{float(z):.2f}'.replace('-', '−')
            shift = -12 if z == spans[0][1] else 12 if z == spans[1][0] else 0
            align = 'end' if shift < 0 else 'start' if shift > 0 else 'middle'
            d.label(x+shift, 418, label, col, 25, align)
    d.circle(v(0, 0), 6.5, INK, WHITE, 2)
    d.label(v.x, 356, '0', INK, 24)
    x, y = v(spans[0][1], 0)[0], v(spans[1][0], 0)[0]
    for u in (x, y):
        d.line((u, 388), (u, 454), RED, 2)
    d.arrow((x, 444), (y, 444), RED, 2.5, 10, True)
    d.label((x+y)/2, 483, f'Gap  {float(spans[1][0]-spans[0][1]):.2f}', RED, 26)
    return d


def angles():
    d = Drawing('angles', 'Room for one bearing',
                'In this eight-square example the four near centers A through D form a square. '
                'In the gap between B and C, stay over 120 degrees from A in one direction '
                'and D in the other. Only the gold thirty-degree sector remains.', 668)
    v = View(d, 360, 334, 119)
    v.disk()
    tiles = eight()
    v.tiles(tiles, lambda i: PALE if i < 4 else ICE, LINE, 1.85)

    def point(angle, r):
        a = math.radians(angle)
        return v(r*math.cos(a)/v.s, r*math.sin(a)/v.s)

    def arc(a, b, r):
        assert 0 < b-a < 180
        # SVG's vertical coordinate points down.
        return f'M{par(*point(a,r))} A{fmt(r)} {fmt(r)} 0 0 0 {par(*point(b,r))}'

    o = v(0, 0)
    ring = 274
    cap = arc(-15, 15, R*v.s)
    d.add(f'<path d="{cap} L{par(*o)} Z" fill="{GOLD}" fill-opacity=".68"/>')
    for a in (-45, 45):
        d.line(o, point(a, R*v.s), GREY, 2.5, '7 6')
    for a in (-135, 135, -15, 15):
        d.line(o, point(a, ring+7), INK if abs(a)>90 else HONEY, 2.6)
    for a, b, col in ((-135, -15, BLUE), (-15, 15, HONEY), (15, 135, BLUE), (135, 225, RED)):
        d.add(f'<path d="{arc(a,b,ring)}" stroke="{col}" fill="none" stroke-width="7"/>')
        x, y = point((a+b)/2, 309)
        d.label(x, y+9, str(b-a)+'°', col, 26)
    for i, t in enumerate(tiles):
        p = v(t.x, t.y)
        if i < 4:
            d.circle(p, 8.7, RED, WHITE, 2)
            d.label(p[0]+31*float(2*t.x), p[1]+8, 'ABCD'[i], INK, 24, halo=PALE)
        else:
            d.circle(p, 8, DEEP, WHITE, 2)
    d.circle(o, 5, INK, WHITE, 1.5)
    return d


def chord():
    d = Drawing('chord', 'A common horizontal segment',
                'In the reflected packing a segment of length one crosses the middle square '
                'of the upper triple. Short support segments are on the tops of the two side '
                'squares below. A tangent touches each high corner.', 604)
    v = View(d, 360, 367, 160)
    v.disk()
    v.tiles(reflected()[:7], lambda i: GOLD if i == 1 else PALE if i < 3 else ICE)
    for sign in (-1, 1):
        a = v(sign*1.068, 7/16)
        b = v(sign*1.32, 7/16)
        d.line(a, b, BLUE, 7)
        for p in (a, b):
            d.circle(p, 5, BLUE, BLUE, 0)
        t = lambda x: v(sign*(1.5+x), 23/16 - (24/23)*x)
        d.line(t(-.52), t(.52), RED, 2.7, '8 5')
    d.line(v(-.5, 1.11), v(.5, 1.11), RED, 5)
    for x in (-.5, .5):
        d.circle(v(x, 1.11), 6, RED, WHITE)
    d.cross(v(0, 0))
    v.contacts()
    d.add(f'<rect x="0" y="478" width="720" height="126" fill="{PAPER}"/>')
    d.line((47, 510), (107, 510), RED, 5)
    d.label(122, 518, 'One unit chord', RED, 23, 'start')
    d.line((382, 510), (442, 510), BLUE, 7)
    d.label(457, 518, 'Two supports', BLUE, 23, 'start')
    d.line((47, 565), (107, 565), RED, 2.7, '8 5')
    d.label(122, 573, 'Tangents at the upper contacts', RED, 23, 'start')
    return d


def windows():
    d = Drawing('windows', 'The seven center windows',
                'In the actual rectangular bounds of the seven-square inequality the four lower '
                'centers are followed by the three upper centers in the opposite order. '
                'The tall box for number 5 permits considerable vertical travel.', 528)
    v = View(d, 360, 359, 158)
    p = sliding(F('.72'))[:7]
    v.disk()
    v.tiles(p, lambda i: 'none', '#91b4af', 1.8)
    for i, bounds in enumerate(WINDOWS):
        v.rect(*(a/1000 for a in bounds), GOLD if i == 5 else PALE,
               HONEY if i == 5 else LINE, 2.3, fill_opacity=.74, data_window=i)
    z = [v(t.x, t.y) for t in p]
    for (x, y), (u, w) in zip(z, z[1:]+z[:1]):
        k = 8/math.hypot(u-x, w-y)
        dx, dy = (u-x)*k, (w-y)*k
        d.arrow((x+dx, y+dy), (u-dx, w-dy), INK, 3, 14)
    offsets = [(-26, 9), (0, 43), (0, 43), (26, 9), (0, -47), (0, -52), (0, -47)]
    for i, (point, (dx, dy)) in enumerate(zip(z, offsets)):
        d.circle(point, 5.8, INK, WHITE, 1.3)
        d.label(point[0]+dx, point[1]+dy, str(i), INK, 25)
    v.contacts()
    return d


def sectors():
    d = Drawing('sectors', 'Ten closed sectors',
                'Seven exterior centers occupy seven distinct sectors. The uppermost '
                'center is on the boundary of sectors 2 and 3. P and Q are the inner pair.', 720)
    v = View(d, 360, 360, 142)
    p = reflected()
    v.disk()
    v.tiles(p, lambda i: GOLD if i in (4, 5) else ICE, '#85aca6', 1.8)
    for i, (x, y) in enumerate(WEDGES):
        k = R/math.hypot(x, y)
        d.line(v(0, 0), v(x*k, y*k), INK, 2.3)
        j, l = WEDGES[(i+1) % len(WEDGES)]
        t = math.atan2(y+l, x+j)
        d.label(360+326*math.cos(t), 369-326*math.sin(t), str(i), INK, 26)
    for i, t in enumerate(p):
        inner = i in (4, 5)
        a, b = v(t.x, t.y)
        d.circle((a, b), 7.7, RED if inner else DEEP, WHITE, 2)
        if inner:
            d.label(a, b+42, 'Q' if i == 4 else 'P', HONEY, 25, halo=GOLD)
    d.circle(v(0, 0), 4.5, INK, INK, 0)
    return d


def cuts():
    d = Drawing('cuts', 'Two lines that preserve the arc',
                'Close-up of the top of a rectangle. The dark arc of radius 0.75 curves slightly '
                'below the top edge. The first red cut keeps the large upper-right triangle. '
                'The second dashed blue cut keeps a smaller triangle including the green region.', 454)
    # Show only the top strip of the box. The scale along both axes is identical.
    v = View(d, 93, 1013, 1300)
    a, b, c, z = v(.15, .70), v(.269258, .70), v(.45, .70), v(.45, .60)
    top = v(0, .75)
    v.rect(0, .45, .545, .70, WHITE, 'none')
    d.poly([a, c, z], PINK)
    d.poly([b, c, z], LIGHT)
    root = v(math.sqrt(.75**2-.70**2), .70)
    r = fmt(.75*v.s)
    d.add(f'<path d="M{par(*root)} L{par(*c)} L{par(*z)} A{r} {r} 0 0 0 {par(*root)} Z" fill="{PALE}"/>')
    d.add(f'<path d="M{par(*top)} A{r} {r} 0 0 1 {par(*z)}" stroke="{DEEP}" fill="none" stroke-width="3.6"/>')
    d.line(v(0, .70), c)
    for x in (0, .45):
        d.line(v(x, .545), v(x, .70))
    d.line(v(0, .60), z, GREY, 1.6, '6 6')
    d.line(top, z, RED, 3.2)
    d.line(b, z, BLUE, 3.7, '9 4')
    d.circle(a, 4, RED, RED, 0)
    d.circle(z, 5, INK, INK, 0)
    d.circle(b, 4, BLUE, BLUE, 0)
    for y in (.6, .7, .75):
        d.label(73, v(0, y)[1]+8, f'{y:.2f}', GREY, 22, 'end')
    for x, txt, color in [(0, '0', INK), (.15, '0.15', RED), (.269258, '0.269258', BLUE), (.45, '0.45', INK)]:
        if x in (.15, .269258):
            d.line(v(x, .545), v(x, .70), color, 1.5, '4 5')
        d.label(v(x, 0)[0], 338, txt, color, 22)
    d.line((66, 382), (128, 382), RED, 3.2)
    d.label(140, 389, 'First cut', RED, 22, 'start')
    d.line((394, 382), (456, 382), BLUE, 3.7, '9 4')
    d.label(468, 389, 'Second cut', BLUE, 22, 'start')
    d.line((66, 422), (128, 422), DEEP, 3.6)
    d.label(140, 429, 'True radius boundary', DEEP, 22, 'start')
    return d


def gap_pic():
    d = Drawing('gap', 'A very narrow overlap, twice',
                'In two almost identical disk arrangements the gold square overlaps its '
                'right neighbor in L and its left neighbor in H. At the bottom, equally '
                'magnified slices show red strips of common width 0.008.', 642)
    for move, x, name in ((False, 181, 'Position L'), (True, 539, 'Position H')):
        tiles = gap(move)
        v = View(d, x, 209, 75)
        d.label(x, 35, name, size=25)
        v.disk(2.5)
        v.tiles(tiles, lambda i: GOLD if i == 5 else PALE, LINE, 1.7)
        # Both slices use the same scale in x and y. Center the slice on the conflict.
        u = -1.004 if move else -.004
        y = -.485
        p = v(u, y)
        d.circle(p, 11, 'none', WHITE, 6)
        d.circle(p, 11, 'none', RED, 3.5)
        a = (p[0], 393)
        d.line((p[0], p[1]+13), a, WHITE, 5)
        d.line((p[0], p[1]+13), a, RED, 2.5, '7 4')
        scale = 7200
        crop = View(d, x-u*scale, 457+y*scale, scale)
        left, right = (tiles[4], tiles[5]) if move else (tiles[5], tiles[8])
        hi, lo = float(left.x)+.5, float(right.x)-.5
        assert abs(hi-lo-.008) < 1e-12
        crop.rect(u-.020, lo, y-.0075, y+.0075, PALE if move else GOLD, 'none')
        crop.rect(hi, u+.020, y-.0075, y+.0075, GOLD if move else PALE, 'none')
        crop.rect(lo, hi, y-.0075, y+.0075, RED, 'none')
        crop.rect(u-.020, u+.020, y-.0075, y+.0075, 'none', INK, 1.5)
        for h in (lo, hi):
            p = crop(h, y-.0075)
            d.line(p, (p[0], 551), RED)
        d.arrow((x-28.8, 535), (x+28.8, 535), RED, 2.6, both=True)
        d.label(x, 582, '0.008', RED, 24)
    d.label(360, 621, 'Width of overlap in tile sides', INK, 22)
    return d


def turn_pic():
    d = Drawing('turn', 'Only the middle angle works',
                'Two unit squares separated by one unit between centers. On the left both use '
                'a half-angle tangent of 0.4, in the middle 0.5 and on the right 0.6. '
                'In the middle the shared side is perpendicular to the line of centers.', 424)
    for x, a in zip((120, 360, 600), ('.4', '.5', '.6')):
        t = F(a)
        v = View(d, x-31.5, 228, 105)
        p = turn(t, t)
        d.label(x, 42, f'{math.degrees(2*math.atan(t)):.2f}°', size=24)
        v.tiles(p, lambda i: PALE if i == 0 else GOLD, LINE, 1.8)
        # The overlap is a rectangle in the common local frame.
        c, s = p[0].c, p[0].s
        tx = p[1].x*c + p[1].y*s
        ty = p[1].y*c - p[1].x*s
        if t != F(1, 2):
            lo, hi = max(-.5, float(ty)-.5), min(.5, float(ty)+.5)
            d.poly([v(i*c-j*s, i*s+j*c) for i, j in
                    [(tx-.5, lo), (.5, lo), (.5, hi), (tx-.5, hi)]], RED, RED, 1.4)
        else:
            d.line(v((c+s)/2, (s-c)/2), v((c-s)/2, (s+c)/2), DEEP, 4)
        a, b = v(0, 0), v(.6, .8)
        d.line(a, b, INK, 2.5, '6 4')
        if t == F(1, 2):
            d.poly([v(i*.6-j*.8, i*.8+j*.6) for i, j in
                    [(.5, 0), (.6, 0), (.6, .1), (.5, .1)]], 'none', INK, 1.7)
        for z in (a, b):
            d.circle(z, 5, INK, WHITE, 1.3)
        d.label(x, 357, 't = ' + str(float(t)), INK, 22)
        d.label(x, 393, 'Touch' if t == F(1, 2) else 'Overlap',
                DEEP if t == F(1, 2) else RED, 24)
    return d


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='check the generated SVGs without writing')
    args = parser.parse_args()
    examples()
    for render in (packing, loose, trials_pic, slide, rays, ruler, angles, chord, windows, sectors,
                   cuts, gap_pic, turn_pic):
        d = render()
        path = HERE/d.filename
        text = d.code().encode('utf-8')
        if args.check:
            if path.read_bytes() != text:
                raise SystemExit('Different SVG: ' + path.name)
        else:
            path.write_bytes(text)
        print(('Checked ' if args.check else 'Wrote ') + path.name)


if __name__ == '__main__':
    main()
