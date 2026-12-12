# AE.4 A History of the Natural Logarithm: The Area under 1/x

 

---
 

 
## 1. The Area under 1/x Is the Natural Logarithm

- The area under the graph y = 1/x, measured from 1 to x, is the **natural logarithm ln x**.
- This area turns **multiplication into addition**.
- This is because if you stretch the graph horizontally and compress it vertically by the same factor, the area stays the same.

### What kind of graph is it?

y = 1/x is the curve whose height is the reciprocal of x. The height is 1 when x is 1, 1/2 when x is 2, and 1/4 when x is 4. It gets lower as you move to the right, but never touches the floor.

### Which area do we measure?

Draw vertical lines at x = 1 and x = a, and shade the region between them bounded by the curve and the floor. We call this area A(a). A(1) has no width, so it is 0.

### Let us compare two pieces

Look at the piece from 1 to 2 and the piece from 2 to 4. The second is twice as wide, but lower.

- The height at x = 1 is 1; at x = 2 it is 1/2.
- The height at x = 1.5 is 2/3; at x = 3 it is 1/3.

Checking two places is not enough, so let us check in one line. At any point x of the first piece and the corresponding point 2x of the second, the heights are 1/x and 1/(2x). At every x the latter is **exactly half**.

### Think of a sheet of rubber

Imagine the first piece is a sheet of rubber. Stretch it horizontally by a factor of 2 and the area doubles; press it vertically to half and the area halves again. The area is unchanged.

But what happens to the shape? Take a point (x, 1/x) on the first piece and multiply horizontally by 2 and vertically by 1/2: you get (2x, 1/(2x)). This point is also on the same curve y = 1/x. Since the curve is carried onto the curve, the first piece **fits exactly** onto the second. So the two areas are equal.

### Where does 0.693 come from?

Let us estimate the area of one piece directly. Divide the interval [1, 2] into bars of equal width, and add up the areas of the bars that **fit under** the curve (inner) and the bars that **cover** the curve (outer). The true area lies between the two sums.

- **1 bar** — inner sum (smaller): 0.5000 / outer sum (larger): 1.0000 / range containing the true area: 0.50 to 1.00
- **2 bars** — inner sum (smaller): 0.5833 / outer sum (larger): 0.8333 / range containing the true area: 0.58 to 0.83
- **4 bars** — inner sum (smaller): 0.6345 / outer sum (larger): 0.7595 / range containing the true area: 0.63 to 0.76

The more bars, the narrower the range, and the value contained in all these ranges is **0.6931…**. Even with 4 bars it is already trapped between 0.63 and 0.76.

The calculation is as follows. With 2 bars the width is 0.5 and the inner heights are 1/1.5 and 1/2, giving (0.6667 + 0.5) × 0.5 = 0.5833; the outer heights are 1 and 1/1.5, giving (1 + 0.6667) × 0.5 = 0.8333. With 4 bars the inner sum is 1/5 + 1/6 + 1/7 + 1/8 = 0.6345 and the outer sum is 1/4 + 1/5 + 1/6 + 1/7 = 0.7595.

**Try it.** With 8 bars, what are the inner and outer sums? (Answer: inner 0.6629, outer 0.7254. Why outer − inner equals 1/(2·8) = 0.0625 is explained in Chapter 7.)

### So what happens?

The same holds from 4 to 8 and from 8 to 16. The area of each piece is about 0.693.

- A(2) is one piece, so about 0.693.
- A(4) is two pieces, so about 1.386.
- A(8) is three pieces, so about 2.079.

Each time you **multiply** by 2, 0.693 is **added** to the area.

### It need not be 2

Cut the area from 1 to 6 at 2. The front part is A(2). The back part (from 2 to 6) is the piece from 1 to 3 stretched horizontally by 2 and halved vertically, so it equals A(3).

Therefore A(6) = A(2) + A(3), and numerically 0.693 + 1.099 = 1.792, which agrees. In general:

$$A(ab)=A(a)+A(b)\qquad(a,b>0)$$

A(ab) = A(a) + A(b)   (a, b > 0)

### What about numbers less than 1?

For x < 1 we agree that A(x) is "the area from x to 1 with a minus sign". For example, A(1/2) is the area 0.693 from 1/2 to 1 with a minus sign, that is, −0.693. With this convention, A(ab) = A(a) + A(b) still holds even when a or b is less than 1 (verified in Chapter 5).

### Why does it matter?

Before calculators, multiplication was hard and addition was easy. The logarithm, which turns multiplication into addition, was a powerful tool, and that property is contained in the area under 1/x. How, then, did people discover this? Let us now follow the history.

### What this text claims

The natural logarithm was not first born as a "number" from the area under 1/x. The first logarithm values were produced independently of area (Chapter 4). Through this area, however, the logarithm had its **properties explained** (Chapter 5), was **computed** (Chapter 7), and **received its name** (Chapter 8). The grounds for this assessment are collected in Chapter 10.

---

## 2. Where Multiplication Becomes Addition 

Let us first see where logarithms survive around us. The examples below all tell the same story: "**when something with a multiplicative structure is measured on an additive scale, it becomes easier to handle**." This chapter presents **applications** of logarithms; it does not claim a historical connection with the area under 1/x.

### 2-1. Logarithms around us

**The musical octave.** Each time you go up one octave the frequency is multiplied by **2**, and two octaves give 2 × 2 = 4 times. Our ears perceive equal intervals by the **ratio** of frequencies, not their **difference**. On a piano the frequency ratio between neighboring keys (a semitone) is constant at 2^(1/12) ≈ 1.05946, and multiplying it twelve times gives exactly 2, one octave. The frequency ratio of a perfect fifth (7 keys up) is 2^(7/12) ≈ 1.4983, close to the familiar "3:2" = 1.5. Intervals (numbers of octaves) **add**, while frequencies **multiply**. Number of octaves = log₂(frequency ratio).

**Decibels.** When sound intensity doubles, the level rises by about **3.01 dB** (= 10·log₁₀ 2). Four times gives 6.02 dB and eight times 9.03 dB. Each time the intensity is **multiplied**, the decibels are **added**.

**Compound interest and e.** If 100% annual interest is split into n payments, a principal of 1 becomes (1 + 1/n)ⁿ.

- **n = 1 (once a year)** — (1 + 1/n)ⁿ: 2.0000
- **n = 2** — (1 + 1/n)ⁿ: 2.2500
- **n = 4** — (1 + 1/n)ⁿ: 2.4414
- **n = 12 (monthly)** — (1 + 1/n)ⁿ: 2.6130
- **n = 365 (daily)** — (1 + 1/n)ⁿ: 2.7146
- **n = 1,000,000** — (1 + 1/n)ⁿ: 2.7183

The finer the split, the larger the value, but it does **not grow without bound**; it approaches 2.71828…, that is, e. Chapter 9 shows that this limit is the same as "the number for which the area = 1".

**Others.** The earthquake magnitude scale (10 times the amplitude adds 1), the pH of a solution (10 times the hydrogen ion concentration subtracts 1), and so on have the same structure. These all use common logarithms, which differ from natural logarithms only by a constant factor (ln 10 ≈ 2.3026).

**Try it.** (1) Check that (2^(1/12))¹² = 2. (2) If sound intensity becomes 10 times greater, by how many dB does the level rise? (Answer: 10 dB)

### 2-2. Multiplying with a log table

The phrase "turning multiplication into addition" does not sink in until you try it yourself. Let us follow along by hand.

**Example 1. 6 × 7**

1. Find ln 6 ≈ 1.7918 and ln 7 ≈ 1.9459 in the table.
2. Add: 1.7918 + 1.9459 = 3.7377.
3. Read the table backwards to find the number whose ln is 3.7377: it is **42**. (6 × 7 = 42)

**Example 2. 23.4 × 5.67** (a multiplication that is long and error-prone by hand)

1. Find ln 23.4 ≈ 3.1527 and ln 5.67 ≈ 1.7352 in the table.
2. Add: 3.1527 + 1.7352 = 4.8879.
3. Reading the table backwards, e^4.8879 ≈ **132.68**. (Actual product: 23.4 × 5.67 = 132.678)

Instead of a long multiplication, you need only **two table look-ups + one addition + one table look-up**. The more digits, the greater the gain. Division becomes subtraction, the power xⁿ becomes multiplication by n, and a square root becomes halving.

**The table only needs to cover 1 to 10**, because any number can be moved into that range by dividing by a power of 10. For example, ln 23.4 = ln 2.34 + ln 10, so you only need ln 2.34. With common logarithms, log 23.4 = 1 + log 2.34, so the integer part comes from counting digits and only the decimal part is looked up.

**Try it.** Using only ln 2 = 0.6931 and ln 3 = 1.0986, compute 2³ × 3². (Answer: 3 × 0.6931 + 2 × 1.0986 = 4.2765, e^4.2765 = 72)

### 2-3. A sense of scale

The logarithm compresses very large numbers into small ones.

- **x = 10** — ln x: 2.30
- **x = 100** — ln x: 4.61
- **x = 1,000** — ln x: 6.91
- **x = 1,000,000** — ln x: 13.82
- **x = 1,000,000,000** — ln x: 20.72
- **x = 10⁸⁰ (a common estimate of the number of atoms in the universe)** — ln x: 184.2

Even a billion is only 20.7 in ln. And for ln x to be 100, x must be e¹⁰⁰ ≈ 2.7 × 10⁴³. The logarithm compresses a huge range with multiplicative structure into a **small additive range**, which is why it is used in scales such as octaves, decibels and earthquake magnitudes. ("Number of atoms in the universe ≈ 10⁸⁰" is an estimate commonly used in popular science books.)

---

## 3. Background of the Problem: Quadrature and "the Exception of the Power −1"

**Quadrature** is the old method of finding the areas of figures, with the same aim as today's integration. In modern notation, the area under y = xᵖ is:

$$\int_1^a x^p\,dx=\frac{a^{p+1}-1}{p+1}\qquad(p\neq-1)$$

∫₁ᵃ xᵖ dx = (aᵖ⁺¹ − 1)/(p + 1)   (p ≠ −1)

Only y = 1/x, where p = −1, falls outside this formula. The answer to this exception is the natural logarithm. [5]

In this chapter we check "why −1 of all numbers" directly with 17th-century tools, and finally also with modern differentiation.

### 3-1. The method of Cavalieri, Fermat and Wallis (the case p = 2)

The basic method of the first half of the 17th century was to **fill a figure with thin rectangles and squeeze it from above and below**. [23][24]
We compute the area under y = x² from 0 to a using n rectangles of width a/n.

The outer (upper) sum takes the height of each rectangle at its right end. (Since x² is increasing, the right end is higher.)

$$U_n=\sum_{k=1}^{n}\frac{a}{n}\left(\frac{ka}{n}\right)^2=\frac{a^3}{n^3}\sum_{k=1}^{n}k^2=\frac{a^3}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}=\frac{a^3}{6}\left(1+\frac1n\right)\left(2+\frac1n\right)$$

Uₙ = Σₖ₌₁ⁿ (a/n)(ka/n)² = (a³/n³) Σₖ₌₁ⁿ k² = (a³/n³) · n(n+1)(2n+1)/6 = (a³/6)(1 + 1/n)(2 + 1/n)

The inner (lower) sum takes the height at the left end. Summing from k = 0 to n−1:

$$L_n=\frac{a^3}{6}\left(1-\frac1n\right)\left(2-\frac1n\right)$$

Lₙ = (a³/6)(1 − 1/n)(2 − 1/n)

The difference of the two sums is Uₙ − Lₙ = a³/n, which goes to 0 as n grows. The common value the two sums approach is **a³/3**.

This method requires knowing the "formula for the sum of squares". The larger p is, the more one needs formulas for sums of powers, which was inconvenient; Fermat's method avoided this.

### 3-2. Fermat's geometric subdivision (p a positive integer, and p < −1)

Fermat (reportedly in the late 1630s, [24]) divided the interval **geometrically rather than arithmetically**. The structure of the method, rewritten in modern notation, is as follows. (Fermat is said to have extended it to fractional exponents as well, but this text does not cover that.)

**(a) 0 ≤ x ≤ a, y = xᵖ (p a positive integer)**

Take the division points a, ra, r²a, … (0 < r < 1). These points approach 0 without end.
In the k-th strip [a·r^(k+1), a·r^k], the area of the outer rectangle (height at the right end) is

$$a\,r^k(1-r)\cdot(a\,r^k)^p=a^{p+1}(1-r)\,r^{k(p+1)}$$

a·rᵏ(1 − r) · (a·rᵏ)ᵖ = aᵖ⁺¹ (1 − r) rᵏ⁽ᵖ⁺¹⁾

This is a geometric sequence with common ratio r^(p+1), so adding all terms gives

$$\sum_{k\ge0}a^{p+1}(1-r)r^{k(p+1)}=\frac{a^{p+1}(1-r)}{1-r^{p+1}}=\frac{a^{p+1}}{1+r+r^2+\cdots+r^p}$$

Σₖ≥₀ aᵖ⁺¹(1 − r) rᵏ⁽ᵖ⁺¹⁾ = aᵖ⁺¹(1 − r)/(1 − rᵖ⁺¹) = aᵖ⁺¹/(1 + r + r² + ⋯ + rᵖ)

The sum of the inner rectangles is r^p times this. As r → 1, both sums go to a^(p+1)/(p+1).

For example, with a = 1, p = 2, r = 1/2, the outer rectangles have areas 0.5, 0.0625, 0.0078, …, shrinking rapidly by a ratio of 1/8, and their sum is 4/7 ≈ 0.571. This is larger than the true area 1/3, but approaches 1/3 as r is taken closer to 1.

**(b) x ≥ a, y = x^(−q) (q ≥ 2)**

Taking the points a, ra, r²a, … (r > 1) and doing the same calculation, the outer sum is

$$\frac{a^{1-q}\,r^{q-1}}{1+r+\cdots+r^{q-2}}\;\xrightarrow{\,r\to1\,}\;\frac{a^{1-q}}{q-1}$$

a¹⁻ᵠ r^(q−1) / (1 + r + ⋯ + r^(q−2))  →  a¹⁻ᵠ/(q − 1)   (r → 1)

so the area comes out finite. That is, ∫ₐ^∞ x^(−q) dx = a^(1−q)/(q−1).

### 3-3. What happens at p = −1

Apply the same method to y = 1/x. With points a, ra, r²a, … (r > 1), in the k-th strip [a·r^k, a·r^(k+1)]:

- Outer rectangle: width a·r^k(r−1), height 1/(a·r^k) → area **r − 1**
- Inner rectangle: height 1/(a·r^(k+1)) → area **(r − 1)/r**

The area is **constant, independent of k and a**. In (a) and (b) the strip areas shrank as a geometric sequence, so the sum had a closed form; here the same number repeats. Therefore:

- Adding infinitely many, the sum grows without bound (the area is ∞).
- The geometric series formula (first term)/(1 − ratio) does not apply, so this case remained an exception in Fermat's method. [23]

- **Area of a strip**
    - p ≠ −1 (e.g. Fermat's geometric subdivision): shrinks as a geometric sequence (ratio r^(p+1))
    - p = −1: **all equal** (r − 1)
- **Sum**
    - p ≠ −1 (e.g. Fermat's geometric subdivision): closed form by the geometric series formula
    - p = −1: no closed form; proportional to the number of strips n
- **Form of the area**
    - p ≠ −1 (e.g. Fermat's geometric subdivision): power function x^(p+1)/(p+1)
    - p = −1: a new function proportional to the number of strips = logarithm
- **Scaling**
    - p ≠ −1 (e.g. Fermat's geometric subdivision): multiplied by k^(p+1)
    - p = −1: multiplied by 1 (unchanged)

### 3-4. Area = number of strips × area of one strip

Let us go just one step beyond where the method got stuck. Split the interval from 1 to x with ratio r (> 1). The points are 1, r, r², r³, …, with the last point rⁿ equal to x.

The area of each strip lies between (r − 1)/r (inner bar) and (r − 1) (outer bar), and **is the same in every strip.** The total area is then nearly

**Area ≈ (area of one strip) × (number of strips)**

The number of strips n is "how many times must 1 be multiplied by r to give x", that is, the n satisfying rⁿ = x. This is the meaning of **"the logarithm to base r"**.

So finding the area is **counting strips**. As the strips get thinner (r closer to 1), the area of one strip (r − 1) approaches 0 but the number of strips grows correspondingly, and the product settles to a definite value. That value is the **natural logarithm**.

Let us check numerically. The area is close to (r − 1) × log_r x; written as a multiple of ln x, the outer coefficient is (r − 1)/ln r and the inner coefficient is (r − 1)/(r·ln r).

- **Ratio r = 2** — outer coefficient (r − 1)/ln r: 1.4427 / inner coefficient (r − 1)/(r·ln r): 0.7213
- **Ratio r = 1.5** — outer coefficient (r − 1)/ln r: 1.2332 / inner coefficient (r − 1)/(r·ln r): 0.8221
- **Ratio r = 1.1** — outer coefficient (r − 1)/ln r: 1.0492 / inner coefficient (r − 1)/(r·ln r): 0.9538
- **Ratio r = 1.01** — outer coefficient (r − 1)/ln r: 1.0050 / inner coefficient (r − 1)/(r·ln r): 0.9950
- **Ratio r = 1.001** — outer coefficient (r − 1)/ln r: 1.0005 / inner coefficient (r − 1)/(r·ln r): 0.9995

The outer coefficient closes in on 1 from above and the inner from below. Since the area has the form (coefficient) × ln x, this means the area is squeezed to ln x as r → 1, which is what the inequality in 7-1 says.

**Limits of this explanation.** This is an explanation for intuition. It assumes that "the logarithm to base r" is already known, so it would be circular if used to **define** the logarithm. The proper order of definition is that of Chapter 5 (Saint-Vincent's theorem → A(xy) = A(x) + A(y) → properties of logarithms). Also, if x is not a power of r there is a "leftover piece", which may be ignored in an intuitive explanation.

**Why base e of all bases?** If we fix a base b and adjust the height so that "area = log_b x", the curve is y = (1/ln b)·(1/x). **The base for which the constant is 1 when the height is exactly 1/x is e.** This is the concrete meaning of "if c is taken to be 1, the base is e" in Chapter 6.

The very point where the method failed is the essence of the logarithm. **All the geometrically spaced strips having equal area** is Saint-Vincent's theorem (Chapter 5), and it is the same story as the logarithm "turning multiplication into addition".

### 3-5. The scaling argument: why −1

Let S(a, b) be the area under y = xᵖ on [a, b]. If x is stretched by a factor k (the interval becomes [ka, kb]),

$$S(ka,kb)=\int_{ka}^{kb}x^p\,dx=\int_a^b(ku)^p\,k\,du=k^{p+1}S(a,b)$$

S(ka, kb) = ∫(ka→kb) xᵖ dx = ∫(a→b) (ku)ᵖ k du = kᵖ⁺¹ S(a, b)

The exponent p + 1 is 0 only when p = −1. Only then does **the area stay unchanged when the interval is stretched.** In the rule "if x is multiplied by k, the area is multiplied by k^(p+1)", p = −1 is the only case where the exponent is 0; here the area cannot be expressed as a power function and becomes "a function depending only on the ratio", that is, a logarithm.

> **One-line summary**: if p ≠ −1 the area has the form xᵖ⁺¹ (changes with scale); if p = −1 the area is a function of b/a (independent of scale).

### 3-6. "Why only the power −1 is exceptional", seen through differentiation

Finding area is the reverse of differentiation. The derivative of a power is

(x^(p+1)/(p+1))′ = xᵖ  (p ≠ −1)

What we want is "a function whose derivative is xᵖ", but if p is −1 the denominator is 0 and this formula cannot be used.

More fundamentally, **differentiating power functions never produces x⁻¹.**

- **x²** — derivative: 2x
- **x¹** — derivative: 1 (= x⁰)
- **x⁰ (= 1)** — derivative: **0**
- **x⁻¹** — derivative: −x⁻²
- **x⁻²** — derivative: −2x⁻³

The exponents of the results should run 1, 0, −1, −2, …, but **at the step from exponent 0 to −1, the derivative becomes 0 and vanishes.** Differentiating x⁰ gives 0, not x⁻¹. So the result x⁻¹ can never be produced within the family of power functions.

A function with derivative 1/x had to be found anew **outside** the power family, and that new function is the logarithm. As Chapter 9 shows, the area function A(x) = ∫₁ˣ dt/t is precisely the function satisfying A′(x) = 1/x.

**Try it.** In F(2) − F(1) = (2^(p+1) − 1)/(p+1), bring p close to −1. For p = −0.9, −0.99, −0.999 the values are 0.7177, 0.6956, 0.6934. Compare with the list in 3-4 and note that the limit these approach is ln 2 = 0.6931….

---

## 4. Logarithms Made Independently of Area

Most of the logarithms in this chapter are **not natural logarithms.** How they differ from the natural logarithm is the subject of the chapter. These tables were made independently of area, by calculations such as proportion and square roots.

- **1614** — Napier's first log table. Not the same as the natural logarithm
- **1617** — Briggs's first publication of common logarithms
- **1618** — Appendix to the English translation. Contains a value corresponding to the logarithm of 10 (written as 2302584 or 2.302585 depending on the source; see 4-5) / Sources: [6][15][31][35]
- **1619** — Speidell, *New Logarithmes* (logarithms of trigonometric functions) / Source: [7]
- **1622** — Natural logarithms of 1 to 1000 in an appendix to the same book / Sources: [7][16]

- The 1618 appendix is anonymous and is almost certainly by Oughtred. The evidence is summarized in 4-5. [9][15]
- Cajori judges that the small table in this appendix is a table of natural logarithms except for the decimal point, and the first natural logarithms ever published. Laporte, on the other hand, holds that the table is an extension of Napier's short table and that the author had no awareness of making natural logarithms. A full-scale table of natural logarithms of numbers first appears in Speidell's book of 1622. [15][46]
- The logarithm of 10 in the appendix, 2302584, is explained not as a newly computed value but as Napier's tabulated value 23025842 shortened by one digit. That tabulated value is slightly smaller than the theoretical value because of Napier's computational error (4-5). [46][47][48][51]
- At the time, logarithms were not viewed through the concept of a "base". [9]
- It has been pointed out that Speidell's values are in integer form, so it is hard to say they are exactly the same as "base e". [7]
- The 1619 table gives logarithms of trigonometric functions; the values for 1 to 1000 are in the 1622 appendix.

### 4-1. Napier's definition: the motion of two points

Napier's (1614) logarithm was a **geometric (kinematic) definition**. The explanation below is rewritten in modern notation.

- On a segment of length R (Napier used R = 10⁷), a point P moves with a **speed proportional** to the remaining distance. (It slows as the remaining distance decreases.)
- A point Q moves along a ray at a **constant speed** (= the initial speed of P).
- When P's remaining distance is x, the distance y that Q has traveled at the same instant is defined to be the logarithm of x (Nap.log x).

Suppose P's speed equals the remaining distance (x′ = −x). Since x(0) = R, x(t) = R·e^(−t). The initial speed of P is |x′(0)| = R, and Q moves uniformly at that speed, so y(t) = R·t. (This solution is modern calculus solving x′ = −x.)

$$x(t)=R\,e^{-t},\qquad y(t)=R\,t$$

x(t) = R·e^(−t),   y(t) = R·t

Since t = ln(R/x), eliminating t gives

$$\mathrm{Nap.log}(x)=R\ln\frac{R}{x}\qquad(R=10^7)$$

Nap.log(x) = R · ln(R/x)   (R = 10⁷)

**Observation 1.** This logarithm **decreases** as x increases (Nap.log R = 0). Its sign and direction differ from the modern ln.

**Observation 2.** For a geometric sequence x, xr, xr², …, the logarithms form an arithmetic sequence. The rule Napier used is:

$$\frac ab=\frac cd\ \Longrightarrow\ \mathrm{Nap.log}\,a-\mathrm{Nap.log}\,b=\mathrm{Nap.log}\,c-\mathrm{Nap.log}\,d$$

a/b = c/d  ⟹  Nap.log a − Nap.log b = Nap.log c − Nap.log d

**Observation 3. Relation to the number in the 1618 appendix.** From the same definition,

$$\mathrm{Nap.log}(10)-\mathrm{Nap.log}(100)=R\ln10\approx 23025851$$

Nap.log(10) − Nap.log(100) = R · ln 10 ≈ 23025851

Stripping off R = 10⁷ leaves 2.3025851…, **the value corresponding to ln 10**. This value connects with the logarithm of 10 in the 1618 appendix. However, the logarithm of the ratio 10:1 that Napier actually wrote in his table is 23025842 (23025842.34 with decimals), slightly smaller than the theoretical value. [46][47] The 1618 appendix gives this shortened by one digit, as 2302584 (the value read by Cajori). [45] So it differs by 1 in the last digit from today's value (2302585.09… after multiplying by 10⁶). The MAA commentary gives the same entry as 2.302585. [6] The details are in 4-5. The appendix is also regarded as the first writing to use the **radix method**, in which a number is split into factors with known logarithms that are then added. [36]

**Why Napier's logarithm is not the "natural logarithm"**: it is not ln x but R·ln(R/x), its sign is reversed, and it carries the integer scale R = 10⁷. One can say it is close to R times the logarithm to base 1/e, but since Napier had no concept of a "base", that is a description from a modern point of view. [9]

### 4-2. Handling Napier's logarithm with numbers

Let us put a few values into Nap.log(x) = R·ln(R/x) with R = 10⁷.

- **x = 10,000,000 (= R)** — Nap.log(x): 0 / Reading: the starting point
- **x = 9,999,999** — Nap.log(x): about 1.00000005 / Reading: decreasing by 1 from R gives Nap.log of almost exactly 1
- **x = 5,000,000 (= R/2)** — Nap.log(x): 6,931,472 / Reading: R × ln 2
- **x = 1,000,000 (= R/10)** — Nap.log(x): 23,025,851 / Reading: R × ln 10

Four observations:

1. **As x increases, Nap.log decreases.** The exact opposite of the modern ln.
2. **Going down one step from R increases Nap.log by about 1.** Napier used R = 10⁷ in order to calculate **in integers without decimal points** (reportedly because sine tables of the time were 7-digit integers).
3. The formula for converting back to the modern ln is **ln x = ln R − Nap.log(x)/R** (ln R = 16.1181). Example: for x = 5,000,000, ln x = 16.1181 − 0.69315 = 15.4249, and indeed ln 5,000,000 = 15.4249.
4. The values in the list above are **theoretical values** following from the definition. The values Napier actually printed differ slightly. The logarithm of the ratio 2:1 is 6931469.22 (theoretical 6931471.81), and of 10:1 is 23025842.34 (theoretical 23025850.93); in both cases they are relatively about 3.7×10⁻⁷ smaller than theory. [46] This difference comes from Napier's computational error; its cause and verification are in ③ of 4-5, as is the path by which this value passed into the 1618 appendix.

In short, Nap.log is close to "the logarithm to base 1/e multiplied by R", but this is a **modern interpretation**.

**Try it.** (1) What is Nap.log at x = 2,500,000 (= R/4)? (Answer: R·ln 4 = 13,862,944) (2) Explain through the motion why Nap.log(x) grows as x gets smaller. (Sample answer: x is P's remaining distance, so the farther P has gone, the smaller x is. Meanwhile Q has kept moving at constant speed, so the longer P has moved, the greater the distance Q has traveled, that is, Nap.log.)

### 4-3. Briggs's repeated square roots: the prototype of the limit (aʰ−1)/h

In constructing common logarithms, Briggs used the method of taking square roots of 10 **about 54 times in succession**. [26] The core of the method is as follows. (The calculations are in modern form.)

- 10^(1/2^k) approaches 1 as k grows, and writing it as 1 + ε, ε becomes almost exactly **half** each time k increases by one.
- When ε is small enough, the **proportional relation** log₁₀(1+ε) ≈ (constant)·ε becomes accurate.

In modern terms, when h = 2^(−54), 10ʰ − 1 ≈ h·ln 10 ≈ 1.278×10⁻¹⁶ (ln 10/2⁵⁴, modern calculation).

$$\ln a=\lim_{h\to0}\frac{a^h-1}{h}$$

ln a = lim(h→0) (aʰ − 1)/h

This is the same calculation as the list of limits in 11-2 (h = 1, 0.1, 0.01, …), done by hand in the early 17th century. It later leads to **ln x = lim n(x^(1/n) − 1)** of 7-1 and to the approach of §122–123 of Euler's *Introductio*.

### 4-4. Following Briggs's repeated square roots by hand

Look at 10^(1/2^k), obtained by taking k square roots of 10, and the value of that number minus 1 divided by h = 1/2^k.

- **k = 1** — h = 1/2^k: 1/2 / 10ʰ: 3.16228 / (10ʰ − 1)/h: 4.3246 / difference from ln 10 (= 2.302585): 2.0220
- **k = 2** — h = 1/2^k: 1/4 / 10ʰ: 1.77828 / (10ʰ − 1)/h: 3.1131 / difference from ln 10 (= 2.302585): 0.8105
- **k = 3** — h = 1/2^k: 1/8 / 10ʰ: 1.33352 / (10ʰ − 1)/h: 2.6682 / difference from ln 10 (= 2.302585): 0.3656
- **k = 4** — h = 1/2^k: 1/16 / 10ʰ: 1.15478 / (10ʰ − 1)/h: 2.4765 / difference from ln 10 (= 2.302585): 0.1739
- **k = 5** — h = 1/2^k: 1/32 / 10ʰ: 1.07461 / (10ʰ − 1)/h: 2.3875 / difference from ln 10 (= 2.302585): 0.0849
- **k = 6** — h = 1/2^k: 1/64 / 10ʰ: 1.03663 / (10ʰ − 1)/h: 2.3445 / difference from ln 10 (= 2.302585): 0.0419
- **k = 7** — h = 1/2^k: 1/128 / 10ʰ: 1.01815 / (10ʰ − 1)/h: 2.3234 / difference from ln 10 (= 2.302585): 0.0208
- **k = 8** — h = 1/2^k: 1/256 / 10ʰ: 1.00904 / (10ʰ − 1)/h: 2.3130 / difference from ln 10 (= 2.302585): 0.0104

Two things can be observed.

1. 10ʰ approaches 1, and ε = 10ʰ − 1 becomes **almost half** each time k increases by one (0.0746 → 0.0366 → 0.0182 → 0.0090).
2. (10ʰ − 1)/h approaches **ln 10 = 2.302585**, and the difference also shrinks **almost by half** each time (0.0849 → 0.0419 → 0.0208 → 0.0104).

This fact that "the proportional relation becomes accurate" is Briggs's key tool. For a number 1 + ε very close to 1, log₁₀(1 + ε) ≈ (constant) × ε, so **once you know the logarithm for one small ε, the rest follow by proportion.** Taking 54 square roots makes ε about 10⁻¹⁶, so this proportionality is accurate to nearly 16 decimal places (the 1.278×10⁻¹⁶ of 4-3).

**One step further: acceleration using the halving of the difference.** That the difference halves each time means that for two consecutive values d(k), d(k+1), computing **2·d(k+1) − d(k)** almost eliminates the error. For example, with k = 7, 8, 2 × 2.31297 − 2.32342 = **2.30252**, matching ln 10 = 2.30259 to within about 6×10⁻⁵ (one extrapolation reduced the error from 0.0104 to 0.00006). This is **Richardson extrapolation** of modern numerical analysis, and does not mean that Briggs did it this way.

**Try it.** In a spreadsheet, enter k = 1, 2, …, 10 in column A, =10^(1/2^A1) in column B, and =(B1-1)*2^A1 in column C, and see for yourself that column C approaches 2.3026.

### 4-5. The logarithm of 10 in the 1618 appendix: where does the number come from?

The number 2302584 (or 2.302585) of 1618 is often cited as "the first trace of e". This section sets out, in the order in which they were checked, **in what writing the number appeared, who wrote it, and where the value came from**.

**① What kind of writing is the appendix?**

- Edward Wright's English translation of Napier's *Descriptio* (1614) was printed in two editions, 1616 and 1618, and the appendix was attached to the second. [6][36] Its title is 'An Appendix to the Logarithmes, shewing the practise of the Calculation of Triangles, etc.' [45]
- It deals with how to use logarithms and with interpolation using logarithms. [45] According to Laporte, page 12 is a table (radix table) and pages 13–15 are instructions for use, and it is where the **radix method**, finding a logarithm by splitting a number into factors with known logarithms, first appears in writing. It predates Briggs's book of 1624. [46] Roegel gives the same assessment. [36]
- No author is named. The process summarized by Cajori is as follows. At first there was the "natural guess" that Samuel Wright, son of the translator Edward Wright and editor of the book, had written it. Later De Morgan conjectured Oughtred, and Glaisher offered two pieces of evidence: the multiplication sign × is used (known as a symbol introduced by Oughtred in 1631), and the perpendicular side of a right triangle is called by the then rare term 'cathetus'. Cajori added a third: the notation s* for the sine of the complement (cosine) is connected with the notation of Oughtred's pupil Seth Ward (1654). [45]
- Glaisher also noted that the text places the right-angle vertex at A so as to match the initials of the base (BAse) and the perpendicular (CAthetus), and that Oughtred's books do the same. [49]
- Assessments differ slightly by source. MacTutor says "almost certainly" Oughtred [9]; Laporte, following Cajori's analysis of notation, writes "very probably" [46]; Roegel says "probably" [36]; and the MAA says this is widely believed. [6] It has also been mentioned that this appendix may have been Oughtred's first publication. [42]

Therefore "Oughtred's writing" is **a strong inference from several overlapping circumstances**, not an established fact of authorship.

**② What is in the table?**

- Cajori writes, as a point first noticed by Glaisher, that the interpolation is done with **a small table containing the logarithms of 72 sines**, and that log 10 = 2302584 can be read from that table. [45]
- According to Laporte, this table is an extension of the **short table** in §53 of Napier's *Constructio* (1619), printed with one decimal digit fewer (7 digits → 6). The logarithms of the appendix (AppLog) have the same definition as the short table, only with scale 10⁶. In modern notation, AppLog(y) = 10⁶·ln(10⁶/y). [46]
- So the value in the appendix is a "logarithm of a ratio"; for the ratio 2:1 it is 693147.18, that is, 10⁶·ln 2. [46] The digits look like natural logarithms, but the definition is Napier's (effectively base 1/e). Cajori describes the same table in the sense of "natural logarithms apart from the decimal point", Laporte in the sense of "an extension of Napier's logarithms". The two descriptions view the same numbers with different eyes.

**③ Where did 2302584 come from?**

- Napier wrote the logarithm of the ratio 10:1 as 23025842.34 and of 2:1 as 6931469.22 (*Constructio* §52–53). [46][52] Forms such as 23025842 + 0 also appear in the rules of the *Descriptio*. [47]
- There is an explanation that Wright's translation printed the logarithms shortened by one digit. [48]
- Dividing 23025842.34 by 10 gives 2302584.234, which as an integer is 2302584. It **agrees** with the value read by Cajori.

Therefore the logarithm of 10 in the appendix is explained as **not a newly computed value but Napier's tabulated value carried over with one digit fewer**. This also explains why the last digit differs by 1 from today's value.

- **Theoretical R·ln 10** — 23025850.93 / Napier's value: 23025842.34 / difference: −8.59 (relative −3.7×10⁻⁷)
- **Theoretical R·ln 2** — 6931471.81 / Napier's value: 6931469.22 / difference: −2.59 (relative −3.7×10⁻⁷)
- **10⁶·ln 10** — 2302585.09 / appendix (Cajori) 2302584 / MAA 2.302585

**Why is Napier's tabulated value smaller than theory?** The cause is Napier's computational error.

- To make logarithms Napier constructed three tables of geometric sequences. The second consists of 51 numbers with ratio 1 − 10⁻⁵, and the last is written as 9995001.222927. The exact value, however, is 9995001.224804, a difference of 0.001877. [51]
- Napier used this wrong value in his subsequent calculations. The error therefore passed into most of the logarithms, and Hobson summarizes that as a result most of them are too small by about three eighths of 10⁻⁶. [51] (The fraction is garbled in the scanned reading of Hobson's original, so it is checked by direct calculation below.)
- Napier himself noticed that some logarithms were inconsistent with each other, but attributed this to defects in the natural sine values he used and did not find the true source of the error. [51]
- Roegel also mentions Napier's errors and rounding, judging that among his values ln 2 is correct to only five digits and ln 10 to six. [36]

**Why that size? (A modern reconstruction.)** The last number of the second table is R(1 − 10⁻⁵)⁵⁰, and its logarithm is about 5000.025 (on the scale R = 10⁷). The relative error of the last number is 0.001877 ÷ 9995001.22 ≈ 1.88×10⁻¹⁰, which on the logarithmic scale is amplified to a relative error of 1.88×10⁻¹⁰ ÷ (5.0×10⁻⁴) ≈ **3.76×10⁻⁷**. This equals Hobson's "3/8 × 10⁻⁶" (= 3.75×10⁻⁷) and agrees with the 3.73×10⁻⁷ found earlier to within about 0.7%.

- **Ratio 10:1** — theoretical 23025850.93 / Napier 23025842.34 / actual difference 8.59 / difference predicted from the error 8.65
- **Ratio 2:1** — theoretical 6931471.81 / Napier 6931469.22 / actual difference 2.59 / difference predicted from the error 2.60

The small remaining difference appears to be due to rounding and Napier's other errors. In summary, the last digit of 2302584 results from two stacked differences: Napier's computational error made the value about 3.7×10⁻⁷ too small, and dropping the fractional part 0.234 when shortening by one digit added about 1.0×10⁻⁷.

**④ Precision of the appendix table**

Laporte points out that the table lacks precision and contains occasional errors. [46] Comparing three entries he cites in a worked example with 10⁶·ln x:

- **x = 2000** — table 7600899 / 10⁶·ln x: 7600902.46 / difference −3.5
- **x = 1.2** — table 182321 / 10⁶·ln x: 182321.56 / difference −0.6
- **x = 1.03** — table 29560 / 10⁶·ln x: 29558.80 / difference +1.2

The first two are slightly smaller than theory (−3.5, −0.6), while the third is slightly larger, in the opposite direction (+1.2). This means that calculations with this table cannot be trusted in the last digit or two.

**⑤ The place of this number**

- **The phrase "the first trace of e".** MacTutor summarizes that a table of natural logarithms appeared in 1618, but without recognition that these were logarithms to base e. [9] Laporte's position is that the author did not know he was making a table of natural logarithms, that the 'true logarithms' he introduced effectively have base 1/e, and that describing the table on page 12 as the first table of natural logarithms is wrong. [46] KöMaL's "log 10 = 2.302585 when the base is 2.718…" is a modern reading. [31]
- **The value soon refined.** In 1667, on page 48 of *Vera Quadratura*, Gregory obtained Napier's logarithm of 10 to 25 digits by the method of hyperbolic areas. In checking it in 1695, Halley found a discrepancy after the 18th digit; by his account it was because a digit had been written as 0 instead of 9 in the calculation of an inscribed 512-gon. Halley presented the corrected value 2.302585092994045684017991… to a little over 60 digits. [43] Compared with modern computation, it is correct with the last digit rounded.
- **Why was it forgotten?** A hypothesis reported by the MAA is that Briggs's revised common logarithms were far more efficient, so Napier's early series and Oughtred's appendix were hardly used. [6]
- **ln 10 as a constant.** This value later became the constant for converting between common and natural logarithms (common log = natural log ÷ 2.302585…). It is the same number as "ln 10 ≈ 2.3026" in 2-1.

**⑥ Scope of verification**

- Verified: the table of 72 sines and 2302584 in Cajori's original, the grounds for the attribution, Napier's tabulated value 23025842.34 (*Constructio* §52–53 and Hobson's lecture), the explanation that one digit was dropped, the fact that the computational error in Napier's second table made the tabulated values smaller by a constant proportion (Hobson's account and a check by calculation), and the arithmetic linking these three.
- Not seen directly: page images of the original 1618 appendix (Laporte reproduces part of it), and the source of the MAA's notation.

**Try it.** (1) Check that dividing 23025842.34 by 10 and taking the integer gives 2302584. (2) What is the relative difference between 10⁶·ln 10 = 2302585.09 and 2302584? (Answer: about 4.7×10⁻⁷) (3) Is this relative difference 4.7×10⁻⁷ the same as the relative shortfall 3.7×10⁻⁷ of Napier's value? (Answer: No. It is 3.7×10⁻⁷ plus about 1.0×10⁻⁷ arising from dropping the fraction 0.234 from 2302584.234.)

---

## 5. Saint-Vincent: Geometric Intervals Have Equal Areas (1647)

Book: *Opus Geometricum Quadraturae Circuli et Sectionum Coni* [2][3]

**Discovery:** if coordinates on the asymptote are taken in geometric progression, the areas between them are equal. [3][17]

- **1→2**: area of interval 0.6931, cumulative area from 1: 0.6931
- **2→4**: area of interval 0.6931, cumulative area from 1: 1.3863
- **4→8**: area of interval 0.6931, cumulative area from 1: 2.0794
- **8→16**: area of interval 0.6931, cumulative area from 1: 2.7726

(Modern calculated values)

### 5-1. Proof (squeezing with rectangles)

Let S(a, b) be the area under the hyperbola xy = 1 on the interval [a, b].

**Theorem.** S(ka, kb) = S(a, b) (k > 0)

**Proof.**

1. Divide [a, b] as a = x₀ < x₁ < … < xₙ = b.
2. In the i-th strip [xᵢ, xᵢ₊₁], the area of the **outer** rectangle (since the curve decreases, the height is 1/xᵢ at the left end) is

$$(x_{i+1}-x_i)\cdot\frac1{x_i}=\frac{x_{i+1}}{x_i}-1$$

(xᵢ₊₁ − xᵢ) · 1/xᵢ = xᵢ₊₁/xᵢ − 1

   and the area of the **inner** rectangle (height at the right end) is

$$(x_{i+1}-x_i)\cdot\frac1{x_{i+1}}=1-\frac{x_i}{x_{i+1}}$$

(xᵢ₊₁ − xᵢ) · 1/xᵢ₊₁ = 1 − xᵢ/xᵢ₊₁

3. Both areas **depend only on the ratio of the endpoints xᵢ₊₁/xᵢ**. (The key!)
4. Multiplying all the points by k gives kx₀ < kx₁ < … < kxₙ, a partition of [ka, kb] with the ratios of neighboring points unchanged. So the sums of the corresponding inner and outer rectangles are **all the same.**
5. The partition can be made as fine as we like and the two sums squeeze to the same value, so the two regions have equal area. ∎

The geometric meaning is the transformation (x, y) → (kx, y/k). It maps the hyperbola onto itself and preserves area. (It stretches horizontally by k and shrinks vertically by 1/k, so area is unchanged.)

### 5-2. How the properties of logarithms emerge

Letting A(x) = S(1, x),

$$A(xy)=S(1,x)+S(x,xy)=A(x)+S(1\cdot x,\;y\cdot x)=A(x)+A(y)$$

A(xy) = S(1, x) + S(x, xy) = A(x) + S(1·x, y·x) = A(x) + A(y)

The last equality is the theorem above (with k = x).

$$A(x^n)=nA(x),\qquad A(1/x)=-A(x)$$

A(xⁿ) = n·A(x),   A(1/x) = −A(x)

also follow. (From A(1) = 0, A(x·1/x) = A(x) + A(1/x) = 0)

**For numbers less than 1 too.** For x < 1 we agree that A(x) = −S(x, 1). The theorem above holds even if the order of the interval is reversed, so under this convention A(xy) = A(x) + A(y) holds **for all x, y > 0**.

In modern terms, the proof by the substitution t = ku says the same thing.

$$\int_{ka}^{kb}\frac{dt}{t}=\int_a^b\frac{du}{u}$$

∫(ka→kb) dt/t = ∫(a→b) du/u

### 5-3. Geometric progressions give equal areas: the reason for the numbers above

1→2, 2→4, 4→8 and 8→16 all have ratio 2. Putting k = 2, 4, 8 in the theorem, all the areas equal S(1, 2).

### 5-4. The logarithmic scale and the slide rule: a machine for handling A(ab) = A(a) + A(b)

What shows A(xy) = A(x) + A(y) to the eye and hand is the slide rule. The position of a number x is engraved on a ruler so that **its distance from the origin ∝ log x**. Engraving common logarithms on a 25 cm ruler gives roughly the following.

- **Number 1** — distance from origin (cm): 0.00
- **Number 2** — distance from origin (cm): 7.53
- **Number 3** — distance from origin (cm): 11.93
- **Number 6** — distance from origin (cm): 19.45
- **Number 10** — distance from origin (cm): 25.00

Make two such rulers, place them side by side, and slide the upper one so that **its 1** meets the **2** of the lower one. Now read below the **3** of the upper ruler: it is **6**.

- Reason: the 3 on the upper ruler is 11.93 cm from that ruler's origin. The origin of the upper ruler is at 7.53 cm on the lower one, so this point is 7.53 + 11.93 = 19.45 cm from the origin of the lower ruler. On the lower ruler, 19.45 cm is the mark for 6.
- That is, **adding the distances multiplied the numbers** (2 × 3 = 6). This is A(ab) = A(a) + A(b).

The slide rule is said to have appeared in England in the early 17th century as instruments using logarithmic scales (Gunter's scale, Oughtred's slide rule), and was widely used in science and engineering calculation until electronic calculators spread.

**Try it.** Draw two logarithmic rulers from 1 to 10 on paper, cut them out, and find 3 × 4 yourself. On a 25 cm ruler, 3 is at 11.93 cm and 4 at 15.05 cm. If the sum, 26.98 cm, exceeds the length of the ruler, you must reset using the **10** of the upper ruler as reference. Since 12 is not 1.2 but 10 × 1.2, you read it as the number 1.2 at 26.98 − 25 = 1.98 cm, multiplied by 10.

### 5-5. The area grows without bound and has no breaks

To be a logarithm, A(x) must take every real value. Let us check this step by step.

**(1) Increasing and continuous.** For x > 0, h > 0, the height of y = 1/t on [x, x + h] lies between 1/(x + h) and 1/x, so

$$\frac{h}{x+h}<A(x+h)-A(x)<\frac hx$$

h/(x + h) < A(x + h) − A(x) < h/x

The middle term is **positive**, so A is increasing. As h → 0 the middle term goes to 0, so A is **continuous**. (Dividing by h and letting h → 0 also gives A′(x) = 1/x. This is used again in Chapter 9.)

**(2) Unbounded above.** From the inner rectangle on [1, 2] (width 1, height 1/2), A(2) > 1/2. Since A(2ⁿ) = n·A(2) > n/2, **A grows without bound.**

**(3) Unbounded below.** Since A(2⁻ⁿ) = −n·A(2), it also goes down without bound.

**(4) All real values.** A is increasing, unbroken, and unbounded above and below, so by the intermediate value theorem it takes every real value exactly once.

(1)–(4) are all rigorous modern statements. The 17th century did not have this level of rigor.

### Assessment

- There is an assessment that Saint-Vincent did not explicitly state the relation with logarithms. [1]
- The book's reputation was damaged because flaws were found in its claim about squaring the circle. Huygens pointed this out in 1651. [3]

---

## 6. Sarasa: The Area Is a Logarithm (1649)

Book: *Solutio problematis a R.P. Marino Mersenno Minimo propositi* [4][18]

- Mersenne's problem: given three quantities and the logarithms of two of them, can the remaining logarithm be found geometrically? [18]
- Sarasa's answer: areas of the hyperbola can take the place of the given logarithms. [4]

### 6-1. The skeleton of the logic (rewritten in modern notation)

Napier defined the logarithm as a "correspondence between geometric and arithmetic sequences" (Observation 2 in 4-1). This correspondence is the essential property of the logarithm. Sarasa's logic in modern notation has three steps.

1. **(Saint-Vincent)** If points on the asymptote form the geometric sequence 1, r, r², r³, …, the corresponding areas form the arithmetic sequence A(r), 2A(r), 3A(r), …
2. **(Definition of logarithm)** A **continuous (or monotonic)** correspondence sending a geometric sequence to an arithmetic one is a logarithm. Pathological correspondences without continuity exist mathematically, but lie outside 17th-century discussion, and the assumption was probably not stated at the time.
3. **(Conclusion)** Therefore the area A of the hyperbola can take the place of a logarithm (up to a suitable constant factor).

The freedom of a constant factor is important. How large the reference area A(r) is taken to be determines the "base" of the logarithm.

$$\text{area} = c\cdot\log_b x \quad(\text{for constants } c,\ b)$$

area = c · log_b x   (for constants c, b)

If c is taken to be 1, the base is e. (This leads to the definition of e in Chapter 9.)

### 6-2. Relation to Mersenne's problem

The context of the problem is "finding geometrically the logarithm of a number not in the table". By the properties A(xy) = A(x) + A(y) and A(x/y) = A(x) − A(y), if the logarithms (that is, areas) of two numbers are known, the logarithms of their product and quotient are obtained by **adding or subtracting areas**. This text does not cover Sarasa's construction itself. For the specific construction see [4][18].

### 6-3. The only continuous functions turning products into sums are logarithms

> **Theorem.** If f is continuous on all positive numbers and satisfies f(ab) = f(a) + f(b), then there is a constant c such that f(x) = c·A(x).

Outline of proof: (1) f(1) = 0, f(aⁿ) = n·f(a), f(a^(1/n)) = f(a)/n, so f(a^q) = q·f(a) for every rational q. (2) By continuity, extend from rational to real exponents: f(a^t) = t·f(a). (3) A has the same property, so the two functions differ only by a constant c. Taking the base e₀ = A⁻¹(1), f(e₀^t) = t·f(e₀) and A(e₀^t) = t, so f = f(e₀)·A.

This theorem is the precise content of the "freedom of a constant factor" in 6-1, that is, **the base of a logarithm is the choice of a constant factor**. Thanks to this theorem, the "area ↔ geometric–arithmetic correspondence" that Sarasa connected becomes the logarithm itself, **assuming continuity**.

### 6-4. The debate over interpretation

According to the study by R. P. Burn (2001), [8]

- The connection between hyperbolic areas and logarithms was first asserted in Sarasa's propositions.
- Historians differ on whom to credit with the discovery. Cantor saw Sarasa as having done no more than point to Saint-Vincent's work, while Katz gave him greater credit.
- One must examine what Sarasa meant by 'logarithm', and care is needed in presenting his claim.

The core of this debate is distinguishing "the person who discovered that A(xy) = A(x) + A(y)" from "the person who interpreted this as a logarithm". 5-2 corresponds to the former (Saint-Vincent), 6-1 to the latter (Sarasa).

---

## 7. Computing the Area as a Number

Now that we know the area is a logarithm, how do we compute that area **as a number**? This chapter has two questions. One is "how accurately and how fast can we get the number" (7-1 to 7-4), and the other is "how is the series obtained" (7-5 to 7-8). 

### 7-1. The simplest way to turn the area into a number: n(x^(1/n) − 1)

Doing the calculation of 3-3 with a finite number n of strips gives a **numerical method**. Divide 1 to x geometrically into n parts (ratio r = x^(1/n)). As found in 3-3, the inner and outer areas of each strip are (r−1)/r and (r−1), so

$$n\left(1-x^{-1/n}\right)\ \le\ A(x)\ \le\ n\left(x^{1/n}-1\right)$$

n(1 − x^(−1/n)) ≤ A(x) ≤ n(x^(1/n) − 1)

**Values for x = 2:**

- **n = 1** — lower bound n(1 − 2^(−1/n)): 0.5000 / upper bound n(2^(1/n) − 1): 1.0000
- **n = 2** — lower bound n(1 − 2^(−1/n)): 0.5858 / upper bound n(2^(1/n) − 1): 0.8284
- **n = 4** — lower bound n(1 − 2^(−1/n)): 0.6364 / upper bound n(2^(1/n) − 1): 0.7568
- **n = 8** — lower bound n(1 − 2^(−1/n)): 0.6640 / upper bound n(2^(1/n) − 1): 0.7241
- **n = 16** — lower bound n(1 − 2^(−1/n)): 0.6783 / upper bound n(2^(1/n) − 1): 0.7084
- **n = 32** — lower bound n(1 − 2^(−1/n)): 0.6857 / upper bound n(2^(1/n) − 1): 0.7007
- **n = ∞** — lower bound n(1 − 2^(−1/n)): **0.6931 = ln 2** / upper bound n(2^(1/n) − 1): **0.6931 = ln 2**

Each time n doubles, the gap between the bounds roughly halves. These values are obtained by **taking n-th roots** (e.g. 2^(1/32) is obtained by taking the square root 5 times), so it is the same calculation as Briggs's repeated square roots (4-3). That is, **ln x = lim n(x^(1/n) − 1)** comes out of the geometric subdivision. This has the same form as the definition of the logarithm in §123 of Euler's *Introductio* (9-2).

Convergence is slow. To get 4 decimal places, n must be in the thousands. That is why the **series method** that follows was revolutionary.

### 7-2. Brouncker (found around 1657, published 1668)

Paper: "The squaring of the Hyperbola by an infinite series of Rational Numbers", *Philosophical Transactions* vol. 3, no. 34, pp. 645–649 [13]

- Published in April 1668, but the main results are thought to have been obtained at least 11 years earlier. [14]
- He found the area by filling the region under the hyperbola endlessly with rectangles. [14]
- He mentions logarithms at the end of the paper. [19]

$$\ln 2=\frac{1}{1\cdot2}+\frac{1}{3\cdot4}+\frac{1}{5\cdot6}+\cdots$$

ln 2 = 1/(1·2) + 1/(3·4) + 1/(5·6) + ⋯

The first three terms: 0.5 + 0.0833 + 0.0333 = 0.6167. It approaches the true value 0.6931 slowly.

**7-2-1. Why the series equals ln 2 (a one-line proof by integration)**

$$\frac1{(2k-1)\,2k}=\frac1{2k-1}-\frac1{2k}=\int_0^1x^{2k-2}(1-x)\,dx$$

1/((2k−1)·2k) = 1/(2k−1) − 1/(2k) = ∫₀¹ x²ᵏ⁻² (1 − x) dx

so adding over k = 1, 2, 3, …

$$\sum_{k\ge1}\frac1{(2k-1)\,2k}=\int_0^1\frac{1-x}{1-x^2}\,dx=\int_0^1\frac{dx}{1+x}=\ln2$$

Σₖ≥₁ 1/((2k−1)·2k) = ∫₀¹ (1 − x)/(1 − x²) dx = ∫₀¹ dx/(1 + x) = ln 2

(We used the geometric series 1 + x² + x⁴ + … = 1/(1−x²). Since each term x^(2k−2)(1−x) is nonnegative on [0, 1], sum and integral may be interchanged. This is the monotone convergence theorem.)

In the same way one gets **1/(2·3) + 1/(4·5) + 1/(6·7) + … = 1 − ln 2 ≈ 0.3069**. It is proved by the same method as above. For Brouncker's paper see [13].

**7-2-2. Brouncker's series = an approximation filled with rectangles (geometric meaning)**

Divide [1, 2] into n parts **of equal width** and sum the inner rectangles:

$$L_n=\sum_{k=1}^{n}\frac1n\cdot\frac1{1+k/n}=\sum_{k=1}^{n}\frac1{n+k}=\sum_{j=1}^{2n}\frac{(-1)^{j+1}}{j}$$

Lₙ = Σₖ₌₁ⁿ (1/n) · 1/(1 + k/n) = Σₖ₌₁ⁿ 1/(n + k) = Σⱼ₌₁²ⁿ (−1)ʲ⁺¹/j

and the right-hand end is exactly equal to **the sum of the first n terms of Brouncker's series**. (E.g. for n = 2, 1/3 + 1/4 = 0.5833 = 1/(1·2) + 1/(3·4).)

The last equality is checked in one line. The alternating sum Σⱼ₌₁²ⁿ (−1)^(j+1)/j is (1 + 1/2 + ⋯ + 1/(2n)) − 2·(1/2 + 1/4 + ⋯ + 1/(2n)) = H₂ₙ − Hₙ, which is Σₖ₌₁ⁿ 1/(n+k). (H denotes the harmonic numbers.)

So the description "filled endlessly with rectangles" ([14]) and this series agree with each other. This correspondence is, however, a reconstruction from today's point of view, and does not mean that Brouncker himself explained it with a subdivision into equal widths.

**Speed of convergence** (error = ln 2 − Lₙ):

- **N = 1** — partial sum L_N: 0.5000 / error: 0.1931
- **N = 2** — partial sum L_N: 0.5833 / error: 0.1098
- **N = 3** — partial sum L_N: 0.6167 / error: 0.0765
- **N = 4** — partial sum L_N: 0.6345 / error: 0.0586
- **N = 5** — partial sum L_N: 0.6456 / error: 0.0475
- **N = 10** — partial sum L_N: 0.6688 / error: 0.0244

The error is about 1/(4N). About 250 terms are needed for 3 decimal places. Brouncker's series is beautiful but **inefficient for computation**.

### 7-3. Huygens and Gregory

- Around 1661 Huygens understood the relation between the 1/x area and logarithms. [9]
- In 1667 James Gregory, in *Vera Circuli et Hyperbolae Quadratura*, used a method of narrowing inner and outer areas. [1][20]

**7-3-1. The effect of squeezing from inside and outside: the trapezoidal average**

Taking the average (trapezoidal sum) of the inner sum Lₙ (7-2-2) and the outer sum Uₙ = Lₙ + 1/(2n) makes convergence much faster. (This is the modern trapezoidal rule, not Gregory's formula as such.) The error is ln 2 − (approximation), so a negative value means the approximation is larger than the true value.

- **N = 1** — inner L_N: 0.5000 / average T_N = L_N + 1/(4N): 0.7500 / error of T_N: −0.0569
- **N = 2** — inner L_N: 0.5833 / average T_N = L_N + 1/(4N): 0.7083 / error of T_N: −0.0152
- **N = 4** — inner L_N: 0.6345 / average T_N = L_N + 1/(4N): 0.6970 / error of T_N: −0.0039
- **N = 10** — inner L_N: 0.6688 / average T_N = L_N + 1/(4N): 0.6938 / error of T_N: −0.0006

At N = 10 the error has shrunk from 0.0244 to 0.0006. One can see that the error decreases roughly in inverse proportion to N². Squeezing from two sides also had the great advantage that **the error can be gauged** (the result is guaranteed to lie between the two bounds).

The method Gregory used for the circle and hyperbola is described as narrowing the inner and outer sequences by updating them alternately with averages (harmonic, geometric means and so on). He also claimed by this method that squaring the circle is algebraically impossible, which led to a controversy with Huygens. [30] For details see [1][20].

**7-3-2. Why is the trapezoidal average fast?**

Divide [1, 2] into N parts of width 1/N. Since y = 1/x is **decreasing**,

- inner sum Lₙ = Σₖ₌₁ᴺ 1/(N + k) (each bar's height taken at the **right** end)
- outer sum Uₙ = Σₖ₌₀ᴺ⁻¹ 1/(N + k) (height taken at the **left** end)

Comparing the two, Uₙ has the first term 1/N (= height y(1) = 1 times width 1/N), Lₙ has the last term 1/(2N) (= height y(2) = 1/2 times width 1/N), and the other terms are the same. Therefore

**Uₙ − Lₙ = (1/N)(1 − 1/2) = 1/(2N)**

This is the relation seen in the "Try it" of Chapter 1.

**Why is the average accurate?** In each strip the curve is **convex**, bending downward, so it lies **below** the straight line joining its endpoints. Hence the trapezoid (under the line) is **slightly larger** than the true area. The difference in each strip is proportional to the cube of the width, and summed over N strips the total error is proportional to the **square** of the width (1/N²). The precise size in this case is

**Tₙ − ln 2 ≈ (1/(12N²)) · (|f′(1)| − |f′(2)|) = (1/(12N²)) · (1 − 1/4) = 1/(16N²)**

This is the **error formula of the trapezoidal rule** in modern numerical analysis, not Gregory's original formula.

- **N = 10** — Tₙ − ln 2 (actual): 0.000624 / 1/(16N²) (predicted): 0.000625
- **N = 100** — Tₙ − ln 2 (actual): 0.00000625 / 1/(16N²) (predicted): 0.00000625

The error of the inner sum Lₙ is about **1/(4N)** (inversely proportional to N), so an error of 10⁻⁶ needs about **250,000** intervals, whereas for the trapezoidal average **250** intervals suffice. A thousandfold difference. It shows how great an acceleration the small step of "squeezing from both sides and averaging" is.

**Try it.** For N = 5, L₅ = 0.6456 and T₅ = L₅ + 1/20 = 0.6956. What is the difference from ln 2 = 0.6931? (Answer: 0.0025. Prediction 1/(16·25) = 0.0025)

### 7-4. Newton (around 1665)

- There is a manuscript in which the hyperbolic area is computed to 55 decimal places by adding terms of a series. [10]

**7-4-1. Strategy: "make x very small" + "compose from logarithms of primes"**

The general strategy for such calculations is twofold.

**(1) The smaller x, the faster the series.** The terms xⁿ/n of Mercator's series (7-5) decrease more sharply the smaller x is. Example: ln(81/80) = ln(1 + 0.0125)

$$0.0125-\frac{0.0125^2}{2}+\frac{0.0125^3}{3}-\cdots=0.0125-0.000078125+0.000000651-\cdots\approx0.01242252$$

0.0125 − 0.0125²/2 + 0.0125³/3 − ⋯ = 0.0125 − 0.000078125 + 0.000000651 − ⋯ ≈ 0.01242252

Three terms alone give 7 places. (True value 0.012422520…)

**(2) Factorizations that produce small x.** Instead of computing the logarithm of a large number directly, form ratios very close to 1 and solve them simultaneously. For example, with a = ln 2, b = ln 3, c = ln 5,

$$\ln\frac{81}{80}=4b-4a-c,\quad \ln\frac{16}{15}=4a-b-c,\quad \ln\frac{25}{24}=2c-3a-b$$

ln(81/80) = 4b − 4a − c,   ln(16/15) = 4a − b − c,   ln(25/24) = 2c − 3a − b

Since the three ratios 81/80, 16/15, 25/24 are close to 1, the series converge quickly, and solving the three equations gives a, b, c. Extending to the prime 7, ratios such as 126/125 and 225/224 are used. (This is a modern arrangement; for the specific values Newton chose see [10].)

**7-4-2. Solving the simultaneous equations for the primes**

Letting p = ln(81/80), q = ln(16/15), r = ln(25/24), the three equations are

- −4a + 4b − c = p
- 4a − b − c = q
- −3a − b + 2c = r

The solution is as follows. (The determinant of the coefficient matrix is −1, so it solves exactly with integer coefficients.)

- **ln 2 = a = 3p + 7q + 5r**
- **ln 3 = b = 5p + 11q + 8r**
- **ln 5 = c = 7p + 16q + 12r**

Putting in p = 0.01242252, q = 0.06453852, r = 0.04082199 obtained by series:

- **ln 2** — from the equations: 0.693147 / true value: 0.693147
- **ln 3** — from the equations: 1.098612 / true value: 1.098612
- **ln 5** — from the equations: 1.609438 / true value: 1.609438

For ln(16/15) = ln(1 + 1/15), the fast series of 7-6 with y = 1/31 (= (16/15 − 1)/(16/15 + 1)) needs only two or three terms.

The point of this method is the idea: "do not compute logarithms of large numbers directly; **solve for the logarithms of primes from logarithms of ratios close to 1**." Once the logarithms of a few primes are computed precisely, those of other integers are obtained **just by factorizing and adding** (ln 6 = ln 2 + ln 3, ln 10 = ln 2 + ln 5, etc.). The solution and figures above are a modern reconstruction and do not mean that this system appears as such in Newton's manuscript.

**Try it.** Compute ln 6 = a + b and ln 10 = a + c from the values above and compare with 1.791759 and 2.302585.

### 7-5. Mercator (1668)

Book: *Logarithmotechnia* [9][20]

$$\frac{1}{1+t}=1-t+t^2-t^3+\cdots$$

1/(1 + t) = 1 − t + t² − t³ + ⋯

Turning this into area term by term,

$$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots\qquad(-1<x\le1)$$

ln(1 + x) = x − x²/2 + x³/3 − ⋯   (−1 < x ≤ 1)

**Whose series is this?** The first to **publish** it was Mercator. But others had discovered it earlier or around the same time.

- There is an account that Johannes Hudde and Newton obtained it independently, and that the first publication was Mercator's book of 1668. [39]
- Another summary says that Newton and Mercator each discovered it around 1667, and that Huygens and Gregory came close to the same discovery but were beaten to it by the two. [38]
- Mercator's book is said to contain values of the series for small arguments, while the series in general form appeared in symbols in Wallis's review of the book that same year. [39] There is also an account that Wallis was the first to state Mercator's result in symbolic form. [40]
- Newton's calculation in the previous section (around 1665) means he was already using this series, but he published later than Mercator. So priority of "discovery" and of "publication" belong to different people.

**How did Mercator make log tables?** *Logarithmotechnia* consists of three parts of very different length; the first two, published separately in 1667, are devoted to computing a set of common logarithms. [38] The method followed the usual practice of the time: geometric means were inserted between 1 and 10, dividing the interval into ten million small ratios (which he called ratiunculae), and the logarithm of a number was defined by the number of pieces lying between 1 and that number. [38] This is the same "proportion and square root" calculation as the logarithms of Chapter 4. The series was the new result of the 1668 book built on top of it.

**7-5-1. The logic of the derivation (tools of the time)**

1. By **long division** obtain 1/(1+t) = 1 − t + t² − t³ + …. (Mercator's starting point was the hyperbola y = 1/(1+t), that is, the hyperbola of Chapter 3 shifted horizontally by 1.)
2. **Term-by-term quadrature**: the area under tⁿ from 0 to x is xⁿ⁺¹/(n+1). (A result of Cavalieri, Fermat and Wallis, 3-1 to 3-2)
3. Adding the areas of the terms gives the series above.

This step was, for people of the 17th century, the bold assumption that **the quadrature of infinitely many terms may be done term by term**. (Rigorous justification came much later.)

**7-5-2. Modern rigor: estimating the remainder**

Cutting off after finitely many terms, the exact identity

$$\frac1{1+t}=1-t+t^2-\cdots+(-t)^{n-1}+\frac{(-t)^n}{1+t}$$

1/(1 + t) = 1 − t + t² − ⋯ + (−t)ⁿ⁻¹ + (−t)ⁿ/(1 + t)

holds, so integrating from 0 to x,

$$\ln(1+x)=\sum_{m=1}^{n}\frac{(-1)^{m-1}x^m}{m}+R_n,\qquad R_n=(-1)^n\int_0^x\frac{t^n}{1+t}\,dt$$

ln(1 + x) = Σₘ₌₁ⁿ (−1)ᵐ⁻¹ xᵐ/m + Rₙ,   Rₙ = (−1)ⁿ ∫₀ˣ tⁿ/(1 + t) dt

- If 0 ≤ x ≤ 1, then 1/(1+t) ≤ 1, so |Rₙ| ≤ x^(n+1)/(n+1) → 0. (Also holds at x = 1)
- If −1 < x < 0, then |Rₙ| ≤ |x|^(n+1)/((n+1)(1−|x|)) → 0.

Hence the series converges to ln(1+x) for −1 < x ≤ 1. At x = −1 it becomes −(1 + 1/2 + 1/3 + …), the harmonic series, which diverges, consistent with ln 0 = −∞.

### 7-6. Special cases and speeding up

- x = 1: ln 2 = 1 − 1/2 + 1/3 − 1/4 + … (the same series as Brouncker's, with terms grouped in pairs: 7-2-1)
- A fast series (taking the difference of ln(1+x) and ln(1−x)):

$$\ln\frac{1+y}{1-y}=2\left(y+\frac{y^3}{3}+\frac{y^5}{5}+\cdots\right)\qquad(|y|<1)$$

ln((1 + y)/(1 − y)) = 2(y + y³/3 + y⁵/5 + ⋯)   (|y| < 1)

When y = 1/3, (1+y)/(1−y) = 2, so

$$\ln2=2\left(\frac13+\frac1{3\cdot27}+\frac1{5\cdot243}+\frac1{7\cdot2187}+\frac1{9\cdot19683}+\cdots\right)$$

ln 2 = 2(1/3 + 1/(3·27) + 1/(5·243) + 1/(7·2187) + 1/(9·19683) + ⋯)

The sum of five terms is 0.693146…, with an error from ln 2 of about 1.1×10⁻⁶. Obtaining the same precision with Brouncker's series needs **hundreds of thousands of terms** (about 250,000 for an error around 10⁻⁶). Historically, Halley stated in a paper of 1695 that this series came from Gregory's *Exercitationes Geometricae* of 1668, and Dodson's book of 1742 reports the same attribution. [43][37] The detailed evidence is set out in 7-6-1.

**Why is this series fast?** Subtracting ln(1−y) = −y − y²/2 − y³/3 − y⁴/4 − ⋯ from ln(1+y) = y − y²/2 + y³/3 − y⁴/4 + ⋯, **all even-degree terms vanish and the odd-degree terms double**, giving the series above.

To find the logarithm of an arbitrary number x, solve x = (1+y)/(1−y) and use **y = (x − 1)/(x + 1)**.

- **ln 2** — y: 1/3 / Note: the example above
- **ln(3/2)** — y: 1/5 / Note: with this and ln 2, ln 3 = ln 2 + ln(3/2)
- **ln(5/4)** — y: 1/9 / Note: with this and ln 2, ln 5 = 2 ln 2 + ln(5/4)
- **ln 1.2** — y: 1/11 / Note: 2(1/11 + 1/(3·11³)) = 0.18232 (true value 0.182322)

The smaller y, the more sharply the terms shrink, by y², that is, **by 1/9, 1/25, 1/81 per term.** The convergence for ln 2 is as follows.

- **1 term** — partial sum of 2·artanh(1/3): 0.666667 / error: 2.6×10⁻²
- **2 terms** — partial sum of 2·artanh(1/3): 0.691358 / error: 1.8×10⁻³
- **3 terms** — partial sum of 2·artanh(1/3): 0.693004 / error: 1.4×10⁻⁴
- **4 terms** — partial sum of 2·artanh(1/3): 0.693135 / error: 1.2×10⁻⁵
- **5 terms** — partial sum of 2·artanh(1/3): 0.693146 / error: 1.1×10⁻⁶
- **6 terms** — partial sum of 2·artanh(1/3): 0.6931471 / error: 1.1×10⁻⁷

Each additional term reduces the error by a factor of about **1/9** (one decimal place).

**Work needed for the same precision (error 10⁻⁶), by method**

- **Geometric subdivision n(2^(1/n) − 1)** — needed: n ≈ **240,000** (one n-th root calculation) / Section: 7-1
- **Brouncker's series** — needed: about **250,000 terms** / Section: 7-2
- **Mercator's alternating series (x = 1)** — needed: about 500,000 terms (error ≈ 1/(2N)) / Section: this one
- **Trapezoidal average** — needed: about **250 subintervals** / Section: 7-3
- **2·artanh(1/3)** — needed: **5–6 terms** / Section: this one

**Try it.** Use y = 1/5 to find ln(3/2) (2·(0.2 + 0.2³/3 + 0.2⁵/5) ≈ 0.40546, true value 0.405465), then compute ln 3 = ln 2 + ln(3/2) and compare with 1.098612.

**7-6-1. Who first wrote these series?**

**The general series ln(1+x) = x − x²/2 + x³/3 − ⋯**

- The first to publish it was Mercator (1668). [39]
- There is an account that Hudde and Newton discovered it independently [39], and a summary that Newton and Mercator each discovered it around 1667. [38]
- Huygens and Gregory are also judged to have come close to this discovery without getting there first. [38]
- There is an account that the first statement of the general series in symbols was in Wallis's review. [39][40]

**The fast series ln((1+y)/(1−y)) = 2(y + y³/3 + y⁵/5 + ⋯)**

- **Halley's paper of 1695** (*Philosophical Transactions* vol. 19) is the earliest direct testimony. After explaining Mercator's rule and Wallis's improvement, Halley introduces the series of odd powers obtained by combining the two ratios into one, 2x/z + 2x³/3z³ + 2x⁵/5z⁵ + ⋯ (x the difference of the two terms, z their sum), and explains that it converges twice as fast as the previous series. [43]
- He states that this series was **invented and demonstrated by Gregory in *Exercitationes Geometricae* by means of hyperbolic areas, and further treated by Euclid Speidell in an English work**. [43]
- What Halley claims for himself is the next step. First, a **purely arithmetical proof** without the hyperbola (he considers that Gregory's proof was never completed without it). Second, a **still faster series** 1/y + 1/(3y³) + 1/(5y⁵) + ⋯ using the ratio of the geometric and arithmetic means, used for finding logarithms of primes. [43]
- James Dodson's *The Antilogarithmic Canon* of 1742 also says that Gregory improved on Mercator's rule in *Exercitationes Geometricae* of 1668. [37] A modern set of lecture notes likewise records this series as Gregory's discovery of 1668. [50]
- There is also direct evidence that Gregory knew this series: a passage in a letter of April 1672 estimating the remainder of x + x³/3 + x⁵/5 + x⁷/7 + ⋯ by comparison with a geometric series. [44]

**Summary.** The greatest weight of evidence points to Gregory (1668) as the first inventor and publisher of the fast series using only odd powers. Halley (1695) proved it again arithmetically and added a faster series.

**Remaining limitations.** Halley's paper was read in an OCR transcription, and the relevant pages of Gregory's *Exercitationes Geometricae* were not read directly. Halley, Dodson and the lecture notes are all later testimony about Gregory's work. Whether anyone used the same series before Gregory does not appear in the material found this time.

**Why deciding priority is not easy.** The fast series follows from the general one by **a single subtraction** ("Why is this series fast?" in 7-6). Anyone who knows the series for ln(1+y) need only substitute −y for y to get ln(1−y) and subtract the two. So one must distinguish "a person who knew this series" from "the person who first saw that it was useful for computation". (This remark is a modern analysis, not a fact verified in the sources.)

**One-line summary.** The first **publication** of Mercator's series was by Mercator (1668), and the **independent discoveries** were by Newton and Hudde. Halley (1695) attributes the fast series to Gregory (1668), and Halley's own contribution is the arithmetical proof and a faster series.

### 7-7. Series reversion: from logarithm to exponential (Newton)

Newton is said to have known how to **invert** the series for ln(1+x), expressing x as a series in y = ln(1+x) (reversion of series). Computing up to the third-degree term:

In y = x − x²/2 + x³/3 − …, put x = y + αy² + βy³ and substitute:

- coefficient of y²: α − 1/2 = 0 → α = 1/2
- coefficient of y³: β − α + 1/3 = 0 → β = 1/6

Hence x = y + y²/2 + y³/6 + …, that is, **the series for eʸ − 1**. That the exponential series comes out of the logarithmic series connects with the system of Euler's *Introductio* later.

### 7-8. Comparing the two roads: which method is used where

The methods of this chapter fall broadly into two branches. One **squeezes** the area **directly** (geometric subdivision, trapezoidal average); the other **turns** the area **into a series** (Brouncker, Mercator, artanh). Squeezing methods have the advantage that the result is guaranteed to lie between two bounds, so the error can be gauged; series methods have the advantage of being astonishingly fast when y is small. Newton's strategy (7-4) combines them: compute only the logarithms of primes precisely with a fast series, and obtain the rest by factorizing and adding.

---

## 8. History of the Name 

- **logarithmus naturalis** — Content: appears in Mengoli's book of 1659 / Source: [11]
- **Mercator's usage** — Content: in a journal commentary of 1668. Apparently absent from the body of the book / Source: [11]
- **Hyperbolic logarithm** — Content: a logarithm expressed by the area of the hyperbola / Source: [12]
- **ln** — Content: used by Stringham in 1893 / Source: [21]

Many sources still say "Mercator was first", but the history-of-terms source [11] presents Mengoli as an earlier instance. (Mercator here is Nicolaus Mercator of the logarithmic series, a different person from Gerardus Mercator of the map projection.)

**Why both "natural" and "hyperbolic" are attached to the name**
'Hyperbolic logarithm' can be interpreted as pointing to the source of the area (the area under a hyperbola), and 'natural logarithm' to the fact that the area is a logarithm without any constant factor (c = 1 in 6-1). The two names are two faces of the same object.

### Correcting common misconceptions

- **"Napier invented the natural logarithm."**
    - In fact: Napier's logarithm is R·ln(R/x) (R = 10⁷), with reversed sign and an integer scale. It differs from the modern ln.
    - Basis: 4-1, 4-2
- **"Napier knew e."**
    - In fact: Napier's definition had no concept of a "base". e was named and systematized by Euler in the 18th century.
    - Basis: 4-1, Chapter 9
- **"The 'natural' in natural logarithm is because it often appears in nature."**
    - In fact: the name can be interpreted in connection with the fact that the area is a logarithm without a constant factor (c = 1 in 6-1) (this is one interpretation, not an established etymology).
    - Basis: 6-1, Chapter 8
- **"Mercator was the first to use the term 'natural logarithm'."**
    - In fact: history-of-terms sources say Mengoli in 1659 was earlier. Mercator's usage is in a journal commentary of 1668.
    - Basis: Chapter 8
- **"The natural logarithm was first computed from the area under 1/x."**
    - In fact: the first **numerical values** were produced independently of area (Napier, Briggs, Speidell). The area was decisive in **explaining the properties** of logarithms and in **series computation**.
    - Basis: Chapter 4, 10-3
- **"Euler discovered the natural logarithm."**
    - In fact: the relation between area and logarithm was known a century earlier. Euler established the notation e and a system centered on exponents.
    - Basis: Chapters 5–6, Chapter 9
- **"Speidell's 1619 table is the natural logarithms of 1 to 1000."**
    - In fact: the 1619 table gives logarithms of trigonometric functions; the values for 1 to 1000 are in the 1622 appendix.
    - Basis: Chapter 4
- **"Brouncker's series is a good way to find ln 2."**
    - In fact: it is beautiful but **inefficient**. About 250,000 terms are needed for an error of 10⁻⁶.
    - Basis: 7-2, 7-6
- **"The value in the 1618 appendix is 2.302585."**
    - In fact: Cajori writes 2302584 and the MAA 2.302585. 2302584 is Napier's logarithm of 10:1, 23025842, shortened by one digit, and Napier's tabulated value is about 3.7×10⁻⁷ smaller than theory owing to his computational error, so its last digit differs from the theoretical 2302585.09. 2.302585 is closer to the modern value. The notation in the original appendix was not checked directly.
    - Basis: 4-5
- **"e first appeared in the 1618 appendix."**
    - In fact: the appendix table matches 10⁶·ln(ratio) numerically, but its definition is Napier's logarithm, and the author was not conscious of e or natural logarithms. "log 10 = 2.302585 when the base is 2.718…" is a later reading.
    - Basis: 4-5
- **"Mercator discovered the logarithmic series on his own."**
    - In fact: Mercator was the first to publish it, but there is an account that Hudde and Newton discovered it independently, and a summary that Newton and Mercator each discovered it around 1667.
    - Basis: 7-5
- **"Halley was the first to make the fast logarithmic series."**
    - In fact: Halley himself, in his 1695 paper, attributes the series of odd powers to Gregory's *Exercitationes Geometricae* (1668). Halley's contribution is a proof by arithmetic without the hyperbola, and a faster series.
    - Basis: 7-6-1

---

## 9. Euler: From Area to the Exponential Function

- He used the notation e in a letter to Goldbach in 1731. [22]
- In §122 of Chapter 7 of *Introductio in analysin infinitorum* (1748), he chose the base for which k = 1 in a^ω = 1 + kω (ω infinitesimal). [12]
- He wrote that base as e = 2.718281828459…, and called logarithms to it natural or hyperbolic logarithms. [12]

In the language of area, e is the number satisfying:

$$\int_1^e\frac{dx}{x}=1$$

∫₁ᵉ dx/x = 1

### 9-1. Euler's argument: from a^ω = 1 + kω to a series (rewritten in modern notation)

The flow of §122–123 of [12], in modern notation, is as follows. (The original development can be seen in [12].)

1. If ω is infinitesimal, a^ω = 1 + (an infinitesimal proportional to ω); write the constant of proportionality as k. That is, **a^ω = 1 + kω**. k is determined by the base a.
2. For fixed z, let i be an infinitely large number and ω = z/i; then

$$a^z=(a^\omega)^i=\left(1+\frac{kz}{i}\right)^i$$

aᶻ = (a^ω)ⁱ = (1 + kz/i)ⁱ

3. Expanding by the binomial theorem, the m-th term is

$$\frac{i(i-1)\cdots(i-m+1)}{m!\,i^m}(kz)^m\ \longrightarrow\ \frac{(kz)^m}{m!}\qquad(i\to\infty)$$

[i(i−1)⋯(i−m+1) / (m!·iᵐ)] (kz)ᵐ  →  (kz)ᵐ/m!   (i → ∞)

   ((i−1)/i and the like are regarded as 1)

4. Therefore

$$a^z=1+\frac{kz}{1!}+\frac{(kz)^2}{2!}+\frac{(kz)^3}{3!}+\cdots$$

aᶻ = 1 + kz/1! + (kz)²/2! + (kz)³/3! + ⋯

5. Calling the base with **k = 1** e, we have e^z = Σ zᵐ/m!, and when z = 1,

$$e=1+1+\frac12+\frac16+\frac1{24}+\cdots=2.718281828459\ldots$$

e = 1 + 1 + 1/2 + 1/6 + 1/24 + ⋯ = 2.718281828459…

The sum up to 1/7! (eight terms, counting the first term 1 as 1/0!) is 2.718254, correct to 4 decimal places (2.7182).

> **Where is it non-rigorous?** Euler's argument handling an "infinitely large number i" and an "infinitesimal ω" is not rigorous by modern standards. Today it is read as the limit i → ∞. The step of taking limits term by term and interchanging sum and limit needs separate justification (uniform convergence, etc.), and in Euler's time it was used without this justification.

### 9-2. Obtaining the logarithmic series by the same method (meeting Mercator's series)

In the base with k = 1, put 1 + x = e^z; then z = ln(1+x). Just as with e^ω = 1 + ω above,

$$(1+x)^{1/i}=1+\frac zi\quad\Longrightarrow\quad \ln(1+x)=z=i\left((1+x)^{1/i}-1\right)$$

(1 + x)^(1/i) = 1 + z/i  ⟹  ln(1 + x) = z = i((1 + x)^(1/i) − 1)

This is the same formula as **ln x = lim n(x^(1/n) − 1)** in 7-1. The binomial expansion

$$i\left((1+x)^{1/i}-1\right)=x+\frac{\left(\frac1i-1\right)}{2}x^2+\frac{\left(\frac1i-1\right)\left(\frac1i-2\right)}{6}x^3+\cdots\ \xrightarrow{\,i\to\infty\,}\ x-\frac{x^2}2+\frac{x^3}3-\cdots$$

i((1 + x)^(1/i) − 1) = x + [(1/i − 1)/2] x² + [(1/i − 1)(1/i − 2)/6] x³ + ⋯  →  x − x²/2 + x³/3 − ⋯   (i → ∞)

yields Mercator's series. That is, **the series obtained from area in the 17th century was obtained by Euler algebraically from the definition of the exponential.** The two roads arrive at the same place.

### 9-3. Proof that e is the number for which "area = 1"

Define A(x) = (area from 1 to x), and use only the properties obtained in 5-2 and 5-5.

**(a) Such a number exists.** As seen in 5-5, A starts at 0, grows without bound and has no breaks, so there is one number e₀ with A(e₀) = 1.

**(b) Rough size: 2 < e₀ < 3**

- A(2) < 1: on [1, 2] the curve lies inside a rectangle of height 1, so A(2) < 1. Hence e₀ > 2.
- A(3) > 1: the sum of the inner rectangles for [1, 3] divided into 8 parts of width 0.25 is (0.8 + 0.6667 + 0.5714 + 0.5 + 0.4444 + 0.4 + 0.3636 + 0.3333) × 0.25 = 1.0199. So A(3) > 1, hence e₀ < 3.

**(c) e₀ = lim (1 + 1/n)ⁿ**

- [1, 1+1/n] has width 1/n and height between n/(n+1) and 1, so 1/(n+1) < A(1+1/n) < 1/n.
- Since A(xⁿ) = nA(x), A((1+1/n)ⁿ) = n·A(1+1/n), therefore

$$\frac{n}{n+1}<A\!\left(\left(1+\frac1n\right)^n\right)<1$$

n/(n + 1) < A((1 + 1/n)ⁿ) < 1

- As n → ∞ both sides go to 1, so A((1+1/n)ⁿ) → 1 = A(e₀). Since A is an increasing continuous function, (1+1/n)ⁿ → e₀. ∎

Meanwhile e = Σ1/m! of 9-1 also comes from the binomial expansion of (1 + 1/i)^i, so **e₀ defined by area and e defined by exponents are the same number**. (This is why the two definitions in modern textbooks agree.)

### 9-4. Locating e: trapping it with area inequalities

**(1) Double inequality.** From the inequality 1/(n+1) < A(1+1/n) < 1/n in 9-3(c),

- A((1+1/n)ⁿ) = n·A(1+1/n) < 1 → **(1+1/n)ⁿ < e**
- A((1+1/n)ⁿ⁺¹) = (n+1)·A(1+1/n) > 1 → **e < (1+1/n)ⁿ⁺¹**

Therefore **(1+1/n)ⁿ < e < (1+1/n)ⁿ⁺¹**. (Using that A is increasing and A(e) = 1.)

- **n = 1** — lower bound (1+1/n)ⁿ: 2.0000 / upper bound (1+1/n)ⁿ⁺¹: 4.0000
- **n = 2** — lower bound (1+1/n)ⁿ: 2.2500 / upper bound (1+1/n)ⁿ⁺¹: 3.3750
- **n = 4** — lower bound (1+1/n)ⁿ: 2.4414 / upper bound (1+1/n)ⁿ⁺¹: 3.0518
- **n = 10** — lower bound (1+1/n)ⁿ: 2.5937 / upper bound (1+1/n)ⁿ⁺¹: 2.8531
- **n = 100** — lower bound (1+1/n)ⁿ: 2.7048 / upper bound (1+1/n)ⁿ⁺¹: 2.7319
- **n = 1000** — lower bound (1+1/n)ⁿ: 2.7169 / upper bound (1+1/n)ⁿ⁺¹: 2.7196

e = 2.71828… always lies between the two bounds, and the width narrows to about 1/n. This is an example of the advantage of **"squeezing from two sides"** seen in 7-3 applying equally to e.

**(2) Trapping directly with values of A.** ln 2.5 = 0.9163 < 1 < ln 3 = 1.0986, so 2.5 < e < 3; and ln 2.7 = 0.9933 < 1 < ln 2.8 = 1.0296, so **2.7 < e < 2.8**. Bisecting digit by digit in this way gives the value of e to several decimal places.

**(3) Figures on the series side.** The partial sums of e = Σ 1/m! are:

- **up to 1/6!** — partial sum: 2.71806 / difference from true value: 0.00023
- **up to 1/7!** — partial sum: 2.71825 / difference from true value: 0.000028
- **up to 1/8!** — partial sum: 2.71828 / difference from true value: 0.0000031

The series converges **far** faster than (1+1/n)ⁿ. (1+1/n)ⁿ is correct only to two decimal places even at n = 1000 (2.7169), while the series is correct to 4 places with just 8 terms (up to 1/7!).

**Try it.** For n = 4, what are (1+1/4)⁴ and (1+1/4)⁵? (Answer: 2.4414, 3.0518. So 2.44 < e < 3.06)

### 9-5. Connection with differentiation

From the inequality in 5-5,

$$\frac{h}{x+h}<A(x+h)-A(x)<\frac hx\quad\Longrightarrow\quad A'(x)=\frac1x$$

h/(x + h) < A(x + h) − A(x) < h/x  ⟹  A′(x) = 1/x

Differentiating the area function A gives 1/x, and this is the basis for the textbook approach today of defining ln x as ∫₁ˣ dt/t (the "definition used in modern textbooks" in 10-3). The general form of this fact (the fundamental theorem of calculus) is said to have been established by Newton and Leibniz after the work of Barrow (1670) and others.

---

## 10. Timeline and the Weight of the 1/x Area

### 10-1. Full timeline (● = directly related to the 1/x area)

- 1614 — Napier's logarithms
- 1617 — Briggs publishes common logarithms of 1 to 1000 [27]
- 1618 — A log table (radix table) appears in the appendix to the English translation. The logarithm of 10, 2302584, is Napier's tabulated value 23025842 shortened by one digit [6][45][46]
- 1622 — Speidell's natural logarithms of 1 to 1000
- 1624 — Briggs, *Arithmetica Logarithmica* (about 30,000 common logarithms to 14 decimal places) [27]
- 1647 — Saint-Vincent's area rule ●
- 1649 — Sarasa interprets it as a logarithm ●
- around 1657 — Brouncker's result ●
- 1659 — Mengoli, 'natural logarithm'
- 1661 — Huygens's examination ●
- around 1665 — Newton's calculations ●
- 1667 — Gregory's quadrature ●
- April 1668 — Brouncker's publication ● [29]
- 1667 — First two parts of Mercator's *Logarithmotechnia* (computation of common logarithms) published separately. A summary holds that Newton and Mercator each discovered the logarithmic series around this time ● [38]
- 1668 — Gregory, *Exercitationes Geometricae* (Halley states that the series of odd powers came from here) ● [43]
- 1668 — First publication of Mercator's series (independent discovery by Hudde and Newton is known; Wallis's review states the general series in symbols); 'natural logarithm' used in a journal commentary in August ● [11][39][40]
- 1695 — Halley publishes an arithmetical construction of logarithms (citing the series of Gregory and Speidell, presenting a faster series and a 60-digit value of ln 10) ● [43]
- 1727–1728 — Euler, notation e in an unpublished manuscript [31]
- 1731 — Notation e in a letter to Goldbach [31]
- 1736 — e first appears in print, in *Mechanica* [31]
- 1748 — Euler's systematization ● (connection)
- 1893 — The symbol ln

### 10-2. Background events

- 1617 — Briggs, *Logarithmorum Chilias Prima* (common logarithms) [27] / in this text: 4-3, repeated square roots
- 1635 — Cavalieri, *Geometria indivisibilibus* [32] / in this text: 3-1, basic method of quadrature
- late 1630s — Fermat's quadrature by geometric subdivision / in this text: 3-2 to 3-3 (written up around 1659 [24])
- 1656 — Wallis, *Arithmetica infinitorum* [33] / in this text: generalization of the quadrature of powers
- 1670 — Barrow, *Lectiones geometricae* [34] / in this text: 9-5, inverse relation of area and tangent

---

### 10-3. The weight of the 1/x area

- First numerical values → low
- Explanation of logarithmic properties → very high
- Series computation → very high
- The name 'hyperbolic logarithm' → high
- Definition used in modern textbooks → medium (coexists with the inverse-of-exponential approach)

**Summary:** The natural logarithm was not first born as a 'number' from the area under 1/x. Through this area, however, it was understood as a single function, computed, and given a name.

**Why it is assessed this way**

- Why the first values rate low → Chapter 4: the values of Napier, Briggs and Speidell were made from proportion and square roots, independently of area
- Why the explanation of properties rates high → Chapter 5: a single rectangle argument (dependence on ratio only) yields A(xy) = A(x) + A(y)
- Why series computation rates high → Chapter 7: the chain area → series → numbers, from the slow method of 7-1 to the fast series of 7-5 and 7-6
- Why the name rates high → Chapter 8, 6-1: when c = 1 the area is itself the logarithm
- Why the textbook definition is medium → 9-3, 9-5: the area definition (A′ = 1/x) and the exponential definition (a^ω = 1 + kω) meet at the same number e

---

### 10-4. Stories behind the timeline

**Briggs's first table (1617).** Briggs, who visited Napier and discussed changing the base to 10, published common logarithms of 1 to 1000 in 1617. The large table of 1624 gave 1–20,000 and 90,001–100,000 to 14 decimal places. [27]

**The logarithm of 10 in the 1618 appendix.** The appendix to the English translation of Napier's book contains a value corresponding to the logarithm of 10. Cajori writes it as 2302584 and the MAA commentary as 2.302585, almost the same as today's value ln 10 = 2.302585…. [6][45] 2302584 is explained not as a newly computed value but as Napier's tabulated 23025842 (with decimals 23025842.34) shortened by one digit. [46][47][48] That tabulated value is slightly smaller than theory because a computational error in the last number of Napier's second table was carried forward. [51] The author is unnamed, but from circumstances such as the multiplication sign ×, the term 'cathetus' and the cosine notation s*, Oughtred is almost certainly the author, and it is regarded as the first place the radix method was written down. [9][45][46] Cajori sees this small table as the first published natural logarithms, while Laporte sees it as an extension of Napier's short table. [45][46] For detailed evidence see 4-5.

**The owners of Mercator's series (1667–1668).** The first to publish it was Mercator, but Hudde and Newton are said to have reached it independently, and Huygens and Gregory are judged to have missed it by a single step. It was Wallis's review that wrote the general series in symbols. Before producing that series, Mercator himself made a table of common logarithms by inserting ten million geometric means. [38][39][40] Halley (1695) attributes the fast series using only odd powers to Gregory (1668) (7-6-1).

**Newton (1665).** A manuscript survives in which he computed the area under the hyperbola to 55 decimal places by adding terms of a series. [10]

**Gregory and Huygens (1667–1669).** Gregory obtained a common limit by alternately narrowing the areas of inscribed and circumscribed figures, and is counted as an early instance of speaking of the 'convergence' of sequences. In July 1668 Huygens published a critical review and a controversy followed. Huygens's main mathematical objections were valid, but his insinuation of plagiarism is judged to have been unfair. [30]

**Halley (1695).** Halley published in the *Philosophical Transactions* an arithmetical construction of logarithms without the hyperbola. He introduced the series of odd powers of Gregory and Speidell, claimed as his own a faster series for finding logarithms of primes, and corrected an error after the 18th digit in the 25-digit value of ln 10 that Gregory had obtained in 1667 from hyperbolic areas. [43]

**Brouncker (1668).** Brouncker's paper was read at the Royal Society in April 1668 and published in the *Philosophical Transactions*. [29] His series for ln 2 is 1 − 1/2 + 1/3 − 1/4 + ⋯ with terms grouped in pairs. [28]

**The name 'natural logarithm'.** The Latin logarithmus naturalis appears in Mengoli's book of 1659. Mercator used the term in a commentary in a journal in 1668. [11] Some sources present Mercator as first, but Mengoli's use is earlier. The symbol ln was used in Stringham's book of 1893. [21]

**Speidell's tables.** The 1619 table gives logarithms of trigonometric functions; the natural logarithms of 1 to 1000 appeared in an appendix to the 1622 edition. [16]

---

## 11. Further Reading: Why Is Only the Power −1 Exceptional?

### 11-1. Where the rule runs well and then stops

- p = 2 → (a³ − 1) / 3
- p = 1 → (a² − 1) / 2
- p = 0 → a − 1
- p = **−1** → **(a⁰ − 1) / 0 (cannot be used)**
- p = −2 → (a⁻¹ − 1) / (−1)

The graph of y = 1/x is perfectly fine and the area clearly exists. The area is there; only the formula has disappeared.

### 11-2. Approaching the gap

Putting p = −1 + h and a = 2, the area is (2ʰ − 1) / h.

- h = 1 → 1.0000
- h = 0.1 → 0.7177
- h = 0.01 → 0.6956
- h = 0.001 → 0.6934
- h → 0 → 0.6931… = ln 2

In general,

$$\lim_{h\to0}\frac{a^h-1}{h}=\ln a$$

lim(h→0) (aʰ − 1)/h = ln a

This is an explanation from today's point of view and does not mean that 17th-century scholars thought in this order.

- Putting h = 1/n, (2^(1/n) − 1)/(1/n) = n(2^(1/n) − 1), the **same expression** as the upper bound in 7-1. (The values for n = 8, 16, 32 are 0.7241, 0.7084, 0.7007)
- h = 0.1 in the list above is (2^0.1 − 1)/0.1 = 0.7177, which is "the gap in the power formula filled with p = −0.9".
- The limit exists because the upper and lower bounds of 3-3 and 7-1 squeeze to the same value.

### 11-3. How much was known in the 17th century?

- **Fermat** found the areas of various 'higher parabolas' and 'higher hyperbolas', but the case −1 was an exception to his method. [23] His treatise on quadrature dates from around 1659, was included in the collected works published by his son in 1679, and contains the first known proofs for the areas of higher parabolas and higher hyperbolas. [24]
- **Saint-Vincent** (1647) is regarded as the first to treat the exceptional y = 1/x successfully. [23] This is earlier than Fermat's treatise.
- Saint-Vincent's method was not a limit formula but the geometric property that intervals in geometric progression have equal areas. [3]

The two cases compare as follows.

- Area of a strip — p ≠ −1 (e.g. Fermat's geometric subdivision): shrinks as a geometric sequence (ratio rᵖ⁺¹) / p = −1: **all equal (r − 1)**
- Sum — p ≠ −1 (e.g. Fermat's geometric subdivision): closed form by the geometric series formula / p = −1: no closed form, proportional to the number n
- Form of the area — p ≠ −1 (e.g. Fermat's geometric subdivision): power function xᵖ⁺¹/(p+1) / p = −1: a new function proportional to the number n = logarithm
- Scaling — p ≠ −1 (e.g. Fermat's geometric subdivision): multiplied by kᵖ⁺¹ / p = −1: multiplied by 1 (unchanged)

So the place where Fermat's method got stuck was precisely **the entrance to a new function**, and Saint-Vincent in effect opened that entrance with the single sentence "the areas are equal".

### 11-4. Further material

- History of the integral formula for powers → [23] Cavalieri's quadrature formula
- Fermat's method of quadrature (research paper) → [24] Paradís, Pla, Viader, "Fermat's method of quadrature"
- How Fermat integrated xⁿ (accessible explanation) → [25] Strogatz's appendix
- Classical quadrature of the 1/x area → [3] Winstein's lecture material
- How Euler settled on e → [12] *Introductio*, Chapter 7
- Original paper on Brouncker's series → [13] Phil. Trans. vol. 3, no. 34
- Commentary on Brouncker and Wallis → [14] Colby lecture notes
- Newton's manuscript on computing logarithms → [10] Bucknell material

### 11-5. Try it yourself

1. Explain with a picture why the area from 1 to 3 equals the area from 2 to 6.
2. What value does (10ʰ − 1) / h approach as h decreases? (Answer: ln 10 ≈ 2.302585. Almost the same number as the value 2302584 in the 1618 appendix.)

3. Show that the area of the rectangle depends only on (the ratio of the endpoints). (Hint: step 2 of 5-1. Since the height is 1/x, width × height = (x₂ − x₁)/x₁ = x₂/x₁ − 1)
4. From A(xy) = A(x) + A(y), derive in turn A(1) = 0, A(1/x) = −A(x), A(xⁿ) = nA(x).
5. Given A(2) = 0.6931, find A(8), A(1/4), A(√2). (Answer: 2.0794, −1.3863, 0.3466)
6. Compute the sum of the first 4 terms of Brouncker's series and compare with the value corrected by the trapezoidal average L_N + 1/(4N). (Answer: 0.6345 → 0.6970. True value 0.6931)
7. Find ln(81/80) to three terms by substituting x = 0.0125 in the series for ln(1+x). (Answer: about 0.0124225)
8. Using (c) of 9-3, explain why the statement that the area under y = 1/x from 1 to e is 1 and e = lim(1+1/n)ⁿ say the same thing.
9. Challenge: show that 1/(2·3) + 1/(4·5) + 1/(6·7) + … = 1 − ln 2 by the same method as 7-2-1. (Hint: 1/(2k(2k+1)) = 1/(2k) − 1/(2k+1) = ∫₀¹ x^(2k−1)(1−x) dx)

### 11-6. One step further: proving the limit by area

The limit in 11-2 is proved by comparing sizes of areas. Let x > 1, h > 0. On the interval from 1 to x we have t ≥ 1, so

$$t^{-1-h}\le t^{-1}\le t^{-1+h}$$

t⁻¹⁻ʰ ≤ t⁻¹ ≤ t⁻¹⁺ʰ

Finding the areas under the three curves,

$$\frac{1-x^{-h}}{h}\le\ln x\le\frac{x^h-1}{h}$$

(1 − x⁻ʰ)/h ≤ ln x ≤ (xʰ − 1)/h

The left value is the right value multiplied by x⁻ʰ. As h → 0, x⁻ʰ → 1 and the right value stays bounded, so the difference goes to 0 and both squeeze to ln x.

The values for x = 2 are:

- h = 0.1 → 0.6697 ≤ ln 2 ≤ 0.7177
- h = 0.01 → 0.6908 ≤ ln 2 ≤ 0.6956
- h = 0.001 → 0.6929 ≤ ln 2 ≤ 0.6934

Putting h = 1/n gives exactly the inequality of 7-1. For 0 < x < 1, apply it to 1/x and change the sign.

### 11-7. Solutions to exercises (nos. 1, 3, 4, 8, 9)

- **No. 1:** 2→6 is 1→3 stretched horizontally by 2 and pressed vertically to half. The factors 2 and 1/2 cancel, so the areas are equal.
- **No. 3:** The outer rectangle is (x₂ − x₁) × 1/x₁ = x₂/x₁ − 1, and the inner one is (x₂ − x₁) × 1/x₂ = 1 − x₁/x₂. Both are determined by the ratio x₂/x₁ alone.
- **No. 4:** Putting x = y = 1 gives A(1) = 2A(1), so A(1) = 0. Putting y = 1/x gives A(1/x) = −A(x). Using the product law repeatedly, A(xⁿ) = nA(x) for natural numbers n.
- **No. 8:** 9-3 showed that A((1 + 1/n)ⁿ) → 1. There is only one number with area 1 and A is a continuous increasing function, so (1 + 1/n)ⁿ goes to that number e.
- **No. 9:** Each term is ∫₀¹ x^(2k−1)(1 − x) dx. Adding over all k = 1, 2, 3, … gives ∫₀¹ x(1 − x)/(1 − x²) dx = ∫₀¹ x/(1 + x) dx = 1 − ln 2 ≈ 0.3069.

---

## Sources


1. https://en.wikipedia.org/wiki/Gr%C3%A9goire_de_Saint-Vincent
2. https://en.wikipedia.org/wiki/Hyperbolic_angle
3. https://vilas.us/mathnotes/osutalks/ReadingClassics_QuadratureOfTheHyperbola.pdf
4. https://handwiki.org/wiki/Biography:Alphonse_Antonio_de_Sarasa
5. https://en.wikipedia.org/wiki/Hyperbolic_sector
6. https://www.maa.org/book/export/html/117319
7. https://en.wikipedia.org/wiki/Natural_logarithm
8. R. P. Burn, *Historia Mathematica* 28 (2001) 1–17: https://de.scribd.com/document/394626821/Sarasa
9. https://mathshistory.st-andrews.ac.uk/HistTopics/e/
10. https://www.departments.bucknell.edu/history/carnegie/newton/logarithm.html
11. https://mathshistory.st-andrews.ac.uk/Miller/mathword/n/
12. http://faculty.washington.edu/etou/eulersoc/documents/Euler-Introductio_Ch7.pdf
13. https://en.wikisource.org/wiki/Philosophical_Transactions_of_the_Royal_Society_(1665-1886)/Volume_3/Number_34
14. https://personal.colby.edu/personal/g/gwmelvin/past/122bsp18/WallisBrouncker.pdf
15. https://www.litres.ru/book/cajori-florian/william-oughtred-24174044/chitat-onlayn/?page=4
16. https://www.proofwiki.org/wiki/Book:John_Speidell/New_Logarithmes/Second_Edition
17. https://ir.library.oregonstate.edu/downloads/gm80j011t
18. https://en.wikipedia.org/wiki/Alphonse_Antonio_de_Sarasa
19. https://studenttheses.uu.nl/bitstream/handle/20.500.12932/48547/definitieve%20scriptie%20Esperance.pdf?sequence=1&isAllowed=y
20. https://en.wikipedia.org/wiki/Timeline_of_calculus_and_mathematical_analysis
21. https://pballew.blogspot.com/2025/03/logarithms-from-math-terms-notes.html
22. https://ifsa.my/articles/e-the-irrationally-essential-eulers-number/
23. https://en.wikipedia.org/wiki/Cavalieri%27s_quadrature_formula
24. https://www.numdam.org/item/RHM_2008__14_1_5_0/
25. https://steven-strogatz.squarespace.com/s/Appendix-1-How-Fermat-integrated-the-power-functions-sjhg.pdf
26. https://locomat.loria.fr/briggs1624/briggs1624doc.pdf
27. https://en.wikipedia.org/wiki/History_of_logarithms
28. https://www.newtonproject.ox.ac.uk/view/texts/normalized/NATP00352
29. https://pictures.royalsociety.org/image-rs-19013
30. https://mathshistory.st-andrews.ac.uk/Biographies/Gregory.html
31. https://komal.hu/cikkek/2004-ang/e.e.shtml
32. https://www.tau.ac.il/~corry/teaching/toldot/download/Andersen.pdf
33. https://royalsocietypublishing.org/rsnr/article/72/4/469/48663/Geometry-religion-and-politics-context-and
34. https://arxiv.org/pdf/1111.6145
35. https://www.rechenschieber.org/Oughtred.pdf
36. https://locomat.loria.fr/napier/napier1619construction.pdf
37. https://www.e-rara.ch/download/pdf/1203574.pdf
38. https://www.cambridge.org/core/books/abs/sherlock-holmes-in-babylon/on-the-discovery-of-the-logarithmic-series-and-its-development-in-england-up-to-cotes/3A00886BB17A69F8F6803C290DF87A45
39. https://en.wikipedia.org/wiki/Mercator_series
40. https://msuweb.montclair.edu/~bald/files/LeibBernLogs.pdf
41. https://archives.collections.ed.ac.uk/agents/people/128?page=20
42. https://www.nature.com/articles/229463a0.pdf
43. E. Halley, "A most compendious and facile method for constructing the logarithms," *Philosophical Transactions* 19 (1695): https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-102280/
44. M. Dehn, E. D. Hellinger, "Certain Mathematical Achievements of James Gregory," *American Mathematical Monthly* 50 (1943): https://www.math.unipd.it/~alvise/TALKS/LINCEI/ALTRO/GREGORY/_Certain%20Mathematical%20Achievements%20of%20James%20Gregory.pdf
45. F. Cajori, *William Oughtred* (1916), Project Gutenberg: https://www.gutenberg.org/files/46815/46815-h/46815-h.htm
46. D. Laporte, The Radix Method: https://archived.hpcalc.org/laporte/The%20Radix%20Method.htm
47. https://en.wikipedia.org/wiki/Mirifici_Logarithmorum_Canonis_Descriptio
48. https://en.wikiquote.org/wiki/History_of_logarithms
49. https://mathshistory.st-andrews.ac.uk/Miller/mathsym/geometry
50. https://www.math.mcgill.ca/gantumur/math387w18/power.pdf
51. E. W. Hobson, *John Napier and the Invention of Logarithms, 1614* (Cambridge, 1914): https://jscholarship.library.jhu.edu/server/api/core/bitstreams/cc20e0e6-26e8-4c2f-9385-8c3c17f184a3/content
52. Napier, *Mirifici Logarithmorum Canonis Constructio*, §52–53 (English translation, Wikisource): https://en.wikisource.org/wiki/The_Construction_of_the_Wonderful_Canon_of_Logarithms/The_Construction
