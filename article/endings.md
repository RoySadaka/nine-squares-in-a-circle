# E. A ledger for the last 240 cases

[The story](README.md) · [Previous, sectors and slope intervals](sectors.md) · [How to verify the result](verification.md)

The remaining two-inner proof has three kinds of ending. A small subset of squares may already be impossible. A finite calculation may leave a square with no possible slope. Or the calculation may stop with hundreds of slope cells left, but with enough geometric information to get the **exact** radius. Here is how to find all three in the records.

## Which cases have to be covered?

Use $P,Q$ and the signed words from [Part D](sectors.md). Heights and distances here are in unit side lengths, even where the records use millionths. Write a string like $01245$ for the list of sector numbers $0,1,2,4,5$.

[Record 2946](../proof/dependencies/tmind_lemma_file_2946.json) checks the following partition. It is a combinatorial statement, so it needs a separate connection to geometry. Each row takes only words not already assigned by an earlier row.

| Group in the records | Test | Signed words |
|---|---|---:|
| 0 | Contains one of 19 specified subsets with an applicable sign | 173 |
| 2 | Begins with $01245$ or $01345$, does not end in $89$, sign 0 | 9 |
| 3 | Same prefix and suffix test, sign 1 | 9 |
| 4 | Sign 1, and after reflecting labels $k\mapsto -k\bmod 10$ and sorting, begins with $01245$ or $01345$ | 9 |
| 1 | All others | 40 |

To reproduce the table, run `python3 article/reader.py cases` from the repository root. The [reader](reader.py) takes the 19 subsets from the statement of 2946. A 2 on a subset admits either sign. The output lists each word followed by its sign.

These are sorting rules. A hit in the first row still needs proof of impossibility. For example, there are 35 words containing $789$, each with two signs. [The exclusion of this subset](../proof/dependencies/tmind_lemma_draft_72bfa3c090324729b979cb55d9c34447.json) uses [the selected data](../proof/dependencies/tmind_lemma_draft_a4ef9384c9704af190855d394a4ada6f.json), [the normalized axes](../proof/dependencies/tmind_lemma_draft_b0b236f9277146b7aba427a70a49228b.json) and [a four-square check](../proof/dependencies/tmind_lemma_draft_f2b87109d48a4473b6b5f1dbdf20c6eb.json). Once the bounds on $P$ are in hand, $P$ and the three squares in those sectors cannot coexist. The other four outer sectors need no further attention for this test. Other rules overlap it, so adding their individual counts would be wrong.

[The first reduction](../proof/dependencies/tmind_lemma_draft_f464bb8bc17f443486064d9d45aaa542.json) uses [eight exclusions](../proof/dependencies/tmind_lemma_draft_3a668f44448145529ded5fe5565c632b.json), [another subset](../proof/dependencies/tmind_lemma_draft_74a7da6faf9d40b38d76f3d432ef3d91.json) and [a list of residual alternatives](../proof/dependencies/tmind_lemma_draft_025b6e1958fc4f61aeccb68c805cdcc0.json). [The next reduction](../proof/dependencies/tmind_lemma_draft_e0fdbf4f04f144cfa938936363111554.json) uses additional [sign-dependent exclusions](../proof/dependencies/tmind_lemma_draft_eedfda1aed804a028a74ec68f17eedf4.json), [the resulting list](../proof/dependencies/tmind_lemma_draft_dbe51ece2f0b4d008f040ef7db0d31cb.json), [height bounds](../proof/dependencies/tmind_lemma_file_3761.json) and [the selection of seven roles](../proof/dependencies/tmind_lemma_file_3757.json). It gives a disjunction for an actual packing. This matters because the proof can reuse the same contradiction for words that began in different groups.

The [residual cases](../proof/dependencies/tmind_lemma_draft_015ba687b2414057a2cdfa7609b4b9bd.json) and the [shared exclusions](../proof/dependencies/tmind_lemma_draft_46122bb88d5e481c82eedaee75c1a098.json) lead to [the six alternatives](../proof/dependencies/tmind_lemma_draft_0d34bb3a133c4a1ca984f7d3f7a6d665.json). The hypotheses include the frame, radial bounds, own-coordinate bounds, horizontal gap, disjoint interiors and weak corner bounds. The conclusion supplies sector data and at least one of the following alternatives. The application retains the strict corner bounds as well.

| Alternative | Where it is discharged |
|---|---|
| Contains $01289$ | [The extraction](../proof/dependencies/tmind_lemma_draft_7a7a07e85c444506bb053d9dadbf6eaa.json) and [the two geometric tests](../proof/dependencies/tmind_lemma_draft_d62144c724fa45eea351dabd4c84e145.json) |
| Contains $345689$ | [Record 4051](../proof/dependencies/tmind_lemma_file_4051.json), used in [this reduction](../proof/dependencies/tmind_lemma_draft_926fdf60ce884cfd9d8b8ad5f58a37cc.json) |
| Equals $0123478$ | [Record 4127](../proof/dependencies/tmind_lemma_file_4127.json), applied [here](../proof/dependencies/tmind_lemma_draft_b47e64e899314fc0819d91d30697d0e5.json) |
| $Y_Q<0$ and one of eight specified words | [First](../proof/dependencies/tmind_lemma_draft_121116c6480b40c2bee2e283f3950d0e.json), [second](../proof/dependencies/tmind_lemma_draft_926fdf60ce884cfd9d8b8ad5f58a37cc.json) and [paired](../proof/dependencies/tmind_lemma_draft_43ab45559ebe4ba7895ad1d1879bdadd.json) eliminations, then [the last four](../proof/dependencies/tmind_lemma_draft_3c9b57df405f492997146cbf8edd4a92.json) as detailed below |
| $Y_Q\ge0$, $Y_P>-.52$ and one of two families | [One family](../proof/dependencies/tmind_lemma_draft_f86168f117144731bef370dd107c509e.json) and [the four certificates for the other](../proof/dependencies/tmind_lemma_file_4178.json) |
| The seven selected roles of groups 2, 3 or 4 | [The separation of this case](../proof/dependencies/tmind_lemma_draft_5dce6e3c879048e6a0aadc07a9162fab.json) and [the height reductions](../proof/dependencies/tmind_lemma_draft_c7df50f5d4bd4be29d51bf6a9d3d4072.json), then the three endings below |

For the negative sign the first four words removed are $1235689$, $1234589$, $0123457$ and $0123458$. The last two of these share $01235$ and use [record 4076](../proof/dependencies/tmind_lemma_file_4076.json). Then [record 4147](../proof/dependencies/tmind_lemma_file_4147.json) with [its data](../proof/dependencies/tmind_lemma_file_4145.json) and [the test](../proof/dependencies/tmind_lemma_file_4146.json) removes $1245689$. [Two certificates](../proof/dependencies/tmind_lemma_draft_67336592e03443c2ab768e95363f92a2.json) exclude $0234578$ and $0124679$ for this sign. [The remaining test](../proof/dependencies/tmind_lemma_draft_3209f3fff2944da79edb7c7ac4be2008.json) uses [the 44-interval reduction](../proof/dependencies/tmind_lemma_file_4180.json) for $0134589$. [The sequence check](../proof/dependencies/tmind_lemma_draft_600d128a2f6946a9906968f49d059721.json) with the [concrete inputs](../proof/dependencies/tmind_lemma_draft_85f3aa6d72334493bd4497847422f17c.json) supplies it. The sign is essential. The same digits can appear again.

Notice where the eight negative words came from. For example, `1235689/0` was in group 0 because the entire string is one of the 19 subsets. But `1245689/0`, differing in just one sector, was in group 1. Both enter the same negative alternative in the second table. The first table sorts by labels. The second says what the geometry still has to rule out.

## Seven selected roles

For groups 2, 3 and 4, number the inner roles $0=P,1=Q$. Number the others 2 through 6 in the order of the five leading digits, after reflection across the horizontal axis for group 4. Their sectors are

$$
0,\quad 1,\quad 2\ \text{or}\ 3,\quad 4,\quad 5 .
$$

Call them right side, right corner, middle, left corner and left side. These names describe the sectors only. [Record 4134](../proof/dependencies/tmind_lemma_file_4134.json) preserves the **strict** disk test through reflection, selection and change of axes. [Record 4043](../proof/dependencies/tmind_lemma_file_4043.json) connects slopes to half-angles, the strict support inequality and the unchanged open interiors. A useful extra restriction for the prefix $01245$ is $Y_0<.05$, with $Y_2<0$ if $Y_0\ge-.05$, from [record 4137](../proof/dependencies/tmind_lemma_file_4137.json).

### Group 3. An empty list

Here $Y_0\le0\le Y_1$. [The left height test](../proof/dependencies/tmind_lemma_draft_9ead5b190e364df79516bcf22511d219.json) gives $Y_5>.8$, using the separation of $Q$ from the left corner in [4114](../proof/dependencies/tmind_lemma_file_4114.json). [The right height test](../proof/dependencies/tmind_lemma_draft_c7df50f5d4bd4be29d51bf6a9d3d4072.json) excludes $Y_3\le .8$ using [the starting rows](../proof/dependencies/tmind_lemma_file_4155.json), [the directions](../proof/dependencies/tmind_lemma_file_4153.json) and [the contradiction](../proof/dependencies/tmind_lemma_file_4154.json). This leaves a calculation with 32, 56 and 70 slope intervals.

There is a useful distinction between [the initial direction statement](../proof/dependencies/tmind_lemma_file_4224.json) and [its strengthened version](../proof/dependencies/tmind_lemma_file_4229.json). The latter puts the witness direction at an endpoint of one of the two selected intervals. [The update check](../proof/dependencies/tmind_lemma_file_4106.json) needs it. [The choices](../proof/dependencies/tmind_lemma_file_4234.json) preserve the actual slopes through both nonuniform subdivisions. [The wall and sector rows](../proof/dependencies/tmind_lemma_file_4237.json) feed [initialization](../proof/dependencies/tmind_lemma_file_4321.json) and [two](../proof/dependencies/tmind_lemma_file_4331.json) [transfers](../proof/dependencies/tmind_lemma_file_4333.json).

The 32-interval part has 24 updates, then come 19 at 56 intervals. See [the first part](../proof/dependencies/tmind_lemma_draft_0456e706f78c488e9a729b0585b2a569.json), [the connection of the three grids](../proof/dependencies/tmind_lemma_draft_e679ed49ef6440f8a156dbe6d97119bd.json) and [the intermediate updates](../proof/dependencies/tmind_lemma_draft_0e649274743f476a880c1fb1f86832e6.json). [The direction and nesting lemma](../proof/dependencies/tmind_lemma_draft_7d053ac6824d476996447aeb348afa1a.json) supplies the premises for all three grids at once. In particular, on the last grid there are 280 ordinary directions and the zero slope is node 34. The index of the positive horizontal direction is $4\cdot34=136$. The horizontal inequality in 4236 uses this index. The proof equates the actual row lists at the joins. For example it checks the output of [record 4323](../proof/dependencies/tmind_lemma_file_4323.json) against the input of [record 4315](../proof/dependencies/tmind_lemma_file_4315.json).

[Record 4236](../proof/dependencies/tmind_lemma_file_4236.json) spells out the last seven updates. At entry the seven roles have respectively $1,17,20,31,38,33,29$ live slope cells. In order the updates are

$$
\begin{gathered}
2\to0,\quad 0\to1,\quad 0\to2,\quad 2\to3,\\
3\to4,\quad 4\to5,\quad 5\to1 .
\end{gathered}
$$

After the first six, role 1 has cells 30 through 37. After the last it has none. [The final implication](../proof/dependencies/tmind_lemma_draft_76b76ada84ab49a487c7f77f68735380.json) and [the assembly](../proof/dependencies/tmind_lemma_draft_45b7880a13d34430977087e5285ff75d.json) would require a live cell there for $Q$. This contradiction uses all the eligible directions, including the separate horizontal test.

### Group 4. Splitting the directions

Now $Y_1\le0\le Y_0$ in the reflected frame. [Record 4094](../proof/dependencies/tmind_lemma_file_4094.json) gives $Y_3>.89$. The proof first shows $Y_5<.8$ with [a test for both prefixes](../proof/dependencies/tmind_lemma_draft_2031e7fd34d342e8afffdf84fba98dc5.json). The alternative $Y_5\le .8$ is itself excluded by [record 4279](../proof/dependencies/tmind_lemma_file_4279.json). Thus the ranges tested overlap at equality.

Here is one way the calculation was made manageable. The high test for $01245$ uses [40 intervals](../proof/dependencies/tmind_lemma_file_4276.json). For $01345$ it uses 82 intervals, hence 328 ordinary directions. [Record 4247](../proof/dependencies/tmind_lemma_file_4247.json) allows blocks of eight directions for the same sequence. [Record 4249](../proof/dependencies/tmind_lemma_file_4249.json) supplies blocks 0–3, [4248](../proof/dependencies/tmind_lemma_file_4248.json) supplies 4–7, and [the early](../proof/dependencies/tmind_lemma_draft_5a0a5df0be1a4a1a91598fd3f3976fe0.json) and [later](../proof/dependencies/tmind_lemma_draft_318a68ef0dea494c9469135b0f696c0d.json) checks complete the ranges in [the block assembly](../proof/dependencies/tmind_lemma_draft_09af4f54568d4d6aa400f16f8e0070a8.json) through block 40. [The 82-interval proof](../proof/dependencies/tmind_lemma_draft_40ae6c59f6844bcc94e747b3a4c65560.json) and [the connection](../proof/dependencies/tmind_lemma_draft_30c2728a40074c0c9ed2ac038251dcb0.json) use [the acceptance rule](../proof/dependencies/tmind_lemma_file_4202.json). For the inner pair the prescribed horizontal directions are retained throughout.

### Group 2. When 414 cells are a success

Here both inner heights are in $(-.545,0]$. [The split](../proof/dependencies/tmind_lemma_draft_c3ea68a7cbf64f348a9404f0cd12ed60.json) first treats $Y_3\le .8$, then $Y_5\le .8$, then both above $.8$. The first two tests use [12 intervals with two subdivisions](../proof/dependencies/tmind_lemma_file_4138.json). See [the right-hand ending](../proof/dependencies/tmind_lemma_draft_9ec10f187f5046618514f7e5652b09e3.json) and [the left-hand split](../proof/dependencies/tmind_lemma_draft_e195917973a8462292aea1c85d56084c.json), [transfer](../proof/dependencies/tmind_lemma_draft_e2cd4811af74447cb52a46e915ae51a4.json) and [run](../proof/dependencies/tmind_lemma_draft_56bf8615c0bd4db696a409e27848e56f.json). The child wall inequalities are proved in [4345](../proof/dependencies/tmind_lemma_file_4345.json) and [4346](../proof/dependencies/tmind_lemma_file_4346.json).

For the high case, [the first stages](../proof/dependencies/tmind_lemma_draft_7f257c1b1e2e44b7aac955b0d019e48f.json) pass through 32 and 64 intervals. [Record 4264](../proof/dependencies/tmind_lemma_file_4264.json) supplies nested choices for 84, 112 and 131. [Record 4265](../proof/dependencies/tmind_lemma_file_4265.json) supplies the corresponding separation results. The geometric data enter [the 84-interval stage](../proof/dependencies/tmind_lemma_draft_e99f2817b9954ae88a8c443f2d399951.json). Follow [the two later transfers](../proof/dependencies/tmind_lemma_draft_eb971740b58f4e7e810a519aa3a6b3dc.json), [the 84-interval updates](../proof/dependencies/tmind_lemma_draft_87aa24e5dd8d450db89b5042f0145b8d.json), [the 112-interval calculation](../proof/dependencies/tmind_lemma_draft_40dc9abdd10f4044bbed600c110ca493.json) and the [first](../proof/dependencies/tmind_lemma_draft_426956145e724feb8801ba71c1b3d868.json), [middle](../proof/dependencies/tmind_lemma_draft_4e18161e6e974886ade6354014e13b9e.json) and [last](../proof/dependencies/tmind_lemma_draft_3c7f677bc3f64ce0a434c5d8de9f7132.json) parts at 131 intervals. [The connection](../proof/dependencies/tmind_lemma_draft_896f357cfb79461b8511df555f1e6947.json) uses [the direction and selection checks](../proof/dependencies/tmind_lemma_draft_b49fbf35c8be4765b8338fd5eae57a7e.json).

[Record 4268](../proof/dependencies/tmind_lemma_file_4268.json) checks 924 lists, 132 per role including the singleton slot. Of these, $1+46+50+90+87+90+50=414$ are nonempty. The conclusion needed from them is a list of bounds. For example, every surviving right corner has

$$
\begin{gathered}
.929768\le X_3\le1.068775,\\
.866237\le Y_3\le1.016120,\quad |t_3|\le396 .
\end{gathered}
$$

The last inequality bounds the entire slope cell. Convert to the tangent of the half-angle $p=t/(1000+N(t))$. For example $|p_3|\le .191$ follows from $(10^6-191^2)\cdot396\le 2\cdot10^6\cdot191$. [Record 4269](../proof/dependencies/tmind_lemma_file_4269.json) and [the terminal comparison](../proof/dependencies/tmind_lemma_draft_7b60c683c0c24214b89be18633f1bfe5.json) use looser common bounds on both sides. Read horizontal coordinates outward, reflecting the left side. The following sufficient bounds are in [the seven-role lemma](../proof/dependencies/tmind_lemma_draft_6c28ee5e424f4995b16401d95c9f0c7d.json).

| Role | Outward coordinate, or middle coordinate | Height | Bound on absolute half-angle tangent |
|---|---|---|---:|
| Inner | $\le .554$ | $[-.545,.0001]$ | $.069$ |
| Side | $\ge1.474$ | $[-.158,.073]$ | $.082$ |
| Corner | $[.907,1.078]$ | $[.855,1.043]$ | $.191$ |
| Middle | $[-.112,.112]$ | $\ge .741$ | $.173$ |

The exact ending is related to [Part B](close.md) but needs a different chord. On each side put $j=d-(|a|+|b|)/2$ for the inner square's outward center coordinate $d$ and unit axis $(a,b)$. We still have $j_L+j_R\ge0$. An upper bound on both offsets gives a lower bound on each. [The side obstacle](../proof/dependencies/tmind_lemma_draft_956e6c46effd43a39f00b9dd205ea2e4.json) and [the two-sided argument](../proof/dependencies/tmind_lemma_draft_ec29b599ba6c4b26bbb8359f9ff687a2.json) exploit this twice, first at $.054$ and then at $.023$. [Record 1874](../proof/dependencies/tmind_lemma_file_1874.json) gives the sharper upper bound. [Record 1876](../proof/dependencies/tmind_lemma_file_1876.json) ensures the closed side square contains the segment

$$
1.08\le X\le1.32,\qquad Y=7/16+(32/9)j.
$$

In the middle square, [the section lemma](../proof/dependencies/tmind_lemma_draft_7ffa4d58437740b4876a6f94f1adb927.json) and [reflection](../proof/dependencies/tmind_lemma_draft_4c05077b2f65443084c5417713bcb7fb.json) provide a horizontal segment of length $1+2\delta$ at height $g$, with

$$
\begin{gathered}
0\le\delta\le .031,\quad 1.043<g\le1.13,\\
g+2.51\delta\ge1.115 .
\end{gathered}
$$

A slight loss of height can be bought with extra length. On each side ask for a point of outward coordinate $p+\delta$, where $p=1/2-(92/27)j$. The two requests sum to at most $1+2\delta$. [The selection lemma](../proof/dependencies/tmind_lemma_draft_2d0602cd3a7c440b9a30c6557be1be7b.json) uses the midpoint bounds to ensure the segment contains at least one of the requested points.

The corner square must miss this point in its open interior. [The axis selection](../proof/dependencies/tmind_lemma_draft_6e79d78582c34fc1bce31f122157cb72.json) and [corner test](../proof/dependencies/tmind_lemma_draft_bd1c9669e67748c2b37e7f7de00d8386.json) use that fact together with the side segment. For example, when the chosen axis $(a,b)$ has $b\ge0$, we have $a\ge.929$ and $b\le.369$, hence $a\ge2.51b$. Therefore

$$
a(p+\delta)+bg\ge ap+1.115b.
$$

For $b<0$ one uses $g\le1.13$.

#### The arithmetic at the contact

Write $(Z,W)$ for the corner center, $y=7/16+(32/9)j$ for the side height, and $G=1.115$ for $b\ge0$, $G=1.13$ otherwise. The preceding argument gives the first constraint on a corner written in the chosen square axes,

$$
\begin{aligned}
C&=aZ+bW+\tfrac{1}{2}\ \ge\ 1+ap+bG,\\
F&=aW-bZ+\tfrac{1}{2}.
\end{aligned}
$$

Here $a>0$ and $a^2+b^2=1$. Either $a\ge .929$ with $|b|\le .369$, or we had to switch axes and $a\le .369$ with $b<0$. The side segment cannot pass through the open square. By [1374](../proof/dependencies/tmind_lemma_file_1374.json) this gives one of two further bounds,

$$
\begin{aligned}
 bC+aF &\ge y+a+\max(0,b), \quad\text{or}\\
 F &\ge 1+ay-bD.
\end{aligned}
$$

Take $D=1.08$ for $b\ge0$ and $D=1.32$ for $b<0$. Under the first bound the whole corner square lies on or above the line of the segment, since $bC+aF=W+(a+b)/2$. Under the second bound, a face misses the segment even at the more demanding endpoint. The position hypotheses of 1374 matter. For example, the first bound on $C$ and $(1.08-p)^2+(y-G)^2<1$ put the left endpoint strictly short of the far face. For the squared distance bound split at $j=0$. The two absolute differences are at most $.58,.775$ on one side and $.659,.693$ on the other.

**First bound.** Put $k=23/24$. The identity $p+ky=1/2+7k/16$ expresses tangency. With $B=3/2+23k/16$, we want

$$
(a+kb)C+(ka-b)F\ge B.
$$

Indeed the coefficient vector has length $\sqrt{1+k^2}$ and $B/\sqrt{1+k^2}=\sqrt{1105}/16$. Multiply the desired inequality by $a$. The left side becomes $C+(ka-b)(bC+aF)$, where $ka-b\ge0$. Substituting the two available lower bounds leaves, after subtracting $aB$,

$$
(1-a)(1-ka)+b(G-y-a)+(ka-b)\max(0,b).
$$

For $b\ge0$ the last two terms combine to $b(1.115-y-a/24-b)\ge0$. For $b<0$, $a\ge .929$ gives $1.13-y-a<0$. For the switched axis, use $(1-a)(1-ka)\ge .775-a$ on $[0,.369]$, $b\ge-1$ and $y\ge .355$. Thus the expression is nonnegative in every case. This is the rotated tangent argument in [1656](../proof/dependencies/tmind_lemma_file_1656.json).

**Second bound.** The switched axis has $b\le-.929$ and already gives $F\ge2.078$. Otherwise put $z=aj$. The two lower bounds on $C,F$ are nonnegative. Squaring them and using $2.86(1-a)\le1.5b^2$ as in [1674](../proof/dependencies/tmind_lemma_file_1674.json) gives

$$
\begin{aligned}
 C^2+F^2-\tfrac{1105}{256} &\ge 23z^2+.9b^2+bL,\\
 L&=3G-\tfrac{23}{8}D-2z\left(\tfrac{92}{27}G+\tfrac{32}{9}D\right).
\end{aligned}
$$

The bound $|z|\le .023$ gives $L<0$ for $b<0$. For $b\ge0$, $L\ge0$ if $z\le.015$. In the remaining range $L\ge-.112$ and $23(.015)^2+.9b^2-.112b>0$ by completing the square. This also forces the squared norm of the corner to be at least $1105/256$.

[The finish](../proof/dependencies/tmind_lemma_draft_5c3b4f80c970469086e6fcb1cf30a0e4.json) and [the complete local argument](../proof/dependencies/tmind_lemma_draft_1ace37d22868451c819344bc77eeef2a.json) contradict the **strict** wall bound. [The scaled application](../proof/dependencies/tmind_lemma_draft_218ddd0ee9d8499a840711839cb20cc5.json) connects the finite table to [unscaling](../proof/dependencies/tmind_lemma_draft_78ced7ac468246619dfca61cafe3aae5.json) and [the application to the seven squares](../proof/dependencies/tmind_lemma_draft_93c6cc471c50413f8339a44ec1f2457d.json).

## The last signed word in the proof

Return to the two families with $Y_Q\ge0$ and $Y_P>-.52$ in the second table. Both use all nine squares.

In one family the word ends in $5678$ and begins with any three distinct digits from $0,1,2,3$ in increasing order. [Record 4140](../proof/dependencies/tmind_lemma_file_4140.json) reduces the four words to one test. Allow the first outer role either sector 0 or 1, the next either 1 or 2, the third either 2 or 3. [Record 4139](../proof/dependencies/tmind_lemma_file_4139.json) gives each of these three roles 80 cells, 40 slope intervals for each possible sector. This lets the check consider extra combinations, even pairs in the same sector. An impossibility for the enlarged choice suffices.

[Record 4141](../proof/dependencies/tmind_lemma_file_4141.json) checks 23 updates. The last, from role 5 to role 6, gives the row $(0,0,-1)$ for every one of role 6's 40 cells. [Record 4142](../proof/dependencies/tmind_lemma_file_4142.json) proves what would follow for the actual center in its selected cell, namely $0\le-1$.

The other family has outer labels $0,1,a,4,6,7,b$ with $a\in\{2,3\}$ and $b\in\{8,9\}$. [Record 4178](../proof/dependencies/tmind_lemma_file_4178.json) needs $Y_P>-.52$ and the two $.548$ bounds on the local coordinates of $Q$, plus its four check certificates. The packing it excludes includes the horizontal gap, wall, sector, radius and separation conditions. When $b=9$ the starting rows use the stronger $Y_P\ge-.125593$, justified there by [record 3718](../proof/dependencies/tmind_lemma_file_3718.json).

The four checks enter through [the sector assembly](../proof/dependencies/tmind_lemma_draft_c714bbfaef424b589654323ef3b211ee.json). [This reduction](../proof/dependencies/tmind_lemma_draft_2ed0123929bf490595282a6534634370.json) includes $0134678$. [The middle calculation for $0124678$](../proof/dependencies/tmind_lemma_draft_224db251bb2542cf8fe63ac661acf89f.json) and [the remaining calculation for $0124679$](../proof/dependencies/tmind_lemma_draft_0539d3eb15a8475196c26ab980a52cbf.json) enter [here](../proof/dependencies/tmind_lemma_draft_0f4440082d904f0d8e2d38d15c92f125.json) and [here](../proof/dependencies/tmind_lemma_draft_477a21e7b67c4a24a704cde1295df7e3.json). This leaves $0134679$ with sign 1.

For that word [record 4273](../proof/dependencies/tmind_lemma_file_4273.json) specifies 40 slope intervals, from $-1000$ to $1000$ in steps of 50. It proves how to concatenate checks. [Record 4274](../proof/dependencies/tmind_lemma_file_4274.json) supplies a sequence of 187 updates, verifies the role indices, checks the first three and the final four updates, and checks that the resulting state has no live cell for role 5. It still needs the implications in the middle. An unchecked instruction to delete a square would get there even faster.

[The joining lemma](../proof/dependencies/tmind_lemma_draft_4c2c755f70a645c0ab9424b46e292695.json) requires each batch of three starting at $3r$ for $1\le r<61$. Thus the middle covers exactly the zero-based indices 3 through 182. [Ten ranges](../proof/dependencies/tmind_lemma_draft_85f7f405026c4bce9ae9d3c0a7a7d14a.json) of six batches each are combined in [stages](../proof/dependencies/tmind_lemma_draft_bb07207945e0440897e144e9949f56b8.json) [down to five](../proof/dependencies/tmind_lemma_draft_65e2108d06344abf8a2e517f29fa1590.json) and [then one](../proof/dependencies/tmind_lemma_draft_fd10b30aee0d405a8cde991349057597.json). The last outstanding range in proof order is $31\le r<37$. [Record 4427](../proof/dependencies/tmind_lemma_file_4427.json) takes the individual proofs starting at [93](../proof/dependencies/tmind_lemma_file_4421.json), [96](../proof/dependencies/tmind_lemma_file_4422.json), [99](../proof/dependencies/tmind_lemma_file_4423.json), [102](../proof/dependencies/tmind_lemma_file_4424.json), [105](../proof/dependencies/tmind_lemma_file_4425.json) and [108](../proof/dependencies/tmind_lemma_file_4426.json).

[The unconditional lemma](../proof/dependencies/tmind_lemma_draft_d5311cb58d3a40da87342aff2576cd9f.json) supplies that range. Its conclusion is the minimum over all feasible radii. There is no word, table, angle restriction or geometric conjecture left in its hypotheses. The last line of [Proof.lean](../proof/Proof.lean) uses it directly.

[How to read and replay the proof](verification.md) · [Back to the story](README.md)
