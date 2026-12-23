# Four small problems hiding in the big one

[The story](README.md) · [Interactive figure](play.html) · [Technical appendix](rays.md)

You can check these examples with a pencil. The first two explain the moving picture. The last two are traps encountered in the investigation. A short account of the numerical search follows. The proof of the general minimum is a separate argument.

## 1. Can the rows be improved?

Keep four parallel tiles in one row with sides horizontal and vertical. Give their centers a common height $d$ millimeters. Three more with the same orientation have a common height at least 16 mm lower. Allow gaps in either row. You may slide either row sideways by any amount. Where would you like the disk center?

Call it the origin. Four 16 mm tiles span at least 64 mm, so one of the top corners must be at least 32 mm from the vertical axis. Similarly, one of the bottom corners of the row of three is at least 24 mm from the axis.

* If $d\ge1$, the top corner is at least 9 mm above the origin. Its squared distance is at least $32^2+9^2=1105$.
* If $d\le1$, the bottom corner is at least 23 mm below the origin. Its squared distance is at least $24^2+23^2=1105$.

Equality requires $d=1$, a vertical difference of exactly 16 mm, and both spans minimal and centered. So for *these seven tiles under the row assumptions* there really is no slack. The lower bound for arbitrary rotations has to earn a substitute for those assumptions.

In [Match the corners](play.html) the row centers have heights $d-16,d,d+16$, with $0\le d\le2$. The two squared distances that matter are $32^2+(d+8)^2$ and $24^2+(24-d)^2$. Their difference is $64(d-1)$. You can solve for the optimum without taking a single square root.

### The exact positions

To reproduce [Friedman’s arrangement](geometry.md#four-corners-on-the-rim), put the center of the circle at the origin. Keep the tile edges parallel to the axes. These are the [tile centers](../proof/dependencies/tmind_lemma_draft_f2968b5cc7e54c54bfc43841dbd95191.json), in millimeters.

| Row | Horizontal positions | Height |
|---|---|---:|
| Top | $-8,\ 8$ | $17$ |
| Middle | $-24,\ -8,\ 8,\ 24$ | $1$ |
| Bottom | $-16,\ 0,\ 16$ | $-15$ |

The rows meet along edges. In each row the centers are one tile width apart. Even the farthest corners of the top pair have squared distance only $16^2+25^2=881$, less than $1105$. If the four corners of a tile are inside or on a circle, the entire tile fits because the enclosed disk is convex.

### The two extras

Make the [two boxes](geometry.md#two-loose-tiles) at $d=1$. Their horizontal intervals are $[-18,0]$ and $[0,18]$. Their vertical interval is $[9,27]$. The farthest corners of the boxes are inside the circle because $18^2+27^2=1053<1105$. A tile tilted through $\theta$ needs an axis-aligned box of width and height

$$
16\big(|\cos\theta|+|\sin\theta|\big).
$$

At the limits of the two controls the absolute values are $180/181$ and $19/181$. Their squares add to one, and $16\cdot199/181<18$. The sum increases with the absolute tilt up to $45^\circ$, so the whole range is safe. At $d=1$ either tile can turn by about $6.026^\circ$ in either direction. This convenient range leaves a little room to spare.

At any slider position the boxes run vertically from $d+8$ to $d+26$. Their corners still cost less than the row of four, since

$$
\begin{gathered}
32^2+(d+8)^2-\big(18^2+(d+26)^2\big)\\
=88-36d\ge16.
\end{gathered}
$$

The little gaps between tiles are real, although at phone size they may be thinner than the lines in the drawing.

## 2. Can the number of inner centers change?

Use tile sides as units, take the disk center as origin, and keep all sides parallel to the axes. Here are eight fixed centers and one variable center.

| Which tiles | Centers |
|---|---|
| Far left and right | $(\pm1.5,-1/16)$ |
| Upper pair | $(\pm1,15/16)$ |
| Inner pair | $(\pm.5,-.31)$ |
| Bottom pair | $(\pm.5,-1.31)$ |
| Slider | $(0,W)$ |

Set

$$
.69\le W\le\frac{\sqrt{1041}}{16}-\frac{1}{2} .
$$

The slider clears the far and upper pairs horizontally. It clears the other two pairs vertically. Among the fixed tiles it suffices to look at pairs less than one unit apart horizontally. At abscissa $.5$ the vertical distance between the two fixed centers is one. The neighbor at abscissa $1$ is more than one unit above either. The neighbor at $1.5$ is exactly one below the tile at $1$. Reflect to check the left side.

Four extreme corners have squared distance $1105/256$. The bottom pair need at most $1+1.81^2<1105/256$ and the inner pair less. The slider needs $1/4+(W+1/2)^2$, explaining the upper limit.

The pair at $(\pm.5,-.31)$ has radius $\sqrt{.3461}$. Only the slider can cross the cutoff of $.75$. In a counterclockwise sweep, starting with the slider, you meet the upper left, far left, inner left, bottom left, bottom right, inner right, far right and upper right tiles. For $W<.75$ the slider splits the long arc into two. For $W\ge.75$ it joins the dots being counted. Choose **0.750** in [Count the centers](play.html#count) to see the exact boundary.

## 3. What can two endpoint angles miss?

![The same two centers, a unit apart, with both tiles turned through 43.60, 53.13 or 61.93 degrees. The two outside examples have a thin overlap. The middle two tiles meet along a whole side.](figures/turn.svg)

*The red strips indicate overlaps. A right-angle mark shows the shared side perpendicular to the line between the centers in the middle picture. The displayed angles are rounded.*

Take the centers $(0,0)$ and $(3/5,4/5)$. Let each square choose its own unit axis of the form

$$
\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right),\qquad .4\le t\le .6.
$$

Here $t$ is the tangent of half the angle. When both choose $t=.5$, their axis is exactly the center displacement and the squares meet along a side. In fact that is the **only** choice in these intervals.

To see why, project on a unit direction separating the squares. The projected distance between centers is at most one, since their actual distance is one. Each projected half-width is at least $1/2$ because each square contains its inscribed disk. Thus equality is necessary three times. The direction is parallel to the displacement, and each square has minimum width in that direction. A square achieves minimum width only along a side normal. The given range admits just one such orientation.

Testing all four combinations of endpoint angles would miss it. [Appendix D](sectors.md) explains the extra allowance needed in an endpoint argument.

## 4. Can every pair pass and the packing fail?

Yes, if a pair gets to pick its own version of a tile. Here are the data for the [two bad fits](geometry.md#the-square-that-was-in-two-places). Use axis-parallel unit squares and exact decimals. Use just one gold center at a time.

| Tile | Horizontal | Vertical |
|---|---:|---:|
| 0 | 1.5 | −0.0625 |
| 1 | 1 | 0.9375 |
| 2 | 0 | 1.5165 |
| 3 | −1 | 0.9375 |
| 4 | −1.5 | −0.0625 |
| 5, gold at L | −0.5 | −0.4835 |
| 5, gold at H | −0.508 | −0.491236 |
| 6 | −0.087 | −1.492 |
| 7 | 0 | 0.5165 |
| 8 | 0.492 | −0.4835 |

For every row, $(|x|+.5)^2+(|y|+.5)^2\le1105/256$. The test for any pair is $\max(|\Delta x|,|\Delta y|)\ge1$. All 28 pairs without the gold tile pass. For each of its two positions it passes with tiles 0, 1, 2, 3, 6 and 7. That leaves just two tests. Here are the maxima.

| Position | With 4 | With 8 |
|---|---:|---:|
| L | 1 | 0.992 |
| H | 0.992 | 1 |

The entire change is radial, since $H=(127/125)L$. No angle or other tile has to move to fool the pair-by-pair test.

For any center on the segment from L to H, its horizontal line goes through the interiors of both neighbors. Tile 4 ends at $x=-1$. Tile 8 starts at $x=-.008$. The gold center lies between those two values. The open diameter of its inscribed disk cannot fit into the gap. This also rules out every rotation there.

Allowing an overgenerous test like this as an intermediate step can be perfectly sound. If even the generous test fails, the packing is impossible. The trouble comes when it succeeds and leaves the proof with a possibility that can never be realized.

## A note on the search

The numerical clue in the story comes from one experiment. There were 750 starts of each kind, with the following results. The numbers count starts, so many can lead to the same arrangement.

| Initial positions | Scores in the target band |
|---|---:|
| Eight around one | 39 |
| Seven around two | 197 |
| Nine around the rim | 50 |
| Eight around one, outer angles close to radial | 20 |
| Centers scattered by a normal distribution | 215 |
| Three familiar rows, with positions and angles disturbed | 384 |
| **All 4,500 starts** | **905** |

The search minimized the squared radius with a constrained numerical optimizer (SLSQP). For each pair it tried to put all four vertices of one square on the far side of a supporting line of the other. A first pass could change which square supplied the line and which face it used. A second could still turn the squares but retained the face choices.

The score was the largest computed corner radius plus four times the largest positive shortfall in the pair constraints, with zero penalty for no shortfall. The experiment discarded results with shortfall above $10^{-6}$ or score above $2.19$, as well as nonfinite outputs. With $T=\sqrt{1105}/16$, the band was $(T-10^{-7},T+10^{-7}]$. No retained score fell below it.

A pattern test used a frame picked from the square orientations and tried quarter turns. In the orientation of problem 2 it sought four extreme centers at $(\pm1.5,-1/16)$ and $(\pm1,15/16)$, two others on $X=\pm.5$ at heights in $[-.6125,-.0225]$, and one on $X=0$ at a height in $[.6375,1.5875]$. It allowed coordinate errors below $10^{-5}$ on the prescribed coordinates and angular errors below $.001^\circ$. It found 904 matches in the band. In the other output the seven axes shared a small tilt of about $.000874^\circ$, enough to move a center at radius $1.5$ by about $.000023$. A miss in this test need not signal a new pattern.

### How to check the other two layouts

![On the left a step runs through a row of four tiles. On the right three tilted tiles run down one side. Each blue triangle encloses the disk center.](figures/trials.svg)

*The diameters shown suffice for the illustrated configurations of 16 mm tiles. Each diameter is within one micrometer of the smallest that could hold those tiles with their relative positions and angles fixed.*

These drawings use rational versions of two layouts from the search that need larger disks. The [data and checks](figures/geometry.py) are self-contained. For a triple $(x,y,m)$ in `TRIALS`, multiply the first two entries by $10000004/10^{14}$ for the center in tile units. For the unit axis use the formula in problem 3 with $t=m/10^{10}$. This replaces the printed approximations to angles by exact unit vectors. Every pair has a separating axis. All corners are in the indicated disk about the origin.

Could recentering help? The three blue corners $v_1,v_2,v_3$, in counterclockwise order from `TRIANGLES`, pass two tests. Double the distance from the origin to any one of them. You get a length less than one micrometer short of the displayed diameter. And the three determinants $\det(v_1,v_2),\det(v_2,v_3),\det(v_3,v_1)$ are positive. Hence the origin is inside their triangle. Explicitly, weight each vector by the opposite determinant and divide the weights by their sum. The resulting weighted average of the vectors is zero.

For any new disk center $p$, at least one $v_i\cdot p$ must be nonpositive. That corner cannot get closer, since

$$
\|v_i-p\|^2=\|v_i\|^2-2v_i\cdot p+\|p\|^2.
$$

This proves the stated precision. In the right-hand layout the largest **pair** distance is between 66.486 and 66.487 mm, found by checking all pairs of corners. For any two corners, we can draw a circle 66.50 mm across that contains both. Three well-chosen corners tell a different story.

The search counts are observations. The fraction checks concern the two specific configurations. Neither supplies a lower bound for rearranging nine tiles freely.

[Exact coordinate checks](figures/geometry.py) · [Back to the story](README.md)
