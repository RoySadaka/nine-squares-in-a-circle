# B. The close pair and the four corners

[The story](README.md) · [Previous, counting rays](rays.md) · [Proof guide](verification.md) · [Next, three inner centers](windows.md)

One branch of the proof goes very near the familiar arrangement. That makes it dangerous. The arrangement itself has to pass every necessary test for fitting in the proposed disk. A calculation that rounds the radius up can spend a long time trying to rule out a packing that exists.

Assume a packing with vertex norms squared at most $Q<Q_*=1105/256$. This part treats $r_2\le .55$, with the radii numbered from one. [Part A](rays.md) gives exactly two inner centers, seven outer ones and the other hypotheses of [the close-pair reduction](../proof/dependencies/tmind_lemma_draft_ef67872a84604c9e8688c81a264c3cac.json). The two possible angular counts need no separate treatment here.

## A strip through the middle

Take the horizontal direction to be a separating normal of the two inner squares. Use **outward coordinates** on each side, so the left half is read in a mirror. Let $d,h$ be the outward and vertical coordinates of the inner center on one side, and $(a,b)$ a unit axis of that square. Set

$$
u=\tfrac{1}{2}(|a|+|b|-1),\qquad j=d-\tfrac{1}{2}-u .
$$

The horizontal projection starts at $j$. Separation says $j_L+j_R\ge0$. Since $d\le .55$ and $u\ge0$, both offsets lie between $-.05$ and $.05$. [The choice of axis](../proof/dependencies/tmind_lemma_file_1267.json) and [change of frame](../proof/dependencies/tmind_lemma_file_1263.json) make this precise. One inner square aligns with the axes. No alignment is assumed for the other.

The inner square contains an axis-parallel square of half-side $1/2-u$. Indeed $(1/2-u)(1+2u)\le1/2$. Its horizontal interval is $[j+2u,1+j]$. Any point of one closed square is outside every other open square, hence is at least $1/2$ from every other center. For the first assertion, if the point were interior to the other square, a small step toward its own center would be interior to both. See [the closed-point lemma](../proof/dependencies/tmind_lemma_draft_73a292be656449e7803e06d8f759e2f3.json).

Divide the outer centers into an upper set $Y>.45$, a lower set $Y<-.45$, and the strip $|Y|\le .45$. Using a slightly smaller inner square of half-side $.4999-u$, [the obstacle test](../proof/dependencies/tmind_lemma_draft_f717d1908dde49b0b7e8abf5c3563ee9.json) and [the distance estimate](../proof/dependencies/tmind_lemma_draft_a82035c3682b462abe46a8884a33d242.json) give [the strip bound](../proof/dependencies/tmind_lemma_draft_07e7cdf6c4c646cb946245e4d8d1251b.json) $|X|>1.37$. On a given side two such centers could differ by at most $1.517-1.37$ horizontally and $.9$ vertically. Their distance would be less than one.

### Why no four can sit above the strip

Here the proof reports the angular contributions in **degrees**. Angles inside trigonometric functions in the records are in radians. A chain of four outer centers ordered by bearing gives three angular gaps. For each neighboring pair choose an oriented separating line. The two least projections on opposite normals, say $v,w$, satisfy $v+w\ge0$. The proof adjusts the signed angles to these normals by an odd increasing function

$$
\begin{aligned}
G(t)&=46t+13J_{1/2}(t)+41J_{33/41}(t),\\
J_k(t)&=(t-k)_+-(-t-k)_+,
\end{aligned}
$$

where $x_+=\max(x,0)$. The sum $G(v)+G(w)$ is nonnegative. More explicitly, if the two bearings are $x\le y$ and the first normal has argument $x-a$, write the opposite normal's argument as $y+b$, taking $a,b$ in $[-\pi,\pi]$. Then $a+b+(y-x)$ is an odd multiple of $\pi$ by [record 1119](../proof/dependencies/tmind_lemma_file_1119.json). The two contributions are $180a/\pi+G(v)$ and $180b/\pi+G(w)$. One must check the possible wrap of the signed angles. [The edge bound](../proof/dependencies/tmind_lemma_draft_4060c9efc6f240fcb7a6d978076aab44.json) handles the wrap, and [the selection of angles](../proof/dependencies/tmind_lemma_draft_b9ece00597394419b5e7b42abbe82691.json) applies it. The two adjusted angles plus the bearing gap in degrees total at least $180^\circ$. [The middle-square estimate](../proof/dependencies/tmind_lemma_draft_33c1887f2fcc44149897a2917eff7d86.json) bounds the two contributions at either internal square by $134^\circ$ in total, using the wall inequality and lower bounds of $-1.017$ on the least projections. These bounds come from the edge estimate.

Consequently the angular span plus the two remaining contributions $A,B$ is at least $3\cdot180-2\cdot134=272$ degrees. [The four-square chain](../proof/dependencies/tmind_lemma_draft_ae71e295fdd543748df1067c24b745c6.json) also bounds each end contribution by $69.4^\circ$, or by $74.5^\circ$ if its center radius is below one.

Now use the two inner squares. The end squares must avoid rectangles in them. In outward coordinates the rectangles extend from $.15$ to $1+j$ horizontally and from zero to $.2708+2.18j$ vertically. [The extraction](../proof/dependencies/tmind_lemma_draft_24fff6f549294b148aefcc977d0c4111.json) supplies those hypotheses. Write $\theta$ for an end bearing measured from its own outward horizontal. [The end test](../proof/dependencies/tmind_lemma_draft_272574aeb6ab4e4795ff9ce3b8bb02b8.json) uses, among other things, the short transverse segment of Part A for the low-angle, sufficiently distant centers. [The resulting bounds](../proof/dependencies/tmind_lemma_file_953.json) on an end contribution minus $\theta$ are

| Lower bound on $j$ | $-.05$ | $-.008$ | $-.004$ | $.004$ | $.008$ |
|---|---:|---:|---:|---:|---:|
| Upper bound in degrees | 52.3 | 49.4 | 45.9 | 41.4 | 39.5 |

For example, [record 1048](../proof/dependencies/tmind_lemma_file_1048.json) gives $\theta>17.1^\circ$ from the bottom part of the obstacle, and $\theta>40^\circ$ if the center radius is below one. Subtract from the bounds on the end contribution to get the first column. For $j\ge .004$ the obstacle includes the point $(1.004,.2708+2.18\cdot .004)$. For $17.1^\circ\le\theta\le28^\circ$, [record 1047](../proof/dependencies/tmind_lemma_file_1047.json) puts that point beyond radial coordinate $1.017$ and within transverse distance $.32$. Scaling it toward the origin down to radial coordinate $1.017$ keeps it in the obstacle and lands on the forbidden segment. This gives $\theta>28^\circ$, hence the fourth column. The other improved columns have the same form.

If the smaller offset is below $-.008$, the larger exceeds $.008$. The two entries then sum to at most $52.3+39.5=91.8$. In the next range use $49.4+41.4$, and otherwise use $45.9+45.9$. The span is $180^\circ$ minus the two end bearings. Hence its sum with $A+B$ is at most $271.8^\circ$, short by a fifth of a degree. [The addition](../proof/dependencies/tmind_lemma_file_952.json), [span estimate](../proof/dependencies/tmind_lemma_draft_1cdb6683cc9b4385a4318b35c7294efe.json) and [four-center contradiction](../proof/dependencies/tmind_lemma_draft_aa45b926cc7c4c058c85f9e9c08a2f3b.json) give the result on both sides of the strip by reflection.

[Counting the seven centers](../proof/dependencies/tmind_lemma_draft_000a9865f168406d908a9291de67d41e.json) now leaves just two distributions.

| In the strip | Above and below, in either order | How the contradiction works |
|---|---|---|
| One | Three and three | Both triples need part of the same strip square. |
| Two, on opposite sides | Three and two | A single triple cannot get past both sides in a smaller disk. |

## Two strip squares and a common chord

Reflect across the horizontal axis if necessary to put the triple above. Consider its middle square, ordered by horizontal center coordinate. We will need one horizontal segment of length one in it. Its midpoint can be displaced from the square's center.

[The side selection](../proof/dependencies/tmind_lemma_draft_025eea2da4fb4c4b8243de944b4a8bb3.json) and [the two supports](../proof/dependencies/tmind_lemma_draft_823068d6f2894dbda943bd6d0b156cfe.json) give $|j|\le .017$ and, on each side, one of the following segments in a square below the triple.

| Horizontal interval, read outward | Height |
|---|---|
| $[1.068,1.32]$ | $7/16+(32/9)j$ |
| $[.9,1+j]$ | $.485+2j$ |

The first comes from the strip square and the second from the inner one. [The height bounds](../proof/dependencies/tmind_lemma_draft_7091ba5ebf4f44a0a394cb3500682f0d.json) use distances from these segments and the inner rectangles to put the three upper centers above $.72$ and their absolute abscissas below $1.337$. For example, if the outward abscissa is at most $.983$, the squared clearance gives $.117^2+(W-.235)^2\ge1/4$ with $W\ge .45$, hence $W>.72$ [by record 690](../proof/dependencies/tmind_lemma_file_690.json).

With the middle center $(m,n)$ and its height $n$ clamped to $g\in[1.11,1.164]$, [the middle-chord lemma](../proof/dependencies/tmind_lemma_draft_07fe744e97094627b1b728bc51ba1767.json) obtains the required unit segment at height $g$. This uses avoidance of both inner rectangles, the disk roof, and the position and distance of an end center on the side toward which the middle center is displaced.

Here is the chord construction. Choose a unit axis $(a,b)$ of the middle tile with $a,b\ge0$. Put $J=(a+b)/2$, so $ab=2J^2-1/2$. Write $G$ for the gap between the two horizontal intervals of the inner rectangles. It lies in $[0,.2]$. Indeed it is $j_L+j_R+2(u_L+u_R)$, while $j_i+u_i\le .05$ on either side. For $n<.91$, center separation from an end gives $|m|\le.48$. At height $.201+G/2$, [the inner bounds](../proof/dependencies/tmind_lemma_file_685.json) make the rectangles block both sides of the gap up to at least $.983$ in outward distance. [The resulting height test](../proof/dependencies/tmind_lemma_file_764.json) gives

$$
.201+G/2+J-abG\le n.
$$

For all $n$, combine this conditional bound with $n\ge.72$ and the roof $n+J\le2.078$. [Record 686](../proof/dependencies/tmind_lemma_file_686.json) gives $|g-n|<J-ab$. Thus $t=(g-n)/(J-ab)$ has magnitude less than one. In the middle square's own axes take the point with coordinates relative to its center

$$
(U,V)=\tfrac{t}{2}(1-a,1-b).
$$

Its vertical displacement is $bU+aV=g-n$. Its horizontal displacement is $z=aU-bV$, with $|z|<1/2$. A horizontal step $s$ with $|s|\le1/2$ changes the local coordinates to $U+as,V-bs$, each of magnitude at most $1/2$. This is the whole unit segment.

Let $M_R=m+z$ be its midpoint abscissa and $M_L=-M_R$ its reflection. Crucially these refer to **the same segment**.

[The end inequality](../proof/dependencies/tmind_lemma_draft_daa6806d018d4fa28073f2e09b7e2c50.json) says, on either side,

$$
M < -\frac{92}{27}j.
$$

Here is the geometry of the coefficient. Set $p=1/2-(92/27)j$ and $y=7/16+(32/9)j$. Then

$$
24(p-1/2)+23(y-7/16)=0 .
$$

The point $(1+p,1+y)$ is on the tangent to the target disk at $(24,23)/16$. The factor $32/9$ comes from the other contact, $(32,-9)/16$, in the reflected packing. Their product $(23/24)(32/9)$ is $92/27$.

If $M\ge -(92/27)j$, the outward chord endpoint reaches at least $p$. For an aligned end square sitting outside that chord and above the first support, the far corner would have to reach at least $1+p$ and $1+y$. The tangent rules this out. Here is how the rotated argument starts. Let $(Z,W)$ be the end center in outward coordinates. Its position in the horizontal order and $|z|<1/2$ give $M-1/2<Z$. Also $|g-W|<1/2$. If $Z$ lay on the chord's horizontal interval, $(Z,g)$ would be inside the end square. Thus $E=M+1/2\le Z$. Since $(E,g)$ cannot be in the open end square, a signed axis $(a,b)$ of that square satisfies $a(Z-E)+b(W-g)\ge1/2$. The vertical term alone is too small, so $a>0$. Use $E\ge p$ to get

$$
aZ+bW\ge 1/2+ap+bg.
$$

[Record 682](../proof/dependencies/tmind_lemma_file_682.json) bounds the tilt and locates the lower segment relative to the faces. Avoiding that segment gives alternatives. In one, [the tangent calculation](../proof/dependencies/tmind_lemma_file_678.json) forces equality at the corner. In others, [681](../proof/dependencies/tmind_lemma_file_681.json) and [683](../proof/dependencies/tmind_lemma_file_683.json) bound the sum of the squared far coordinates directly, including the second choice of support. For instance the nonnegative-tilt test with $a\ge .8$ in 681 gives

$$
\begin{gathered}
(1+ap+1.11b)^2+(1+ay-1.068b)^2\\
\ge Q_*+b/1000 .
\end{gathered}
$$

The end inequality uses the strict disk bound even when the extra term vanishes. Add the two end inequalities. The left sides sum to zero and the right sides sum to a nonpositive number. This is the contradiction in [the common-chord comparison](../proof/dependencies/tmind_lemma_draft_f3f3055482024ebc9f12d1cd21907dcf.json), used by [the two-strip proof](../proof/dependencies/tmind_lemma_draft_fdf59ec5a2a74117adecf9692eff8359.json) through [the obstacle assembly](../proof/dependencies/tmind_lemma_draft_d7f666c6fcfa4ba197081af968af7001.json).

## One strip square and two incompatible demands

Here the left support could be missing. Put the strip square on the right by reflecting if necessary, then study the top and bottom triples in turn. [The one-triple bound](../proof/dependencies/tmind_lemma_draft_a54e19e4edec423a952744bddf83f110.json) uses an ordered triple, the inner rectangles and the strip square. It supplies bounds on the horizontal reaches of a unit chord and on how the end on the right must avoid the strip square. [The pairing step](../proof/dependencies/tmind_lemma_draft_ba480cac167049bf924c6b2cdbd40c0f.json) chooses the vertical sign first and uses [2031](../proof/dependencies/tmind_lemma_file_2031.json) to show that an applicable bound also exists for the opposite sign.

To see how this works, write $D=.5+j_L$ and $q=h_L+s_L/2$ with $(c_L,s_L)$ the left inner axis in outward coordinates, $|s_L|\le c_L$. Reverse the vertical coordinate if necessary to take $q\ge0$. At [the chord height](../proof/dependencies/tmind_lemma_draft_0bdcda6699e24604800e409a08ead7e5.json), now clamped to $[1.084,1.164]$, write the unit segment as $[-x,1-x]$. Its signed left reach is $x$. [The right-hand test](../proof/dependencies/tmind_lemma_draft_4aaa3598784f48aa954134b999fafb2a.json) gives $D\ge .483$ and an upper bound $p'$ on the right reach, so $p'+x\ge1$. The possible rows for $(D,q,p')$ are explicit in 2031.

[The left-hand test](../proof/dependencies/tmind_lemma_draft_4758c7bc606d4f35b1ccd154b1bb4dfb.json) gives $x<.483$, which rules out the row with $p'\le.515$. This forces $D\ge.5$. If $q\ge.040$, the sharper $x<.419$ rules out $p'\le.58$. Thus $q\ge.040$ gives $D\ge.52$. If $q\ge.075$, we now have $x<.385$, ruling out $p'\le.61$. Finally $q>.105$ would imply $x<.347$, ruling out even $p'\le.65$. The only remaining row requires $q\le.105$, a contradiction. So the three ranges below cover every possibility, with enough control on $D$ to apply the test again at $-q$.

For the reach parameters $x,y$ of the upper and reflected lower triples put

$$
F(z)=.465+\max\{z-.5,-.1,1.15(z-.5)\}.
$$

[Record 875](../proof/dependencies/tmind_lemma_file_875.json) combines the two sets of bounds as follows. The last column follows by monotonicity of $F$.

| Range | Upper bound on $x$ | Upper bound on $y$ | Upper bound on $F(x)+F(y)$ |
|---|---:|---:|---:|
| $q\le .040$ | .483 | .565 | .98775 |
| $.040<q\le .075$ | .419 | .610 | .97550 |
| $.075<q\le .105$ | .385 | .640 | .99100 |

Both $F$ values are at least $.365$. Also $1-x$ and $1-y$ are at least $.36$. [The two-triple comparison](../proof/dependencies/tmind_lemma_draft_c7922e785abd47b6b1461559259cc018.json) uses this to bound the right inner height in both directions and activate both end tests. At the fixed abscissa $1.165$, [record 1511](../proof/dependencies/tmind_lemma_file_1511.json) forces the closed strip square to contain the point of height $F(x)$ or the point of height $-F(y)$. Here is the short argument.

Let $(X,Y)$ be the strip center and $(A,B)$ a unit axis. Put $c=|A|$, $s=|B|$, $d=X-1.165$, $u=F(x)-Y$ and $v=F(y)+Y$. Then $.205\le d\le.352$, $u,v\ge-.085$ and $u+v\le.991$. Suppose both points are outside. We must have $u,v>0$, since for a nonpositive offset the sum of absolute displacements is at most $.352+.085<.5$.

The two points cannot fail on the same axis. Their projections differ by less than one, and the intermediate point at height $Y$ passes both tests. So they must fail on different axes. Interchange $u,v$ if needed to obtain

$$
cd+su>1/2,\qquad sd+cv>1/2.
$$

Multiply by $c,s$ respectively and add. This gives $d+cs>(c+s)/2$. The wall gives $X+(c+s)/2\le2.078$, or $d+(c+s)/2\le.913$. Together these imply $c+s-cs<.913$. Yet $c+s=\sqrt{1+2cs}$, and $\sqrt{1+2t}-t$ decreases on $[0,1/2]$ to $\sqrt{2}-1/2>.913$. This proves the claim.

Each of these two points is forbidden by its own triple. For either triple, reading it as the upper one, take $z=x$ or $z=y$ respectively and set $p=\min(.60,1-z)$, so $.36\le p\le .60$ and $F(z)=\max(.965-p,1.04-1.15p)$. [Record 865](../proof/dependencies/tmind_lemma_file_865.json) puts the point strictly between two faces of the end square and past a third. Missing the last face would require a corner with squared norm greater than $Q_*+1/2000$ [by record 864](../proof/dependencies/tmind_lemma_file_864.json). Thus the point is in the open end square, impossible if it belongs to the closed strip square. See [the final point test](../proof/dependencies/tmind_lemma_draft_25df7162d9354410afad9665586dbdcc.json) and [the one-strip assembly](../proof/dependencies/tmind_lemma_draft_76b249809f0146e381d62cbf85fe9eaa.json).

[The combined reduction](../proof/dependencies/tmind_lemma_draft_f726ec2e463143c69d8464072c2776a6.json) applies the appropriate contradiction. The remaining cases have $r_2>.55$ and use [three inner centers](windows.md) or [two inner centers](sectors.md).
