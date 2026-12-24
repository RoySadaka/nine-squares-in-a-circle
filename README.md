# Nine unit squares in a circle

By Roy Sadaka + Astra

How small can you make a circle that holds nine unit squares? You can rotate each square independently. They can touch, but they cannot overlap.

In 1997, [Erich Friedman](https://erich-friedman.github.io/packing/squincir/) found an arrangement that fits in a circle of radius $\sqrt{1105}/16$. **No smaller circle works.** This repository explains why and shows how to check the proof in Lean.

[Open the interactive article](https://roysadaka.github.io/nine-squares-in-a-circle/) · [Watch the video (3:30)](article/Nine-Squares-Five-Families.mp4) · [How the proof works](article/geometry.md) · [Check the Lean proof](article/verification.md)

<p align="center">
  <a href="article/README.md"><img src="article/web/cover.svg" width="380" alt="Nine squares in a circle. Four corners touch the boundary, but two squares still have room to turn."></a>
</p>

## Try it yourself

Choose **Code → Download ZIP**, extract the folder, then open `index.html` in your browser. Drag and rotate any of the nine squares. The circle adjusts as you move them.

The article, video and interactive diagrams work offline. You don’t need Lean or the proof archive.

## Verify the proof

You can inspect the [theorem](proof/Proof.lean), [1,907 supporting lemmas](proof/dependencies/) and [manifest](proof/manifest.json) here. To replay the proof:

1. Download **nine-squares-in-a-circle-proof.zip** (1.62 GB) and **SHA256SUMS** from [Releases](https://github.com/RoySadaka/nine-squares-in-a-circle/releases). The source ZIP does not include the certificates.
2. Check the [SHA-256 checksum](proof/SHA256SUMS) before extracting the archive.
3. Follow the [replay instructions](article/verification.md#replay-the-certified-expressions) with Lean 4.37.1 and the specified Mathlib revision. The archive includes all 1,908 certificates and the code to check them.

## Credits

[The-Anh Vu-Le’s formal proofs for one through eight squares](https://github.com/vltanh/lean4-squares-in-circles) inspired me to take on nine. I built T-Mind at Toluna to coordinate a fleet of AI agents. Developers contributed computing time on their laptops. We used Lean and Mathlib to check the result.

[Meet the contributors](CONTRIBUTORS.md)

## Archive and licenses

[Zenodo: 10.5281/zenodo.25568852](https://doi.org/10.5281/zenodo.25568852) · [License terms](LICENSE.md)

The original article, video and diagrams are licensed under CC BY 4.0. The Lean proof, proof certificates and verification code are licensed under MIT. Neither license covers Toluna branding or internal technology. Third-party materials retain their own licenses.
