# D. How to check a continuum of rotations with integers

[The story](README.md) · [Previous, three inner centers](windows.md) · [Proof guide](verification.md) · [Next, the last cases](endings.md)

For the two-inner patterns 2–5 and 3–4 the proof has a choice. The smaller second radius was handled in [Part B](close.md). The remaining calculation is strong enough to forget which of the two patterns occurred. It can even forget the lower bound on the second radius. In exchange it must keep the two bounds of $.548$ in each inner square's own frame, obtained in [Part A](rays.md).

## The ten sectors

Call the inner squares $P,Q$ in this part. Choose a separating axis they supply, make it horizontal, put its supplier $P$ on the right and reflect, if necessary, to give $Y_P\le0$. Then $P$ is parallel to the axes. If $(a,b)$ is a unit axis of $Q$, we have

$$
X_P-X_Q\ge (1+|a|+|b|)/2.
$$

Thus $X_Q\le .548-1=-.452$. Also $-X_Q\le .548(|a|+|b|)$, so $X_P\ge .5-.048\sqrt{2}>.432$. These are useful bounds before we have located a single outer square. [The two-inner reduction](../proof/dependencies/tmind_lemma_draft_7ff7a10321814d808cbcf859ddd7ea68.json) and [the frame lemma](../proof/dependencies/tmind_lemma_draft_ec1852498af8444692c88674166c2d05.json) justify the normalization. The corner bounds are strict. They are often weakened to non-strict bounds during the calculation and restored when needed.

Put rays at the following ten vectors in order, starting just below the positive horizontal. Sector $k$ is the closed wedge from ray $k$ to the next, cyclically.

$$
\begin{gathered}
(951,-309),\ (951,309),\\
(588,809),\ (0,1000),\ (-588,809),\\
(-951,309),\ (-951,-309),\\
(-588,-809),\ (0,-1000),\ (588,-809).
\end{gathered}
$$

These are rational directions close to a regular division. The proof uses the displayed integers. It shows that **even a closed sector contains at most one outer center**.

![The ten wedges are numbered from 0 at the right, counterclockwise. Seven outer centers occupy sectors 0, 1, 2 or 3, 4, 5, 7 and 8. The center at the top sits on a boundary.](figures/sectors.svg)

*The familiar packing reflected across the horizontal. The two inner centers are marked P and Q. The top center may be assigned to sector 2 or sector 3. This example at the exact radius illustrates the indexing, including the boundary convention.*

Here is a reason the sector count is quite delicate. At radii $.75$ and $1.516$ and separation angle $36^\circ$, the centers would be about $1.0105$ units apart. Even the centered half-unit disks would miss each other. The proof uses the shape of the farther square.

Let $r\le s$ be the two radii, $r\ge .75$, and let $c$ be the cosine of their bearing difference. Suppose $c\ge .808$. In the farther square's frame write its center, up to signs and interchange, as $x\ge y\ge0$. [Record 1381](../proof/dependencies/tmind_lemma_file_1381.json) combines

$$
\begin{aligned}
x^2+y^2&=s^2,\\
s^2+x+y&\le977/256,\\
1&\le r^2+s^2-2rsc
\end{aligned}
$$

to give $s>1.5$, $r<.78$, $y/s\le .09$, $0\le s-rc\le .911$ and $r\sqrt{1-c^2}\le .46$. An axis of the far square points almost radially. In radial and transverse coordinates the displacement components are bounded by $.911$ and $.46$. After the small turn into the square's own axes, [record 1379](../proof/dependencies/tmind_lemma_file_1379.json) finds a point strictly inside that square less than half a unit from the nearer center. Here is its witness.

Call the components of the nearer center relative to the farther one, in the farther square's axes, $U,V$. The sine of the turn has magnitude at most $.09$. Hence

$$
\begin{aligned}
|U|&\le .911+.46\cdot .09\le .953,\\
|V|&\le .46+.911\cdot .09\le .543 .
\end{aligned}
$$

Take the point $(.52U,.9V)$ in those coordinates. Both components have magnitude strictly below $.5$. Its squared distance to the nearer center is at most $(.48\cdot .953)^2+(.1\cdot .543)^2<1/4$. This point is interior to both squares.

Thus the cosine is **less** than $.808$ by [record 3017](../proof/dependencies/tmind_lemma_file_3017.json). [Record 3015](../proof/dependencies/tmind_lemma_file_3015.json) checks coverage and the incompatible lower bound on the cosine in a common wedge. [The ordering lemma](../proof/dependencies/tmind_lemma_file_3019.json) sorts the seven distinct labels into an increasing string, called a word. For instance $0134679$ says exactly which seven sectors are occupied. A square on a ray can be assigned to either adjacent sector. Any valid assignment is injective.

[Record 3162](../proof/dependencies/tmind_lemma_file_3162.json) combines these facts, including bounds on the radii, the sector lines and the ability to select a subset of the labels. There are $\binom{10}{7}=120$ words. Split again according to the sign of $Y_Q$. The lists use sign 0 for nonpositive heights and sign 1 for nonnegative heights. At $Y_Q=0$ [the reduction](../proof/dependencies/tmind_lemma_draft_e0fdbf4f04f144cfa938936363111554.json) chooses sign 1. We have 240 signed possibilities to cover. The [case ledger](endings.md) gives their disposition. First it helps to see what a single check does.

## A polygon for a range of slopes

Write $(x_i,y_i)=10^6(X_i,Y_i)$. The scaled centers are still **real**. Each square can turn its axis through a multiple of $90^\circ$ without changing the square. Choose the representative

$$
\begin{gathered}
e(t)=\frac{(1000,t)}{N(t)},\quad N(t)=\sqrt{10^6+t^2},\\
-1000\le t\le1000.
\end{gathered}
$$

The parameter is 1,000 times a slope. The horizontal square gets its own singleton $t=0$. Divide the other slopes into closed intervals with zero among the nodes. For a given square and interval keep a list of inequalities $A x+B y\le C$, with integer coefficients. This describes a polygon of possible centers. It can include quite impossible centers. All that matters is that a physical packing always has a choice of intervals for which its centers satisfy every listed inequality and every chosen interval is still live.

For instance, if $u,v$ are consecutive ray vectors, their two sector inequalities are supplemented by

$$
(u+v)\cdot(x,y)\ge
\min_{d\in\{u,v\}}\left\lfloor750000\,\frac{(u+v)\cdot d}{\|d\|}\right\rfloor .
$$

[Record 3016](../proof/dependencies/tmind_lemma_file_3016.json) proves this bound and its exact integer constants. For sector 0 it reads $1902x\ge1356681546$.

The disk also supplies lines. For a direction $d=(1000,z)$ and its quarter turns the projected half-width, in scaled coordinates and without normalizing $d$, is

$$
W(t,z)=500000\,\frac{|10^6+tz|+1000|z-t|}{N(t)} .
$$

The outer center satisfies $d\cdot(x,y)\le10^6R_*\|d\|-W(t,z)$, where $R_*=\sqrt{1105}/16$. Use an upper bound for the first term and a lower bound for the width. For $z$ outside the open interval $(l,h)$ the minimum of the two endpoint widths works. If $l<z<h$, use $500000\|d\|$ instead. The width can be smallest **inside** the cell. [Record 3644](../proof/dependencies/tmind_lemma_file_3644.json) supplies the three kinds of bounds for $P,Q$ and the outer squares. [Record 4177](../proof/dependencies/tmind_lemma_file_4177.json) packages bounds for whole lists, using [the inner](../proof/dependencies/tmind_lemma_file_4098.json) and [outer](../proof/dependencies/tmind_lemma_file_4132.json) estimates.

In detail, the projection of $P$ is bounded above by $750000\|d\|$. For $Q$ we may also use an upper bound on $(548/500)W(t,z)$, since both coordinates of its center in its own frame are at most $548000$ in magnitude. This time the diagonal direction matters. The width can have an interior *maximum* when the direction is at $45^\circ$ to an axis. The test in 3644 allows the full diagonal width if this can happen and otherwise uses the larger endpoint value. Integer bounds for the projections are rounded outward.

### Why it is safe to test endpoint directions

The difficulty with separation is the reverse of the wall test. Some separating direction exists. We cannot choose it in advance. It may be a normal of either square, and it can vary with the slope.

Suppose the first square supplies the direction $(1000,a)$, after a common quarter turn. Write $a\in[l,h]$, $b\in[L,H]$ for the true slopes. The cells are identical or have disjoint interiors and are ordered, with a shared endpoint allowed. The horizontal singleton falls on a grid node. Write $p(z)=1000\Delta x+z\Delta y$ for the projected displacement. We know

$$
W(a,a)+W(b,a)\le p(a).
$$

Put $F_{lh}(z)=\min(W(l,z),W(h,z))$. [Record 3784](../proof/dependencies/tmind_lemma_file_3784.json) proves that **at least one** of $z=l,h$ satisfies

$$
F_{lh}(z)+F_{LH}(z)\le p(z)+125(h-l)^2 .
$$

The quadratic error has an elementary explanation. If $l<h$, take weights $\alpha,\beta\ge0$ with sum one and $\alpha l+\beta h=a$. The variance is $(h-a)(a-l)\le(h-l)^2/4$. From the square of $N(v)-N(a)$ we get

$$
2N(a)N(v)\le 2N(a)^2+2a(v-a)+(v-a)^2.
$$

Average at $v=l,h$ and use $N(a)\ge1000$. The excess of the linear interpolation of $N$ over $N(a)$ is at most $(h-l)^2/8000$.

* At an endpoint the first width is at most $500000N(z)$. If both cells coincide the two widths together cost at most $10^6N(z)$ there. At the true direction their sum is at least $10^6N(a)$. The interpolation loss is at most $125(h-l)^2$.
* For ordered cells the second endpoint minimum is at most $W(b,z)$ at both endpoints. That function of $z$ is affine across $[l,h]$ since $z-b$ keeps its sign. Only one width needs the interpolation allowance.

If both endpoints failed, averaging their strict failures would contradict the initial inequality. A singleton requires no interpolation. Here is why the second minimum works. Hold $z$ fixed outside $(L,H)$. The numerator of $W(v,z)$ is affine on $[L,H]$, since the absolute values have fixed signs. At both ends it is at least $F_{LH}(z)N(v)$, including the scale factor in the numerator. The same holds throughout the interval because the norm $N(v)$ is convex. In particular $F_{LH}(z)\le W(b,z)$. The proof uses the equivalent dot product bound $10^6+bv\le N(b)N(v)$ in the interpolation.

[Record 3508](../proof/dependencies/tmind_lemma_file_3508.json) gives a finite direction choice with integer widths rounded down. A node gets an error allowance using the larger adjacent spacing, including the wrap from $1000$ back to $-1000$ with a quarter turn. [Records 4067](../proof/dependencies/tmind_lemma_file_4067.json) and [4105](../proof/dependencies/tmind_lemma_file_4105.json) give the useful stronger conclusion that the **same** direction is a quarter turn of an endpoint of one of the two selected cells. The horizontal gap for $P,Q$ has zero error. The hypotheses in 4105 include coverage of all four rotations of the cell endpoints by the direction list, each with sufficient error allowance. A bound for some arbitrary mesh direction would lose information needed below.

## One update, including the signs

An update from square $i$ to square $j$ asks what the present polygons for $i$ imply for $j$. Write $z_i=(x_i,y_i)$ and $w_i,w_j$ for the two integer width bounds in one possible direction $d$, with error $E$. Separation requires

$$
w_i+w_j\le d\cdot z_j-d\cdot z_i+E .
$$

If every eligible source cell gives $-d\cdot z_i\le V-E+w_i$, then the target must satisfy

$$
-d\cdot z_j\le V-w_j .
$$

The direction is unknown. A proposed new row must follow for **each** eligible direction, or that direction must already be impossible. For example $d\cdot z_j\le -(V-w_j)-1$ contradicts the last display. The one-unit margin here is a sufficient strict gap. It does not require integer centers. If no direction works, the target cell can be removed.

How is a row proved? For normals $a,b$ with current bounds $A,B$, and proposed normal $c$ with bound $C$, set $g=\det(a,b)$, $h=\det(c,b)$, $k=\det(a,c)$. Check

$$
g>0,\qquad h,k\ge0,\qquad hA+kB\le gC .
$$

Then $gc=ha+kb$ proves the implication. A long search for the right two rows can leave a very short certificate, namely their indices.

[Record 3512](../proof/dependencies/tmind_lemma_file_3512.json) checks a sequence which ends with a square having no live cell. [Record 4055](../proof/dependencies/tmind_lemma_file_4055.json) instead returns validity of the selected cells for more work. [Record 4106](../proof/dependencies/tmind_lemma_file_4106.json) exploits the stronger endpoint result. When the target cell supplies the direction every live source cell is eligible. Otherwise only source cells having that endpoint direction need to be considered. [Record 4251](../proof/dependencies/tmind_lemma_file_4251.json) gives a related version. All these implications have premises. The concrete lists must pass their tests, the initial rows must be valid, and the physical packing must supply the required separation alternatives.

### A two-step cut you can check on paper

![A rectangle of possible centers meets the outside of a circle in a curved sliver. A first straight cut leaves a triangle. A second cut removes another wedge but keeps the entire curved sliver.](figures/cuts.svg)

*The numerical example inside [record 4122](../proof/dependencies/tmind_lemma_file_4122.json), drawn back in unit coordinates. The curved region is the true radial constraint inside this box. The two straight cuts leave a slightly larger polygon.*

Start with $0\le X\le .45$, $0\le Y\le .70$, $X^2+Y^2\ge .75^2$. The quarter-circle height is concave. Its chord from $(0,.75)$ to $(.45,.60)$ is below it, so $Y\ge .75-X/3$. This forces $Y\ge .60$. Now exchange coordinates and take a chord on $.60\le Y\le .70$. Its end values for $X$ are $.45$ and $\sqrt{.75^2-.70^2}$, the latter rounded **down** to $.269258$. The resulting line is still safe. The second cut alone fails its prerequisite on the original rectangle. In the stated order both tests pass.

For a check of the actual data, the four original inequalities in order have left sides $X,Y,-X,-Y$. The first cut has indices encoded by `770, 256, 3`. Reading the low byte and the next byte gives the row pairs $(2,3),(0,1),(3,0)$, counting from zero. They prove $-X\le0$, $X\le .45$ and $-Y\le0$, respectively. The new row is number 4. The second cut uses `4`, the pair $(4,0)$, to prove $-Y\le-.60$. The other two indices `513, 770` give $Y\le.70$ and $-X\le0$. The proof can check every dependency in these six choices without having to discover a good cut.

This explains how a curved *lower* radius constraint can keep giving linear information. The proof also checks the safe reuse of selected rows when a list is shortened. When a slope interval is subdivided, some closed child must still contain the true slope, the inherited rows must hold there, and any added rows and deletions need justification. A prettier, smaller polygon is no evidence by itself.

[Continue to the case ledger and the exact ending](endings.md) · [Back to the story](README.md)
