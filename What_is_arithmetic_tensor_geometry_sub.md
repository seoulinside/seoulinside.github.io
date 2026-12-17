# What Is Arithmetic Tensor Geometry, the New Math Said to Crack Famous Problems?

B. Sun | Seoul Inside · Status as of December 18, 2026

## TL;DR

OpenAI has posted a manuscript called *Arithmetic tensor geometry* (ATG). Separate manuscripts use this line of work to claim proofs of the abc conjecture, the Extended Riemann Hypothesis (ERH) and Schanuel's conjecture. Computer checks in Lean have passed for the headline number-theory statements, with conditions listed below. Human review is still under way, and ATG's own general tensor theorems are not among the statements offered for checking against the papers.

**What ATG says, in one sentence:** even when a tiny error and a large power-of-two error work together, they cannot substantially lower the asymptotic geometric cost of a product of shared indices.

**Quick answers**

- **Did ATG itself solve the Riemann Hypothesis?** No. ERH is claimed in a separate manuscript that works in this framework.
- **Are the number-theory claims machine-checked?** The formal statements passed Lean checks, with conditions (see below and Section 6).
- **Are ATG's general theorems machine-checked as stated in the paper?** No such check is offered.
- **Has peer review happened?** No.

**Conditions behind "passed Lean":**

- **abc:** all four challenges pass, but the fourth failed on 12 December because the challenge file and the solution differed in an auxiliary term. The challenge file was then fixed and the checks rerun; the proof did not change.
- **Schanuel:** all nine challenges pass, but one whole-build replay ran out of memory.
- **Matrix multiplication (ω = 9/4):** the Lean statement covers division-free programs only, which is narrower than the paper's theorem.
- **Everywhere:** "passed" means the Lean kernel accepted the proof of the stated formal claim. It does not mean the statement was independently confirmed to match the conjecture, or that the argument was reviewed by mathematicians.

**What this article covers and does not cover.** It explains the tool. Sections 5.5–5.7 give outline-level accounts of how the ERH, abc and Schanuel manuscripts use it. The ERH, abc and Schanuel outlines follow the introduction and overview of each manuscript, which were read in the original LaTeX source; the correctness of the proofs was not checked. None of this reconstructs the detailed proofs.

**How to read this article.** Sections 1–2 give the background. Sections 3–4 explain the theorems with worked examples. Section 5 shows where the two errors come from in number theory. Sections 6–9 cover verification, reactions, open questions and how to read the claims. A glossary, chronology and sources are at the end.

*Disclosure: Section 5.6 draws in part on a third-party note that was prepared with Anthropic's Claude and reviewed with OpenAI's Codex, and Sections 7 and 8 mention other Anthropic-related work. Statements about these were checked against the primary pages where possible.*

## 1. Tensors, rank and computation

A vector is a row of numbers. A matrix is a table of numbers. A tensor allows three or more directions: a 3-dimensional tensor is like a stack of matrices.

**Rank**

A **simple tensor** (rank 1) has entries uᵢ · vⱼ · wₖ, written u ⊗ v ⊗ w. The **rank** of a tensor T is the smallest number of simple tensors whose sum is T. For matrices this is the ordinary rank. In higher dimensions new behavior appears: a 2 × 2 matrix has rank at most 2, but a 2 × 2 × 2 tensor can have rank 3.

The standard example, known in quantum information as the W state, is

```
W = e₁⊗e₀⊗e₀ + e₀⊗e₁⊗e₀ + e₀⊗e₀⊗e₁
```

*LaTeX:*

```latex
W = e_1\otimes e_0\otimes e_0 + e_0\otimes e_1\otimes e_0 + e_0\otimes e_0\otimes e_1
```

Unfold W into a matrix by taking any one direction as rows. This is called **flattening**. Every flattening has size 2 × 4, so its rank is at most 2. The tensor rank of W is nevertheless 3.

Rank can also jump when you take a limit:

```
                 1
W = lim      ─────  [ (e₀ + t·e₁)⊗³ − e₀⊗³ ]
    t→0       t
```

*LaTeX:*

```latex
W = \lim_{t\to 0}\frac{1}{t}\left[(e_0+t\,e_1)^{\otimes 3}-e_0^{\otimes 3}\right]
```

Each expression on the right has rank at most 2, while the limit has rank 3. The smallest rank that suffices to approximate a tensor arbitrarily well is its **border rank**. So W has rank 3 and border rank 2. Computing tensor rank exactly is NP-hard, while matrix rank is easy by Gaussian elimination.

**Why rank means computation**

For a bilinear computation, the minimum number of essential multiplications is the rank of the tensor that represents it. Matrix multiplication is represented by

```
         n
Tₙ  =    Σ    e(i,j) ⊗ e(j,k) ⊗ e(k,i)
      i,j,k=1
```

*LaTeX:*

```latex
T_n = \sum_{i,j,k=1}^{n} e_{ij}\otimes e_{jk}\otimes e_{ki}
```

Strassen's algorithm multiplies 2 × 2 matrices with 7 multiplications, which shows that the rank of T₂ is at most 7. Later work by Winograd and by Hopcroft and Kerr showed that 7 cannot be improved. Applying Strassen's method recursively lowers the exponent of matrix multiplication from 3 to log₂7 ≈ 2.807. A lower bound on the rank of T₂ therefore says that no cleverer scheme built on 2 × 2 blocks can use fewer multiplications. The exponent itself is governed by the asymptotic rank introduced next.

**Asymptotic rank and spectral points**

What matters for large problems is the cost per copy when many copies of a tensor are taken together. The **asymptotic rank** of Y is the limit of R(Y⊗ⁿ)^(1/n), where R is rank and ⊗ is the tensor product.

Strassen's tool for studying it is the **spectral point**. One tensor X is a **restriction** of Y, written X ≤ Y, when linear maps applied separately in each direction send Y to X. A spectral point φ assigns a non-negative number to every tensor and obeys four rules:

- **Normalization:** φ of the unit (diagonal) tensor of size r equals r.
- **Monotonicity:** if X ≤ Y, then φ(X) ≤ φ(Y).
- **Direct sum:** φ(X ⊕ Y) = φ(X) + φ(Y). A direct sum places X and Y in separate blocks in every direction.
- **Tensor product:** φ(X ⊗ Y) = φ(X) · φ(Y).

Strassen duality states that the asymptotic rank is the largest value of φ(Y) over all spectral points, and the asymptotic subrank is the smallest. So building one spectral point and computing its value gives a lower bound on asymptotic rank.

The rank of a flattening across one fixed split of the directions is a spectral point. It is a weak one. The matrix multiplication tensor has flattening ranks n² in every direction, which only shows that the exponent is at least 2.

Simple ways of combining several splits fail the rules:

- **Maximum of the flattening ranks** is not additive. A generic 3 × 2 × 2 tensor has ranks (3, 2, 2) and a generic 2 × 3 × 2 tensor has (2, 3, 2). The maxima sum to 6, but the direct sum has ranks (5, 5, 4), with maximum 5.
- **Average of the flattening ranks** is additive but not multiplicative. For the first tensor taken twice, the ranks are (9, 4, 4), with average 17/3 ≈ 5.67, while (7/3)² ≈ 5.44.

Better spectral points are needed, and ATG builds them from geometry.

**A common misconception**

Tensors are not an unstudied subject. CP, Tucker and tensor-train decompositions have long been used in applied mathematics, signal processing and statistics. The difficulty is that a best low-rank approximation may not exist (de Silva and Lim, 2008).

## 2. Two kinds of error

Low-rank approximation usually serves data compression: the truncated singular value decomposition gives the best low-rank approximation of a matrix (Eckart–Young–Mirsky). Approximation in ATG has a different purpose. It models how a computing device handles numbers, where errors arise in two ways.

- **Low error L:** small in ordinary size, like rounding or noise.
- **High error G:** a multiple of a large power of two, like a register wrapping around.

**A 6-bit register**

A register that keeps only the low 6 bits cannot tell 1 from 65, because 65 = 1 + 64. Picture the number line rolled up every 64 steps: 1 and 65 land on the same spot. If the register also rounds, it can read 65 + 1/16 as "1":

```
  1  =  (65 + 1/16)  +  (−64)  +  (−1/16)
             Z            G          L
```

*LaTeX:*

```latex
1 = \underbrace{(65+\tfrac{1}{16})}_{Z} + \underbrace{(-64)}_{G} + \underbrace{(-\tfrac{1}{16})}_{L}
```

Z is the stored value, with at most b = 4 bits after the binary point. G is a multiple of 2^q with q = 6. L is small.

**When the two errors conspire**

```
 ┌ 1    0 ┐     ┌   1    −64 ┐     ┌ 0   64 ┐     ┌  0     0 ┐
 │        │  =  │            │  +  │        │  +  │          │
 └ 0    1 ┘     └ −1/64    1 ┘     └ 0    0 ┘     └ 1/64   0 ┘
      I₂               Z                G               L
```

*LaTeX:*

```latex
I_2 = \underbrace{\begin{pmatrix}1&-64\\-1/64&1\end{pmatrix}}_{Z} + \underbrace{\begin{pmatrix}0&64\\0&0\end{pmatrix}}_{G} + \underbrace{\begin{pmatrix}0&0\\1/64&0\end{pmatrix}}_{L}
```

The second row of Z is −1/64 times the first, so Z has rank 1. Adding the two errors produces the identity matrix, of rank 2. A rank-1 object plus errors looks like a rank-2 object. The theorems below limit how far this can go.

**The size that sees divisibility: 2-adic numbers**

Write a nonzero rational x as p^m · (a/b), with a and b not divisible by the prime p. The **p-adic size** of x is p^(−m), and the size of 0 is 0. For p = 2, more factors of two make a number smaller:

- 0 → 2-adic size 0
- 8 → 2-adic size 1/8
- 4 → 2-adic size 1/4
- 2 → 2-adic size 1/2
- any odd number → 2-adic size 1
- 1/8 → 2-adic size 8

"The low q bits agree" means exactly x ≡ y (mod 2^q), that is, |x − y|₂ ≤ 2^(−q). In the register example, |−64|₂ = 1/64.

The two errors must be tracked separately. Their sum G + L = −1025/16 is large in ordinary size and also large in 2-adic size (16).

**All the ways of measuring size**

The ordinary absolute value and one p-adic size for each prime are the **places** of the rational numbers. For every nonzero rational, the product of all its sizes is 1. For 12/5:

```
|12/5| · |12/5|₂ · |12/5|₃ · |12/5|₅  =  12/5 · 1/4 · 1/3 · 5  =  1
```

*LaTeX:*

```latex
\left|\tfrac{12}{5}\right| \cdot \left|\tfrac{12}{5}\right|_2 \cdot \left|\tfrac{12}{5}\right|_3 \cdot \left|\tfrac{12}{5}\right|_5 = \tfrac{12}{5}\cdot\tfrac14\cdot\tfrac13\cdot 5 = 1
```

**The one-cut theorem (Theorem 2.1)**

A **shared index** of size d on a set of points I, written D_I(d), is the diagonal tensor that forces all points in I to carry the same index value. A **wire** is a shared index between two points. Let Y be a product of shared indices. A **cut** splits the points into two groups, and r is the rank of the flattening of Y across that cut: the product of the sizes of the indices that cross it.

Suppose Y = Z + G + E, where the entries of Z lie in 2⁻ᵇℤ, the entries of G lie in 2^q ℤ, and, on a block where Y is the r × r identity matrix, ‖E‖ ≤ ε√r (so ‖E‖ ≤ ε‖Y‖ when Y itself is that block), with 0 ≤ ε < 1, b ≥ 0 and q ≥ 1. Here ‖·‖ is the Frobenius norm, the square root of the sum of squared entries. Then the flattening rank R of Z satisfies

```
                         q − log₂( 1 + ε/√(1−ε²) )
R  ≥  (1 − ε²) · r  ·  ───────────────────────────
                                 q + b
```

*LaTeX:*

```latex
R \ge (1-\varepsilon^2)\, r\; \frac{q-\log_2\left(1+\varepsilon/\sqrt{1-\varepsilon^2}\right)}{q+b}
```

Examples of the lower bound on R/r:

- **Fraction bits equal wraparound bits** (b = 6, q = 6, ε = 0): R/r ≥ 0.50
- **32-bit wraparound, 4 fraction bits** (b = 4, q = 32, ε = 0): R/r ≥ 0.889
- **The same with 10% error** (b = 4, q = 32, ε = 0.1): R/r ≥ 0.876
- **Much more protection** (b = 1, q = 100, ε = 0.01): R/r ≥ 0.990

The error is measured against the identity block, whose norm is √r. This is the normalization in a third-party restatement of the theorem (arXiv:2612.21913, Section 4.3), which also obtains the slightly sharper log₂(1 + ε) in place of log₂(1 + ε/√(1 − ε²)). This article follows that restatement rather than the manuscript's own wording. The ratio b/q matters far more than ε. In the 2 × 2 example, b = q = 6 and ε ≈ 0.011, so the bound is about 0.4986. With r = 2 this means R ≥ 0.997, and since R is a whole number, R ≥ 1. The true value is 1, so the bound is tight in this example.

The bound needs b to be limited. If Z may use unlimited fraction bits, the guarantee disappears.

**Proof idea: one determinant, two measurements**

1. Restrict to a block where Y is the r × r identity, and set B = Z + G = I − E.
2. Each direction that B loses costs at least 1 in squared error, so s = rank(B) ≥ (1 − ε²) r.
3. Take an s × s minor of B with determinant D ≠ 0, and expand it row by row into rows from Z and rows from G. Only R rows can usefully come from Z, so the others bring powers of two: |D| ≥ 2^(q(s−R) − bR).
4. Since B is close to the identity, Hadamard's inequality gives |D| ≤ (1 + ε√(r/s))^s.
5. Comparing the lower and upper bounds gives the theorem.

The first measurement uses divisibility, the second ordinary size. Errors that hide in one are exposed by the other.

**Two further observations (not stated in the manuscript)**

These follow directly from the definitions above. They are this article's own reading, not statements from the manuscript.

- **With a whole-number Y and ε = 0, the table is conservative.** If Y has integer entries and E = 0, then Z = Y − G has integer entries and Z ≡ Y (mod 2^q). The r × r determinant of the identity block is then 1 modulo 2^q, so it cannot be zero, and R ≥ r. The 0.50 in the first example is a guarantee for the general statement, not the true value in this special case.
- **Nonzero low error has a minimum size.** If Y has integer entries, every entry of E = Y − Z − G lies in 2⁻ᵇℤ. A nonzero E on the block therefore has Frobenius norm at least 2⁻ᵇ, so ε ≥ 2⁻ᵇ/√r unless E vanishes there. The theorem matters most when the low error is small but not zero, which is the situation the 2 × 2 example sits in.

Together with the proof sketch, these also show why the argument feels elementary: it uses only that a nonzero multiple of 2^q has size at least 2^q, plus Hadamard's inequality.

## 3. Why "geometry"

ATG places the directions of a tensor at points in the plane and gives every shared index a geometric price.

**The price of a shared index**

For a set of points I, let Δ(I) be half the perimeter of its convex hull. For two points this is their distance. For a single point it is zero. For a product Y of shared indices,

```
w(Y)  =  Σ  Δ(I) · log₂ d        (sum over every shared index in Y)
```

*LaTeX:*

```latex
w(Y)=\sum_{\nu}\Delta(I_\nu)\,\log_2 d_\nu
```

where I is the set of points on which a shared index lives and d is its size. So a wire costs its length times the number of bits it carries.

Take one bit (d = 2). Between two points at distance 1 it costs 1. Shared among all three corners of an equilateral triangle with side 1, it costs 3/2. The shortest network joining the same three corners has length √3 ≈ 1.732, so the price is not a network length.

For an isosceles triangle with base 2 and height h, the price of one bit is 1 + √(1 + h²). It tends to 2 as the triangle flattens (h → 0), equals 3 for the equilateral triangle (h = √3), and grows like h for tall triangles.

**Where the half-perimeter comes from**

The definition of Δ looks arbitrary until one thinks of cutting the points with a random straight line.

- A line splits a set of points into two non-empty groups exactly when it crosses the convex hull of the set.
- By the Cauchy–Crofton formula, the measure of lines that cross a convex region is proportional to its perimeter. With the usual normalization it equals half the perimeter, which is Δ.
- A shared index of size d has flattening rank d across a cut that separates its points and rank 1 otherwise. So the average of the logarithm of the flattening rank over all random cuts is exactly Δ(I) · log₂ d, the price w.

A picture of the rule, with one line per case:

```
        line 1 ─────────────────────────    misses the hull: no split
                      A
                     / \
        line 2 ─────/───\───────────────    splits A | {B, C}
                   /     \
        line 3 ───/───────\─────────────    splits {A, B} | C
                 /         \
                B───────────C
        line 4 ─────────────────────────    misses the hull: no split

        lines that split the points = lines that meet the hull
        measure of lines that meet the hull = half the perimeter (Crofton)
```

A check on the equilateral triangle with side 1. Every line that meets the triangle separates exactly two of the three pairs of corners. Summing over the three pairs, the line measures add up to 1 + 1 + 1 = 3, which is twice the measure of lines meeting the triangle. So that measure is 3/2, matching the price above.

**An example where flattening ranks see nothing**

Place three points at the corners of an equilateral triangle with side 1 and compare two tensors:

- **Y:** one index of size d shared by all three points.
- **U:** a sum of three wire patterns, each joining two points while the third stays fixed:

```
       d
U  =   Σ  ( e₁⊗eⱼ⊗eⱼ  +  eⱼ⊗e₁⊗eⱼ  +  eⱼ⊗eⱼ⊗e₁ )
      j=2
```

*LaTeX:*

```latex
U=\sum_{j=2}^{d}\left(e_1\otimes e_j\otimes e_j+e_j\otimes e_1\otimes e_j+e_j\otimes e_j\otimes e_1\right)
```

```
   Y: one block shared by all three      U: three two-point wire patterns

            P1                                     P1
           /  \                                   /  \
          / () \  one index of size d            /    \   P1-P2 wires (P3 fixed)
         /      \                               /      \  P2-P3 wires (P1 fixed)
       P2--------P3                           P2--------P3  P3-P1 wires (P2 fixed)

   every cut has flattening rank d        every cut has flattening rank d
```

Both Y and U have flattening rank d across every nontrivial cut, so flattening ranks cannot tell them apart. The geometric measure can. Writing P for the largest value over the geometric spectral functionals described below,

```
P(U)  ≤  log₂(d − 1) + (3/2)·log₂3          w(Y)  =  (3/2)·log₂d
```

*LaTeX:*

```latex
P(U)\le \log_2(d-1)+\tfrac32\log_2 3,\qquad w(Y)=\tfrac32\log_2 d
```

The gap grows without limit as d increases, although this particular bound only separates the two from about d = 25. (This example is from Section 1.1 of the ATG manuscript. For d ≥ 3, U is the small Coppersmith–Winograd tensor.)

**Spectral functionals**

A **spectral functional** is the logarithm of a spectral point, scaled to the geometry: H = Δ(S) · log₂ φ, where S is the whole set of points. It adds under tensor products, cannot increase under restriction, and on a shared index gives H(D_I(d)) = Δ(I) · log₂ d. So it agrees with the price w on every product of shared indices.

**P** denotes the pointwise largest value over all compatible systems of such functionals on the plane. It is a supremum, not one particular functional.

The existence of these functionals in the ordinary setting is credited to an earlier OpenAI manuscript, *Euclidean geometry in the asymptotic spectrum of tensors* (24 November 2026). ATG's own task is to show that the geometry survives when the two number-theoretic errors are allowed.

**Why averaging cuts is not enough**

There is a tempting shortcut. Cut the points by a random line, take the logarithm of the flattening rank, and average over all cuts. For products of shared indices this gives exactly w(Y), as shown above.

It fails for sums. Put points at 0, 1 and 2 on a line. Let one index of size d join the first two and another join the last two. Each alone has integrated log-rank log₂d. Their direct sum has 2 log₂(d + 1), which for d > 1 exceeds the allowed log₂d + 2 (the larger of the two, plus Δ(S) · log₂2).

```
   points:      0         1         2
                o---------o---------o
   index 1:     +--- d ---+                (joins 0 and 1)
   index 2:               +--- d ---+      (joins 1 and 2)

   cut        separates       rank of the direct sum    measure
   0 | 1      index 1 only    d + 1                     1
   1 | 2      index 2 only    d + 1                     1

   integrated log-rank = 2 log2(d + 1)
   a spectral point would allow at most log2(d) + 2
   violation: (d + 1)^2 > 4d  <=>  (d - 1)^2 > 0, true for every d > 1
```

Which summand is larger changes from cut to cut, so integrating the maximum does not give the maximum of the integrals. This is why ATG has to construct true spectral points.

## 4. The main theorems

**Notation**

- **S** — the finite set of points in the plane
- **Δ(S)** — half the perimeter of the convex hull of S
- **diam(S)** — the largest distance between two points of S
- **D_Y** — the total number of entries of Y, zeros included
- **P** — the supremum of the geometric spectral functionals
- **b, q** — fraction bits of Z, divisibility exponent of G
- **log** — base 2

**Theorem 1.1**

Let Y be a product of shared indices and Y = Z + G + L, with Z in 2⁻ᵇℤ and G in 2^q ℤ entrywise, b ≥ 0 and q ≥ 1. Define

```
α = log₂( 1 + 3·‖L‖F / ‖Y‖F ),          β = b / (b + q)
```

*LaTeX:*

```latex
\alpha=\log_2\!\left(1+3\|L\|_F/\|Y\|_F\right),\qquad \beta=\frac{b}{b+q}
```

(‖·‖F is the Frobenius norm.) If α + β < 1, then

```
(1 − α − β) · ( P(Y) − P(Z) )  ≤  (α + β) · diam(S) · log₂ D_Y  +  Δ(S) · log₂ 3
```

*LaTeX:*

```latex
(1-\alpha-\beta)\,\big(P(Y)-P(Z)\big)\le(\alpha+\beta)\,\mathrm{diam}(S)\log_2 D_Y+\Delta(S)\log_2 3
```

Read it as follows. The left side is how much cheaper Z can be than Y. The right side shrinks, relative to the size of the problem, when the low error (α) and the precision ratio (β) are small.

**Corollary 1.2**

Take n copies and suppose Y⊗ⁿ = Zₙ + Gₙ + Lₙ. Assume both of the following:

- bₙ / qₙ → 0;
- ‖Lₙ‖F / ‖Y‖Fⁿ → 0.

Then

```
liminf   P(Zₙ) / n   ≥   w(Y)
n→∞
```

*LaTeX:*

```latex
\liminf_{n\to\infty}\frac{P(Z_n)}{n}\ge w(Y)
```

If in addition Zₙ is a sum of 2^(o(n)) restrictions of products of wires, then at least one of those products has weighted wire length at least n·w(Y) − o(n). Here o(n) means a quantity that becomes negligible compared with n, and liminf is the eventual lower limit.

The proof applies Theorem 1.1 to Y⊗ⁿ, uses the entry count of Y⊗ⁿ, which is (D_Y)ⁿ, and P(Y⊗ⁿ) = n·w(Y), and divides by n.

**Worked example**

Take one bit shared on an equilateral triangle with side 1. Then w(Y) = 1.5, diam(S) = 1, Δ(S) = 1.5 and D_Y = 8. Set L = 0 and hold β fixed. Theorem 1.1 gives, for large n,

```
P(Zₙ) / n   ≳   1.5 − 3β / (1 − β)
```

*LaTeX:*

```latex
\frac{P(Z_n)}{n}\gtrsim 1.5-\frac{3\beta}{1-\beta}
```

Guaranteed cost per copy:

- β = 0 → 1.5
- β = 0.04 → about 1.375
- β = 0.1 → about 1.167
- β = 1/3 or more → no information

In words, sharing n bits among the three corners needs about 3n/2 bits of wire capacity in some summand, provided the precision ratio vanishes. When β stays away from zero the guarantee weakens quickly. The one-cut theorem still gives a factor 1 − β at β = 1/3, so the two results have different strengths.

**What the theorem does not say**

The bound is **asymptotic**. It fixes the growth of the cost per copy at large sizes and does not rule out cheaper methods for small n. Since only 2^(o(n)) terms are allowed, one also cannot collect many small savings into a saving proportional to n.

**The general form (Section 8 of the manuscript)**

The paper extends the planar statement to points in any dimension k and to a general field F. With θ = 1 − α − β,

```
θ · ( w − Pₖ(Z) )  ≤  α·K_L + β·K_G + Δ(S)·h(θ, α, β)

where   K_A = max{ 0,  Pₖ(A) − w }
```

*LaTeX:*

```latex
\theta\,\big(w-P_k(Z)\big)\le\alpha K_L+\beta K_G+\Delta(S)\,h(\theta,\alpha,\beta),\qquad K_A=\max\{0,\;P_k(A)-w\}
```

Here h is an auxiliary function defined in that section, and Δ becomes a normalized mean width in higher dimensions. For k = 2 and F = ℂ the paper states that this gives Theorem 1.1. That reduction helps in reading the structure, but it is not independent evidence, because both belong to the same proof.

**How the proof is built**

1. **One cut** (Section 2 of the manuscript): the determinant argument above.
2. **Spectral geometry** (Section 3): distances between points, curvature, and the price of copying an index.
3. **Comparison with two errors** (Sections 5–8): a new ordering of tensors that respects both errors, and the lower bound obtained from it.
4. **Flats in every dimension** (Part III): an induction on dimension. If the next dimension were missing, computations could be compressed enough to break the bound already proved in the current one.
5. **Field traces** (Part IV): transfer to number fields, and an application to matrix products.

The argument is therefore a bridge of several long steps, not a single lemma. An error in an early step would affect the later ones.

## 5. From two errors to number theory

The register picture explains the two errors. Number theory produces the same pair through the **field trace**, the sum of a number over all the ways of embedding its number field into the complex numbers.

**5.1 A small example**

The number 3 + 2√2 has two embeddings, with values about 5.828 and 0.172. The cube of the first plus the cube of the second is the integer 198. So the cube of 3 + 2√2 lies only about 0.005 below 198: a value that is large in one embedding is matched by a small error in another.

**5.2 The classical principle**

A nonzero integer divisible by 2^q has absolute value at least 2^q. A typical argument in Diophantine approximation builds such an integer with a trace, then shows that the conjugate terms are too small to reach 2^q. The contradiction rules out the assumed approximation.

**5.3 The tensor version**

1. An algebraic tensor T over a number field K is very close to the target Y in one embedding.
2. A multiplier ξ is chosen so that the entrywise trace of ξT is divisible by 2^q, keeps the contribution of that embedding, and suppresses most of the others. Call the trace G.
3. Write G = Y + A + R. Here A collects approximations to a few selected other embeddings, where the multiplier may be large, and R collects all remaining errors.
4. Rearranged, Y = (−A) + G − R. Replacing −A by a tensor Z with power-of-two denominators, and moving the difference into the small error, gives Y = Z + G + L.

This is exactly the situation of Theorem 1.1. The selected embeddings are allowed to have large entries as long as their geometric cost P is small.

**5.4 The transfer theorems**

The manuscript turns this into a no-go statement. Suppose that at each selected embedding, T is within 2^(−Q) of a polynomial family whose cost stays at most w(Y) − g, with a gap g > 0 (a **polynomial certificate**). Then, under conditions on size, accuracy and growth, a sequence of such approximations with ρQ ≥ H/g⁴ cannot exist. H measures the logarithmic size of T, denominators included, and ρ is the share of the number field's degree carried by the selected embeddings. A second transfer theorem treats a place above a fixed prime.

An analogy for why all places must be handled together: the matrix diag(1, pᵐ) has rank 2 over the rationals but rank 1 modulo p. Its determinant has logarithmic size m·log p at the ordinary place and −m·log p at the place p. The determinant records how deep the drop in rank goes. The companion manuscript *Adelic comparison for tensors and Hodge filtrations* develops this kind of bookkeeping.

**From ATG to the named conjectures.** The abc, ERH and Schanuel claims are made in separate manuscripts. This article explains the tool. Sections 5.5, 5.6 and 5.7 outline how the ERH, abc and Schanuel manuscripts use it, each at the level of the manuscript's own introduction and outline, as each section states. The step from the framework above to a named conjecture is the least explained part of the story, and readers should not assume it follows from what is shown here.

## 5.5 How the ERH manuscript uses the framework

*This section follows the ERH manuscript's own introduction and its outline section, including the upper-bound and lower-bound subsections, read in the original LaTeX source. The correctness of the proofs was not checked.*

**The model.** The ERH manuscript says its argument imitates Stepanov's method, in Bombieri's simplified form, for counting points on curves over finite fields. There one builds a nonzero function that vanishes to a high order r at every point being counted, and whose poles have total degree at most D. Comparing the two gives N ≤ D/r.

The integer version replaces points by primes p ≤ M, the function by a nonzero integer n divisible by pʳ for every such prime, and the degree by log|n|. The product formula plays the role of the equality between zeros and poles, giving r · Σ log p ≤ log|n|.

The dictionary, side by side:

- **What is counted:** rational points (curve over a finite field) ↔ primes p ≤ M, weighted by log p (integers)
- **Auxiliary object:** a nonzero function f ↔ a nonzero integer n
- **Vanishing:** f vanishes to order ≥ r ↔ pʳ divides n
- **Size bound:** degree of the poles ↔ log|n|

**A first attempt and why it falls short.** A Vandermonde determinant of integers gives one nonzero integer that is divisible by every prime p ≤ M, because the columns for t and tᵖ agree modulo p. Changing basis at each prime raises the powers of p, and this recovers a classical Mertens-type bound, but nothing sharper.

**If the hypothesis fails.** A zero of ζ with real part strictly between 1/2 and 1 yields, through the explicit formula, a set E of intervals of fixed logarithmic length on which the weighted sum of (log p)/p slightly exceeds its expected value. The manuscript needs each prime counted with multiplicity m, while the height bound grows only by A extra digits in a base-q expansion, so that the excess times m beats the bound.

**Where the tensors enter.** In Stepanov's argument, "the function is not identically zero" is what keeps the count from being trivial. The manuscript replaces it with an *increase in rank* when one passes from an integer modulo qᵐ to the integer itself: with A extra digits, the exact values gain A·log q in the logarithm of the rank. The outline's table puts it plainly: an excess per output of at least c₀A − o(A) plays the role of nonvanishing on the curve. Getting multiplicity m at the primes p without losing that increase is the hard part, and this is where arithmetic tensor geometry is used: each tensor index sits at a point of the plane, and the positions decide which terms can be kept.

The manuscript also uses a product-formula inequality of the same kind as the one in Section 2. For a nonzero integer tensor U it bounds the sum over all primes of the gap between a characteristic-zero functional H(U) and its local counterpart at p by log of the Euclidean norm of U. For a single integer n this reduces to the classical statement that the sum of v_p(n) · log p is at most log|n|.

**The upper bound.** At each prime p, the congruence zᵖ ≡ z (mod p) lets a correction series lower the score of a power of z by d_p·log p, where d_p = (p − 1)/p². The manuscript calls one such certificate a *tag*. A tensor is nearly optimal for a *pressure*, a supremum of the functional H plus a score that is linear in the degrees, and the outline uses this one tensor at every prime. With m tags at each prime in the chosen set, the total saving per power is about m times the prime sum S, while the size bound on an output is about m·log q. If RH fails, the prime excess exceeds the size bound by a margin that grows with m. The binomial coefficients in the translation matrices can only absorb this margin if an exponentially small fraction of the degree goes to the output, which the outline presents, for a single power, as a model of the argument. The manuscript's conclusion from the general version is e(T) ≤ o(1) for every admissible family.

**The lower bound.** Write an output as y = Y₀ + qᵐ·Y₁, with the extra digits Y₁ independent of Y₀. A digit b satisfies bᵐ ≡ b (mod q), so replacing qᵐ·b by qᵐ·bᵐ keeps the digit, but this alone does not supply m tags: at a prime p ≠ q the product rule requires a tag count for *every* way of splitting the momentum between two factors. A toy version in the outline shows the difficulty. For F(X) = 1 + pX + X², the coefficient of X² in F(X)² is 1 + p² + 1, and only the middle term is divisible by p². Replacing X by XY in the first copy separates the terms by slope, so that slope 1/2 forces the p² term. In the tensor construction, the points holding the factors are arranged so that, in every splitting, each factor must supply nearly its share of the momentum. For the high digits the manuscript uses a binary expansion and a factorization that forces many factors to contribute.

**The shape of the contradiction.**

```
  RH fails ──▶ persistent excess of primes on a set E
                       │
       ┌───────────────┴────────────────┐
       ▼                                ▼
  arithmetic bound                 geometric construction
  e(T) <= o(1)                     one admissible family with
  for every admissible family      e(T) >= c0*A - o(A)
       └───────────────┬────────────────┘
                       ▼
       same functionals H and J, A -> infinity  =>  contradiction
```

Here e(T) is the excess per output of the tensor, measured with a geometric functional H in characteristic zero and a second one, J, over the field with q elements. The manuscript presents this as a sketch for the rational numbers; the proof for all number fields starts later in the paper.

**A limit the manuscript states.** For Artin L-functions the introduction says the argument locates zeros and poles on the critical line only through the hypothesis for the Dedekind zeta function of a suitable Galois extension, and that it does not exclude poles on the critical line.

**A caution on reading it against Section 5.** Section 5 described the transfer from number fields to the decomposition Y = Z + G + L. In the outline section, the quantities are the functionals H (characteristic zero) and J (over the field with q elements), the excess e(T) = (J(T⁺) − H(T) − B_low)/n, tag counts at the primes and pressures; it does not state a decomposition of the form Y = Z + G + L. The outline obtains its product-formula inequality and its choice of geometric functional from the adelic comparison theorem (Theorem A.1 of the manuscript *Adelic comparison for tensors and Hodge filtrations*), and cites ATG separately. The two are likely two faces of the same machinery, but how the outline's functionals correspond to the decomposition in Section 5 is not shown in the outline and has not been checked.

**What to take from this.** The outline shows the *shape* of the use. Whether each step holds is what the Lean statement and human review have to settle, and the general tensor bounds it relies on are the part outside the Comparator statements (Section 6).

## 5.6 How the abc manuscript uses it

*This section follows the abc manuscript's abstract, introduction and outline of the direct proof, and the statement of the finite obstruction theorem in its Section 2, read in the original LaTeX source. The correctness of the proofs was not checked. The README, a reader's report and a third-party explanatory note were used as cross-checks. The note is listed on Hexagon as primarily AI-generated: it was prepared with Anthropic's Claude (Opus 5.5) and reviewed with OpenAI's Codex, and the human author checked only some parts. Treat what follows as a reading guide, not as the manuscript's own words.*

**What is claimed.** The README says the explicit bound (Section 6) comes from an effective truncated height inequality in a companion manuscript on Vojta's conjecture, specialized to the projective line marked at 0, 1 and ∞. A separate argument proves the classical conjecture by bounding the number of dyadic ranges of logarithmic height that can contain exceptional triples.

**The shape of the argument.** Assume that for some ε no constant works. Then there are triples whose height H = log c grows as fast as one likes while R = log rad(abc) stays below (1 − η)H. The introduction's outline has several stages (it also covers transporting the identities and a decoder, not described here); three of them are summarized below.

1. **An arithmetic saving (heuristic).** The manuscript first imagines, for one triple, a nonzero integer N whose size at the ordinary place is controlled by the smallest of the three numbers and which, at each prime dividing one of them, carries a high power of x/rad(x). Summed over all places, the logarithmic sizes would come to about (R − H)/2, which is very negative, while the product formula forces that sum to be non-negative for a nonzero integer. What the manuscript actually builds are three integer matrices per triple, called probes, with the minimum taken separately at each place. For these the estimates are consistent with the product formula, so the contradiction does not come from this step alone.
2. **Gluing the local estimates.** At a large prime p, the argument uses jets over Witt vectors to build a polynomial matrix so that three products agree to high order at the coded point of every triple. A second weight lets the cancellation hold in three directions (X, Y and X + Y) at once.
3. **Detecting a distinguished position.** Tensor indices are placed at points in the plane, and the geometric functional of ATG supplies the saving. For one index shared by several points, its price is half the perimeter of their convex hull, the same price as in Section 3. The contradiction comes at the end: the gain this functional gives at a distinguished position exceeds the upper bound it also gives, and the manuscript says this completes the direct proof.

The explanatory note on Hexagon adds two framing points. Its model is the Mason–Stothers theorem for polynomials, which bounds the larger degree of coprime f + g = h by the number of distinct roots of fgh minus 1. Multiplication enters as divisibility of one auxiliary polynomial, and addition enters only as a congruence of jets. The note also reports that the ERH and abc proofs use the same adelic comparison theorem, that 306 declarations of the ERH Lean library are reused by the abc proof, and that the arithmetic input is entirely different. The abc manuscript's introduction invokes an adelic comparison theorem, and its bibliography cites it as Theorem A.1 of the manuscript *Adelic comparison for tensors and Hodge filtrations*. The ERH manuscript cites Theorem A.1 of the same manuscript for the same kind of statement, so the shared theorem is confirmed on both sides. The figure of 306 reused Lean declarations is not in either LaTeX source and remains unverified.

**What to take from this.** ERH and abc both use the product formula and ATG functionals and differ in the auxiliary object they build. In the abc outline the product formula is a consistency constraint on the local savings, not the source of the contradiction, which comes from the finite obstruction and the ATG functional bound. This is an outline-level picture, and the same limits apply as in Section 6: the proofs have to be read in the manuscripts, and the general tensor bounds they rely on lie outside the Comparator statements.

## 5.7 Schanuel's conjecture

*This section follows the Schanuel manuscript's abstract, introduction and outline of the proof, read in the original LaTeX source. The correctness of the proofs was not checked. The repository's README was used as a cross-check.*

**What is claimed.** The main theorem says that for any complex numbers z₁, …, zₘ, the field generated over the rationals by the zⱼ and their exponentials has transcendence degree at least the rational rank of the tuple. The introduction deduces from it, with short arguments and published results, the algebraic independence of e, π, log π, e^π and π^e; the algebraic independence of rationally independent logarithms of algebraic numbers, together with the four exponentials conjecture and its strong form; results of Cheng and coauthors on iterated exponentials and logarithms; and the decidability of the real exponential field, through the reduction of Macintyre and Wilkie and the axiomatization of Berarducci and Gallinaro, which assumes the real case.

**The model.** A number z is the integral of du/u along the path u = exp(sz) from 1 to eᶻ. Moving the endpoint changes this integral to first order by dy/y, but a field derivation on the complex numbers need not obey the chain rule for the exponential. The manuscript tests the chain rule with the Kähler differential

```
              d(eᶻ)
w(z) = dz  −  ─────
                eᶻ
```

*LaTeX:*

```latex
w(z)=dz-\frac{d(e^z)}{e^z}
```

and proves a *differential independence* theorem: the complex span of the w(zⱼ) has dimension equal to the rational rank of z. Equivalently, every additive map from the complex numbers to themselves arises from a field derivation. Schanuel's inequality then follows from a dimension count in the Kähler differentials, which the introduction gives. The hard step is therefore the differential independence theorem. The introduction relates it to Ax's differential theorem, to Kirby's work on exponential derivations, and to André and Bertolin's formulation through 1-motives.

**The shape of the argument.** The outline has three stages.

1. **A shortest counterexample.** Suppose the differential rank is smaller than the rational rank. Adjoin θ = 2πi and take a shortest counterexample among rationally independent tuples θ, z₁, …, zₛ. Minimality shows that the vectors (δθ, δzᵢ − δ(e^(zᵢ))/e^(zᵢ)), as δ ranges over derivations, fill a proper subspace of ℂ^(s+1) that contains no nonzero integral vector whose first coordinate is zero.
2. **A forbidden vector from residues.** When all endpoints are algebraic, the manuscript rules out a counterexample through the Galois action on paths in 2-adic relative homology, using a "fixed line test" from the companion manuscript. Otherwise an endpoint is allowed to vary on an algebraic variety. At a divisor where an endpoint has a zero or a pole, a residue produces a nonzero integral vector in the subspace, which contradicts stage 1. To get there, the argument has to find the germ of an algebraic subgroup inside the local image of a map.
3. **Finding the subgroup by counting.** Approximate the original point by small analytic branches of algebraic varieties and let the arithmetic action on paths define a group for each branch. If the group has dimension h, its polynomials of degree at most d form a space of dimension about dʰ. If the group germ were not contained in the ambient image, the intersection would keep only O(jʰ⁻¹) independent Taylor coefficients of order below j. Truncating at L·d then gives a mean truncated order of vanishing of at least L·d − O_L(1). A later section bounds the same mean above by C·d, with C independent of d and L. Choosing L larger than C makes the two bounds incompatible, so the group germ lies in the ambient image.

**Where ATG enters.** The introduction says arithmetic tensor geometry enters the proof through estimates for periods. Those estimates are cited from the companion manuscript *Monodromy and algebraic relations among periods*: the fixed line test, the arithmetic orbit estimate that gives a rational basis of controlled height, and the bounds on the mean order of vanishing. In the part read, the Schanuel outline does not itself place tensor indices in the plane or use a geometric functional, which the abc outline does. ATG's role here is indirect, through the companion manuscript, and the companion's own use of ATG lies outside this outline.

**What to take from this.** The contradiction in this proof comes from comparing two bounds on a mean order of vanishing: a lower bound from a dimension count on a group, and an upper bound from arithmetic estimates. The proof leans heavily on the companion manuscript, whose results are among those outside the Comparator statements (Section 6). This is an outline-level picture, and the same limits apply as in Sections 5.5 and 5.6.

## 6. How far has it been verified?

**Lean** is a proof checker: it accepts a proof only if every step follows from the stated axioms. A **challenge file** records the formal statement to be proved, and the **Comparator** tool checks that the submitted solution proves that same statement. "Verified" therefore has four separate layers:

1. The Lean kernel accepts the proof of the formal statement.
2. The formal statement says the same thing as the conjecture mathematicians mean.
3. The formal work covers everything the paper claims.
4. Mathematicians have read the argument and accept it.

Passing layer 1 does not deliver layers 2–4.

**Status by result**

- **ERH (repository family 384)**
  - Lean proof: Yes
  - Recheck reported: Sutherland, 12 December: all checks pass
  - Still open: Peer review
- **abc (383)**
  - Lean proof: Yes
  - Recheck reported: Sutherland, 15 December update: all four challenges pass; the fourth challenge file was corrected after a first failure
  - Still open: Peer review; whether the corrected statement is the intended one
- **Schanuel, complex and p-adic (382)**
  - Lean proof: Yes
  - Recheck reported: Sutherland, 14 December: all nine challenges pass; one whole-build replay ran out of memory
  - Still open: Peer review; a complete whole-build replay
- **Beal (385), with an argument differing from the paper's**
  - Lean proof: Yes
  - Recheck reported: Sutherland: passes
  - Still open: The paper's own argument
- **Matrix multiplication ω = 9/4**
  - Lean proof: Yes (OpenAI), for division-free programs only
  - Recheck reported: Upper bound rederived by another method
  - Still open: Independent review of the lower bound; divisions in the paper's model
- **ATG's general tensor bounds**
  - Lean proof: Outside the Comparator statements
  - Recheck reported: None found
  - Still open: Human review
- **Mumford–Tate (382)**
  - Lean proof: Outside the Comparator statements
  - Recheck reported: None found
  - Still open: Human review

The commit identifiers and module counts below are taken from Sutherland's published verification pages and the OpenAI repository notes as cited in the Sources. They describe the state at the time of those reports and may have moved since.

**The key boundary**

The repository's scope note for family 382 says that the Comparator statements do not cover the papers' general tensor bounds, the adelic comparison of Hodge filtrations, the monodromy theorem for period relations, or the Mumford–Tate conjecture for abelian varieties.

This needs careful reading in both directions:

- The success of the applications does **not** show that ATG's Theorems 1.1, 2.1 or 8.1 are correct as written in the paper.
- A flaw in the paper's wording of those theorems would **not** by itself undo a Lean proof of abc. The kernel checks every lemma that the formal proof actually uses. What would remain in question is whether the formal statement says what it should, and whether the paper's argument matches the formal one.

"Outside the Comparator statements" is also not the same as "not formalized". The sources do not say whether the Lean build contains theorems corresponding to ATG's general bounds. That is a question a reviewer with access to the repository can answer directly.

**ERH**

The claim, released 12 December, covers the Dedekind zeta function of every number field, so the ordinary Riemann Hypothesis is a special case. Sutherland's recheck at commit 0a7d702 covered 1,081 modules and 199,784 lines. The theorems depend only on the standard axioms propext, Classical.choice and Quot.sound. His page notes that whether the statement says what the paper claims is a separate question.

**abc**

In everyday words, abc says that for coprime whole numbers with a + b = c, c can rarely be much larger than the product of the distinct primes dividing abc. The paper also states an explicit form: with N = 1 + ⌈1/ε⌉,

```
c  ≤  max{ tow₆(10¹⁵ · N),  rad(abc)^(1+ε) }
```

*LaTeX:*

```latex
c\le\max\{\mathrm{tow}_6(10^{15}N),\ \mathrm{rad}(abc)^{1+\varepsilon}\}
```

where tow₆ is a tower of six exponentials in base 2 and rad is that product of distinct primes. The constant is explicit but far too large for computation.

Sutherland's 15 December update (commit d8a83e95f278) reports 1,189 modules and 248,201 lines, with all four challenges passing: classical abc, effective abc, sharp higher abc and the four-term exceptional locus. On 12 December the fourth had failed because an auxiliary term differed between challenge and solution. A reader's report on Sutherland's page describes it as an automatically generated type-class instance with differing proof terms, and the statements themselves as identical. According to the update, the challenge file was fixed and the checks rerun; the proof itself did not change. Because the correction was made on the statement side, this is exactly the layer-2 question: readers should look at why the challenge was judged to be the one in error. The three classical abc statements were compared as text with Google DeepMind's formal-conjectures repository, not compiled against it.

**Schanuel and related results**

Family 382 states that Lean proves Schanuel's conjecture over the complex numbers and a p-adic version for every prime. A consequence is that e and π are algebraically independent, so e + π and eπ are transcendental. The family also covers the algebraic independence of π, ζ(3), ζ(5), …, and an irrationality exponent of 2 for irrational real numbers in the field generated by periods of curves.

**Matrix multiplication**

OpenAI claimed ω ≤ 9/4 on 2 October and equality, ω = 9/4, on 24 November. Both precede ATG, and the ω argument does not rest on it. Doğan, Lysikov, Sakabe and Walter rederived the upper bound over all fields by another method. OpenAI's own Lean formalization states the equality for division-free programs, using formal polynomial identities. The paper's theorem also allows divisions, so the formal statement is narrower. No independent expert review of the lower-bound proof was found.

## 7. Reactions

- **Jared Duker Lichtman** (Stanford), speaking of the Euclidean tensor geometry paper, said on 1 December that this may be the first case of AI theory-building outside mathematics' "convex hull". In a later reply on X he agreed that the paper should have cited Bryant and Tupper's work, and that this diminishes its claim to novelty. The abc manuscript, dated 11 December, does cite Bryant and Tupper for the half-perimeter price.
- **John Baez** (UC Riverside) wrote on 13 December that good explanations are hard to get and that he was not even sure the idea makes sense. He found it odd that one tool serves so many hard conjectures: either it is very powerful, or the AI agents are overusing it.
- **Andrew Sutherland** (MIT) called OpenAI's quick withdrawal of three flawed preprints in October "the responsible thing to do", while noting that many mathematicians were unhappy with how OpenAI had behaved.
- **Alex Townsend** (Cornell) said he expects more errors to be found.

**A precedent.** On 6 October OpenAI released 722 manuscripts, and on 7 October it withdrew three of them after a sign error broke an argument. This is not evidence against ATG. It does show that unformalized AI-written arguments can contain errors that only reading finds.

**How the authors describe the work.** The abc manuscript says that the theory of arithmetic tensor geometry was developed with AI, and the repository README presents the manuscripts as raw research data rather than polished papers.

**A related line.** Levent Alpöge of Anthropic has separately announced proofs obtained with Claude, including the Riemann Hypothesis and, on 7 December, abc among other statements. The Riemann Hypothesis proof came with a full Lean formalization on 20 November; the public files of 7 December stated the theorems with proofs omitted. Lean proofs for 15 projects were then received on 12 December. Sutherland's page, last updated 14 December, reports that all 41 published statements pass every check that had finished, and the page for the abc-over-number-fields project, updated 16 December, reports passes as well. These are checks of formal statements, with the same limits as in Section 6, and no human review of those proofs is reported. OpenAI's manuscripts describe their work as independent of those announcements, and each claim should be checked on its own.

## 8. Open questions

- **Review of the general theorems.** No independent mathematical review of Theorems 1.1, 2.1 and 8.1 has been found.
- **Independent formalization.** A third-party project (smithian/atg) has attempted Theorem 8.1; it was reported to still contain placeholders for unproven steps ("sorry"). Its current state is not known.
- **Statement fidelity.** For each headline result, readers still need to confirm that the Lean statement matches the claim in prose. Common places where formal statements drift from the intended one include how the zeta function is defined outside its region of convergence, Lean's conventions for division by zero and natural-number subtraction, and the order of quantifiers over ε.
- **Correspondence with ATG.** Whether the Lean build contains theorems matching ATG's general bounds, and how the abc and Schanuel proofs depend on them, is not stated in the sources used here. Sections 5.5 to 5.7 give only outlines, based on the manuscripts' introductions.
- **Details of the ERH statement.** The family 384 scope note says the formal statements allow any finite set of Euler factors to be omitted. This is a detail a reviewer should read alongside the paper's wording.
- **AI-written sources.** ATG's bibliography has 45 entries, seven of them OpenAI manuscripts. One entry is by Claude (Anthropic): *A 2^(o(n)) time algorithm for 3-SAT* (Hexagon 2610.00577v1). It exists, and is one of two October 2026 claims, the other from OpenAI, that the Exponential Time Hypothesis is false. ATG cites it for a construction in its Appendix B that informs a curvature estimate, not for the 3-SAT result, so the standing of that result and the standing of ATG are separate questions.
- **A second cited source.** Another entry, K. Khoruzhii, *Crossing decomposition for subquadratic noncommutative circuits* (Lemmata, listed at lemmata.iol.berlin/crossing-decomposition), is cited alongside it. Its content has not been checked.

## 9. How to read this theory

The accurate sentence today is: **proofs are claimed, formal checks have passed for the headline number-theory statements, and academic review is ongoing.**

- Say "the ERH claim uses this framework", not "ATG solved the Riemann Hypothesis".
- Read Theorem 1.1 as a statement about large sizes.
- Keep "the applications passed Lean" apart from "the general theory has been reviewed".

**A checklist for readers.**

- Does the challenge file define its terms the way the standard statement does?
- Is there a Lean theorem in the build that corresponds to ATG's Theorem 1.1?
- Why was the fourth abc challenge file corrected, and on what grounds?
- Does the whole Schanuel build run to completion?
- Has any independent formalization or expert review appeared?
- Is the claim being repeated as "a separate manuscript using ATG's framework", not "ATG solved it"?

**A personal impression.** The one-cut proof measures a single determinant in two ways, 2-adically and by ordinary size. The idea is simple enough that it is surprising if it was not known. My guess is that people working on low-rank approximation rarely considered arithmetic error. On reading, the paper also feels closer to graph theory or information theory than to geometry, in part because the price of a shared index is an average over cuts of a log-rank.

## Appendix: two technical tools in the manuscript

**Code tensors.** For tensors built from abelian group codes, such as linear codes, the manuscript shows that the geometric value equals the average over random cuts of the logarithm of the flattening rank. As Section 3 showed, this formula does not hold as a sum rule for general tensors.

**Scored exterior powers.** To treat tensors built from the minors of certain matrices, the manuscript computes a quantity of the form "expected best score over all bases", where the scores are randomly perturbed. The perturbation follows a rotation-invariant law whose one-dimensional projections are logistic. General readers can treat it as a technical component.

## Glossary

- **Tensor rank** — Fewest simple tensors whose sum is the tensor
- **Border rank** — Fewest needed when arbitrarily close approximation is allowed
- **Flattening rank** — Matrix rank after splitting the directions into two groups
- **Cut** — A split of the points into two groups
- **Restriction** — Obtaining one tensor from another by linear maps in each direction
- **Spectral point** — A monotone function that adds on direct sums and multiplies on tensor products
- **Asymptotic rank** — Rank cost per copy for many copies
- **Shared index, wire** — Diagonal tensor on a set of points; a wire joins two
- **Geometric cost w** — Sum of half-perimeter times number of bits
- **Cauchy–Crofton formula** — The measure of lines meeting a convex region is proportional to its perimeter
- **Frobenius norm** — Square root of the sum of squared entries
- **p-adic size** — Size measured by divisibility by the prime p
- **Place** — One way of measuring size: ordinary or p-adic
- **Field trace** — Sum of a number's values over all embeddings
- **Lean kernel** — The core program that checks a formal proof
- **Comparator** — Tool that checks a solution proves the challenge statement
- **Family** — The repository's grouping of related manuscripts

## Chronology (2026)

- **2 October** — OpenAI posts the claim ω ≤ 9/4
- **6–7 October** — 722 manuscripts released; three withdrawn the next day
- **9 November** — Independent rederivation of the upper bound (Doğan et al.)
- **24 November** — Euclidean tensor geometry and the claim ω = 9/4
- **9–11 December** — ATG manuscript: cover date 9 December, repository edition 11 December
- **12 December** — Twelve manuscripts added, including abc and ERH claims; the fourth abc challenge fails its first check
- **14 December** — Beal's conjecture manuscript (a separate family)
- **15 December** — Sutherland's abc check updated; all four challenges pass

## Sources

**Primary documents**

- [Arithmetic tensor geometry, LaTeX source](https://raw.githubusercontent.com/openai/math/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) (OpenAI)
- [Arithmetic tensor geometry, PDF at commit 0a7d702](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf)
- [The extended Riemann hypothesis for Dedekind zeta functions, PDF](https://github.com/openai/math/blob/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) (OpenAI)
- [The extended Riemann hypothesis for Dedekind zeta functions, LaTeX source](https://raw.githubusercontent.com/openai/math/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex) (OpenAI; introduction and outline section read for Section 5.5)
- [Lean scope note, family 382](https://raw.githubusercontent.com/openai/math/main/lean/docs/382.md)
- [Lean scope note, family 384](https://raw.githubusercontent.com/openai/math/main/lean/docs/384.md)
- [A 2^(o(n)) time algorithm for 3-SAT](https://hexagonmath.org/2610.00577v1) (Hexagon)
- [The abc conjecture, PDF](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf) (OpenAI)
- [The abc conjecture, LaTeX source](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/build/main.tex) (OpenAI; abstract, introduction, outline and Section 2 read for Section 5.6)
- [Adelic comparison for tensors and Hodge filtrations, PDF](https://github.com/openai/math/blob/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) (OpenAI; the theorem cited by both the ERH and abc manuscripts)
- [The abc conjecture, README](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/README.md) (OpenAI)
- [Schanuel's conjecture, PDF](https://github.com/openai/math/blob/main/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) (OpenAI)
- [Schanuel's conjecture, LaTeX source](https://raw.githubusercontent.com/openai/math/main/preprints/Schanuels-conjecture-December-11-2026/build/main.tex) (OpenAI; abstract, introduction and outline read for Section 5.7)
- [Schanuel's conjecture, README](https://github.com/openai/math/blob/main/preprints/Schanuels-conjecture-December-11-2026/README.md) (OpenAI)

**Verification pages**

- [abc verification status](https://math.mit.edu/~drew/abc/) (A. Sutherland)
- [Verification of the Alpöge–Anonymous–Claude Lean proofs](https://math.mit.edu/~drew/alpoge-anon-claude/) (A. Sutherland)
- [Schanuel verification status](https://math.mit.edu/~drew/schanuel/) (A. Sutherland)
- [Doğan, Lysikov, Sakabe and Walter, arXiv:2611.09716](https://arxiv.org/abs/2611.09716)
- [Check of the matrix multiplication Lean statement](https://lilting.ch/en/articles/matrix-multiplication-exponent-nine-fourths-openai)
- [Lean check of the Beal claim](https://ultrathink.ai/news/openai-beal-claim-passes-sutherland-lean-checks)

**Commentary and press**

- [John Baez, New Number Theory Results](https://johncarlosbaez.wordpress.com/2026/12/13/new-number-theory-results/)
- [FourWeekMBA on the tensor geometry paper](https://fourweekmba.com/ai-openais-86-page-tensor-paper-may-be-the-first-ai-theory/)
- [Retraction Watch on the withdrawn preprints](https://retractionwatch.com/2026/10/08/openai-withdraws-preprints-722-manuscripts-unsolved-math-problems/)
- [The New Stack on the matrix multiplication claim](https://thenewstack.io/openai-matrix-multiplication-exponent/)
- [Implicator on the Lean checks](https://www.implicator.ai/openai-releases-twelve-manuscripts-claiming-solutions-long/)
- [OfficeChai on the ERH and abc manuscripts](https://officechai.com/ai/openai-releases-its-own-proofs-of-the-riemann-hypothesis-and-abc-conjecture-days-after-claude-assisted-claims/)
- [Unite.AI on the twelve manuscripts](https://www.unite.ai/openai-adds-12-manuscripts-claiming-riemann-and-abc-proofs/)
- [Alpöge's 7 December claim](https://www.nacionale.com/en/articles/has-abc-conjecture-been-proved-levent-alpoge-claude-claim-lean-statements)
- [Lichtman on Bryant and Tupper](https://x.com/jdlichtman/status/2128003442237214851)

**Third-party explanatory material**

- [Third-party explanatory paper, arXiv:2612.21913](https://arxiv.org/html/2612.21913) (P. Feng; its acknowledgments say AI tools were used in the analysis and drafting; used to cross-check Sections 2 to 4)
- [Reading OpenAI's Proof of the abc Conjecture, Hexagon 2612.01760](https://hexagonmath.org/2612.01760v1) (primarily AI-generated; used for Section 5.6)
- [The abc conjecture and OpenAI's 82-page preprint, a reader's report](https://redreamality.com/blog/abc-conjecture-openai-preprint-lean-check/) (used for Section 5.6)
