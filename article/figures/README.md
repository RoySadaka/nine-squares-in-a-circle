# Drawing the examples

[Article](../README.md) · [Four examples](../playground.md) · [Moving figure](../play.html)

These are original vector drawings. Run the following in this directory with Python 3.8 or later and assertions enabled. No packages or proof files are needed.

```sh
python3 geometry.py
python3 make.py --check
```

[geometry.py](geometry.py) uses fractions for the rational input data, squared distances, tile corners, side directions, separating-axis tests, window bounds and wedge membership. It checks which contacts and conflicts occur in the examples. Sorting bearings for the sliding illustration uses `atan2`. The order can also be read from the coordinates in [the hand calculation](../playground.md). These tests concern the examples alone.

[make.py](make.py) first runs those checks. It uses ordinary floating-point arithmetic to turn the data into display coordinates. The option `--check` compares all thirteen SVGs byte for byte with the generated versions. To regenerate the drawings, omit `--check`. Coordinates in each drawing have the same scale in both directions. In the two close-ups in the overlap example the scale is 96 times the one above them. Label sizes, strokes, dots, arrows and dashes are for legibility.

| Files | What is drawn |
|---|---|
| [Packing](packing.svg) and [loose tiles](loose.svg) | The [proof's coordinate arrays](../../proof/dependencies/tmind_lemma_draft_f2968b5cc7e54c54bfc43841dbd95191.json) and the two independently tilted tiles from problem 1. |
| [Two competitors](trials.svg) | The two rational trial layouts and the triangles from the [search note](../playground.md#a-note-on-the-search). Diameters are upper bounds in millimeters. |
| [Changing counts](slide.svg) | Problem 2 at heights 0.69 and 1.40. |
| [Angle](turn.svg) and [overlap](gap.svg) | Problems 3 and 4. These include failed fits. |
| [Rays](rays.svg) | The two-square example and assigned directions in [A](../rays.md). |
| [Ruler](ruler.svg) | Two shadows separated by 0.15 in [A](../rays.md). The ruler is the horizontal axis and the disk center is at zero. |
| [Four near centers](angles.svg) | Eight horizontal tiles and the 120-degree exclusions in [A](../rays.md). The disk has the nine-square radius. |
| [Chord](chord.svg) | The packing reflected across the horizontal axis, with two tiles omitted. The unit segment is at height 1.11. Both offsets are zero. See [B](../close.md). |
| [Windows](windows.svg) | Problem 2 at height 0.72, with the bottom pair omitted. The rectangles and directed pairs are those of [C](../windows.md). |
| [Sectors](sectors.svg) | The reflected packing and exact integer ray directions of [D](../sectors.md). |
| [Cuts](cuts.svg) | The upper part of the box in [D](../sectors.md), with both straight cuts and the circular arc. |

The [self-contained HTML file](../play.html) has its own inline CSS, SVG and plain JavaScript. Save it locally and open it in a browser with JavaScript enabled. Use the sliders or focus each one and press the arrow keys. The two rotation controls vary the half-angle tangent between $-1/19$ and $1/19$. The counting control varies the height in thousandths of a tile side. The diameter is computed from the farthest of the 36 corners about the displayed origin. The fit comparisons precede rounding for display. The file makes no network requests.
