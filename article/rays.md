# A. How to count squares by looking in the wrong direction

[The story](README.md) · [Proof guide](verification.md) · [Next, the close pair](close.md)

The proof has to find useful order in a packing whose squares can each point a different way. Its first move is to keep **two directions for the same square**. One goes through the center of the square. The other is chosen so that two squares with similar directions would overlap. For eight squares far enough out, the second directions ask for more than one complete turn.

This is the first part of the technical appendix. Numbers written as terminating decimals in inequalities are exact rationals throughout the appendix. Angles in formulas are in radians unless marked otherwise. Names in links are descriptive. Each link to a lemma opens its actual record, including the statement and proof steps.

## What a pair of squares knows

Translate the disk center to the origin. Put $Q_*=1105/256$. The lower-bound argument can assume that all vertex norms squared are bounded by a common $Q<Q_*$. Many of its reductions work even at $Q=Q_*$.

Let $z$ be a square's center and let $e=(a,b)$ and $f=(-b,a)$ be its unit axes. Write $r=\|z\|$. The farthest corner is easy to find. In

$$
\left\|z+\tfrac{1}{2}(\sigma e+\tau f)\right\|^2
=r^2+\tfrac{1}{2}+\sigma z\cdot e+\tau z\cdot f,
$$

choose the two signs independently. Thus the disk test is

$$
r^2+\tfrac{1}{2}+|z\cdot e|+|z\cdot f|\le Q.
$$

It implies $r^2+r+1/2\le Q$, so $r\le\sqrt{1041}/16-1/2<1.517$. The sum of the absolute values also tells us something about orientation. At a given radius a square pays least for a side normal pointing radially. The [corner calculation](../proof/dependencies/tmind_lemma_draft_312284df10ca4fc7bbee158da357ffef.json) uses precisely this choice of signs.

For any vector $n$, put

$$
\begin{aligned}
w_i(n)&=\tfrac{1}{2}\big(|n\cdot e_i|+|n\cdot f_i|\big),\\
J_i(n)&=z_i\cdot n-w_i(n).
\end{aligned}
$$

For a unit vector $n$, these are the projected half-width and the least projection of any point of the square. Two interiors are disjoint exactly when there is a unit vector $n$ with

$$
J_i(n)+J_j(-n)\ge 0.
$$

![The center of the upright tile is 0.40 left of the origin. Its shadow extends 0.10 past zero. The other shadow begins 0.25 to the right.](figures/ruler.svg)

*A pair illustrating the signs.* Take the green center at $(-.4,.75)$ with a horizontal axis and the gold center at $(.95,.85)$ with axis $(3/5,4/5)$. For $n=(1,0)$ the half-widths are $.5$ and $.7$. The gold tile gives $J_i(n)=.95-.7=.25$. The green tile gives $J_j(-n)=.4-.5=-.1$.

It suffices to try four axes, the two of the first square and the two of the second, with either sign. One way to see why is to take the set of all differences of points of the two centered squares. It is a convex polygon whose sides are parallel to sides of the squares. The center displacement must lie outside its interior, so one of its side inequalities suffices. [Record 9](../proof/dependencies/tmind_lemma_file_9.json) gives the exact equivalence with the four-axis maximum, including equality. The open inscribed disks also show that centers are at least one unit apart. Their midpoint would otherwise lie inside both squares.

## A ray with a guarantee

The [eight-square exclusion](../proof/dependencies/tmind_lemma_draft_ef60299540134c9590ae890cd79b670f.json) says that in a packing at squared radius at most $Q_*$ there cannot be eight squares that **each** meet at least one of these conditions

$$
r\ge .75\qquad\text{or}\qquad
\max(|z\cdot e|,|z\cdot f|)\ge .548.
$$

The proof of that exclusion constructs, for each such square, a unit vector $d$ so that, for every unit vector $n$,

$$
J(n)<H(\angle(d,n)).
$$

Here $\angle$ is unsigned, in $[0,\pi]$. Let $s=\sqrt{2}$, $I=1.03$, $K=.499$, $c=\cos u$, $b=\sin u$. Set $U=Ic-(I-sK)b$ and $V=K((1+s)c-b)$. The common function is

$$
H(u)=
\begin{cases}
\min\{U,V\} & 0\le u\le\pi/2,\\
(sI-K)c-Kb & \pi/2\le u\le 3\pi/4,\\
-I & 3\pi/4\le u\le\pi .
\end{cases}
$$

Why those bends? Up to $135^\circ$, $H(135^\circ-u)=-H(u)$. It decreases from $I$ through $K,-K$ to $-I$ at $0,45,90,135$ degrees and then stays constant. The two lines in the minimum exchange places at $45^\circ$. So if $u+v\ge135^\circ$, then $H(u)+H(v)\le0$.

Suppose two assigned rays are at most $45^\circ$ apart. Use a separating axis, taking the two opposite unit normals $n$ and $-n$ in the order that makes the sum of least projections nonnegative. The angle from the first normal to its ray, then to the other ray, then to the other normal must cover at least $180^\circ$. The first and last angles therefore sum to at least $135^\circ$. Adding the two strict bounds gives a negative sum of least projections, contradicting separation. [Record 752](../proof/dependencies/tmind_lemma_file_752.json) implements the comparison with dot products. Eight successive gaps, each strictly greater than $45^\circ$, cannot fit.

### How one ray is chosen

Choose signs and order of the square axes to write $z=(x,-y)$ with $0\le y\le x$, and seek $d=(X,-Y)$ with $0\le Y\le X$ and $X^2+Y^2=1$. In coordinates along the ray and its perpendicular the center is $(P,L)=(xX+yY,xY-yX)$. Write $(c,b)$ for the signed components of the normal in this basis. The inequality to prove for every $c^2+b^2=1$ becomes

$$
Pc+Lb-\tfrac{1}{2}(|Xc+Yb|+|Xb-Yc|)<H(\arccos c).
$$

[Record 753](../proof/dependencies/tmind_lemma_file_753.json) reduces this continuum of normals to six inequalities. Written with the notation above, sufficient tests are

$$
\begin{aligned}
x&<\tfrac{1}{2}+IX-(I-sK)Y,\\
y&<\tfrac{1}{2}+K((1+s)Y-X),\\
KX+(sI-K)Y&<\tfrac{1}{2}+y,\\
I&<\tfrac{1}{2}+x,\\
|L|+K&<(X+Y)/2,\\
sI+|L|&<P+X .
\end{aligned}
$$

For example the bound on $|L|+K$ tests both perpendiculars to the ray. Between successive directions where a sign or formula changes, the comparison is between linear forms. A unit normal in that cone is a nonnegative linear combination of its two boundary directions. On the rear arc the right side is the negative constant $-I$. The sum of the coefficients is at least one by the triangle inequality, so the boundary tests still suffice.

For $x\ge .548$, [the selection lemma](../proof/dependencies/tmind_lemma_file_641.json) moves $(X,Y)$ from $(1,0)$ to the diagonal. For $x\ge .82$ the upper branch uses

$$
y=1.20Y+.49(1-X).
$$

For $x\le .82$ the lower branch uses $y=.96Y-.49(1-X)$, stopping at the diagonal if the required $y$ is too large. Either applicable choice suffices at the common boundary. The [axis bounds](../proof/dependencies/tmind_lemma_file_642.json) and [two](../proof/dependencies/tmind_lemma_file_643.json) [quartic certificates](../proof/dependencies/tmind_lemma_file_644.json) use the disk constraint $(x+1/2)^2+(y+1/2)^2\le Q_*$. In the quartics one writes $X=(v^2-u^2)/(v^2+u^2)$ and $Y=2uv/(v^2+u^2)$, with $v=A+B$, $u=.415B$ and $A,B\ge0$ with $A+B>0$. The interval reaches the diagonal since $\tan(\pi/8)<.415$.

For a sample calculation, stay on the upper branch. Put $Z=v^2+u^2$ and $M=1+1.03X-.325Y$. The first bound in record 643 gives

$$
M^2+(y+1/2)^2\ \ge\ Q_*+1/2000 .
$$

To check it by expansion, subtract the right side and multiply by $Z^2$. The coefficient of $A^2B^2$ is negative. Remove the nonnegative term $(A^2-2B^2)^2/20$ from this quartic. In order of increasing powers of $B$, the five remaining coefficients are respectively greater than $.003,.116,.038,.052,.014$. This proves the bound. Now $M>0$, so the disk forces $x+1/2<M$. Since $.325>I-sK$, the first of the six tests follows.

There is a small but essential second construction. If $x<.548$ only the radius condition can apply. [Record 815](../proof/dependencies/tmind_lemma_file_815.json) takes $B=5(x-.53)$, $A=\sqrt{2-B^2}$ and $(X,Y)=((A+B)/2,(A-B)/2)$. This supplies the strict comparison all the way down to $.75$. A proof for $r\ge .776$ alone would miss a band used later.

![The two centers subtend a smaller angle than the two assigned rays. A dashed radius to each center and a solid assigned ray leave the origin side by side.](figures/rays.svg)

*An example with two squares only.* The centers $(1.3,\pm .5)$ give $2\arctan(.5/1.3)\approx42.075^\circ$. With $X=\cos t$, $Y=\sin t$, the upper branch above gives $2t\approx45.308^\circ$. The two assigned directions need not pass through the centers.

## Two inside, or three?

Order the center radii as $r_1\le\cdots\le r_9$. Lean uses indices starting at zero. Call a center **inner** for $r<.75$, **outer** for $r\ge .75$. After deleting a nearest square we cannot have eight outer squares. So $r_2<.75$ and, by center separation, $r_1>.25$. If there are exactly two inner centers, keep the seven outer squares and either inner one. The stronger alternative in the eight-square test forces **both coordinates in that inner square's own frame** to have magnitude below $.548$.

The other end of the count uses a different threshold. [The fourth-radius lemma](../proof/dependencies/tmind_lemma_draft_312284df10ca4fc7bbee158da357ffef.json) gives $r_4>.776$. Here is how the extra $.026$ is used.

* Two centers of radii at most $.776$ need an angular gap greater than $80^\circ$ by the cosine rule and [record 814](../proof/dependencies/tmind_lemma_file_814.json). Five such centers cannot fit.
* Every square with $r\ge .776$ contains two particular **closed segments in its open interior**. In coordinates along the true radius and its perpendicular these are $x=1.08,\ |y|\le .394$ and $x=1.017,\ |y|\le .32$. If $a,b$ are the absolute radial components of the two axes, the wall gives $r^2+r(a+b)\le977/256$. [Record 836](../proof/dependencies/tmind_lemma_file_836.json) bounds $|1.08-r|a+.394b$ and $|1.017-r|a+.32b$ strictly below $1/2$. Swap $a,b$ for the other projection and apply [909](../proof/dependencies/tmind_lemma_file_909.json).
* The long segments of two such squares would cross if their bearings differed by at most $40^\circ$. The distance along either segment to the intersection for a nonzero gap $t$ is $1.08\tan(t/2)$, at most $1.08\tan20^\circ<.394$. At zero gap they coincide. See [838](../proof/dependencies/tmind_lemma_file_838.json) and [the intersection test](../proof/dependencies/tmind_lemma_draft_f038970ec14a4c28bed9860fbefdd8c4.json).
* The short segment yields the [sector test](../proof/dependencies/tmind_lemma_draft_a0e1cbf70662475fb57f148734341f7d.json). Starting from an outer bearing of radius at least $.776$, pass two distinct centers of radii at most $.776$ in either angular direction. The second must be more than $120^\circ$ from the start **along that sweep**.

For the last step, suppose the sweep is at most $120^\circ$. Put the starting ray on the positive horizontal axis. Let $(x,y)$ be the first small center. Extend the second along its ray to $(z,w)$ of radius $.776$. [Record 837](../proof/dependencies/tmind_lemma_file_837.json) bounds these coordinates, in particular $0\le y\le .55$. The first square must miss the short segment in its interior. [Records 766](../proof/dependencies/tmind_lemma_file_766.json), [770](../proof/dependencies/tmind_lemma_file_770.json) and [768](../proof/dependencies/tmind_lemma_file_768.json) turn this avoidance into bounds on the displacement to $(z,w)$ in the first square's axes. Its components $u,v$ satisfy $|u|,|v|<.975$ and $u^2+v^2\le1.28$. Consequently

$$
\max(0,|u|-1/2)^2+\max(0,|v|-1/2)^2<1/4
$$

by [767](../proof/dependencies/tmind_lemma_file_767.json). The extended point is less than half a unit from the first square. Yet a separating normal from the first square toward the second must have positive projection on the second center. The first center has norm less than one, and the required projected gap is at least one. Extending the second center therefore preserves the required clearance of at least $1/2$ from the first square. This contradicts the last inequality. Only the point was extended. No moving-square assumption is needed.

Now suppose four small centers occur. All five others have radius greater than $.776$. Write the four small bearings in cyclic order as $A,B,C,D$ on an unwrapped turn, with an outer bearing $T$ between $B$ and $C$. The sector test gives $T>A+120^\circ$ and $T<D-120^\circ$. The gap back from $D$ to $A$ exceeds $80^\circ$, so $D-A<280^\circ$. The available interval for $T$ is shorter than $40^\circ$. It holds at most one outer bearing. Four such intervals cannot hold five centers.

![Four centers form a square. Blue 120-degree arcs from A and D leave a gold interval of 30 degrees for an outer bearing between B and C.](figures/angles.svg)

*An eight-square example to illustrate the subtraction.* Put centers at $(\pm.5,\pm.5)$ and on the four coordinate rays at radius $1.5$. With horizontal sides the largest squared corner radius is $17/4<Q_*$. Here $D-A=270^\circ$. The two blue exclusions leave $30^\circ$.

## Why six cannot crowd one arc

The [six-square exclusion](../proof/dependencies/tmind_lemma_draft_b535cf4d363642df9339094f5e5fbf01.json) takes two distinct centers of radii $r,s\le .776$ with bearings $A,B$ and $A\le B\le A+2\pi$. Even the **closed** arc $[A,B]$ cannot contain six other bearings of radii at least $.75$. Counting corrected directions alone would be unsafe. A correction can carry a ray across an endpoint.

Measure angles in radians for this estimate. For the six true ordered angles $T_0,\ldots,T_5$, [the strengthened ray construction](../proof/dependencies/tmind_lemma_draft_cb7668e3098347f7aab838bbcb93f661.json) gives lifts $D_i$ within $.30$ of $T_i$. Since $.60<\pi/4$, the strict spacing of the corrected rays preserves their order and $D_5-D_0>5\pi/4$. Let $g=D_0-A$ and $h=B-D_5$. [The endpoint lemma](../proof/dependencies/tmind_lemma_draft_b160a745d5f94520b65b4a93d6b571ee.json) gives, for $(x,k)=(r,g)$ or $(s,h)$,

$$
\begin{aligned}
k&\ge -.26,\\
k&\ge 2(x-.53) \quad\text{if }x\ge .40,\\
k&\ge 3(x-.53) \quad\text{if }x\ge .53 .
\end{aligned}
$$

These bounds include negative gaps. The stronger construction controls the transverse displacement $|R\sin(T-D)|$ by $.209$ and the forward projection $R\cos(T-D)$ plus half that displacement by $1.53$, where $R$ is the outer radius in question. [The crossing estimate](../proof/dependencies/tmind_lemma_file_756.json) uses the transverse displacement and [the forward estimate](../proof/dependencies/tmind_lemma_file_847.json) uses the support function.

Take the line through the two endpoint centers. Let $a,b$ be the angles their position vectors make with the two directions along that line pointing away from each other. The sum $r\cos a+s\cos b$ is the center distance, at least one. Both cosines are positive because neither radius exceeds $.776$. We have $B-A\le\pi+a+b$. [Three estimates](../proof/dependencies/tmind_lemma_file_846.json) at $.40,.53,.776$ and [linear interpolation](../proof/dependencies/tmind_lemma_file_754.json) give

$$
a+3.38(r\cos a-1/2)<.392+g
$$

and the corresponding inequality for $b,s,h$. The sum of the two cosine terms is the distance between the centers, so the two terms with coefficient $3.38$ contribute a nonnegative amount. Thus

$$
D_5-D_0=B-A-g-h < \pi+.784 < 5\pi/4.
$$

This contradiction is [the arc sum](../proof/dependencies/tmind_lemma_draft_bfee86a8596949bfb95aaf47a8b610d5.json), applied to actual separated squares in [the polar assembly](../proof/dependencies/tmind_lemma_draft_648e087abd144428a195006f05e68bc4.json).

## The four possible counts

Unwrap the circle starting with an inner center. Sort the outer bearings in the resulting closed turn, counting each once. Cut the ordered list just before bearings equal to the next inner direction. The estimates on closed arcs cover ties. With two inner centers, each arc holds at most five of the seven others. This gives **2–5** or **3–4**. With three inner centers, an empty open arc would put all six on the complementary closed arc. Each of the three arcs also holds at most three. Indeed, for an outer bearing between the first and second inner bearings the sector test cuts off $120^\circ$ on either side of the third, leaving an interval of length $120^\circ$. Four outer bearings require more than that. Thus the positive triples summing to six with all entries at most three are **1–2–3** and **2–2–2**, up to order.

[Two-center counting](../proof/dependencies/tmind_lemma_draft_dc68e8488ba34b36871600611aad1599.json), [three-center counting](../proof/dependencies/tmind_lemma_draft_347a0500066147b2a2427544e3b3937c.json), [relabeling and reflection](../proof/dependencies/tmind_lemma_draft_f5aec62cdf9c49059127db441efb669c.json) and [classification](../proof/dependencies/tmind_lemma_draft_eaf6d6eace2b451db373b8ce0b845786.json) handle ties and the cut of the circle. [The four-pattern reduction](../proof/dependencies/tmind_lemma_draft_0f8b666a08ff41eebe462e2af2620ca7.json) combines them with [the radial split](../proof/dependencies/tmind_lemma_draft_8d37249ea7e94e549252a3f44d899a23.json). A further [three-square test](../proof/dependencies/tmind_lemma_draft_581ee36c98c74c30a9a2478acb69f780.json) says two radii at most $.55$ force every other radius above $.75$. In the balanced 2–2–2 case [an additional exclusion](../proof/dependencies/tmind_lemma_draft_6b98196c098344d4b215dd9d5b65ace8.json) gives $r_2<.72$. The [resulting lower-bound reduction](../proof/dependencies/tmind_lemma_draft_82064eedfb80402da4080832d3e809da.json) asks for five contradictions under **strict** improvement. The two-inner cases share one test when $r_2\le .55$.

Continue with [the close pair](close.md), [the two three-inner patterns](windows.md) or [the remaining two-inner patterns](sectors.md).
