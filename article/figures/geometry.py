"""Exact examples used by the article. All lengths are in tile sides unless stated.

Run with Python 3.8+ with assertions enabled. These tests concern the examples,
not the theorem for all configurations. No proof files or packages are needed.
"""
from fractions import Fraction as F
from itertools import combinations, product
from math import atan2, degrees, sqrt
from typing import NamedTuple

HALF = F(1, 2)
Q = F(1105, 256)
SIGNS = ((1, 1), (-1, 1), (-1, -1), (1, -1))
# Millimetres. This is the order in the construction lemma.
X = (-16, 0, 16, -24, -8, 8, 24, -8, 8)
Y = (-15, -15, -15, 1, 1, 1, 1, 17, 17)
# Coordinates in the reflected picture.
TOUCH = {(s * x, y) for s in (-1, 1)
         for x, y in ((2, F(-9, 16)), (F(3, 2), F(23, 16)))}


class Tile(NamedTuple):
    x: F
    y: F
    c: F = F(1)
    s: F = F(0)

    def axes(self):
        return ((self.c, self.s), (-self.s, self.c))

    def vertices(self):
        return [(self.x + HALF * (i*self.c - j*self.s),
                 self.y + HALF * (i*self.s + j*self.c)) for i, j in SIGNS]

    def support(self, n):
        return HALF * sum(abs(n[0]*a + n[1]*b) for a, b in self.axes())


def tilt(t):
    """Unit axis with tangent of the half-angle equal to t."""
    return (1-t*t)/(1+t*t), 2*t/(1+t*t)


def separated(a, b):
    # The projections may touch. They must not have common interior.
    return any(abs((b.x-a.x)*n[0] + (b.y-a.y)*n[1]) >= a.support(n)+b.support(n)
               for n in a.axes()+b.axes())


def check(tiles, roof=Q, conflicts=()):
    assert all(t.c**2+t.s**2 == 1 for t in tiles)
    bad = {(i, j) for i, j in combinations(range(len(tiles)), 2)
           if not separated(tiles[i], tiles[j])}
    assert bad == set(conflicts), bad
    v = {p for t in tiles for p in t.vertices()}
    assert max(x*x+y*y for x, y in v) <= roof
    return {(x, y) for x, y in v if x*x+y*y == roof}


def rows(d=1, loose=False, left=1, right=-1):
    """Middle height d in mm. Controls left/right are fractions of full tilt."""
    xy = [Tile(F(x, 16), (y+d-1)/F(16)) for x, y in zip(X, Y)]
    if loose:
        for i, sign, amount in ((7, -1, left), (8, 1, right)):
            xy[i] = Tile(F(9*sign, 16), (17+d)/F(16), *tilt(amount/F(19)))
    return xy


def reflected():
    return [Tile(t.x, -t.y) for t in rows()]


def eight():
    """An illustration of the angular test for four near centers. A, B, C, D first."""
    return [Tile(i*HALF, j*HALF) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))] + [
        Tile(3*i*HALF, 3*j*HALF) for i, j in ((1, 0), (0, 1), (-1, 0), (0, -1))]


def shadows():
    """Unit tiles on opposite sides of a narrow vertical gap."""
    return [Tile(F('-.40'), F('.75')), Tile(F('.95'), F('.85'), *tilt(HALF))]


def sliding(w):
    """First seven entries are in the cyclic order of the seven-square lemma."""
    return [Tile(F(-3, 2), F(-1, 16)), Tile(-HALF, F('-.31')),
            Tile(HALF, F('-.31')), Tile(F(3, 2), F(-1, 16)),
            Tile(F(1), F(15, 16)), Tile(F(0), w), Tile(F(-1), F(15, 16)),
            Tile(-HALF, F('-1.31')), Tile(HALF, F('-1.31'))]


WINDOWS = [(-1530, -1300, -200, 100), (-700, -300, -700, 50),
           (300, 700, -700, 50), (1300, 1530, -200, 100),
           (850, 1200, 820, 1140), (-170, 170, 646, 1520),
           (-1200, -850, 820, 1140)]  # thousandths
WEDGES = [(951, -309), (951, 309), (588, 809), (0, 1000), (-588, 809),
          (-951, 309), (-951, -309), (-588, -809), (0, -1000), (588, -809)]


def wedges(t):
    def cross(v):
        return v[0]*t.y - v[1]*t.x
    return [i for i, v in enumerate(WEDGES)
            if cross(v) >= 0 >= cross(WEDGES[(i+1) % len(WEDGES)])]


def counts(tiles):
    # Used only on the sliding example, which has no ties in bearing.
    order = sorted(tiles, key=lambda z: atan2(z.y, z.x))
    i = [k for k, z in enumerate(order) if z.x**2 + z.y**2 < F(9, 16)]
    return sorted(b-a-1 for a, b in zip(i, i[1:] + [len(order)+i[0]]))


def gap(move):
    p = [('1.5', '-.0625'), ('1', '.9375'), ('0', '1.5165'),
         ('-1', '.9375'), ('-1.5', '-.0625'),
         ('-.508', '-.491236') if move else ('-.5', '-.4835'),
         ('-.087', '-1.492'), ('0', '.5165'), ('.492', '-.4835')]
    return [Tile(F(x), F(y)) for x, y in p]


def turn(t, u):
    return [Tile(0, 0, *tilt(t)), Tile(F(3, 5), F(4, 5), *tilt(u))]


# Rational versions of two configurations found by numerical search.
# Each triple gives the two scaled coordinates and a half-angle parameter.
TRIALS = (
    ((-10330876, -9124106, 0), (380705, -14786648, 776100857),
     (9728756, -9835687, 776100857), (5000000, 285576, 0),
     (15000000, 875894, 0), (8280427, 12790353, -2954435273),
     (-5807311, 13739737, 2197562044), (-5000000, 875894, 0),
     (-15000000, 875894, 0)),
    ((-9542240, -10000000, 0), (457760, -15166546, 0),
     (11645298, -9283016, -4142135624), (6786178, 0, -4142135624),
     (11645298, 9283016, -4142135624), (457760, 15166546, 0),
     (-9542240, 10000000, 0), (-15284889, 0, 0), (-5284889, 0, 0)))


def trial(n):
    factor = F(10000004, 10**14)
    return [Tile(factor*x, factor*y, *tilt(F(m, 10**10))) for x, y, m in TRIALS[n]]


# Upper tray diameters in thousandths of a millimeter and three vertices
# (tile index, index in SIGNS) for a lower bound one thousandth smaller.
DIAMETERS = (66705, 66855)
TRIANGLES = (((0, 2), (2, 3), (5, 1)), ((0, 2), (4, 0), (6, 1)))


def triangle(n):
    tiles = trial(n)
    return [tiles[i].vertices()[j] for i, j in TRIANGLES[n]]


def trial_checks(n):
    tiles = trial(n)
    assert check(tiles, F(DIAMETERS[n], 32000)**2) == set()
    a, b, c = triangle(n)
    assert all(x*x+y*y > F(DIAMETERS[n]-1, 32000)**2 for x, y in (a, b, c))
    assert all(x*v-y*u > 0 for (x, y), (u, v) in ((a, b), (b, c), (c, a)))
    if n == 1:
        corners = [p for tile in tiles for p in tile.vertices()]
        largest = max((x-u)**2+(y-v)**2 for (x, y), (u, v) in combinations(corners, 2))
        assert F(66486, 16000)**2 < largest < F(66487, 16000)**2


def examples():
    if not __debug__:
        raise RuntimeError("Enable assertions. Do not use python -O.")
    assert 6648**2 < 4*1105*10000 < 6650**2
    assert 4*(24**2+24**2)*10000 > 6650**2
    assert check(rows()) == check(rows(loose=True)) == {(x, -y) for x, y in TOUCH}
    assert check(reflected()) == TOUCH
    # The four near centers are on diagonal rays. The others lie on the axes.
    assert len(check(eight(), F(17, 4))) == 8 and F(17, 4) < Q
    assert [(t.x**2+t.y**2) for t in eight()] == [HALF]*4 + [F(9, 4)]*4
    assert HALF < F(9, 16) < F('.776')**2 < F(9, 4)
    left, right = shadows()
    assert not check([left, right])
    assert all(t.x**2+t.y**2 >= F(9, 16) for t in (left, right))
    for tile, lo, hi in ((left, '-.90', '.10'), (right, '.25', '1.65')):
        xs = [x for x, y in tile.vertices()]
        assert (min(xs), max(xs)) == (F(lo), F(hi))
    assert right.x-right.support((1, 0))-left.x-left.support((-1, 0)) == F('.15')
    assert tilt(F(1, 19)) == (F(180, 181), F(19, 181))
    for d in (0, F(1, 2), 1, F(3, 2), 2):
        h = 8+d
        roof = max(32**2+h**2, 24**2+(32-h)**2)/F(256)
        assert check(rows(d), roof)
        for a, b in product((-1, 0, 1), repeat=2):
            p = rows(d, True, a, b)
            assert check(p, roof)
            for z in p[-2:]:
                assert all(0 <= x*z.x and abs(16*x) <= 18 and h <= 16*y <= h+18
                           for x, y in z.vertices())
    for k in (690, 720, 749, 750, 751, 1400, 1516):
        p = sliding(F(k, 1000))
        assert check(p) == TOUCH
        assert counts(p) == ([2, 2, 2] if k < 750 else [2, 5])
        for z, (a, b, c, d) in zip(p, WINDOWS):
            assert a <= z.x*1000 <= b and c <= z.y*1000 <= d
    assert (F(1516, 1000)+HALF)**2+HALF**2 < Q < (F(1517, 1000)+HALF)**2+HALF**2
    p = reflected()
    assert [wedges(z) for z in p if z.x*z.x+z.y*z.y >= F(9, 16)] == [
        [4], [2, 3], [1], [5], [0], [7], [8]]
    for m in (False, True):
        p = gap(m)
        assert check(p, conflicts=[(4, 5) if m else (5, 8)]) == TOUCH
        assert p[8].x - p[4].x - 1 == F('.992')
        assert all(abs(p[5].y - p[k].y) < HALF for k in (4, 8))
    assert all(F(127, 125)*u == v for u, v in zip(gap(False)[5][:2], gap(True)[5][:2]))
    for t, u in product((F('.4'), HALF, F('.6')), repeat=2):
        check(turn(t, u), conflicts=[] if t == u == HALF else [(0, 1)])
    for n in (0, 1):
        trial_checks(n)
    assert not check([Tile(F('1.3'), s*HALF) for s in (-1, 1)])
    assert F('.269258')**2 < F('.75')**2-F('.70')**2 < F('.269259')**2
    print('Exact checks on the examples passed.')
    print('Radius in sides', sqrt(float(Q)), 'Diameter in mm', 2*sqrt(1105))
    print('Loose tilt in degrees', degrees(atan2(19, 180)))
    print('Highest sliding center', sqrt(1041)/16-.5)


if __name__ == '__main__':
    examples()
