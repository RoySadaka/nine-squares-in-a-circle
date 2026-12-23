# The Lean proof for nine squares

[The story](README.md) · [Playground](playground.md) · [Appendices](geometry.md#technical-appendices)

Nine unit squares fit in a circle of radius $\sqrt{1105}/16$. **No smaller circle can hold them**, even if each square turns independently. The theorem proves both parts. It does not say that there is only one best arrangement.

You can [read the theorem](#read-the-statement-first-or-not) here or [follow the lemmas](#a-short-tour-of-the-records) without downloading anything. To check every proof in Lean, go to [replay instructions](#replay-the-certified-expressions). Only that step needs the 1.62 GB archive.

## Read the statement first (or not)

Here is the exact declaration from the end of [Proof.lean](../proof/Proof.lean), without the imports. The last line uses [the final lemma](../proof/dependencies/tmind_lemma_draft_d5311cb58d3a40da87342aff2576cd9f.json). Its proof depends on the other results in the package.

```lean
theorem tmind_verified_target :
    let inside := fun (X Y a b : Fin 9 → ℝ) (i : Fin 9) (p q : ℝ) =>
      |(p-X i)*a i+(q-Y i)*b i| < 1/2 ∧ |(q-Y i)*a i-(p-X i)*b i| < 1/2
    let closed := fun (X Y a b : Fin 9 → ℝ) (i : Fin 9) (p q : ℝ) =>
      |(p-X i)*a i+(q-Y i)*b i| ≤ 1/2 ∧ |(q-Y i)*a i-(p-X i)*b i| ≤ 1/2
    let separated := fun (X Y a b : Fin 9 → ℝ) =>
      ∀ i j, i ≠ j → ¬ ∃ p q, inside X Y a b i p q ∧ inside X Y a b j p q
    let feasible : Set ℝ := {R | 0 ≤ R ∧ ∃ (u v : ℝ) (X Y a b : Fin 9 → ℝ),
      (∀ i, a i^2+b i^2=1) ∧ separated X Y a b ∧
      ∀ i p q, closed X Y a b i p q → (p-u)^2+(q-v)^2 ≤ R^2}
    IsLeast feasible (Real.sqrt 1105/16) := by
  exact tmind_lemma_draft_d5311cb58d3a40da87342aff2576cd9f
```

Compare the statement with [the manifest](../proof/manifest.json). The four local definitions are part of the theorem.

* `Fin 9` gives exactly nine indices. `X Y a b : Fin 9 → ℝ` gives four real numbers per index. For square $i$, use center $(X_i,Y_i)$ and axes $(a_i,b_i),(-b_i,a_i)$. The condition $a_i^2+b_i^2=1$ makes them orthonormal. Every orientation is available independently.
* `inside` takes the absolute values of the projections of a point minus the center on these axes. Both must be strictly less than $1/2$. In `closed` each is at most $1/2$. Thus the side length is one, including for a tilted square.
* `separated` forbids a common point of two **interiors** for every pair of distinct indices. A shared edge is allowed. There is no assumption of a lattice, a symmetry, a pattern of contacts or a packing that is rigid under small motions.
* `feasible` requires $R\ge0$ and allows a common disk center $(u,v)$ anywhere. Every point of every closed square must satisfy $(p-u)^2+(q-v)^2\le R^2$. The sign condition matters because the radius is squared.
* `IsLeast` gives membership of the specified number in that set **and** a lower bound on every member. It includes attainment. It does not assert uniqueness of the arrangement.

## A short tour of the records

The theorem uses [one final lemma](../proof/dependencies/tmind_lemma_draft_d5311cb58d3a40da87342aff2576cd9f.json) with the same statement. Its proof is short because almost everything has already been proved. Start with the following records to read forward from the geometry.

| What to inspect | Premises and connection |
|---|---|
| [Witness](../proof/dependencies/tmind_lemma_draft_f2968b5cc7e54c54bfc43841dbd95191.json) | No hypotheses. The proof gives two integer coordinate arrays, divides by 16 and uses the horizontal unit axis at all nine indices. It checks the corner and pair inequalities. |
| [Radius conversion](../proof/dependencies/tmind_lemma_draft_867db4e7aafe4567947c98d07185d62f.json) | Assumes the origin-centered **lower** inequality for every real squared bound and all axes, corners and separated interiors. It obtains the upper bound from the witness. In square coordinates the squared distance of any point is bounded by choosing a farther endpoint on each axis. Conversely it translates an arbitrary feasible disk to the origin and tests the corners. Nonnegativity permits taking square roots. |
| [Five cases](../proof/dependencies/tmind_lemma_draft_82064eedfb80402da4080832d3e809da.json) | Assumes unit axes, a common squared bound $Q$ on corners and separation. To conclude $Q\ge1105/256$ it asks for five contradictions under $Q<1105/256$. [Part A](rays.md) gives the ordering, radial and angular hypotheses. |
| [Four cases](../proof/dependencies/tmind_lemma_draft_f726ec2e463143c69d8464072c2776a6.json) | Supplies the close-pair contradiction from [the strip reduction](../proof/dependencies/tmind_lemma_draft_ef67872a84604c9e8688c81a264c3cac.json) and [one](../proof/dependencies/tmind_lemma_draft_76b249809f0146e381d62cbf85fe9eaa.json) or [two](../proof/dependencies/tmind_lemma_draft_fdf59ec5a2a74117adecf9692eff8359.json) strip squares, as in [Part B](close.md). Four conditional branches remain. |
| [The main assembly](../proof/dependencies/tmind_lemma_draft_901011be85ac4961a868494fb3546e77.json) | Applies the radius conversion. It handles 1–2–3, uses [the normalized two-inner premise](../proof/dependencies/tmind_lemma_draft_ec1852498af8444692c88674166c2d05.json) for both 2–5 and 3–4, and asks for [the balanced premise](../proof/dependencies/tmind_lemma_draft_aa0dc8e695e240699497bdbbf16f3060.json) for 2–2–2. These are still obligations. |
| [Only sectors remain](../proof/dependencies/tmind_lemma_draft_807b450f045c4b8387e7a308c6c65425.json) | The intervening records supply the angular tests, including the common frame for 2–2–2 in [Part C](windows.md). The remaining input concerns the sector cases of [Part D](sectors.md). |
| [Five inputs](../proof/dependencies/tmind_lemma_draft_a2791ef2b6de47b7a280a76edf309980.json) to [three](../proof/dependencies/tmind_lemma_draft_6276ce02c9f0489ea19185dcef3e5812.json) | [The sector certificates](../proof/dependencies/tmind_lemma_draft_c714bbfaef424b589654323ef3b211ee.json) and [seven-role tests](../proof/dependencies/tmind_lemma_draft_c7df50f5d4bd4be29d51bf6a9d3d4072.json) give two word families and three geometric cases. [The negative family](../proof/dependencies/tmind_lemma_draft_85f3aa6d72334493bd4497847422f17c.json) and [the reflected case](../proof/dependencies/tmind_lemma_draft_318a68ef0dea494c9469135b0f696c0d.json) are discharged along the way. |
| [Two wall checks and one family](../proof/dependencies/tmind_lemma_draft_7b0a0a3dcc2c464f90aaeaef1053e16c.json) | Uses the other two geometric cases with child-wall premises. [The next step](../proof/dependencies/tmind_lemma_draft_b1ef772c6d00416f8430738eab14b943.json) supplies the wall checks and asks only for word certificates with nonnegative second height. |
| [Last input](../proof/dependencies/tmind_lemma_draft_fd10b30aee0d405a8cde991349057597.json) | The remaining batch indices run from 31 to 36 inclusive. [Part E](endings.md) explains how [the six checks](../proof/dependencies/tmind_lemma_file_4427.json) complete the proof. |

A record is JSON. `statement` contains the binders and the type. `tactics` records the original proof steps. In 31 of the 1,907 records there is also a `reviewed_tactics` field. Use that field where present when following the proof steps. The package supplies a separate certificate for replay. A lemma name containing `draft` is just a name in this dependency set.

Several statements use functions that extract a proposition from the type of another result. For example, given `h : A → B`, the expression `(fun {P Q : Prop} (_ : P → Q) => P) h` denotes $A$. This lets a later lemma specify an exact earlier premise without printing a large table again. Read the proof steps to see which premises are supplied. A record saying that a successful test implies a geometric conclusion does not itself tell you the test succeeded.

## Inspect without running Lean

The optional [reader](reader.py) uses only the standard library of Python 3.8 or later. From the repository root, which contains `article/` and `proof/`, try

```sh
python3 article/reader.py show last --proof
python3 article/reader.py show 578
python3 article/reader.py trace 578
python3 article/reader.py check
```

The first command prints the final lemma. Its proof applies a result with one premise, passing it 4427 applied to six individual batch checks. To see which six, look at the last line and try `python3 article/reader.py show 4427`. In the file names the long suffixes identify particular declarations. A reference number here, such as 4427, stands for `tmind_lemma_file_4427`.

The second command prints the summation in [Part C](windows.md). The third follows one path of names found in statements and recorded proof steps. It is a text search and can follow references in comments or types. You may also supply a full lemma name or a unique prefix of a draft's hash.

The last command compares the extracted records with the manifest, including the recorded certificate digests, and checks the imports and final statement. To compare the full archive as well, use

```sh
python3 article/reader.py check --archive /path/to/proof.zip
```

This reads the archive without extracting it. It checks 5,725 file hashes, compares four shared files with the local copy, checks the hashes of the original question and instructions, and compares 1,908 replay signatures and names with the records and final statement. These comparisons check consistency. They do not establish authenticity or replace kernel checking.

## Replay the certified expressions

Download **nine-squares-in-a-circle-proof.zip** from the project release. Use the proof archive, not the repository source ZIP. Save [SHA256SUMS](../proof/SHA256SUMS) beside it. The download is 1.62 GB. The extracted files take 4.58 GB before you install Lean, Mathlib and the build cache.

Use a clean, isolated directory with Git, unzip and Lean's elan toolchain manager. Run:

```sh
shasum -a 256 -c SHA256SUMS
unzip nine-squares-in-a-circle-proof.zip -d verified-package
```

Stop if the checksum does not match. Inside the archive, `Challenge.md` preserves the original question and `Reproduce.md` preserves the original instructions.

This is a verification-only archive. It contains the original proof records and all 1,908 certificates. You can check them without the software that generated them. Use the manifest and checksum from the same release as the archive.

1. Start with a clean extraction. Read the replay code and script first. Use an isolated build environment. The package ships source and certificates, with no compiled objects. Do not execute the top-level `Proof.lean` or the tactics in the JSON records. Use the separate `replay/` sources for checking.
2. Use [Lean 4.37.1](../proof/lean-toolchain) and the [pinned Mathlib revision](https://github.com/leanprover-community/mathlib4/tree/58f6e1abecd1dd1ec62c854c5c1d0aa266502bcf). Stop if either comparison fails.

   ```sh
   git clone https://github.com/leanprover-community/mathlib4.git mathlib4
   git -C mathlib4 checkout --detach 58f6e1abecd1dd1ec62c854c5c1d0aa266502bcf
   cmp verified-package/lean-toolchain mathlib4/lean-toolchain
   cmp verified-package/mathlib-lake-manifest.json mathlib4/lake-manifest.json
   ```
3. Copy the replay files into the Mathlib checkout, obtain its official cache and run the check.

   ```sh
   cp -R verified-package/replay mathlib4/
   cd mathlib4
   lake exe cache get
   lake env sh -c 'cd replay && sh check.sh'
   ```

4. Check that the build reaches the final theorem and completes successfully. Compare the final `#print axioms tmind_verified_target` result to `axioms_used` and `axioms_allowed` in [manifest.json](../proof/manifest.json). The expected set is `Classical.choice`, `Quot.sound` and `propext`. An interruption or a successful prefix cannot certify the theorem.

The script builds the decoder in `replay/ProofBase.lean` first. It then checks the 1,907 supporting lemmas in dependency order and the final theorem in `replay/Proof.lean`. Of these 1,908 modules, 1,902 call `replayChecked` and six run the check directly inside `run_cmd`.

Both paths read the signature, decode the saved expression and submit a theorem to the Lean kernel. The parser uses the word `axiom` to read the signature. It does not add the theorem as an assumption. Inspect `addDecl` with `.thmDecl` in the replay modules. Check the name, the declared type and the expression passed as its value.

Compare the signature in the last `replayChecked` call in `replay/Proof.lean` with the statement at the start of this page. The script asks Lean to print the axioms used. A successful shell exit alone does not compare that list with the permitted set.

This division of labor has limits. Lean checks the formal inference, including the finite implications and the successful checks on which the theorem relies. Interpreting the statement as the intended physical puzzle, assessing the significance of the result, reading the literature and checking the accuracy of this exposition are separate tasks.

[Back to the story](README.md)
