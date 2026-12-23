# Why no smaller circle works

[The story](README.md) · [Playground](playground.md) · [Technical appendices](#technical-appendices) · [Lean proof](verification.md)

How small can you make a circle and still fit nine equal squares inside it? Erich Friedman showed us how to fit all nine. Our job was to prove that **no other arrangement can do better**.

## Four corners on the rim

Imagine drawing a circle around nine square tiles. The tiles can turn and touch, but they can’t overlap. I chose **16 mm** for the side of each tile so the corners in the drawing land on whole millimeters.

Start with a three-by-three grid. The circle has to reach from one corner of the grid to the opposite corner. That’s almost **68 mm** across.

Now move one tile from the top row to the middle row. Center the rows from left to right. Friedman’s arrangement looks like this.

![Nine squares in three rows of three, four and two from the bottom. Four red dots touch the rim. From the disk center O, one contact is 32 mm left and 9 up, another 24 right and 23 down.](figures/packing.svg)

*The four red dots are the corners that touch the circle. The two red lines run from the center to two of those corners.*

Why is the row of four **1 mm above the center**? If we centered that row, the bottom corners would reach farther out than the others. Slide all nine tiles up together. The bottom corners move in as the upper corners of the long row move out.

After 1 mm, the two distances match. From the center, one red corner is 32 mm left and 9 mm up. Another is 24 mm right and 23 mm down. The Pythagorean theorem gives the same squared distance for both:

$$
32^2+9^2=1105=24^2+23^2.
$$

Each red line is a **radius**, the distance from the center to the edge. That’s $\sqrt{1105}$ mm. The **diameter** is the distance all the way across the circle through its center. Double the radius and you get **66.48308… mm**.

Why keep all those decimals? Draw a circle **66.50 mm** across and the nine tiles fit with room to spare. Draw one **66.48 mm** across and the four red corners just poke out.

So far, we’ve only measured **one arrangement**. What if we move the tiles? [Try shifting the rows](play.html) or [check the coordinates](playground.md#the-exact-positions).

## Two loose tiles

Look at the space above the top two tiles. Move each of them up 1 mm and away from its partner by 1 mm. Now draw an imaginary square 18 mm wide around each one. Both boxes fit inside Friedman’s circle.

![At the top of the disk, two gold tiles turn in opposite directions, each inside a separate dashed 18 mm square. The two boxes sit on the long row.](figures/loose.svg)

*Each gold tile can turn a little over six degrees either way, independently of the other. The boxes are imaginary. All the other tiles can stay put.*

[Turn the gold tiles](play.html) or [check how far they can turn](playground.md#the-two-extras). If those two can move, could we shift the others enough to fit the smaller circle?

**No.** Even if we abandon the rows and let every tile turn, we still need a circle at least **66.48308… mm** across.

The size of the tiles was our choice. To get the same answer for any scale, measure the radius in tile widths instead of millimeters. Divide by 16 and we get the minimum radius for nine **unit squares**:

$$
\boxed{R_*=\frac{\sqrt{1105}}{16}=2.0775962673\ldots}
$$

[Erich Friedman](https://erich-friedman.github.io/packing/squincir/) found the arrangement in 1997. To see why proving it optimal took so much work, I’ll show you a perfectly reasonable way to get it wrong.

## The square that was in two places

Suppose you are searching for a better arrangement. You have fixed eight squares. For the ninth, you have narrowed its center down to a tiny stretch of a straight line. You ask, one neighbor at a time, whether there is room.

Look at the gold square in these two trial layouts. It moves a little to the left and down. Everything else stays put.

![Two almost identical layouts. In L the gold tile overlaps its right neighbor and in H its left neighbor. Magnified slices show an overlap of 0.008 of a tile width in each.](figures/gap.svg)

*An example from the investigation. Both layouts fail. The lower panels magnify a thin horizontal slice through each overlap.*

There are 36 pairs of tiles. In the left picture 35 pass the overlap test. In the right picture 35 pass. **Every one of the 36 pairs passes somewhere.**

Yet the opening between those two neighbors is only 0.992 tile widths. On a horizontal line through its center the gold tile needs at least one full width, even if you turn it. It contains a round disk of that diameter. All along this little stretch, the line goes through both neighbors.

A search that lets the gold square pick its position afresh for each neighbor has given the ninth tile the useful ability to be in two places at once.

There is an opposite danger. If you try a few rotations and none works, you might throw away a real solution. Put two square centers exactly one tile width apart. The little disks inside them touch. For the squares to avoid overlapping, each must present a flat face at the point of contact. There can be just **one** working orientation in a whole range, right between the angles you tried.

You can [check both traps by hand](playground.md), along with the arithmetic behind the moving picture.

## What the search found

Consider what happened to one attempt to search the whole disk. It aimed a little lower, at a squared radius of 4.30, compared with the target of about 4.3164 in tile units. It put a grid of 25 boxes over the possible centers. After setting aside a nearest square, the other eight centers had to be in eight different boxes. Each box was too small to hold two centers. That gave just over a million ways to start.

After ten rounds of dividing the possibilities and checking pairs, about 81,000 starting patterns were still in play. After thirty rounds only about 12,000 were left. Good news, until you counted the smaller groups **within** the surviving patterns. Those had grown from 88,060 to over a million. Passing the pair tests could keep a group alive even if the ninth tile would have to be in two places at once.

That calculation stopped short of a proof even at the easier radius. What if, instead of asking the computer to rule out configurations, you asked it to find some?

In a separate experiment an optimizer could move every center and turn every square. It tried 4,500 starts. Some put nine centers out in a ring. Others scattered them or disturbed the familiar rows. The score was the radius needed to cover the corners, plus a penalty for apparent overlap.

![Two arrangements with nine 16 mm tiles each. The left has a staggered row and four tilted tiles. The right has three tiles on the diagonal. Each blue triangle encloses the center of its circle.](figures/trials.svg)

*Both layouts need a larger circle than Friedman’s. On the right, every pair of corners is less than 66.50 mm apart. But a circle that encloses all three blue corners must be more than 66.85 mm across. [Why three corners can tell you more than two](playground.md#how-to-check-the-other-two-layouts).*

Of the 4,500 starts, 905 scored within a hair of the known radius, a tolerance of one ten-millionth of a tile side. No retained score fell below that band. And **904 of the 905** passed a [test for the positions and orientations](playground.md#a-note-on-the-search) of just **seven** squares.

The test looked for seven tiles aligned almost perfectly with the same pair of axes. Four centers had to land very near four particular points. Each of the other three could lie anywhere along a prescribed line segment, within a small tolerance. Even the odd one out looked consistent with the pattern after a tiny turn of the picture.

That is a clue. A numerical optimizer can come back to the same place 905 times and miss the best arrangement 905 times. And the test itself knew which pattern to look for.

Look back at [Friedman’s arrangement](#four-corners-on-the-rim). Four squares have corners on the rim. Three more stand between them. Can the seven hold one another far enough apart to force the radius? If so, what compels an arbitrary packing to produce the right seven?

There is a catch. Given just seven tiles, you can pack them in a smaller circle. Even eight fit. Somehow, two tiles with room to spare can help force the other seven into tight quarters.

There were useful ideas in earlier work on smaller puzzles. An [interval arithmetic study of three squares](https://doi.org/10.1007/s10898-018-0711-5) describes enclosing the optimum by restricting center positions and subdividing the possibilities. The [Squares in Circles project](https://github.com/vltanh/lean4-squares-in-circles) gives formal results through eight. Its account of seven uses angular markers. Its proof for eight brings outer squares to the boundary and uses checked tables and a weighted quadratic inequality. Both angular counting and the idea of giving different corners different weights will come back here.

Simply taking one tile away from nine would give the eight-square lower bound, about 1.979. We need to get all the way to 2.077596… without rounding off the last little bit.

## A clock that runs a little crooked

From here on, measure in tile sides. Suppose, for a contradiction, that all nine fit in a **strictly smaller disk**. Stand at its center. We will look at each square in two ways.

First, look straight at its center. How far away can that be? For a fixed center, a square does best with a flat side facing you. Turn it a little and a corner pokes farther out. Even in the best orientation its center must be less than 1.517 units away. Near that limit it has very little choice of angle.

Call a center **inner** if it is less than three quarters of a unit from you. The rest are **outer**. How many can be outer?

A tempting answer goes like this. Give each outer square a hand on a clock, pointing at its center. If neighboring hands have to be more than 45 degrees apart, eight hands need more than a full turn. There must be at least two inner squares.

There is a flaw. Two perfectly legal squares can put their hands barely 42 degrees apart.

![Two touching squares to the right of the origin. The dashed lines to their centers open an angle of 42.08 degrees. A pair of solid rays opens 45.31 degrees.](figures/rays.svg)

*Here the centers are 1.3 units to the right and half a unit above and below you. The squares fit with room to spare. The solid hands are the ones the proof uses for counting.*

The trick is to give each square a **second hand**. You may point this one a little off center, by an amount determined by the square's own position and tilt. You have to make the choice once, before you know which neighbor will matter.

Lay a ruler through the disk center. Shine parallel rays of light onto it at right angles. If two squares have disjoint interiors, there is always some way to turn the ruler and the light together so that the two shadows are separate or just touch. In fact a ruler parallel to a side of one of the two squares will do. This is the [separating-axis test](../proof/dependencies/tmind_lemma_file_9.json).

Mark zero at the disk center. Choose which way the numbers increase and read off the **lowest** number covered by a shadow. Here is how to measure the gap with two such readings.

![The green square projects onto the ruler from minus 0.90 to 0.10. The tilted gold square projects from 0.25 to 1.65. The gap is 0.15.](figures/ruler.svg)

*Read to the right for the gold tile. Its shadow starts at 0.25. Reverse the numbering around zero for the green tile. Its shadow now starts at minus 0.10. Add the readings and you get the gap, 0.15.*

Here is what the second hand does for an outer square. As you turn the positive direction of the ruler away from that hand, the proof gives a falling upper limit on the reading. Point along the hand and the reading is below 1.03. At 45 degrees it is below 0.499. At a right angle it is below **minus** 0.499.

Now suppose two of the new hands point at most 45 degrees apart. Find a ruler that separates the shadows and read it both ways as in the picture. The readings have to add to at least zero.

But the two directions of reading are 180 degrees apart. The turns from the two hands to their respective reading directions must add up to at least 135 degrees. The 45-degree and 90-degree limits above would give a sum **below** zero. The [full rule](../proof/dependencies/tmind_lemma_draft_ef60299540134c9590ae890cd79b670f.json) pairs up the limits for every way to divide those 135 degrees, with the same result. Any extra turn can only lower the limits. No ruler can separate the shadows. That is how the proof makes the clock argument true.

So there are at least two inner centers. Can there be four?

For a moment enlarge the inner circle from 0.75 to 0.776. Even in this larger circle, centers a unit apart need angular gaps of more than 80 degrees. Five cannot fit. Suppose four fit. The remaining five must then lie outside the enlarged circle.

Each of those five squares contains a short crosswise segment, perpendicular to its true center direction, at a distance of 1.08 from the origin. This holds however the square turns, provided its corners fit. The segments would cross if their directions were 40 degrees apart or closer.

A second, shorter segment gives a rule for looking past an outer center. Start at its direction and turn either way. By the time you pass the **second** of the four nearby centers, you must have turned more than 120 degrees. Otherwise one of the nearby tiles would run into the segment or into its neighbor.

![Four near centers A, B, C and D form a square. To place an outer center between B and C, two blue arcs of 120 degrees and a red arc of 90 degrees are out of bounds. Only the gold 30 degrees on the right remain.](figures/angles.svg)

*Eight tiles that fit. Look from the center toward the green dot on the right. Clockwise you pass B and then A. Counterclockwise you pass C and then D. The gold wedge limits the direction of the dot. The tile itself can stick out on either side.*

Rearrange all eight tiles any way you like. Keep four centers in the enlarged inner circle and label them A, B, C, D in order around the circle. Is there room for a fifth outer tile? In the gap between B and C you still have to stay over 120 degrees from A going one way and over 120 from D going the other. The arc opposite the gap, from D back to A, can shrink from the pictured 90 degrees, but it must be more than 80.

That leaves **less than 40 degrees** out of the full 360. Only one outer center can go there. The same argument works in each gap. Five into four will not go.

Return the cutoff to 0.75. [The counting argument](rays.md) explains how the segments work and how to compare the two kinds of clock hand, even when an adjusted hand crosses the end of a gap.

## Five families

We have either two or three inner centers. Look along their true directions. Turn once around the disk and count the outer centers you pass from one inner direction to the next. Count a center on a dividing ray just once. Comparing the two kinds of hands shows that no gap can hold six. With three inner centers, each gap must hold at least one and at most three. Up to a change of starting point and direction, that leaves a very short menu.

| Inner centers | Outer centers | Possible counts in the gaps |
|:---:|:---:|:---:|
| Two | Seven | 2–5 or 3–4 |
| Three | Six | 1–2–3 or 2–2–2 |

The four patterns describe counts, not exact positions. In the two-inner case I first separate out the **close pair**, where both centers lie at most 0.55 units from the middle. This gives the five families in the video: the close pair, the remaining 2–5 and 3–4 cases, and the 1–2–3 and 2–2–2 cases.

Why bother with the bottom row of the table if the familiar packing has only two inner centers?

![Two equal disks with eight tiles unchanged. A gold tile at height 0.69 has its center inside the dashed circle. At height 1.40 it is outside. Three red centers become two.](figures/slide.svg)

*Another family of exact fits. Slide the gold tile vertically and the count changes from 2–2–2 to 2–5. The disk never changes size. Try [Count the centers](play.html#count) at heights 0.749 and 0.750.*

This illustrates a difficulty with proving an exact minimum. Some of the configurations we are trying to rule out in a smaller disk are sitting there, quite comfortably, at the claimed radius. A tiny overestimate of the room available can keep a whole family alive.

The way out is to ask the computer for something it can give. Narrow down the possibilities until a piece of exact geometry can take over. I’ll take the close pair first, then the two three-inner patterns, then the two remaining patterns.

### One segment, two ends

Take the case in which two centers are especially close to the disk center, both at most 0.55 units away. Choose a direction separating their squares and call it horizontal. We are allowed to turn the whole picture. We are still stuck with whatever angle each square makes to the others.

Draw a horizontal strip running 0.45 units above and below the origin. The two inner squares block so much of it that any other center in the strip has to be out near an end. Only one fits at each end. At most three centers can sit above the strip, and at most three below it. That last fact takes some work. A chain of four would need an angular allowance of at least 272 degrees once the contributions of its two ends are included. The inner squares leave at most 271.8.

Suppose there is a square at each end of the strip. Then one side of the strip has a triple and the other a pair. Flip the picture upside down if necessary to put the triple up top.

![In the reflected construction, a unit red segment crosses the middle square of the upper three. Short blue segments sit underneath the outer members of the triple. Dashed lines are tangents to the disk.](figures/chord.svg)

*The picture shows equality, where the sides line up handsomely. The proof needs a horizontal segment even when the square containing it is tilted. Only the seven squares used here are shown.*

Draw a horizontal line through the upper middle square, at a carefully chosen height. Somewhere along that line, inside or on the square, there is a segment exactly one unit long. On either side an end tile must clear that segment, clear an obstacle underneath and still keep its highest outside corner inside the disk.

In the picture, moving the segment to the right makes life easier at the left end and harder at the right. Could one move the supporting tiles as well? Yes, but the two inner squares have only so much room between them.

Here is the accounting. Project the right inner square onto a horizontal ruler. Measure how far the left end of that shadow lies to the right of zero. It can start a little short of it, so the number can be negative. Do the same looking left. The two numbers **add to at least zero** because the two shadows have to be separate.

For a smaller disk the right end forces the midpoint of the segment to retreat, by more than a certain multiple of the right-hand number. The left end demands exactly the same deal in the opposite direction. The two signed retreats of **one midpoint** add to zero. The demands add to strictly more than zero.

The multiple is $92/27$. It comes from the slopes of the tangents at two of the original contact points. Those little right triangles are still doing business.

If the strip has only one outer square, there must be triples on both sides. Each triple forbids a particular point from belonging to the lone strip square. Its size forces it to contain at least one of the two. [The close-pair argument](close.md) works out both contradictions.

### A trip around seven squares

Now suppose there are three inner centers. Here the seven-tile pattern from the numerical search comes into its own. In both patterns the proof locates seven squares, four going one way across the disk and three coming back. It puts their centers in seven rectangular windows. It also bounds how far the tiles can turn from the horizontal.

![Seven numbered centers form a loop. Arrows go from 0 to 3 across the lower four, then back through 4, 5 and 6 above. Shaded rectangles bound the centers. Four red contacts sit on the rim.](figures/windows.svg)

*The rectangles are the actual bounds in the seven-square argument. Number 5 gets a particularly tall window. The faint outlines show one possible placement at equality.*

How can rough windows give the **exact** answer?

Walk around the arrows. At each step two neighbors have to make space for one another. When they are parallel, you might measure that space in tile widths along a common axis. When they tilt differently you have to change rulers halfway through the calculation.

The windows are just narrow enough to control the cost of changing rulers. It can be charged as the difference between two numbers, one belonging to the next tile and one to the current tile. The number depends on the sine of the tilt. Use the same rate all the way round the loop. Each tile makes one payment and receives one payment of the same amount. **The total cost vanishes.**

Now add the space requirements, with weights chosen from the four contact corners. The measurements for the three intermediate tiles cancel too. What remains must fit under the four corner bounds from the circle. If the radius is even a little smaller than the one in the first picture, the space available is strictly less than the space required.

At the exact radius there is a bonus. If seven tiles obey these window and tilt bounds, all four corner tests have to be tight. Squares 0, 3, 4 and 6 **must** touch the rim. That part of the pattern from the numerical search has a geometric explanation.

[What cancels on the way around](windows.md) shows the cancellations and derives one of the changes of ruler. It also explains how the proof earns the windows. This is a large finite calculation. For example, whole ranges of distances and relative tilts can force an angular gap of at least 49.675 degrees. If a third square lies between two others, two gap bounds can be added. You must allow the intermediate square every possible choice, but it has to make **the same choice on both legs**. Remember the square that was in two places.

At the end there is one further condition. The seven windows must all work after **one common turn** of the disk. Each square puts a lower and upper limit on that turn. The proof checks that every lower limit is at most every upper limit. Then simply take the largest lower limit.

### When to stop computing

That leaves the two-inner patterns beyond the close-pair case. Choose the inner pair's separating direction as before. One of the pair can be made horizontal because it supplies the direction. Draw ten wedges around the disk, each about 36 degrees wide.

![A reflected packing in a disk divided into ten numbered sectors. Seven green outer centers are in separate sectors. The center at the top lies on the line between 2 and 3. Two inner centers are labeled P and Q.](figures/sectors.svg)

*Number the wedges counterclockwise from the right. The center on the top boundary can be assigned either way. In this example the occupied outer wedges read 0124578 or 0134578.*

Two outer centers cannot share a wedge. To prove this, distance alone just misses. The only way to get two centers that close in angle yet a whole tile width apart would put one very far out, where the rim dictates its orientation. Then the other tile's inscribed disk cuts into it.

There are 120 ways to choose seven of ten wedges. One more choice, the sign of the second inner center's height, gives 240 cases. Some disappear in groups. For instance, under the restrictions in this part of the proof, just the horizontal inner square and outer squares in sectors 7, 8 and 9 already make an impossible quartet.

For the more stubborn cases, divide the possible tilts of each square into intervals. For each interval, draw a polygon big enough to contain all possible positions of that center. A side of the polygon might come from the rim, or from the square having to be on a particular side of a wedge boundary.

Now let the squares take turns giving their neighbors bad news. If a tile cannot move any farther left, a tile that has to pass to its right may have to move right too. Try every direction that could separate them. A proposed cut to the neighbor's polygon has to be safe for **all** the surviving alternatives. Sometimes an entire tilt interval can be crossed off.

This is where the angle trap matters. The proof does use directions from the ends of intervals. It proves how much an intermediate angle could gain over them and **gives the possible packing that much extra room**. The allowance shrinks with the square of the interval width. The centers and angles themselves are always free to take real values.

Here our AI proof adviser spotted a gap between what one calculation promised and what another needed. Take a list of 280 directions. [One result](../proof/dependencies/tmind_lemma_file_4224.json) guarantees that somewhere on the list a direction passes the test with that extra room. But once a tilt interval was picked for each square, the next calculation was using a much shorter list. Two squares, two ends of each interval, four ways to turn a ruler by multiples of a right angle. At most **sixteen** directions. What if the only one that worked was among those it skipped?

[The stronger result](../proof/dependencies/tmind_lemma_file_4229.json) guarantees a passing direction on the short list for each such pair. The two inner squares already have their own horizontal test. With that gap closed, [one series of cuts](../proof/dependencies/tmind_lemma_file_4236.json) leaves a square with eight possible tilt intervals. The next update wipes out all eight. No orientation, no square, no packing.

In another case the calculation ends with [**414** surviving intervals](../proof/dependencies/tmind_lemma_file_4268.json) across seven squares. That, too, is a success. By then the positions and tilts are known closely enough to use a more flexible version of the horizontal segment argument. A little less height can be traded for a little more length. The exact tangent comparison finishes the job.

[Cutting polygons safely](sectors.md) gives a worked example. [The case ledger](endings.md) follows all 240 choices to their endings.

Think back to the gold square in two places at once. A real packing would have to survive *every* update with the very same centers and tilts. Either the calculation runs out of places to put a required square, or the survivors are hemmed in tightly enough for an exact geometric contradiction. The close pair, the three-inner patterns and these sector cases exhaust the possibilities. That proves the lower bound.

## Joining the proofs

I ran the Lean checks at a central hub. That let one agent use a result another had proved, without repeating the entire calculation.

One part of the final assembly shows why reuse mattered. Its list of occupied wedges was **0134679**. A [sequence of 187 updates](../proof/dependencies/tmind_lemma_file_4274.json) ended with an empty list of options for one tile. The empty list was easy to read. The question was whether every update had earned the right to delete what it deleted.

One proof handled the first three and the last four updates. That left 180 in the middle, split into 60 batches of three. The pieces could be checked separately. At a join the output of one piece had to be the very same mathematical object as the input of the next. A checked lemma could then be used by name without doing its calculation over again.

An attempt to check the assembled result ran out of time while rebuilding a dependency. A timeout gives no verdict on the theorem. The complete argument was itself checked as [a lemma](../proof/dependencies/tmind_lemma_draft_d5311cb58d3a40da87342aff2576cd9f.json), with the full statement of the problem. That made it possible to use the result by name once more. Look at [the final theorem](verification.md#read-the-statement-first-or-not). Its proof is one line long. Above it in [the source file](../proof/Proof.lean) are imports for a shared base and 1,907 lemma modules.

The theorem settles the radius. It leaves some good puzzles. Can we describe *every* arrangement that reaches equality? Is there a short geometric reason that seven squares keep turning up? Which arguments will still work for ten?

## Technical appendices

* [A. Counting rays](rays.md)
* [B. The close pair](close.md)
* [C. Three inner centers](windows.md)
* [D. Two inner centers and finite checks](sectors.md)
* [E. The case ledger](endings.md)

[Check the Lean proof](verification.md) · [Illustration sources](figures/README.md) · [Back to the story](README.md)
