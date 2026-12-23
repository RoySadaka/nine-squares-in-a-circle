# Nine squares, one tight circle, two loose tiles

By Roy Sadaka + Astra

*I built the fleet. I’m still wrapping my head around the proof.*

Each tile is **16 mm** wide. I can turn either gold tile six degrees without making the circle any bigger.

So why can’t I make the circle any smaller?

In 1997, [Erich Friedman](https://erich-friedman.github.io/packing/squincir/) showed how to fit nine unit squares in a circle of radius $\sqrt{1105}/16$. Twenty-nine years later, **we proved that no smaller circle works**.

Move all nine squares. Turn each one by a different angle. Let them touch, but don’t let them overlap. [The proof covers all of it](verification.md#read-the-statement-first-or-not).

I should probably explain why a market research company was packing squares.

## It started in FUN mode

At Toluna, I wanted to see if a fleet of AI agents could split up a difficult R&D task and put the pieces back together.

Many of our developers use an app called BetaOne every day. We built it in-house, and AlphaZero was a huge inspiration. But I digress.

I added **FUN mode** to BetaOne. Developers volunteered computing time on their laptops. That gave me a fleet of Astra agents. I called the system **T-Mind**. The T stands for Toluna.

For our first test, we could have picked something from our R&D backlog. Instead, I gave the fleet an open problem in geometry.

I got the idea from [The-Anh Vu-Le](https://github.com/vltanh/lean4-squares-in-circles). He had already verified the answers for one through eight squares in Lean, a language for writing and checking mathematical proofs.

How much harder could one more square be?

## Try turning them

Place three tiles along the bottom, four across the middle and two on top. Start with the middle row centered in the circle. Slide all nine up **one millimeter**. Four corners now touch the rim.

[Try it yourself](../index.html#match). Drag any square. Pull its round handle to turn it. Can you make the circle smaller without overlapping the squares?

## What if we missed one?

Maybe those neat rows were the problem. What if we staggered the middle row? Or turned three squares on their tips?

We let the computer move and turn all nine tiles from [4,500 different starting layouts](playground.md#a-note-on-the-search). Here are two that came close to Friedman’s circle.

![Two arrangements from the search. One has a step in the middle row. The other has three tilted squares on the right.](figures/trials.svg)

*Both need a wider circle than Friedman’s. The first misses by about 0.22 mm, the second by 0.37 mm.*

Nothing beat Friedman. But what about **try 4,501**?

To prove him wrong, we needed **one** better arrangement. To prove him right, we had to rule out **every** better arrangement.

Could we rule out a whole family of arrangements at once, just by counting?

## The clock that points the wrong way

Here’s one of the moments when I looked at Astra’s work and thought, *How on earth did it think of that?*

Imagine a smaller circle that holds all nine squares. Draw a second circle around the same point, with a radius of three quarters of a tile width. Call a square *outer* if its center is on or outside this second circle.

Now point a clock hand at the center of each outer square.

If the hands are more than 45° apart, eight won’t fit. Eight times 45° already uses up a full turn. At least two centers would have to lie inside the inner circle.

Except these two squares fit with only **42.08°** between the hands.

![Two touching squares to the right of the origin. The dashed lines to their centers open an angle of 42.08 degrees. A pair of solid rays opens 45.31 degrees.](figures/rays.svg)

*The dashed hands point at the centers. The new hands miss them on purpose. The gap opens from 42.08° to 45.31°.*

The trick was to give each outer square a new hand based on its position and tilt. Choose it once, before you know which neighbor will matter.

[Those hands really do stay more than 45° apart](geometry.md#a-clock-that-runs-a-little-crooked). That was one step toward reducing infinitely many arrangements to [five families](geometry.md#five-families). We ruled out a smaller circle in all five.

## What I had to check

I worked with another Astra agent to review the fleet’s results and steer the research. I changed how T-Mind split up the work, how the AI advisers challenged it and how we reused proofs.

One adviser spotted a gap in a test for whether two squares could stay apart. We’d proved that at least one of **280 directions** would work. The calculation tried **at most 16**. What if the only good one was missing?

We needed [a separate proof](geometry.md#when-to-stop-computing) that the short list was enough.

Lean checked the mathematics. I also wanted to know if we’d asked the right question. A beautiful proof about nine squares with parallel sides would have solved the wrong problem.

On three computers, AI reviewers checked [the statement and the proof](verification.md) separately. All six reviews passed.

After 1,907 supporting lemmas, the [last step in Lean](verification.md#read-the-statement-first-or-not) takes one line.

## Friedman got it exactly right

**The tiles have room to turn. The circle has no room to shrink.**

## A closer look

[How the proof works](geometry.md) · [Four puzzles to try](playground.md) · [Check the Lean proof](verification.md)
