# Geometric Sequences and Geometric Series: General Term and Sum [AS.2]


---

## Introduction: Arithmetic and geometric are exact opposites in their "constant term"

The conclusion of AS.1 was this.

- General term of an arithmetic sequence: aₙ = dn + b → **has a constant term b**
- Sum of an arithmetic sequence: Sₙ = An² + Bn → **has no constant term**

For geometric sequences, this relationship is flipped exactly.

- General term of a geometric sequence: aₙ = (a/r)·rⁿ → **has no constant term** (a pure exponential function)
- Sum of a geometric sequence: Sₙ = A·rⁿ + B → **has a constant term** (B = −A)

The main thread of this article is this single pair of symmetries. Everything else (the translation dictionary, logarithms, recurrences) is a process of confirming this symmetry from several directions.

---

## Step 0. Warm-up

### 0-1. Terminology

All examples use the sequence 3, 6, 12, 24, ….

- **Geometric sequence**: a sequence in which a term divided by the term before it is always the same value (×2 repeating)
- **Common ratio r**: that constant ratio (e.g. r = 2). The common ratio is not 0.
- **First term a**: the very first term (e.g. 3)
- **General term aₙ**: an expression giving the n-th term in terms of n
- **Sₙ**: the sum from the first term through the n-th term
- **Geometric mean (middle term)**: the middle number b when three numbers a, b, c form a geometric sequence in that order

> **How to read it**: aₙ is not "a times n"; it is a label meaning "the n-th term." rⁿ is the value of r multiplied n times.

### 0-2. Prerequisite: laws of exponents

- rᵐ × rⁿ = rᵐ⁺ⁿ
- (rᵐ)ⁿ = rᵐⁿ
- r⁰ = 1

Almost every calculation in this article is finished by these three lines. For example, the whole idea is "multiplying r three times and then four more times is multiplying seven times."

### 0-3. Translation dictionary: additive world ↔ multiplicative world

First, here is a one-page view of how what you learned in AS.1 appears in the multiplicative world.

- Common difference d (the value added) ↔ common ratio r (the value multiplied)
- General term a + (n−1)d ↔ a·rⁿ⁻¹ ("add (n−1) times" ↔ "multiply (n−1) times")
- Arithmetic mean 2b = a + c ↔ geometric mean b² = ac
- Centered on the middle: b−d, b, b+d ↔ b/r, b, br
- If the indices have the same sum, the **sums** are equal ↔ if the indices have the same sum, the **products** are equal
- d = 0 is the exception (the sum is linear) ↔ r = 1 is the exception (the denominator of the sum formula is 0)
- Sₙ = An² + Bn (no constant term) ↔ Sₙ = A·rⁿ + B (B = −A)
- Difference of partial sums Sₙ − Sₘ ↔ ratio and difference of partial sums (Step 6)

The last lines of this dictionary are the main subject of this article.

---

## Step 1. General term: try it with 7, then change to n — "6 is 7−1"

**Key point**: For the general term, the number of multiplications is (n−1). For the 7th term, there are 6 multiplications.

 

Let's find the 7th term of 3, 6, 12, … (a = 3, r = 2). If we also write each term in the form "3 × a power of 2," you can see at a glance how the exponent grows.

```
 a₁ → a₂ → a₃ → a₄ → a₅ → a₆ → a₇
 3    6    12   24   48   96   192
 3·2⁰ 3·2¹ 3·2² 3·2³ 3·2⁴ 3·2⁵ 3·2⁶
   ×r   ×r   ×r   ×r   ×r   ×r      ← ×r six times = (7−1) times
```

a₇ = 3 × 2⁶ = 192

Look at the third line. The first term a₁ is 3·2⁰ (not yet multiplied even once), and each step the exponent grows by 1, so **the exponent of the 7th term is 6, not 7**. It is like climbing from the 1st floor to the 7th floor: you climb the stairs 6 times.

If we add one more line with letters, the general term appears directly. (3 → a, 2 → r)

```
 a₁ → a₂ → a₃ → a₄ → a₅ → a₆ → a₇
 3·2⁰ 3·2¹ 3·2² 3·2³ 3·2⁴ 3·2⁵ 3·2⁶     (when a = 3, r = 2)
 a·r⁰ a·r¹ a·r² a·r³ a·r⁴ a·r⁵ a·r⁶     (general a, r)
```

Now erase the 7 and write n, and you have the general term. (exponent 6 of a₇ = 7 − 1 → exponent n − 1 of aₙ)

> **aₙ = a·rⁿ⁻¹**

For arithmetic sequences it is "**add** (n−1) times"; for geometric sequences it is "**multiply** (n−1) times." Only one operation has changed.

### How to find the common ratio

What was d = aₙ₊₁ − aₙ becomes division in the multiplicative world.

> **r = aₙ₊₁ / aₙ**

### Solving by the distance between terms (without the first term)

From a₂ to a₅ is 3 steps, so ×r happens 3 times. Therefore **a₅ = a₂ · r³**. In general, write it like this.

> **aₘ = aₖ · r^(m−k)**

AS.1's "from which term to which term, number of steps × d" has become "a power of r with that number of steps."

### Example 1-A

**Problem.** In a geometric sequence {aₙ}, a₂ = 6 and a₅ = 48. What is the value of a₈?

1. **Read**: The 2nd term is 6 and the 5th term is 48. We want the 8th term.
2. **Set up**: From a₂ to a₅ is 3 steps, so r³ = 48/6 = 8.
3. **Calculate**: r = 2. From a₅ to a₈ is also 3 steps, so a₈ = a₅ · r³ = 48 × 8 = **384**.
4. **Check**: The first term is a₂/r = 3, so the sequence is 3, 6, 12, 24, 48, 96, 192, **384**.
5. **Tip**: Since r³ already came out as 8, you can go straight to a₈ = 48 × 8 without finding r separately.

> **Common mistake ①: using n instead of (n−1)**
> Wrong solution: The first term is 3 and the common ratio is 2, so a₈ = 3 × 2⁸ = 768.
> Where it went wrong: Up to the 8th term, there are **7** multiplications. The correct value is 3 × 2⁷ = 384. 768 is the 9th term.

### Practice Problem 1

**Problem.** In a geometric sequence {aₙ} whose terms are all positive, a₃ = 12 and a₅ = 48. What is the value of a₈?

**Solution**

1. **Read**: The 3rd term is 12, the 5th term is 48, and all terms are positive.
2. **Set up**: From a₃ to a₅ is 2 steps, so r² = 48/12 = 4.
3. **Calculate**:
   - If r² = 4, then r = 2 or r = −2. But since all terms are positive, **r = 2**.
   - From a₅ to a₈ is 3 steps, so a₈ = 48 × 2³ = **384**.
4. **Check**: The first term is 12/r² = 3, and the sequence is 3, 6, 12, 24, 48, 96, 192, 384. a₃ = 12, a₅ = 48 ✔
5. **Tip**: Solving a square gives two signs. Conditions like "all terms are positive" or "the common ratio is positive" serve to pick one of the two.

> **Common mistake ②: writing only r = 2 from r² = 4 (or leaving ± as it is)**
> Without a condition, r = −2 is also possible. Then a₈ = 48 × (−8) = −384, giving two answers. If there is a condition, you must choose one; if there is no condition, you must examine both cases.

**Answer: 384**

---

## Step 2. Sum: this time it's "7, not 6"

**Key point**: The sum Sₙ involves rⁿ. It is one step off from rⁿ⁻¹ in the general term.

### Easy explanation ① With numbers first (all 7 terms, nothing omitted)

Let S₇ be the sum of the first 7 terms of 3, 6, 12, …. We write each term in two ways: as a number and as "3 × a power of 2." (The first term 3 is 3·2⁰.)

```
  S₇ = 3    + 6    + 12   + 24   + 48   + 96   + 192
     = 3·2⁰ + 3·2¹ + 3·2² + 3·2³ + 3·2⁴ + 3·2⁵ + 3·2⁶
```

Now write 2S₇, which is multiplied by the common ratio 2, directly below, **shifted by one place**. Since every term was multiplied by 2, each exponent goes up by one.

```
  S₇ = 3    + 6    + 12   + 24   + 48   + 96   + 192
     = 3·2⁰ + 3·2¹ + 3·2² + 3·2³ + 3·2⁴ + 3·2⁵ + 3·2⁶

 2S₇ =        6    + 12   + 24   + 48   + 96   + 192  + 384
     =        3·2¹ + 3·2² + 3·2³ + 3·2⁴ + 3·2⁵ + 3·2⁶ + 3·2⁷
```

Line them up vertically. From 3·2¹ to 3·2⁶, **6 terms are exactly the same above and below.** The only term that appears just on the upper line is the first 3·2⁰ (= 3), and the only term just on the lower line is the last 3·2⁷ (= 384).

So when you subtract the upper from the lower, the 6 middle terms all cancel and only the two ends remain.

```
2S₇ − S₇ = 3·2⁷ − 3·2⁰ = 384 − 3 = 381
```

Here **384 = 3 × 2⁷**. In the general term the exponent was 6, but **in the sum the exponent is 7**. This is because 384 is the last term 192 = 3·2⁶ multiplied by the common ratio one more time.

### Easy explanation ② With letters (all 7 terms for n = 7, nothing omitted)

Now replace 3 with a and 2 with r and do the same thing. Don't change to n yet; write out all 7 terms.

```
  S₇ = a   + ar  + ar² + ar³ + ar⁴ + ar⁵ + ar⁶
 rS₇ =       ar  + ar² + ar³ + ar⁴ + ar⁵ + ar⁶ + ar⁷
```

It has exactly the same shape as with numbers. From ar to ar⁶, 6 terms are the same above and below; only a (= ar⁰) remains on top and only ar⁷ on the bottom.

```
rS₇ − S₇ = ar⁷ − a      →      (r − 1)S₇ = a(r⁷ − 1)
```

Now erase the 7 and write n. Since the last term ar⁶ = arⁿ⁻¹, the last term of the shifted expression is arⁿ.

```
  Sₙ = a + ar + ar² + ⋯ + arⁿ⁻¹
 rSₙ =     ar + ar² + ⋯ + arⁿ⁻¹ + arⁿ
```

Since rSₙ − Sₙ = arⁿ − a, we have (r−1)Sₙ = a(rⁿ−1), and

> **Sₙ = a(rⁿ − 1)/(r − 1)** (r ≠ 1)

### Memory aid: "terms use (n−1), sums use n"

- Term: aₙ = a·rⁿ⁻¹ → multiply (n−1) times
- Sum: Sₙ = a(rⁿ − 1)/(r − 1) → rⁿ appears

### Choosing the convenient form

- If r > 1, a(rⁿ − 1)/(r − 1) is convenient (numerator and denominator are positive).
- If r < 1, a(1 − rⁿ)/(1 − r) is convenient.
- The two expressions are the same expression, with −1 multiplied into numerator and denominator.

### r = 1 is the exception

If r = 1, the denominator is 0, so the formula cannot be used. In this case it is the same number a added n times, so **Sₙ = na**. It is the exception in the same position as d = 0 for arithmetic sequences (where the sum becomes linear).

### Sum over a range

For a sum like Σ(k=4 to 8), the starting term becomes the new "first term." The number of terms is (end − start + 1). The common ratio stays the same.

### Example 2-A

**Problem.** What is the sum S₆ of the first 6 terms of the geometric sequence with first term 2 and common ratio 3?

1. **Read**: a = 2, r = 3, n = 6.
2. **Set up**: S₆ = 2(3⁶ − 1)/(3 − 1)
3. **Calculate**: Since 3⁶ = 729, S₆ = 2 × 728/2 = **728**.
4. **Check**: 2 + 6 + 18 + 54 + 162 + 486 = 728 ✔
5. **Tip**: Before calculating, memorize it in words: "last term × r − first term, then divide by (r−1)." Then you can recover the formula even if you forget it. Last term 486 × 3 = 1458, 1458 − 2 = 1456, 1456/2 = 728.

### Practice Problem 2-1

**Problem.** For the geometric sequence with first term 1 and common ratio 2, what is the natural number n for which Sₙ first exceeds 1000?

**Solution**

1. **Read**: Find the **smallest** n such that Sₙ > 1000.
2. **Set up**: Sₙ = 1 × (2ⁿ − 1)/(2 − 1) = 2ⁿ − 1, so 2ⁿ − 1 > 1000, i.e. 2ⁿ > 1001.
3. **Calculate**:
   - 2⁹ = 512 → S₉ = 511 (1000 or less)
   - 2¹⁰ = 1024 → S₁₀ = 1023 (exceeds 1000)
   - Therefore n = **10**.
4. **Check**: The terms are positive, so Sₙ keeps increasing. Since S₉ = 511 < 1000 < 1023 = S₁₀, n = 10 is the first.
5. **Tip**: It is handy to memorize the table of powers of 2 (2, 4, 8, 16, 32, 64, 128, 256, 512, 1024). Checking both sides of the threshold (9 and 10) is safe.

**Answer: 10**

### Practice Problem 2-2

**Problem.** What is the value of Σ(k=4 to 8) 3·2^(k−1)?

**Solution**

1. **Read**: Add the general term 3·2^(k−1) from k = 4 to 8. The start is not 1.
2. **Set up**: The starting term, at k = 4, is 3·2³ = 24, the common ratio is 2, and the number of terms is 8 − 4 + 1 = **5**.
3. **Calculate**: 24 × (2⁵ − 1)/(2 − 1) = 24 × 31 = **744**.
4. **Check**: 24 + 48 + 96 + 192 + 384 = 744 ✔. Or (sum of terms 1–8) − (sum of terms 1–3) = 3 × 255 − 3 × 7 = 765 − 21 = 744 ✔
5. **Tip**: When the start is not 1, you can use "(larger range) − (smaller range)" or treat "the starting term as the new first term." Check the two methods against each other.

> **Common mistake ③: counting the number of terms as 8 − 4 = 4**
> Both endpoints are included, so there are 5 (the same mistake as mistake ② in AS.1).

**Answer: 744**

---

## Step 3. Geometric mean and the "index law for products"

**Key point**: Everything done with "sums" for arithmetic sequences is done with "products" for geometric sequences.

### Geometric mean

If a, b, c form a geometric sequence in this order, then b/a = c/b, so

> **b² = ac**

This is the multiplicative version of the arithmetic mean 2b = a + c. The **square** of the middle term is the **product** of the neighboring terms. Example: in 3, 6, 12, 6² = 36 = 3 × 12.

> **Caution**: b² = ac does not necessarily mean a geometric sequence. 0, 0, 5 satisfies 0² = 0 × 5 but is not a geometric sequence. The premise that the common ratio is not 0 is needed. Also, since b = ±√(ac) are both possible, be sure to check the sign conditions of the terms.

### How to set up three numbers: b/r, b, br

Just as for arithmetic sequences we set "middle b, neighbors b − d and b + d," for geometric sequences we set "middle b, neighbors **b/r and br**." The biggest advantage is that the product simplifies directly to b³.

### Index product law

> **If p + q = r + s, then aₚ · a_q = aᵣ · aₛ**

Reason: aₚ · a_q = a·r^(p−1) × a·r^(q−1) = **a²·r^(p+q−2)**. This value is determined only by the **sum** of the indices p + q. (The proof structure is identical to AS.1's "if the sums of indices are equal, the sums are equal.")

Example: since 3 + 9 = 6 + 6, a₃ · a₉ = a₆ · a₆ = a₆².

The product of an odd number of consecutive terms is **the middle term raised to the number of terms**. a₄·a₅·a₆ = a₅³, a₃·a₄·a₅·a₆·a₇ = a₅⁵. (This is the multiplicative version of AS.1's "sum of an odd number of terms = middle term × count.")

> **Caution**: Both sides must have the same number of terms. a₃ · a₉ = a₁₂ is wrong.

### Example 3-A

**Problem.** In a geometric sequence {aₙ} whose terms are all positive, a₃ · a₉ = 144 and a₄ = 3. What is the value of a₇?

1. **Read**: We know the product of a₃ and a₉ and the value of a₄, and want a₇.
2. **Set up**: Since 3 + 9 = 6 + 6, a₃ · a₉ = a₆² = 144.
3. **Calculate**:
   - Since all terms are positive, a₆ = 12.
   - From a₄ = 3 to a₆ = 12 is 2 steps, so r² = 4, and since it is positive, r = 2.
   - a₇ = a₆ × r = 12 × 2 = **24**.
4. **Check**: a₄ = 3, a₅ = 6, a₆ = 12, a₇ = 24, and going backward, a₃ = 3/2 and a₉ = 3 × 2⁵ = 96, so a₃ · a₉ = 1.5 × 96 = 144 ✔
5. **Tip**: When a product of two terms with equal index sums appears, convert it to "the square of the middle term" to avoid simultaneous equations.

### Practice Problem 3

**Problem.** Three numbers forming a geometric sequence have sum 21 and product 216. Find these three numbers.

**Solution**

1. **Read**: Both the sum and the product are given. Set the three numbers as b/r, b, br.
2. **Set up**: The product (b/r) · b · (br) = **b³ = 216**, so b = 6. The sum is 6/r + 6 + 6r = 21, so 6/r + 6r = 15.
3. **Calculate**:
   - Multiply both sides by r: 6 + 6r² = 15r → 6r² − 15r + 6 = 0 → 2r² − 5r + 2 = 0 → (2r − 1)(r − 2) = 0
   - r = 2 or r = 1/2.
   - If r = 2, the three numbers are **3, 6, 12**. If r = 1/2, they are **12, 6, 3**.
4. **Check**: 3 + 6 + 12 = 21 ✔, 3 × 6 × 12 = 216 ✔
5. **Tip**: The two answers are the same three numbers in reverse order. When the product is given, b³ comes out immediately, so the shortest order is to fix the middle term first and then solve for the rest. (This is the same strategy as "middle term ± d" in AS.1 Practice Problem 9.)

**Answer: 3, 6, 12 (in any order)**

---

## Step 4. The constant term of the sum: a geometric sequence must have a constant −A attached to A·rⁿ (the "huh?" point)

**Key point**: The sum of a geometric sequence has the form Sₙ = A·rⁿ + B, and for it to be a geometric sequence from the first term, we need **B = −A**.

### Easy explanation: rewriting the sum formula

Splitting Sₙ = a(rⁿ − 1)/(r − 1) into two parts gives

```
Sₙ = [a/(r−1)]·rⁿ  −  [a/(r−1)]
       └── A·rⁿ ──┘    └── −A ──┘
```

Letting A = a/(r − 1), we get **Sₙ = A·rⁿ − A**. The coefficient of rⁿ and the constant term have the same absolute value and opposite signs.

### Intuition: why must there be a constant term

We need S₀ = 0 (the sum of nothing). Putting n = 0 into rⁿ gives r⁰ = 1, so A·1 + B = 0, i.e. B = −A. This is for the same reason that, for arithmetic sequences, "it is n × (linear expression), so it is 0 at n = 0"; for exponential functions the value at n = 0 becomes 1, so a constant term becomes necessary.

### Proof: reading it backward

Suppose Sₙ = A·rⁿ + B is given, and let us see what condition is needed for this sequence to be a geometric sequence **from the first term**.

- **n ≥ 2**: aₙ = Sₙ − Sₙ₋₁ = A·rⁿ − A·rⁿ⁻¹ = **A(r − 1)·rⁿ⁻¹** (B disappears)
  → This is the general term of a geometric sequence with first term A(r−1) and common ratio r.
- **n = 1**: a₁ = S₁ = **Ar + B**

For it to be a geometric sequence from the first term, a₁ must equal the value A(r−1) obtained by putting n = 1 into the above expression.

```
Ar + B = A(r − 1) = Ar − A   →   B = −A
```

Therefore the condition is **A + B = 0**. (It has exactly the same structure as AS.1's "check n = 1 separately.")

### What if B ≠ −A?

From the second term on it is a geometric sequence, and only the first term is off. Find a₁ = Ar + B separately, and use the formula A(r−1)rⁿ⁻¹ from a₂ on. This corresponds to "an arithmetic sequence from the second term" in AS.1.

### Example 4-A

**Problem.** The sum of the first n terms of a sequence {aₙ} is Sₙ = 3·2ⁿ + k. When this sequence is a geometric sequence from the first term, find the constant k and a₁₀.

1. **Read**: The sum has a constant term k, and we look for the condition for it to be a geometric sequence from the first term.
2. **Set up**:
   - n ≥ 2: aₙ = Sₙ − Sₙ₋₁ = 3·2ⁿ − 3·2ⁿ⁻¹ = 3·2ⁿ⁻¹(2 − 1) = **3·2ⁿ⁻¹**
   - n = 1: a₁ = S₁ = 6 + k
3. **Calculate**: Putting n = 1 into the above formula gives 3·2⁰ = 3, so 6 + k = 3, **k = −3**. The general term is aₙ = 3·2ⁿ⁻¹, so a₁₀ = 3 × 2⁹ = **1536**.
4. **Check**: Sₙ = 3·2ⁿ − 3. S₁ = 3, S₂ = 9, S₃ = 21, so a₁ = 3, a₂ = 6, a₃ = 12, a geometric sequence with ratio 2. Also A = 3, B = −3, so A + B = 0 ✔
5. **Tip**: As soon as you see the problem, first check "in the form Sₙ = A·rⁿ + B, is A + B = 0?" and k comes out right away. k = −3 comes straight from the coefficient 3 of 3·2ⁿ, without calculation.

> **Common mistake ④: not checking n = 1**
> Wrong solution: aₙ = Sₙ − Sₙ₋₁ = 3·2ⁿ⁻¹, so this sequence is geometric and k can be anything.
> Where it went wrong: Sₙ − Sₙ₋₁ can be used **only for n ≥ 2**. You must find a₁ = S₁ = 6 + k separately and compare it with 3 to get k = −3.

### Practice Problem 4

**Problem.** The sum of the first n terms of a sequence {aₙ} is Sₙ = 3ⁿ⁺¹ + k. When {aₙ} is a geometric sequence from the first term, find the constant k and the common ratio. Also, show that if k = 0, then a₁, a₂, a₃ do not form a geometric sequence.

**Solution**

1. **Read**: The exponent of the sum is n + 1. Since 3ⁿ⁺¹ = 3·3ⁿ, A = 3.
2. **Set up**:
   - n ≥ 2: aₙ = Sₙ − Sₙ₋₁ = 3ⁿ⁺¹ − 3ⁿ = 3ⁿ(3 − 1) = **2·3ⁿ**
   - n = 1: a₁ = S₁ = 9 + k
3. **Calculate**:
   - Putting n = 1 into 2·3ⁿ gives 6, so 9 + k = 6, **k = −3**. Then aₙ = 2·3ⁿ, with common ratio **3**.
   - If k = 0, then a₁ = 9, a₂ = 2·3² = 18, a₃ = 2·3³ = 54. 18/9 = 2 and 54/18 = 3, so the ratios differ and it is not a geometric sequence (it is geometric from the second term).
4. **Check**: When k = −3, S₁ = 6, S₂ = 24, S₃ = 78, so the terms are 6, 18, 54 with common ratio 3 ✔. Also 3ⁿ⁺¹ − 3 = 3·3ⁿ − 3, so A + B = 3 − 3 = 0 ✔
5. **Tip**: When the exponent has n + 1 as in 3ⁿ⁺¹, you must expand it as 3·3ⁿ and read A = 3. For A + B = 0, the constant term must be −3.

**Answer: k = −3, common ratio 3**

---

## Step 5. Taking logarithms turns geometric into arithmetic

**Key point**: Taking the logarithm of a positive geometric sequence gives an arithmetic sequence with common difference log r. The world of products is translated into the world of sums.

### Easy explanation

Taking the logarithm of a geometric sequence aₙ = a·rⁿ⁻¹ with all terms positive gives, by the properties of logarithms,

```
log aₙ = log a + (n−1)·log r
```

This is the general term of an **arithmetic sequence with first term log a and common difference log r**.

- Common ratio r of the geometric sequence ↔ common difference **log r** of the arithmetic sequence
- Multiplication in the geometric sequence ↔ addition in the arithmetic sequence

Example: taking log₂ of aₙ = 2·4ⁿ⁻¹ (2, 8, 32, …) gives 1, 3, 5, …, with common difference 2 = log₂4.

> **Premise**: Logarithms are defined only for positive numbers. If a term is negative or 0, this cannot be used (it cannot be applied to a sequence with a negative common ratio).

### The product Pₙ and a quadratic

Let the product of the first n terms be Pₙ = a₁a₂⋯aₙ. By the index product law and the laws of exponents,

```
Pₙ = aⁿ · r^(0+1+2+⋯+(n−1)) = aⁿ · r^(n(n−1)/2)
```

Taking the logarithm of both sides gives

```
log Pₙ = n·log a + [n(n−1)/2]·log r
       = (log r / 2)·n² + (log a − log r / 2)·n
```

This is a **quadratic in n with no constant term**. It has the same form as AS.1's Sₙ = An² + Bn, and the common difference corresponds to d = log r. That is, **the logarithm of a product is the sum of an arithmetic sequence**.

### Example 5-A

**Problem.** In a geometric sequence {aₙ} whose terms are all positive, log₂a₂ = 3 and log₂a₅ = 9. What is the value of a₈?

1. **Read**: Since logarithm values are given, solve using the arithmetic sequence obtained by taking logarithms.
2. **Set up**: Let bₙ = log₂aₙ; then {bₙ} is an arithmetic sequence. b₂ = 3, b₅ = 9.
3. **Calculate**:
   - From b₂ to b₅ is 3 steps, so 3d = 9 − 3 = 6, d = 2.
   - b₈ = b₅ + 3d = 9 + 6 = 15, so log₂a₈ = 15, **a₈ = 2¹⁵ = 32768**.
4. **Check**: Since d = log₂r = 2, r = 4. a₂ = 2³ = 8, a₅ = 8 × 4³ = 512 = 2⁹ ✔, a₈ = 512 × 64 = 32768 ✔
5. **Tip**: For "geometric sequence problems with logs," first translate into an arithmetic sequence and then solve using the AS.1 method.

### Practice Problem 5-1

**Problem.** In a geometric sequence {aₙ} whose terms are all positive, if a₃ · a₇ = 729, what is the value of Σ(k=1 to 9) log₃aₖ?

**Solution**

1. **Read**: A sum of logarithms is the logarithm of a product.
2. **Set up**: Σ log₃aₖ = log₃(a₁a₂⋯a₉), and by the index product law (the product of an odd number of consecutive terms is the middle term raised to the number of terms), a₁a₂⋯a₉ = a₅⁹.
3. **Calculate**:
   - Since 3 + 7 = 5 + 5, a₃ · a₇ = a₅² = 729, and since it is positive, a₅ = 27.
   - Therefore log₃(a₅⁹) = 9 · log₃27 = 9 × 3 = **27**.
4. **Check**: The log of each term bₖ = log₃aₖ is an arithmetic sequence, and the sum of an arithmetic sequence = middle term × count = b₅ × 9 = 3 × 9 = 27 ✔
5. **Tip**: The flow "sum of logs → log of the product → organize with the middle term" is the shortest. That the same answer comes out of the arithmetic method (middle term × count) is the confirmation from the translation dictionary.

**Answer: 27**

### Practice Problem 5-2 (maximum of a product)

**Problem.** For the geometric sequence {aₙ} with first term 2¹⁰ and common ratio 1/2, find the n for which the product Pₙ of the first n terms is maximal, and the maximum value at that time.

**Solution**

1. **Read**: Since it is a maximum of a product, take logarithms to turn it into a sum-of-an-arithmetic-sequence problem (AS.1 Step 11).
2. **Set up**: aₖ = 2¹⁰ · (1/2)ᵏ⁻¹ = 2¹¹⁻ᵏ. log₂aₖ = 11 − k is an arithmetic sequence with first term 10 and common difference −1.
3. **Calculate**:
   - log₂Pₙ = Σ(k=1 to n)(11 − k) = 11n − n(n+1)/2 = (21n − n²)/2
   - The vertex is n = 21/2 = 10.5, so compare n = 10 and 11.
   - n = 10: (210 − 100)/2 = 55, n = 11: (231 − 121)/2 = 55.
   - The two values are equal, so the maximum occurs at **n = 10 or 11**, and the maximum value is **2⁵⁵**.
4. **Check**: Since a₁₁ = 2⁰ = 1, P₁₁ = P₁₀ × 1 = P₁₀. Since a₁₀ = 2 > 1, P₁₀ > P₉, and since a₁₂ = 1/2 < 1, P₁₂ < P₁₁ ✔
5. **Tip**: The product is maximal "as long as the terms are greater than 1." If there is a term that is exactly 1 (a₁₁ = 1), the products before and after it are equal. (This corresponds to AS.1's "if there is a term equal to 0, the sums are equal.")

**Answer: n = 10 or 11, maximum value 2⁵⁵**

> **Common mistake ⑤: taking the logarithm of a negative or zero term**
> If the common ratio is negative, the signs of the terms alternate and log is not defined. The log translation is possible only when "all terms are positive."

---

## Step 6. Cutting a sum into chunks gives a geometric sequence again

**Key point**: Sums of chunks cut to the same length form a geometric sequence with common ratio rⁿ.

### Easy explanation

Group 1, 2, 4, 8, 16, 32, 64, 128, 256, … in threes.

```
(1 + 2 + 4) + (8 + 16 + 32) + (64 + 128 + 256)
     7     +      56       +       448
```

7, 56, 448 form a geometric sequence with ratio 8 = 2³. This is because each term of the second chunk is exactly 2³ times the corresponding term of the first chunk.

### Generalization

a₄ + a₅ + a₆ = a₁r³ + a₂r³ + a₃r³ = **r³(a₁ + a₂ + a₃) = r³S₃**

If you group in n terms, the common ratio of the chunks is **rⁿ**. Using this,

- **S₂ₙ = Sₙ + rⁿ·Sₙ = Sₙ(1 + rⁿ)**
- **S₃ₙ = Sₙ(1 + rⁿ + r²ⁿ)**
- **S₂ₙ − Sₙ = rⁿ·Sₙ**

This is the geometric counterpart of the arithmetic tool "the difference of partial sums is the sum of the middle terms."

> **Caution**: The ratio S₂ₙ/Sₙ = 1 + rⁿ holds only when Sₙ ≠ 0. When the common ratio is −1, S₂ can be 0.

### Example 6-A

**Problem.** The sum of the first n terms of a geometric sequence is Sₙ = 4, and the sum of the first 2n terms is S₂ₙ = 20. What is the value of S₃ₙ? (The common ratio is positive.)

1. **Read**: There is no need to find n and r separately; you only need the chunk common ratio rⁿ.
2. **Set up**: S₂ₙ = Sₙ(1 + rⁿ), so 20 = 4(1 + rⁿ).
3. **Calculate**:
   - 1 + rⁿ = 5, **rⁿ = 4**.
   - S₃ₙ = Sₙ(1 + rⁿ + r²ⁿ) = 4(1 + 4 + 16) = **84**.
4. **Check**: The chunks are 4, 16, 64, a geometric sequence with ratio 4. 4 + 16 = 20 = S₂ₙ ✔, 4 + 16 + 64 = 84 ✔
5. **Tip**: If you treat rⁿ as a single letter (e.g. t), the problem becomes essentially "the first three terms of a geometric sequence with common ratio t." There is no need to find n separately.

### Practice Problem 6-1

**Problem.** Let Sₙ be the sum of the first n terms of a geometric sequence {aₙ} with positive common ratio. If S₂ = 3 and S₄ = 15, what is the value of S₆?

**Solution**

1. **Read**: Think of chunks grouped in twos. The chunk common ratio is r².
2. **Set up**: S₄ = S₂(1 + r²), so 15 = 3(1 + r²).
3. **Calculate**:
   - 1 + r² = 5, so r² = 4. Since the common ratio is positive, r = 2.
   - S₆ = S₂(1 + r² + r⁴) = 3(1 + 4 + 16) = **63**.
4. **Check**: Since S₂ = a(1 + 2) = 3, a = 1. The sum of the sequence 1, 2, 4, 8, 16, 32 is 63 ✔, and the sum of the first 4 is 15 ✔
5. **Tip**: The chunks are 3, 12, 48, so 3 + 12 + 48 = 63 also confirms it.

**Answer: 63**

### Practice Problem 6-2

**Problem.** For a geometric sequence with a real common ratio, S₆/S₃ = 9. What is the value of S₉/S₆?

**Solution**

1. **Read**: Find the common ratio t = r³ of the chunks grouped in threes.
2. **Set up**: S₆ = S₃(1 + r³), so S₆/S₃ = 1 + r³ = 9.
3. **Calculate**:
   - r³ = 8, t = 8.
   - S₉ = S₃(1 + t + t²) = S₃(1 + 8 + 64) = 73S₃, S₆ = 9S₃.
   - S₉/S₆ = **73/9**.
4. **Check**: The chunks are S₃, 8S₃, 64S₃, and S₆ = 9S₃, S₉ = 73S₃, so the ratio is 73/9 ✔
5. **Tip**: When solving S₉/S₆, taking S₃ as the unit reduces everything to a single letter.

> **Common mistake ⑥: mistaking S₂ₙ for 2Sₙ, or writing the chunk common ratio as r**
> S₂ₙ = Sₙ(1 + **rⁿ**). S₄ = S₂(1 + **r²**), not S₂(1 + r). The exponent equals the number of terms grouped.

**Answer: 73/9**

---

## Step 7. The sum seen through a recurrence (connection to savings and loans)

**Key point**: The structure Sₙ₊₁ = r·Sₙ + a is the same as "balance × (1 + interest rate) + deposit," and once you subtract the fixed point it becomes a geometric sequence.

### Easy explanation: extending the sum one step at a time

Take the first term out of Sₙ₊₁ = a + ar + ⋯ + arⁿ and factor r out of the rest:

```
Sₙ₊₁ = a + r(a + ar + ⋯ + arⁿ⁻¹) = a + r·Sₙ
```

Also, taking out the last term gives **Sₙ₊₁ = Sₙ + arⁿ**. Since the two expressions are equal,

```
Sₙ + arⁿ = a + r·Sₙ   →   (r − 1)Sₙ = a(rⁿ − 1)
```

**The sum formula comes out again even without "shifting and subtracting."**

### General method using the fixed point

For the recurrence xₙ₊₁ = r·xₙ + c (r ≠ 1), find the fixed point α = r·α + c, i.e. α = c/(1 − r), and subtract α from both sides:

```
xₙ₊₁ − α = r(xₙ − α)
```

**yₙ = xₙ − α becomes a geometric sequence with common ratio r.** Unfolding it, we return to xₙ = α + (x₁ − α)rⁿ⁻¹.

### Example 7-A

**Problem.** If a₁ = 1 and aₙ₊₁ = 2aₙ + 3, find the general term aₙ.

1. **Read**: It has the form aₙ₊₁ = r·aₙ + c (r = 2, c = 3).
2. **Set up**: The fixed point satisfies α = 2α + 3, so α = −3. Adding 3 to both sides gives aₙ₊₁ + 3 = 2(aₙ + 3).
3. **Calculate**: bₙ = aₙ + 3 is a geometric sequence with b₁ = 4 and common ratio 2, so bₙ = 4 · 2ⁿ⁻¹ = 2ⁿ⁺¹. Therefore **aₙ = 2ⁿ⁺¹ − 3**.
4. **Check**: a₁ = 4 − 3 = 1 ✔, a₂ = 8 − 3 = 5 = 2·1 + 3 ✔, a₃ = 16 − 3 = 13 = 2·5 + 3 ✔
5. **Tip**: The fixed point is "the point where the value does not change." Replace both aₙ₊₁ and aₙ in the recurrence with α and solve. To avoid sign errors, it is safest to check up to a₂ at the end.

### Applied Example 7-B: Savings

**Problem.** You deposit 100,000 won at the end of every month for n months at a monthly interest rate of 1%. Let the balance after n months be Sₙ (in units of 10,000 won). Set up the recurrence and find the value of S₁₂. (Use 1.01¹² ≈ 1.1268.)

1. **Recurrence**: After one month, interest is added to the balance and 100,000 won is deposited at the end of that month, so Sₙ₊₁ = 1.01Sₙ + 10, S₁ = 10 (starting from S₀ = 0, S₁ = 10).
2. **Fixed point**: α = 1.01α + 10 → α = −1000. Sₙ + 1000 = 1.01ⁿ⁻¹(S₁ + 1000) = 1010 × 1.01ⁿ⁻¹ = 1000 × 1.01ⁿ.
3. **Conclusion**: **Sₙ = 1000(1.01ⁿ − 1)**, i.e. 10(1.01ⁿ − 1)/0.01. S₁₂ = 1000 × 0.1268 = **126.8 (10,000 won)** (about 1,268,000 won).
4. **Connection**: This is exactly the same formula as "② Future value of an end-of-month savings plan, a{(1+r)ⁿ − 1}/r" in the S.4 article. Whether you solve it by recurrence or sum it as a geometric series, the structure is the same.

### Practice Problem 7

**Problem.** If a₁ = 5 and aₙ₊₁ = 3aₙ − 4, what is the value of a₅?

**Solution**

1. **Read**: It has the form aₙ₊₁ = 3aₙ − 4 (r = 3, c = −4).
2. **Set up**: The fixed point satisfies α = 3α − 4, so α = 2. Subtracting 2 from both sides gives aₙ₊₁ − 2 = 3(aₙ − 2).
3. **Calculate**: bₙ = aₙ − 2 has b₁ = 3 and common ratio 3, so bₙ = 3ⁿ. **aₙ = 3ⁿ + 2** and a₅ = 243 + 2 = **245**.
4. **Check**: Direct calculation gives a₂ = 11, a₃ = 29, a₄ = 83, a₅ = 245 ✔
5. **Tip**: Signs are often wrong in the fixed-point calculation. After finding the general term, plug in a₁ and a₂ and confirm it matches the recurrence. On the CSAT, for something like a₅, simply computing directly 4 times is sometimes faster, so choose depending on whether you need the general term or just a term.

> **Common mistake ⑦: getting the sign wrong when subtracting the fixed point**
> In aₙ₊₁ = 3aₙ − 4, grouping incorrectly such as aₙ − 4 does not give a geometric sequence. What you must subtract is not the constant c but **the fixed point α = c/(1 − r)**.

**Answer: 245**

---

## Step 8. One-line conclusion

> **Geometric sequence = the natural-number version of an exponential function** (aₙ = (a/r)·rⁿ, no constant term)
> **Its sum = the exponential function with a constant subtracted** (Sₙ = A·rⁿ − A)

And placed side by side with AS.1, the symmetry looks like this.

- Arithmetic: general term dn + b (constant term **present**) / sum An² + Bn (constant term **absent**)
- Geometric: general term (a/r)·rⁿ (constant term **absent**) / sum A·rⁿ − A (constant term **present**)

### Three cautions to keep in mind

1. **r = 1 is an exception**: the sum formula cannot be used, and Sₙ = na.
2. **If the common ratio is negative, the signs alternate**: the log translation does not work, and you must be especially careful about the ± that comes from r² = positive number.
3. **If the sum has a constant term, be sure to check A + B = 0** (calculate n = 1 separately).

---

## Checklist: 5 things to confirm before solving

1. Did you use **(n−1) for terms and n for sums**? (Distinguishing rⁿ⁻¹ and rⁿ)
2. Did you consider **the case r = 1** separately?
3. When a square appeared, did you filter the **±** using the conditions?
4. When using Sₙ − Sₙ₋₁, did you check **n = 1 separately**? (A + B = 0)
5. Did you **check with another method**? (direct listing, log translation, chunk ratio)

## Collection of common mistakes

- **Mistake ①** a₈ = a·r⁸ → a·r**⁷**
- **Mistake ②** writing only r = 2 from r² = 4, or leaving ± unchecked without a condition
- **Mistake ③** counting the number of terms of Σ(k=4 to 8) as 4 → 8 − 4 + **1** = 5
- **Mistake ④** using Sₙ − Sₙ₋₁ down to n = 1 → find a₁ = S₁ separately
- **Mistake ⑤** taking the logarithm of negative or zero terms → only when all terms are positive
- **Mistake ⑥** mistaking S₂ₙ for 2Sₙ, writing the chunk common ratio as r → **rⁿ**
- **Mistake ⑦** subtracting the constant c instead of the fixed point to try to make a geometric sequence

## What you can solve with this article / what is not yet covered

**What you can solve**: finding terms, the general term, geometric mean and index products, problems where the sum is given, the constant-term condition of Sₙ, log translation, maximum of a product, ratios of partial sums (S₂ₙ/Sₙ), finding the general term via recurrences

**To be covered in the next article**: infinite geometric series (a/(1−r) when |r| < 1, connected to the perpetuity in S.4), sequences mixing arithmetic and geometric, problems where the sum is given as an inequality, recursively defined sequences in general
