# C. What cancels on the way around

[The story](README.md) · [Previous, the close pair](close.md) · [Proof guide](verification.md) · [Next, two inner centers](sectors.md)

This is the ending of both cases with **three** inner centers. It is easiest to read backwards. First see what seven squares can prove once their centers and orientations are roughly known. Then see why nine squares have to supply those seven.

## The seven-square inequality

Use one Cartesian frame for the disk. Number the seven squares around a loop, starting on the left. Write $(X_i,Y_i)$ for their centers and $(c_i,s_i)$ for one unit axis of each. Suppose they have disjoint interiors, all corners have squared norm at most $Q$, and we have the following bounds.

| Role | Horizontal $X_i$ | Vertical $Y_i$ |
|:---:|:---:|:---:|
| 0 | $[-1.53,-1.30]$ | $[-.20,.10]$ |
| 1 | $[-.70,-.30]$ | $[-.70,.05]$ |
| 2 | $[.30,.70]$ | $[-.70,.05]$ |
| 3 | $[1.30,1.53]$ | $[-.20,.10]$ |
| 4 | $[.85,1.20]$ | $[.82,1.14]$ |
| 5 | $[-.17,.17]$ | $[.646,1.52]$ |
| 6 | $[-1.20,-.85]$ | $[.82,1.14]$ |

For every role require $c_i\ge .98$ and $|s_i|\le .16$. These are the hypotheses of [the seven-square lemma](../proof/dependencies/tmind_lemma_draft_e1fd536a699943de93f7e0098b4f7b89.json). There is no assumption that two edges touch, or even that two are parallel.

![Four center rectangles run left to right and three run back above them. Seven arrows join sample centers in cyclic order. Four corner points on the disk lie beyond roles 0, 3, 4 and 6.](figures/windows.svg)

*The rectangles show the permitted centers. The arrows show which pairs are used. The thin squares give one example at equality. The positions of the other two squares are irrelevant to this lemma.*

Read the center in the square's **own** frame, still measuring from the disk center,

$$
x_i=c_iX_i+s_iY_i,\qquad y_i=c_iY_i-s_iX_i.
$$

Let $A=32/9$, $B=24/23$. Use the same $\gamma$ for the whole loop, $1.105$ if $Y_5\le1$ and $1.16$ otherwise. Define the following seven quantities.

$$
\begin{aligned}
E_0&=A(x_1-x_0-1+\tfrac{1}{2}\max(0,y_0)),\\
E_1&=A(x_2-x_1-1),\\
E_2&=A(x_3-x_2-1+\tfrac{1}{2}\max(0,y_3)),\\
E_3&=y_4-y_3-1,\\
E_4&=B(x_4-x_5-1),\\
E_5&=B(x_5-x_6-1),\\
E_6&=y_6-y_0-1.
\end{aligned}
$$

Separation gives $E_i+\gamma(s_{i+1}-s_i)\ge0$ with indices taken modulo seven. The difference of sines is the cost of changing frames. Every frame occurs once with each sign, so **the sum of the seven $E_i$ is nonnegative**.

Now keep only four corner tests. Put $D=Q-1105/256$. At either lower end take $(u,v)=(-x_0,y_0)$ or $(x_3,y_3)$. We have

$$
(u+1/2)^2+(|v|+1/2)^2\le Q.
$$

Expand around $u=3/2,\ |v|=1/16$ and drop the two nonnegative squares of the changes. The result, using $-v+(16/9)\max(0,v)\le |v|$, is

$$
\begin{aligned}
&A(u-3/2)-(v+1/16)\\
&\quad +(16/9)\max(0,v)\le (8/9)D.
\end{aligned}
$$

At either upper end take $(u,v)=(x_4,y_4)$ or $(-x_6,y_6)$. Use $(u+1/2)^2+(v+1/2)^2\le Q$ and expand around $(1,15/16)$. This gives

$$
B(u-1)+(v-15/16)\le (8/23)D.
$$

The four left sides add up to **exactly** the sum of the seven $E_i$. The chosen coefficients are ratios of coordinates at the four contact points. Thus

$$
0\le \sum_{i=0}^6 E_i\le \frac{512}{207}\left(Q-\frac{1105}{256}\right).
$$

This is the algebra behind [record 578](../proof/dependencies/tmind_lemma_file_578.json). That lemma uses a fixed coefficient $1.16$ on seven arbitrary real numbers. The caller supplies $(\gamma/1.16)s_i$. In particular the proof loses no precision at the final comparison with the proposed radius.

**What happens at equality?** Here is a consequence of the displayed calculation under these same window and tilt hypotheses. If $Q=1105/256$, every corner estimate must be tight. Each dropped square must vanish. At the lower ends $u=3/2$ and $|v|=1/16$. Positive $v$ would give strict inequality in $-v+(16/9)\max(0,v)\le |v|$, so $v=-1/16$. At the upper ends $(u,v)=(1,15/16)$. All four squares touch the rim. These coordinates are in the **individual** square frames. The calculation alone does not force those frames to coincide.

## Why a difference of sines is enough

Here is the middle edge $1\to2$. Write the two axes as $(b,p)$ and $(d,q)$ and the center displacement as $(\Delta X,\Delta Y)$. The boxes give $\Delta X\ge0$ and

$$
|\Delta Y|+.16\Delta X\le .75+.16(1.4)<1.
$$

Neither nearly vertical axis can separate. The negative nearly horizontal directions also fall short. By [the four-axis test](../proof/dependencies/tmind_lemma_file_9.json) and [record 581](../proof/dependencies/tmind_lemma_file_581.json) one of the two positive projections is at least $1+H/2$, where

$$
H=|bq-pd|+bd+pq-1 .
$$

This extra width pays for reading the two centers in different frames. Set $m=(p+q)/(b+d)$, so $b-d=m(q-p)$ by unit length. Put $\ell=\gamma/A$. Subtract the chosen projection from $x_2-x_1+\ell(q-p)$. Exactly

$$
(q-p)(Y+\ell-mX)
$$

remains, with $(X,Y)$ the second center if the first axis was chosen and the first center otherwise.

[Record 612](../proof/dependencies/tmind_lemma_file_612.json) bounds this error from below by $-H/2$. Here are details of the margin. Take $C=.987$ and $a=.163$. We have $b,d\ge C$, $|p|\le ab$, $|q|\le ad$, so $|m|\le a$. By factoring the determinant and the dot product deficit, the lemma obtains

$$
H\ge |q-p|C(1-a+(1+a)|m|).
$$

For example, when $q>p$ and $m\ge0$, the two factors after division by $q-p$ are $d+mq$ and $q-md$. Indeed the determinant equals $(q-p)(d+mq)$ and $1-bd-pq=(q-p)(q-md)$. Their difference is at least $C(1-a+(1+a)m)$. At $q=p$ the two axes agree and both sides of the estimate are zero.

At either center $|Y+\ell|\le .390$ and $|X|\le .70$. Hence

$$
\begin{aligned}
2|Y+\ell|&\le C(1-a),\\
2(|Y+\ell|+a|X|)&\le C(1+a^2).
\end{aligned}
$$

Interpolate the two linear bounds at $|m|$ to control $2|Y+\ell-mX|$. This proves the error estimate and gives the claimed edge inequality after multiplication by $A$.

For the upper edges the shift is $-\gamma/B$, with the choice of $\gamma$ accommodating the large height range of role 5. For vertical edges the proof exchanges coordinates with a sign change. The two lower side edges need [record 613](../proof/dependencies/tmind_lemma_file_613.json), which allows the positive part of the end height divided by two. Exactly that much was kept in the lower corner tests.

## Finding the frame

Return to the nine centers. In this section indices of **slots** start at zero in cyclic bearing order. Write $r_i$ for the radius in slot $i$, no longer the $i$th smallest radius. Here is the selection of slots $J$ for roles 0 through 6.

| Outer counts | Inner slots | $J$ | Formal reduction |
|---|---|---|---|
| 1–2–3 | 0, 2, 5 | 8, 0, 2, 3, 4, 6, 7 | [First polar reduction](../proof/dependencies/tmind_lemma_draft_cb93a13a116e4b7aa84251ec79f59396.json) |
| 2–2–2 | 0, 3, 6 | 8, 0, 3, 4, 5, 6, 7 | [Second polar reduction](../proof/dependencies/tmind_lemma_draft_44fabf0412d1494290eb5f71ae716b54.json) |

In the first row all three inner radii are between $.25$ and $.75$. In the second, [reordering](../proof/dependencies/tmind_lemma_file_1841.json) and [reflection](../proof/dependencies/tmind_lemma_draft_21782093089f48a7a847e12171cc0867.json) allow $r_0\le r_3\le r_6$, with $.25\le r_0$, $.55\le r_3\le .72$ and $r_6\le .75$ by [Part A](rays.md). See [the balanced case](../proof/dependencies/tmind_lemma_draft_aa0dc8e695e240699497bdbbf16f3060.json). In either row the outer radii lie in $[.776,1.517]$.

Measure angles in ticks of $1/80$ degree. **The angles are real numbers.** Only endpoints and lower bounds in the tables need be integers. Let $\theta_i$ be the unwrapped bearings in order over at most one turn. Let $t_i\in[0,7200]$ be the [relative angle of a square axis](../proof/dependencies/tmind_lemma_draft_ae6ce134c0fc4543a9584a021eef7ed9.json) from the bearing, reduced modulo a quarter turn. Write $C,S$ for cosine and sine in these units and $W=|C|+|S|$. The wall requires

$$
r_i^2+r_i W(t_i)\le 977/256 .
$$

The directed angular gap $g_{ij}$ is $\theta_j-\theta_i$ plus $28800$ if $j<i$. For distinct slots and $g_{ij}<14400$ we have both the distance test

$$
1\le r_i^2+r_j^2-2r_ir_j C(g_{ij})
$$

and the following [projection test](../proof/dependencies/tmind_lemma_draft_d199c8738fd349c5b7bfc30aa1938d7e.json). There exist $a,b$ strictly between $-14400$ and $14400$, with $a+b=g_{ij}$, such that

$$
\begin{aligned}
F(r,t',t)&=r S(t')-\tfrac{1}{2}\big(W(t'-t)-1\big),\\
1&\le F(r_i,a,t_i)+F(r_j,b,7200-t_j).
\end{aligned}
$$

At least one of $a-t_i$ and $b-(7200-t_j)$ is a multiple of $7200$. To see the sign convention, use a normal pointing from the first tile toward the second with argument $\theta_i+a+7200$. Projecting the center displacement onto it gives $r_i S(a)+r_j S(b)$. The two half-widths are $W(a-t_i)/2$ and $W(b+t_j)/2$. Now use the period $7200$ of $W$. The multiple-of-$7200$ test says the normal is an axis of one of the two squares. This explains both the reflected tilt in the second term and the two choices of axis supplier in the tables.

### One row of evidence

A cell specifies a closed tilt interval and a closed interval for $1000r$. [Record 1859](../proof/dependencies/tmind_lemma_file_1859.json) contains the row

$$
\begin{aligned}
\big(& (0,7200,1310,1517),\\
& (6000,6300,1310,1517),3974\big).
\end{aligned}
$$

For two radii in $[1.310,1.517]$, any first tilt and a **reflected** second tilt in $[6000,6300]$, the gap must be at least $3974$ ticks, or $49.675^\circ$, subject to the wall and pair tests above. The record proves its Boolean test succeeds for that row as well as for the rest of the list. [The implication for real angles](../proof/dependencies/tmind_lemma_draft_c1e8b801bcc241deb89957b2db2c45ca.json) explains what success buys. A shorter gap fails the distance bound or fails the projection bound for both possible suppliers of the axis. The latter test subdivides angle ranges and uses upper bounds on the projections. [The check behind this row](../proof/dependencies/tmind_lemma_draft_c44fe81fba3547989048f1429737c543.json) connects the tests of distance and projection to the alternative suppliers of the axis.

Even the trigonometric bounds admit integer checks. For example [the cosine estimate](../proof/dependencies/tmind_lemma_draft_cf505828ea17477cb983b3a095d21850.json), used by [this axis check](../proof/dependencies/tmind_lemma_draft_02356fb2c29443d58f8dcad44f5ebea4.json), takes $K=10^{14}$. For an integer $0\le n\le7200$, start with the floor of $K(1-z^2/2)$ for $z=3.141592654\,n/(14400\cdot1024)$. Apply $v\mapsto\max(0,\lfloor 2v^2/K\rfloor-K)$ ten times. The resulting integer satisfies

$$
v\le K C(n)\le v+41943040.
$$

This uses a one-sided bound on $\pi$ and the double-angle identity with [controlled error](../proof/dependencies/tmind_lemma_draft_1e86edb233a74aa4ac0851ce26f71f33.json). A printed decimal approximation to a cosine would give neither inequality.

### How one gap improves another

Keep a table $D_{ij}(a,b)$ of lower bounds on $g_{ij}$ for cells $a,b$ of the two slots. The invariant is existential. A real packing has **one choice of cell per slot** such that all bounds hold on those choices. If $k$ is strictly between $i$ and $j$ in cyclic order, improve an entry to the larger of its present value and

$$
\min\left(28801,\ \min_c\{D_{ik}(a,c)+D_{kj}(c,b)\}\right).
$$

The true choice for $k$ occurs in that minimum. Its two true gaps add to $g_{ij}$. Also, if $D_{ij}(a,b)+D_{ji}(b,a)>28800$, the pair cannot be selected. Marking it with $28801$ is safe. These are [identities for directed gaps](../proof/dependencies/tmind_lemma_draft_c7cd0421d7454fb8ac0f45394fea08fc.json). Refinement and removal of cells must preserve a choice for each actual packing, even when an angle is exactly on a subdivision point.

One can now test whether all seven centers can be brought into the boxes by the **same** rotation. The tables give intervals $[l_i,h_i]$ for the desired rotated bearings and numbers $G_{ij}$ satisfying, for distinct roles,

$$
l_j-h_i+w_{ij}\le G_{ij}\le\theta_{J_j}-\theta_{J_i}+w_{ij},
$$

where $w_{ij}=28800$ if $J_j<J_i$, and zero otherwise. Cancel the wrap. Every lower endpoint of the seven intervals $[\theta_{J_i}-h_i,\theta_{J_i}-l_i]$ lies below or at every upper endpoint. Subtract their largest lower endpoint from every bearing. That is the required common rotation. This small argument is what permits the use of a disk with one center and one set of coordinate axes.

The interval checks enclose $r_{J_i}(C(y),S(y))$ in the required rectangle **for every** $y\in[l_i,h_i]$. The 1–2–3 case even gives $Y_5\ge .710$. They also enclose $[l_i+t_{J_i},h_i+t_{J_i}]$ within 735 ticks of a multiple of 7200. [The first](../proof/dependencies/tmind_lemma_draft_dee5e33eea5a4da5b38822ac9b1b750d.json) and [second](../proof/dependencies/tmind_lemma_draft_43afbccfdfb4401a9e070034c50b9ac0.json) window lemmas double the ticks to use the tolerance $1472$ in units of $1/160$ degree. [The common rotation](../proof/dependencies/tmind_lemma_draft_341915d7dac54b7e801f8e69c22d82f9.json) and [quarter-turn choices](../proof/dependencies/tmind_lemma_draft_2043192fb2bb49a990a7ec1341992d4d.json) give the axis bounds. [The assembly](../proof/dependencies/tmind_lemma_draft_3ebdaa58309a49de97163a15d862e890.json) now applies the seven-square inequality.

## Where to check the large steps

* **1–2–3.** [The first stages](../proof/dependencies/tmind_lemma_draft_a814ada9f7e4465388986e27faf063e8.json) use [the initial replay](../proof/dependencies/tmind_lemma_draft_0e6542358ef949e0bac96bd497e62675.json). [The later stages](../proof/dependencies/tmind_lemma_draft_afaf014e64c145d189afae91e264d167.json) use [the fourth](../proof/dependencies/tmind_lemma_draft_0e4fe8336408464f8d91a5cb72c43cb7.json), [the next refinement](../proof/dependencies/tmind_lemma_draft_0af5e20a716a4584be7d565d45b5a91e.json) and [the sixth](../proof/dependencies/tmind_lemma_draft_8f296c420f604bfca090166bd5ee3a3f.json). For an example of the data connection, [the third gap calculation](../proof/dependencies/tmind_lemma_draft_65b50fea846f48c4b3e26b025f80eff1.json) uses [the coverage test](../proof/dependencies/tmind_lemma_file_3702.json) and the row check above. [The assembly](../proof/dependencies/tmind_lemma_draft_6ae850c916f4445a97920e6642d25884.json) and [its concrete version](../proof/dependencies/tmind_lemma_draft_57a19b07bbb04883a2a53404d1e2c517.json) enter [the reduction to the remaining cases](../proof/dependencies/tmind_lemma_draft_901011be85ac4961a868494fb3546e77.json) with [direct bounds](../proof/dependencies/tmind_lemma_draft_f650e005e42f4b618d6715ba25bb97d1.json), [two](../proof/dependencies/tmind_lemma_draft_1ff0440b537b413c963e43352ee66466.json) [packets](../proof/dependencies/tmind_lemma_draft_0c554d8a06d64717ac6ff2e12c94b4cd.json) and [the third-stage inputs](../proof/dependencies/tmind_lemma_draft_dedf02c5b0bc45069432f2f8cc26e4ce.json).
* **2–2–2.** [The catalogue](../proof/dependencies/tmind_lemma_draft_e82b09d7016a42399d118b7500a43a8f.json) certifies both axis tests for 21,964 rows. [The interpretation](../proof/dependencies/tmind_lemma_draft_8dfc76b88df840079d12fd5f43ed97e1.json) and [its global form](../proof/dependencies/tmind_lemma_draft_fcf0b2a627254bb7ab638c49e56331c3.json) give bounds under the polar hypotheses. [Record 3908](../proof/dependencies/tmind_lemma_file_3908.json) and [the data connection](../proof/dependencies/tmind_lemma_draft_6a6d287ed04b45fdaf4b53d0bd7c00dd.json) supply [the use of 2,866 local entries](../proof/dependencies/tmind_lemma_draft_b2841cc492614dfbb7dd5b29ce1544d4.json). These are counts of table rows and applications.
* **A reproducible part of the balanced calculation.** [Record 3724](../proof/dependencies/tmind_lemma_file_3724.json) relates 153 instructions, the first 11 using direct bounds, to the scalar rules above. Entries are 17-bit fields in a padded $128\times128$ array, starting at bit $2176a+17b$. [Record 3736](../proof/dependencies/tmind_lemma_file_3736.json) proves preservation for the selected cells. [The replay](../proof/dependencies/tmind_lemma_draft_61ea365f839d4bd2a347739509912acc.json) connects these rules to saved integers. See [initial selection](../proof/dependencies/tmind_lemma_draft_3583c712985c42ab87e076afb0abf2df.json), [the transition](../proof/dependencies/tmind_lemma_draft_d4162f7c4a2044879b795f103183ed8a.json) and [the end bounds](../proof/dependencies/tmind_lemma_draft_248cd41535fe4c2e8202c1547d87bf13.json).
* **Final comparison.** [The common-frame test](../proof/dependencies/tmind_lemma_file_3669.json) has [24,166](../proof/dependencies/tmind_lemma_file_3850.json), [28,416](../proof/dependencies/tmind_lemma_file_3851.json), [26,190](../proof/dependencies/tmind_lemma_file_3855.json) and [25,372](../proof/dependencies/tmind_lemma_file_3849.json) comparisons, totaling 104,144. One can check the total without reading a single large integer. The seven lists of indices in role order have lengths $15,86,111,13,20,97,25$. For each of the 42 directed pairs take the product of the two lengths. The sum is $367^2-30545$. For slot 6 to slot 5, all $97\cdot20=1940$ comparisons in the third group hold with equality. That is equality between **table bounds**. It says nothing about how many physical squares touch. [The combined checks](../proof/dependencies/tmind_lemma_draft_95137b5499d74baa8bfae62dbf2760a3.json) discharge the window premise in [the balanced ending](../proof/dependencies/tmind_lemma_draft_cca07b6a31844923980b862a83829922.json).
* **Following the conditional statements.** [The routing step](../proof/dependencies/tmind_lemma_draft_709fa7a56f144ef0a0b5039d4c00a084.json), [window substitution](../proof/dependencies/tmind_lemma_draft_fa0f212696cf437ab4f127704ea96826.json) and [connection to the earlier stages](../proof/dependencies/tmind_lemma_draft_b3cac4b73c714a2ea3ac29bf1f72792b.json) still carry finite test premises. Follow [the catalogue substitution](../proof/dependencies/tmind_lemma_draft_d6c2a94569414530af51eace3696f2c9.json), [the grid](../proof/dependencies/tmind_lemma_draft_97142c7f14f5410ea3ca8886ca8de6c2.json), [the tests](../proof/dependencies/tmind_lemma_draft_0eab6081ee7b4341922f62b8562a7b0b.json), [the prefix](../proof/dependencies/tmind_lemma_draft_00bb9b9b6a6e4e26b2dc39e4916c69dd.json) and [the last grouped checks](../proof/dependencies/tmind_lemma_draft_807b450f045c4b8387e7a308c6c65425.json). At that point only the [remaining two-inner cases](sectors.md) require inputs.

[Back to the story](README.md) · [How to inspect a proof record](verification.md)
