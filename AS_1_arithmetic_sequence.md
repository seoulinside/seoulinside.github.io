# Arithmetic Sequences [AS.1]


## Step 0. Warm-up: Terms and Prerequisites

### 0-1. Glossary

The "examples" below all use the sequence 3, 5, 7, 9, ….

- **Sequence**: Numbers listed **in order** (e.g., 3, 5, 7, 9, …)
- **Term**: Each individual number in the list (e.g., 3, 5, 7, …)
- **First term**: The number at the very front (usually a or a₁) (e.g., 3)
- **aₙ (read "a sub n")**: The **n-th** term. The small n underneath is a label saying "which position" (e.g., a₃ = 7 means the 3rd term is 7)
- **Arithmetic sequence**: A sequence in which **the later term minus the earlier term** is always the same (in Korean, 等差 means "equal difference") (e.g., +2 every time)
- **Common difference (d)**: That constant difference (e.g., d = 2)
- **General term**: A formula that gives the n-th term in terms of n (e.g., aₙ = 2n + 1)
- **Sₙ**: The **sum** from the first term through the n-th term (e.g., S₃ = 3 + 5 + 7 = 15)
- **Σ (sigma)**: A symbol meaning "add them all up, one after another" (e.g., Σ(k=1 to 4) k = 1+2+3+4)
- **Natural numbers**: 1, 2, 3, … (excluding 0, negative numbers, decimals, and fractions)
- **System of equations**: Solving for several unknowns at once using several equations

> **How to read the small subscript:** a₃ does not mean "a times 3"; it is a name tag meaning "the 3rd term." a₃ = 7 is the sentence "the 3rd term is 7."

### 0-2. Prerequisite Review ① Linear Functions

An expression like y = 2x + 1 is called a **linear function**. Whenever x increases by 1, y always changes by **the same amount (here, 2)**, and that value 2 is called the **slope**. Its graph is a straight line. An arithmetic sequence looks the same in that it "changes by the same amount each time (increasing, decreasing, or staying put)." This is the idea behind Step 6.

### 0-3. Prerequisite Review ② Quadratic Functions and the Vertex (needed in Step 11)

The graph of y = ax² + bx (a ≠ 0) is a **parabola**. There are three things to know.

1. The **vertex** is the highest point (opens downward) or the lowest point (opens upward) of the parabola. If a < 0, the parabola opens downward and the vertex is the **maximum**; if a > 0, it opens upward and the vertex is the **minimum**.
2. A parabola is **symmetric left to right** about its vertex.
3. Since y = ax² + bx = x(ax + b), the places where y = 0 (the roots) are **x = 0 and x = −b/a**. The vertex lies **exactly halfway** between these two roots, that is, at x = −b/(2a).

Example: y = −2x² + 21x = x(−2x + 21), so the two roots are 0 and 10.5, and the x-coordinate of the vertex is the midpoint, 5.25.

---

## Step 1. Why and Where Do We Study Arithmetic Sequences?

**Why study them?** They are the most basic tool for handling things that **change by the same amount each time** using formulas, such as a piggy bank where you save the same amount every month, or the height of a staircase that rises by a fixed step. The skill practiced here, "finding the rule and writing it as a formula," carries over directly when you study other sequences.

**Where are they studied?** Sequences are part of "Algebra," one of the exam subjects of the 2028 Korean CSAT (College Scholastic Ability Test) in mathematics. They are also studied abroad, for example in the United States (Common Core high school curriculum), the United Kingdom (A-Level), Japan (Mathematics B), and IB Mathematics.

---

## Step 2. Basic Formulas

**Key idea:** Just master two things, the general term and the sum. Everything else follows from them.

- **General term**: aₙ = a + (n−1)d
  Start at the first term and add d **(n−1) times**
- **Common difference**: d = aₙ₊₁ − aₙ
  Subtract the immediately preceding term from the later term
- **Sum and term**: aₙ = Sₙ − Sₙ₋₁ (n ≥ 2)
  From the sum through the n-th term, subtract the sum through the (n−1)-th term
- **Arithmetic mean (middle term)**: 2b = a + c
  The middle number is the average of its two neighbors
- **Sum**: Sₙ = n(a + l)/2
  Number of terms × (average of the first and last terms). Here l is the last term (the reason is in Step 4)

### Why (n−1) times?

How many times do you climb to get from the 1st floor to the 7th floor? Not 7 times, but **7 − 1 = 6 times**. Let's write out terms up to the 7th with 3, 5, 7, … (d = 2).

```
 a₁ → a₂ → a₃ → a₄ → a₅ → a₆ → a₇
 3    5    7    9    11   13   15
   +d   +d   +d   +d   +d   +d      ← +d appears 6 times = (7−1) times
```

a₇ = a₁ + (7−1)d = 3 + 6 × 2 = 15

Now **erase the 7 and write n in its place**, and you get the general term.

aₙ = a₁ + (n−1)d

### Subtract neighbors to get the common difference

Subtract the 7th term from the 8th: a₈ − a₇ = 17 − 15 = 2 = d

8 is 7 + 1. If you **replace 7 with n**, then 8 becomes n + 1.

**d = aₙ₊₁ − aₙ** (in an arithmetic sequence, you get the same value no matter where you subtract)

### Subtract a sum from a sum to get one term

Write the sum through the 7th term and the sum through the 6th term side by side.

```
 S₇ = a₁ + a₂ + a₃ + a₄ + a₅ + a₆ + a₇   = 63
 S₆ = a₁ + a₂ + a₃ + a₄ + a₅ + a₆        = 48
 ──────────────────────────────────────────────
 S₇ − S₆ =                            a₇  = 15
```

The six identical terms all cancel, and **only a₇ remains.** And that 6 is really **7 − 1**.

- S₇ → Sₙ
- S₆ = S₇₋₁ → Sₙ₋₁
- S₇ − S₇₋₁ = a₇ → **Sₙ − Sₙ₋₁ = aₙ**

> **Just one caution:** Use this formula **only for n ≥ 2**. When n = 1, you would have to subtract S₀, but we have never defined "the sum through the 0-th term." The first term is **a₁ = S₁**.

This relationship also holds for sequences that are not arithmetic. We will use it again in Step 8.

**What is an arithmetic mean (middle term)?** In 3, 5, 7, the middle number 5 is the average of its neighbors 3 and 7: (3 + 7)/2 = 5. In an arithmetic sequence, every term except the first and the last (if there is one) is the average of its two neighbors. If we call a term b, the term before it is b − d and the term after it is b + d, so the sum of those two is 2b.

**Index-sum property (a shortcut for solving problems)**

When adding **two terms at a time**, **if the index sums are equal, the sums of the terms are equal.** (If p + q = r + s, then aₚ + a_q = aᵣ + aₛ.)

Example: since 3 + 11 = 7 + 7, a₃ + a₁₁ = a₇ + a₇ = 2a₇.

Caution: **the number of terms on both sides must be the same.** Just because 3 + 11 = 14 does not mean a₃ + a₁₁ = a₁₄.

Why does this work? Writing the two terms with the general term gives aₚ + a_q = 2a + (p + q − 2)d. Since the first term a and the common difference d are fixed, this value is determined only by **the index sum p + q**. Therefore, if p + q = r + s, then aₚ + a_q = aᵣ + aₛ.

**Sum of an odd number of terms:** Adding an odd number of consecutive terms gives **the middle term × the number of terms**. By the index-sum property, two terms at equal distances before and after the middle term add up to twice the middle term, which is the same as replacing every term with the middle term and adding. Example: a₄ + a₅ + a₆ + a₇ + a₈ = 5a₆. (This is often used in problems about differences of partial sums.)

### Example 2-A (follow the solution)

**Problem.** In an arithmetic sequence {aₙ}, a₂ = 5 and a₅ = 14. What is the value of a₁₀?

1. **Read:** The 2nd term is 5 and the 5th term is 14. We want the 10th term.
2. **Translate into equations:** Going from a₂ to a₅ is a move of 3 steps (5 − 2), so +d is added 3 times. That is, 3d = 14 − 5.
3. **Calculate:** 3d = 9, so d = 3. From a₅ = 14 to a₁₀ is 5 steps, so a₁₀ = 14 + 5 × 3 = 29.
4. **Check:** The first term is a₂ − d = 2, so the sequence is 2, 5, 8, 11, 14, 17, 20, 23, 26, **29**. The 10th term is 29.
5. **Tip:** If you think "from which term to which term, number of steps × d," you can solve it without knowing the first term.

> **Common mistake ①: Using n instead of (n−1)**
> Wrong solution: The first term is 2 and d is 3, so a₁₀ = 2 + 10 × 3 = 32.
> Where it went wrong: To reach the 10th term you add **9 times**. The correct solution is 2 + 9 × 3 = 29. The 32 in the wrong solution is the value of the 11th term.

### Practice Problem 2

**Problem.** In an arithmetic sequence {aₙ}, a₃ + a₁₁ = 30 and a₅ = 11. What is the value of a₁₀?

**Solution**

1. **Read:** The sum of the 3rd and 11th terms is 30, and the 5th term is 11. We want the 10th term.
2. **Translate into equations:** The indices 3 and 11 add up to 14, and 7 + 7 = 14. By the index-sum property, a₃ + a₁₁ = 2a₇.
3. **Calculate:**
   - 2a₇ = 30, so a₇ = 15.
   - From a₅ = 11 to a₇ is 2 steps, so 2d = 15 − 11 = 4, d = 2.
   - From a₇ = 15 to a₁₀ is 3 steps, so a₁₀ = 15 + 3 × 2 = 21.
4. **Check:** Going 4 steps back from a₅ gives the first term 11 − 8 = 3. The sequence is 3, 5, 7, 9, 11, 13, 15, 17, 19, **21**. The condition also holds: a₃ + a₁₁ = 7 + 23 = 30.
5. **Tip:** When you see two terms whose indices add up to the same number, turn them into "twice the middle term." You can solve it without a system of equations.

**Answer: 21**

---

## Step 3. Adding in Pairs and the Gauss Anecdote

**Key idea:** If you pair the first with the last, the sum is always the same.

**Easy explanation**

How can we quickly compute 1 + 2 + 3 + … + 100? Try pairing the two ends.

- 1 + 100 = 101
- 2 + 99 = 101
- 3 + 98 = 101
- …
- 50 + 51 = 101

There are 50 pairs, each equal to 101, so the total is 101 × 50 = **5050**. If you write it as 101 × 100/2, it has the same form as Sₙ = n(a + l)/2. Step 4 confirms why this formula works for every arithmetic sequence.

**The facts behind the anecdote**

The most important source for this story is the memorial biography written by Sartorius in 1856, the year after Gauss's death. It says the following.

- Gauss entered Master Büttner's school after he turned seven, and two years later this event occurred in the arithmetic class.
- As soon as the teacher posed a problem about the **sum of an arithmetic sequence**, the young Gauss handed in a slate with the answer on it, and the answer was correct.
- Gauss is said to have enjoyed telling this story in his old age.

However, this account contains **neither the numbers "1 to 100" nor the pairing method above.** According to the science writer Brian Hayes, who examined various versions, "1 to 100" first appears in Bieberbach's 1938 biography. E. T. Bell's 1937 book describes a much larger arithmetic sequence, such as 81297 + 81495 + … + 100899, as "this kind of problem."

The idea of adding in pairs itself is far older than Gauss; the same method appears in a text attributed to Alcuin in the 8th century.

Therefore, the accurate statement is: "**There is a record that Gauss quickly found the sum of an arithmetic sequence as a child, but it is not confirmed whether the problem was 1 to 100 or what method he used.**"

### Example 3-A

**Problem.** What is the sum of the multiples of 7 among the natural numbers up to 100?

1. **Read:** Add up all the multiples of 7 that are at most 100: 7, 14, 21, ….
2. **Translate into equations:** The multiples of 7 are 7 × 1, 7 × 2, …, 7 × 14. (7 × 14 = 98; 7 × 15 = 105 exceeds 100.) This is an arithmetic sequence with first term 7, last term 98, and 14 terms.
3. **Calculate:** Sum = 14 × (7 + 98)/2 = 14 × 52.5 = **735**.
4. **Check:** 7 × (1 + 2 + … + 14) = 7 × 105 = 735, which matches.
5. **Tip:** Multiples listed in order form an arithmetic sequence, and the number of multiples of 7 from 1 to 100 is counted by the quotient of 100 ÷ 7 (which is 14).

### Practice Problem 3

**Problem.** What is the sum of the natural numbers up to 100 that are **not** divisible by 3?

**Solution**

1. **Read:** The sum of the numbers from 1 to 100 **excluding** multiples of 3.
2. **Idea:** "Subtracting from the total" is easier than adding directly. (Total sum) − (sum of multiples of 3).
3. **Calculate:**
   - Total sum: 1 + 2 + … + 100 = 5050.
   - Multiples of 3: 3, 6, …, 99 run from 3 × 1 to 3 × 33, which is 33 numbers. Their sum is 3 × (1 + 2 + … + 33) = 3 × (33 × 34/2) = 3 × 561 = 1683.
   - The value we want: 5050 − 1683 = **3367**.
4. **Check:** There are 100 − 33 = 67 numbers that are not multiples of 3. Multiples of 3 are spread evenly from 1 to 100, so even after removing them the average of the remaining numbers is around 50. The sum would then be about 3350, so 3367 is a reasonable size.
5. **Tip:** When asked for "things that do not satisfy a condition," it is often simpler to subtract those that do from the total.

**Answer: 3367**

---

## Step 4. Compute with 1 to 7, Then Replace 7 with n

**Key idea:** Get a feel with numbers, then replace the numbers with letters and **build the formula yourself.**

**Easy explanation**

Let's start with a very small case. Let S be the sum from 1 to 7, and write one more line with the order reversed.

```
  S = 1 + 2 + 3 + 4 + 5 + 6 + 7
+ S = 7 + 6 + 5 + 4 + 3 + 2 + 1
 ─────────────────────────────────
 2S = 8 + 8 + 8 + 8 + 8 + 8 + 8
```

Adding the top and bottom in the same positions makes every column 8, and there are 7 columns, so 2S = 8 × 7 = 56, S = **28**.

Now let's replace 7 with n.

- The sum in each column, 8 = 7 + 1 → n + 1
- The number of columns, 7 → n
- 2S = 8 × 7 → 2S = n(n+1)
- S = 56/2 = 28 → **S = n(n+1)/2**

The goal is not to memorize the formula but to reach a state where you **can rebuild it any time.** Even if you forget the formula, remembering "write it backward and add" will recover it.

### Extending to every arithmetic sequence

For an arithmetic sequence with first term a, last term l, and n terms, we use the same method.

```
  Sₙ = a + (a+d) + (a+2d) + … + (l−d) + l
+ Sₙ = l + (l−d) + (l−2d) + … + (a+d) + a
```

Adding the same positions, one side grows by d while the other shrinks by d, so every column sums to the same a + l. With n columns, 2Sₙ = n(a + l), and so

**Sₙ = n(a + l)/2**

Substituting the last term l = a + (n−1)d gives a formula you can use even without knowing the last term.

**Sₙ = n{2a + (n−1)d}/2**

### Example 4-A

**Problem.** If 1 + 2 + 3 + … + n = 210, what is the natural number n?

1. **Read:** Find n such that the sum from 1 to n is 210.
2. **Translate into equations:** n(n+1)/2 = 210 → n(n+1) = 420.
3. **Calculate:** The product of two consecutive natural numbers is 420. Since 20 × 20 = 400, look near it: 20 × 21 = 420. So n = **20**.
4. **Check:** The sum from 1 to 20 = 20 × 21/2 = 210 ✔.
5. **Tip:** Look for "two consecutive numbers whose product is a given value" near the square root of that value.

### Practice Problem 4

**Problem.** What is the natural number n for which the sum from 1 to n **first** exceeds 1000?

**Solution**

1. **Read:** Find the **smallest** n satisfying n(n+1)/2 > 1000.
2. **Translate into equations:** n(n+1) > 2000.
3. **Calculate:** Since 45² is 2025, n is near 45. Let's plug in directly.

- n = 44: 44 × 45/2 = 990 → not greater than 1000
- n = 45: 45 × 46/2 = 1035 → greater than 1000

   At 44 the sum has not yet reached 1000, and at 45 it first exceeds it, so n = **45**.
4. **Check:** The sum keeps growing (we are adding natural numbers), so for every n smaller than 45 it is at most 1000.
5. **Tip:** When solving an inequality, plug in nearby numbers to check the "boundary." It is safest to check both one step below (44) and one step above (45).

**Answer: 45**

---

## Step 5. This Is the End of the Basics

**Key idea:** If you have grasped the single idea that "pairing makes the sum constant," the basics are done. From here on, we re-examine this idea in **the language of functions.**

**Check questions (answer out loud)**

1. In the general term, why do we multiply by (n−1) rather than n?
2. In the sum formula, why do we divide by 2?

(Answers: 1. Because getting from the first term to the n-th term takes (n−1) steps. 2. Because we added the same sum twice to make 2S, so at the end we must halve it.)

If you can answer both, you may move on to the next step. If you are confused, reread Steps 2 and 4.

---

## Step 6. The General Term of an Arithmetic Sequence Has the Structure of a Linear Function

**Key idea:** aₙ = dn + b. It is the formula y = dx + b with x taking **only natural-number values.** (If d ≠ 0 it is a linear function; if d = 0 it is a constant function with a fixed value.)

**Easy explanation**

Let's simplify aₙ = a + (n−1)d.

aₙ = a + dn − d = **dn + (a − d)**

If we write b = a − d, then aₙ = dn + b. This has exactly the same form as y = (slope)x + (y-intercept) from middle school, and **the common difference d plays the role of the slope.**

- Slope of a linear function ↔ common difference d of an arithmetic sequence
- y-intercept b of a linear function ↔ b = a − d of an arithmetic sequence (the imaginary value at n = 0)
- x in a linear function is a real number ↔ n in an arithmetic sequence is a natural number
- The graph of a linear function is a line ↔ an arithmetic sequence is **sparsely plotted points** on a line

**Seeing it in a picture: aₙ = 2n + 1 (3, 5, 7, 9, 11, 13)**

```
aₙ
13 |                             ●
11 |                        ●
 9 |                   ●
 7 |              ●
 5 |         ●
 3 |    ●
 1 ○
   +----+----+----+----+----+----+--→ n
   0    1    2    3    4    5    6
```

(● = actual term, ○ = the value 1 at n = 0. The ○ is an imaginary point you reach by extending the line.)

The points lying **on a straight line at equal spacing** is what "the difference is constant" means. Each step to the right raises the height by the same amount (2).

**Caution:** b = a − d is **not the first term.** In the picture above, b = 1 is the imaginary point plotted at n = 0, while the first term is 3, the value at n = 1. The first term = d + b.

**Seeing it as a line makes problems easier.** If a₃ = 7 and a₈ = 22, the slope of the line through the two points (3, 7) and (8, 22), (22 − 7)/(8 − 3) = 3, is the common difference.

### Example 6-A

**Problem.** If the general term of an arithmetic sequence is aₙ = 5n − 2, what are the common difference and the first term?

1. **Read:** The general term is given as a linear expression in n.
2. **Translate into equations:** Comparing with aₙ = dn + b, d = 5 and b = −2.
3. **Calculate:** The common difference is the coefficient of n, **5**. The first term comes from plugging in n = 1: a₁ = 5 − 2 = **3**.
4. **Check:** a₂ = 8 and a₁ = 3, so the difference is 5 ✔.
5. **Tip:** Find the first term not from the constant b but by plugging in n = 1 directly.

### Practice Problem 6

**Problem.** In an arithmetic sequence {aₙ}, a₄ = 10 and a₉ = −5. Which term is the **first to become negative**?

**Solution**

1. **Read:** The 4th term is 10 and the 9th term is −5. The sequence is decreasing, and we look for the index of the term that first drops below 0.
2. **Translate into equations:** Treat it as the line through the two points (4, 10) and (9, −5). The slope is the common difference.
3. **Calculate:**
   - Common difference d = (−5 − 10)/(9 − 4) = −15/5 = **−3**.
   - Plugging (4, 10) into aₙ = −3n + b gives 10 = −12 + b, so b = 22. Hence **aₙ = −3n + 22**.
   - aₙ < 0 → −3n + 22 < 0 → n > 22/3 = 7.33…
   - Since n is a natural number, the smallest value is **n = 8**.
4. **Check:** a₇ = −21 + 22 = 1 (positive), a₈ = −24 + 22 = −2 (negative). It first becomes negative at the 8th term.
5. **Tip:** "First negative" means solving aₙ < 0 and accounting for n being a natural number. Since it is 7.33…, round up to 8. (Be careful not to round down to 7.)

**Answer: the 8th term**

---

## Step 7. Expressing a Sum with Sigma (Σ)

**Key idea:** Write the linear general term inside the sigma and compute by **splitting it up.**

**Easy explanation**

Σ(k=1 to n) (expression) means "plug in k = 1, 2, 3, …, n one after another and add everything."

Example: Σ(k=1 to 4) k = 1 + 2 + 3 + 4 = 10. (Plugging n = 4 into the formula n(n+1)/2 also gives 4 × 5/2 = 10.)

Only two formulas are needed for calculation.

- **Σk = n(n+1)/2** (the formula we built ourselves in Step 4)
- **Σ1 = n** (because we add 1 a total of n times)

And two rules let us tidy up expressions. They come from the distributive law and from the fact that changing the order of addition does not change the sum.

1. A multiplied constant can be pulled **outside** the sigma. Σ3k = 3Σk
2. Addition and subtraction can be **split.** Σ(3k − 1) = 3Σk − Σ1

Then the sum of an arithmetic sequence reduces to one line.

> Σ(k=1 to n) (dk + b) = d · n(n+1)/2 + b · n

**When the start is not 1:** Σ(k=11 to 20) is computed as (1 through 20) − (1 through 10). The number of terms is (end − start + 1), and 11 through 20 is 10 terms.

> **Common mistake ②: Counting the number of terms**
> The number of terms in Σ(k=5 to 10) is not 10 − 5 = 5 but **6**. (5, 6, 7, 8, 9, 10) Both endpoints are included, so you add 1.

### Example 7-A

**Problem.** What is the value of Σ(k=1 to 10) (2k + 3)?

1. **Read:** Add up (2k + 3) for k = 1 to 10.
2. **Translate into equations:** Since 2k + 3 = 2·k + 3·1, Σ(2k + 3) = 2Σk + 3Σ1.
3. **Calculate:** Σk = 10 × 11/2 = 55 and Σ1 = 10, so 2 × 55 + 3 × 10 = 110 + 30 = **140**.
4. **Check:** The terms are 5, 7, 9, …, 23 (10 terms). Multiplying the average of the two ends, (5 + 23)/2 = 14, by the count 10 gives 140 ✔.
5. **Tip:** If the inside of the sigma is a "linear expression," the two formulas Σk and Σ1 are enough.

### Practice Problem 7

**Problem.** What is the value of Σ(k=11 to 20) (3k − 1)?

**Solution**

1. **Read:** It is a sum from k = 11 to 20, so the start is not 1.
2. **Idea:** (sum from 1 to 20) − (sum from 1 to 10).
3. **Calculate:**
   - 1 to 20: Σ(3k − 1) = 3 × (20 × 21/2) − 20 = 3 × 210 − 20 = 610.
   - 1 to 10: Σ(3k − 1) = 3 × (10 × 11/2) − 10 = 3 × 55 − 10 = 155.
   - Difference: 610 − 155 = **455**.
4. **Check:** The terms are 32, 35, 38, …, 59 (10 terms), and the average is (32 + 59)/2 = 45.5. 45.5 × 10 = 455 ✔.
5. **Tip:** For a range sum, use "large range − small range." Checking the same result with "count × average" reduces mistakes.

**Answer: 455**

---

## Step 8. The Sum Is n × (Linear Expression): If d ≠ 0 It Is Quadratic, With No Constant Term

**Key idea:** The sum Sₙ has the form **n × (an expression of degree at most 1 in n)**, so when d ≠ 0 it is quadratic, and because n is multiplied through the whole expression, there is no constant term.

**Easy explanation (the easiest intuition)**

Think of the sum like this:

> **Sum = count × average**

- The count is n.
- The average is (first term + last term)/2, and since the last term aₙ is a linear expression in n, the average is also a linear expression in n.

So Sₙ = n × (a linear expression in n), and if d ≠ 0 this product is quadratic. Because n is multiplied at the front, plugging in n = 0 gives 0. This fits well with the convention that S₀, the sum with no terms added, is 0. That is what "no constant term" means.

**Result:** Sₙ = **An² + Bn** (A = d/2, B = a − d/2)

Reading it backward, **the common difference is d = 2A and the first term is a = A + B.** (Plugging in n = 1 gives S₁ = A + B = a, and twice the coefficient of the quadratic term is the common difference.)

**Seeing it in a picture:** Sₙ = n² + 2n when a = 3, d = 2

- S₁ = 3, S₂ = 8, S₃ = 15, S₄ = 24, S₅ = 35

In this example with d > 0, the sum grows as 3, 8, 15, 24, 35, and **the amount of growth itself increases steadily by 2** (5, 7, 9, 11). Those amounts of growth are exactly the terms a₂, a₃, a₄, a₅, and since the terms increase steadily, the increments of the sum also increase steadily. That is why the points lie on a parabola rather than a line.

**Two cautions**

- A sequence with common difference 0 (3, 3, 3, …) has Sₙ = 3n, which is **linear.** For it to be quadratic, d ≠ 0 is required.
- If Sₙ **has a constant term** (e.g., n² + 3n + 5), the sequence is **not arithmetic from the first term.** However, if Sₙ is an expression of degree at most 2 in n, the sequence is arithmetic from the second term on. (Find a₁ = S₁ separately.)

### Example 8-A

**Problem.** Express the sum Sₙ of the arithmetic sequence with first term 3 and common difference 2 as a formula in n, and find S₁₀.

1. **Read:** a = 3, d = 2.
2. **Translate into equations:** Substitute into Sₙ = n{2a + (n−1)d}/2.
3. **Calculate:** Sₙ = n{6 + 2(n−1)}/2 = n(2n + 4)/2 = n(n + 2) = **n² + 2n**. S₁₀ = 10 × 12 = **120**.
4. **Check:** From the earlier values S₅ = 35, and plugging n = 5 into the formula gives 25 + 10 = 35 ✔. Also A = 1, so d = 2A = 2 ✔.
5. **Tip:** Check that the result factors as "n × (linear expression)" and has no constant term.

### Practice Problem 8

**Problem.** The sum of the first n terms of a sequence {aₙ} is Sₙ = 2n² − n + k. If this sequence is arithmetic **from the first term**, find the constant k and the value of a₁₀.

**Solution**

1. **Read:** The sum Sₙ contains a constant term k. We find what value k must have for the sequence to be arithmetic from the first term, and then the 10th term.
2. **Translate into equations:** The way to get terms from sums is as follows.
   - First term: a₁ = S₁
   - Second term onward (n ≥ 2): aₙ = Sₙ − Sₙ₋₁ (as we saw with S₇ − S₆ = a₇ in Step 2. Subtracting the sum through the (n−1)-th term from the sum through the n-th term leaves only the n-th term.)
3. **Calculate:**
   - **When n ≥ 2:** Sₙ − Sₙ₋₁ = 2n² − n + k − {2(n−1)² − (n−1) + k}
     = 2{n² − (n−1)²} − {n − (n−1)}
     = 2(2n − 1) − 1 = **4n − 3**. (The constant k cancels out.)
   - **When n = 1:** a₁ = S₁ = 2 − 1 + k = **1 + k**.
   - For the sequence to be arithmetic from the first term, a₁ must also equal the value obtained by plugging n = 1 into the formula 4n − 3. Since 4 × 1 − 3 = 1, **1 + k = 1, that is, k = 0**.
   - Then aₙ = 4n − 3, so a₁₀ = 40 − 3 = **37**.
4. **Check:** S₁₀ = 200 − 10 = 190 and S₉ = 162 − 9 = 153, and 190 − 153 = 37 ✔. Also, when k = 0, Sₙ = 2n² − n has no constant term, which agrees with Step 8's "the sum of an arithmetic sequence has no constant term."
5. **Tip:** If Sₙ has a constant term, find "a₁ from S₁ and the rest from Sₙ − Sₙ₋₁" separately, and then check **whether the two results connect.** They must connect for it to be an arithmetic sequence.

> **Common mistake ③: Not checking n = 1**
> Wrong solution: aₙ = Sₙ − Sₙ₋₁ = 4n − 3, so a₁₀ = 37. k can be anything, I guess.
> Where it went wrong: Sₙ − Sₙ₋₁ can be used **only for n ≥ 2.** The first term must be found separately as S₁ and compared with the value of 4n − 3, and it is this comparison that determines k = 0. Since a₁₀ is found from the n ≥ 2 formula, it is correct regardless of k, but you fail to find the k that the problem asks for.

**Answer: k = 0, a₁₀ = 37**

---

## Step 9. If You Know a Few Terms, Set Up Simultaneous Equations: There Are Exactly 2 Unknowns

**Key idea:** In an arithmetic sequence there are **only two unknowns, the first term a and the common difference d.** You need 2 conditions that **give different information.**

**Easy explanation**

A line can be drawn once you know 2 points. Arithmetic sequences work on the same principle. Just convert all the information the problem gives (the value of some term, relationships between terms, the value of a sum, etc.) into **equations in a and d.**

- a₃ = 7 → a + 2d = 7
- a₂ + a₅ = 20 → (a + d) + (a + 4d) = 2a + 5d = 20
- S₅ = 35 → 5a + 10d = 35

**Caution ①:** Even with 2 conditions, if they say the same thing, the sequence is not determined. In the list above, a₃ = 7 and S₅ = 35 both reduce to a + 2d = 7, so they amount to a single condition.

**Caution ②:** The equations above are all **linear**, so solving them simultaneously is easy. But if a **product** of terms is given (e.g., a₃ × a₅ = 91), a quadratic appears and there can be two answers, so you must check an extra condition (e.g., the common difference is positive). In that case, it becomes much easier if you first pin down the middle term using the index-sum property.

### Example 9-A

**Problem.** In an arithmetic sequence {aₙ}, a₂ = 8 and a₆ = 20. What is the value of a₁₀?

1. **Read:** The 2nd term is 8, the 6th term is 20, and we want the 10th term.
2. **Translate into equations:** From a₂ to a₆ is 4 steps, so 4d = 20 − 8.
3. **Calculate:** 4d = 12, d = 3. a₁₀ = a₆ + 4d = 20 + 12 = **32**.
4. **Check:** 8, 11, 14, 17, 20, 23, 26, 29, 32. Since a₂ is 8 and a₁₀ is 32, there is an increase of 24 over the 8 steps from a₂ to a₁₀, and 24 ÷ 8 = 3 = d ✔.
5. **Tip:** Often you can solve it directly with "number of steps × d" without setting up simultaneous equations.

### Practice Problem 9

**Problem.** In an arithmetic sequence {aₙ} with positive common difference, a₂ + a₆ = 20 and a₃ × a₅ = 91. What is the value of a₁₀?

**Solution**

1. **Read:** A sum and a product are given together. Since the common difference is stated to be **positive**, if two values of d come out, we can pick one.
2. **Translate into equations (using the index-sum property):**
   - Since 2 + 6 = 4 + 4, a₂ + a₆ = 2a₄. So 2a₄ = 20, **a₄ = 10**.
   - a₃ is one step before a₄, so it is 10 − d; a₅ is one step after, so it is 10 + d.
3. **Calculate:**
   - a₃ × a₅ = (10 − d)(10 + d) = 100 − d² = 91 → d² = 9 → d = 3 or −3.
   - Since the common difference is positive, **d = 3**.
   - a₁₀ = a₄ + 6d = 10 + 18 = **28**.
4. **Check:** The sequence is 1, 4, 7, 10, 13, 16, …. a₂ + a₆ = 4 + 16 = 20 ✔, a₃ × a₅ = 7 × 13 = 91 ✔.
5. **Tip:** When a product appears, set the terms as "middle term ± d," and the product formula (middle − d)(middle + d) = middle² − d² applies right away.

**Answer: 28**

---

## Step 10. Set the Sum as An² + Bn and Solve Simultaneously

**Key idea:** When values of sums are given, set **Sₙ = An² + Bn** and find only the unknowns A and B.

**Easy explanation**

You can also use the sum formula Sₙ = n{2a + (n−1)d}/2, but setting it as a quadratic with no constant term leaves only two unknowns, A and B, which is much simpler. After finding them, convert back.

- **Common difference d = 2A**
- **First term a₁ = A + B**
- A particular term: aₙ = Sₙ − Sₙ₋₁ (n ≥ 2)

Conversely, a sequence with Sₙ = An² + Bn is necessarily arithmetic. This is because for n ≥ 2, Sₙ − Sₙ₋₁ = 2An + B − A, and the value A + B obtained by plugging n = 1 into this formula equals S₁.

**Difference of partial sums:** The difference between sums is the sum of the terms in between.

- S₉ − S₆ = a₇ + a₈ + a₉ (3 terms, from the 7th to the 9th)
- And the sum of an odd number of consecutive terms is **the middle term × the count**, so a₇ + a₈ + a₉ = 3a₈.

### Example 10-A

**Problem.** For the sum Sₙ of an arithmetic sequence, S₂ = 10 and S₄ = 28. What is the value of S₁₀?

1. **Read:** Two sums are given, and we want the sum through the 10th term.
2. **Translate into equations:** Setting Sₙ = An² + Bn,
   - S₂ = 4A + 2B = 10 → 2A + B = 5
   - S₄ = 16A + 4B = 28 → 4A + B = 7
3. **Calculate:** Subtracting the two equations gives 2A = 2, so A = 1, B = 3. Sₙ = n² + 3n, so S₁₀ = 100 + 30 = **130**.
4. **Check:** d = 2A = 2, first term = A + B = 4. The sequence is 4, 6, 8, 10, so S₂ = 10 ✔, S₄ = 28 ✔.
5. **Tip:** When "two values of sums" are given, set it as An² + Bn and solve simultaneously.

### Practice Problem 10

**Problem.** For the sum Sₙ of an arithmetic sequence, S₄ = 20 and S₈ = 72. What is the value of a₇ + a₈ + a₉?

**Solution**

1. **Read:** Two sums are given, and we want the sum of the 7th through 9th terms.
2. **Translate into equations:** Set Sₙ = An² + Bn.
   - S₄ = 16A + 4B = 20 → 4A + B = 5
   - S₈ = 64A + 8B = 72 → 8A + B = 9
3. **Calculate:**
   - Subtracting the two equations gives 4A = 4, so A = 1, B = 1. Therefore **Sₙ = n² + n**.
   - a₇ + a₈ + a₉ = S₉ − S₆. S₉ = 81 + 9 = 90, S₆ = 36 + 6 = 42.
   - 90 − 42 = **48**.
4. **Check:** The first term = A + B = 2 and the common difference = 2A = 2, so aₙ = 2n. a₇ + a₈ + a₉ = 14 + 16 + 18 = 48 ✔. Or 3a₈ = 3 × 16 = 48 ✔.
5. **Tip:** "The sum from the something-th term to the something-th term" is the difference of two sums (larger sum − smaller sum). What you subtract is the sum **up to just before the starting index.** If it starts from the 7th term, you subtract S₆, not S₇.

**Answer: 48**

---

## Step 11. Maximum and Minimum Problems

**Key idea:** If d ≠ 0, the values of the sum Sₙ are points on a parabola. One of the roots is 0, the vertex is exactly midway between the two roots, and since n is a natural number, you pick **the natural number closest to the vertex.**

**Easy explanation ①: Intuition**

Consider a sequence with a **negative** common difference (a sequence that keeps getting smaller): 30, 26, 22, 18, …, 2, −2, −6, …

- While the terms are positive, adding more makes the sum **larger.**
- Once the terms become negative, adding more makes the sum **smaller.**

So if the first term is positive, the sum is largest **when you have added up to the last positive term.** Conversely, if the common difference is positive and the early terms are negative, the sum decreases while you add negative terms and increases again once positive terms appear, so there is a **minimum.** Meanwhile, if the common difference is negative and the terms are 0 or less from the very first term, the sum no longer grows as you add terms, so S₁ is the maximum.

**Easy explanation ②: Seeing it as a parabola** (see the review in 0-3)

Since Sₙ = An² + Bn = n(An + B), the roots are n = 0 and n = −B/A. The vertex is exactly midway between them, **n = −B/(2A)**.

- If d < 0, then A < 0 and it opens downward → **maximum**
- If d > 0, then A > 0 and it opens upward → **minimum**

Since n is a natural number, if the vertex is not a natural number, you **directly compare the few nearest natural numbers.** If the vertex is exactly in the middle, like 12.5, the sums at 12 and 13 are equal. If the vertex is to the left of 1, the maximum or minimum occurs at n = 1, the end of the domain.

**Seeing it in a picture: Sₙ = −2n² + 21n (first term 19, common difference −4)**

```
 n |  Sₙ
 1 | ████████ 19
 2 | ██████████████ 34
 3 | ██████████████████ 45
 4 | █████████████████████ 52
 5 | ██████████████████████ 55   ← maximum
 6 | ██████████████████████ 54
 7 | ████████████████████ 49
 8 | ████████████████ 40
 9 | ███████████ 27
10 | ████ 10
11 | (−11, negative)
```

Can you see that the sum is largest at the 5th term and decreases after that? This bar chart is a parabola that rises and then falls, laid on its side.

### Example 11-A

**Problem.** What is the maximum value of the sum Sₙ of the arithmetic sequence with first term 19 and common difference −4?

1. **Read:** Find when the sum of a decreasing sequence is largest.
2. **Translate into equations:** Sₙ = n{2 × 19 + (n−1)(−4)}/2 = n(42 − 4n)/2 = **−2n² + 21n** = n(−2n + 21). The two roots are 0 and 10.5, and the vertex is at n = 5.25.
3. **Calculate:** Since n is a natural number, compare 5 and 6, which are close to 5.25.
   - S₅ = −50 + 105 = **55**
   - S₆ = −72 + 126 = 54
   - 5 gives the larger value, so the maximum is **55**.
4. **Check (sign of the terms):** aₙ = 19 + (n−1)(−4) = 23 − 4n. a₅ = 3 (positive), a₆ = −1 (negative), so the sum through the 5th term is the maximum ✔.
5. **Tip:** When the first term is positive and the common difference is negative, the parabola method and the "last positive term" method give the same answer. Use the two to check each other.

> **Common mistake ④: Plugging in the decimal value of the vertex as is**
> Wrong solution: The vertex is n = 5.25, so S(5.25) = −2 × 5.25² + 21 × 5.25 = 55.125 is the maximum.
> Where it went wrong: The term index n is a **natural number**, so a 5.25th term does not exist. You must directly compare the nearby natural numbers 5 and 6 and choose 55.

### Practice Problem 11-1

**Problem.** What is the maximum value of the sum Sₙ of the first n terms of the arithmetic sequence with first term 30 and common difference −4?

**Solution**

1. **Read:** It is the same type as Example 11-A, but with a different first term.
2. **Translate into equations:** aₙ = 30 + (n−1)(−4) = 34 − 4n.
3. **Calculate (up to the last positive term):**
   - a₈ = 34 − 32 = 2 (positive)
   - a₉ = 34 − 36 = −2 (negative)
   - The sum through the 8th term is the maximum. S₈ = 8 × (30 + 2)/2 = **128**.
4. **Check (parabola):** Sₙ = n{60 + (n−1)(−4)}/2 = n(64 − 4n)/2 = −2n² + 32n. The vertex is at n = 32/4 = 8, so S₈ = −128 + 256 = 128 ✔.
5. **Tip:** If the vertex comes out exactly as an integer, the answer is right at that n. Finding the boundary between positive and negative terms first is the fastest way.

**Answer: 128**

### Practice Problem 11-2

**Problem.** Let Sₙ be the sum of the first n terms of an arithmetic sequence {aₙ} with first term 24. If S₁₀ = S₁₅, what is the maximum value of Sₙ?

**Solution**

1. **Read:** The common difference is not given, but there is a condition that two sums are equal. Use this condition to find the common difference, then find the maximum.
2. **Translate into equations:** S₁₅ − S₁₀ = a₁₁ + a₁₂ + a₁₃ + a₁₄ + a₁₅ (5 terms, the 11th through the 15th). If S₁₀ = S₁₅, this sum is 0.
3. **Calculate:**
   - The sum of 5 terms (an odd number) is the middle term × 5, so 5a₁₃ = 0, **a₁₃ = 0**.
   - a₁₃ = 24 + 12d = 0, so **d = −2**.
   - The general term is aₙ = 24 − 2(n−1) = 26 − 2n. a₁₂ = 2 (positive), a₁₃ = 0, a₁₄ = −2 (negative).
   - Adding 0 does not change the sum, so S₁₂ = S₁₃ is the maximum.
   - Sₙ = n{48 + (n−1)(−2)}/2 = n(25 − n), so S₁₂ = 12 × 13 = **156**, S₁₃ = 13 × 12 = 156.
4. **Check:** S₁₀ = 10 × 15 = 150 and S₁₅ = 15 × 10 = 150, so the condition holds. Also, the two roots of Sₙ = n(25 − n) are 0 and 25, and the vertex is 12.5, so 12 and 13 give the same value.
5. **Tip:** "Two indices with equal S" means **two symmetric points** on the parabola. The midpoint of the two indices (here, 12.5) is the vertex, so you immediately know where the maximum is.

**Answer: 156**

---

## Step 12. (Optional) The Sum of an Arithmetic Sequence Seen Through Integration

**Key idea:** If you **shift the line of the general term by half a unit** and integrate, you get exactly the sum Sₙ. If you have not yet studied integration (Calculus I), you may skip this.

**Easy explanation**

Regard the general term as the line f(x) = dx + (a − d). (a is the first term, and f(k) = aₖ.)

For a line, **the value at the midpoint of an interval is the average height.** So the area over the interval of width 1 from k − ½ to k + ½ is exactly aₖ. (Where the line is below the x-axis, count the area with a minus sign.)

Joining n of these intervals gives the following.

**Sₙ = ∫ f(x) dx (from ½ to n + ½)**

Shifting the interval to start at 0, this can be written as follows.

**Sₙ = ∫ (dx + a − d/2) dx (from 0 to n)**

Computing it gives (d/2)n² + (a − d/2)n, which is the same as the formula in Step 8. Since we integrate from 0, the value is 0 when n = 0, and **no constant of integration remains.** This is the same picture as "Sₙ has no constant term."

### Checking with numbers (a = 3, d = 2, f(x) = 2x + 1)

- Actual sum Sₙ (n = 1, 2, 3): 3, 8, 15
- Integral from ½ to n + ½ (n = 1, 2, 3): 3, 8, 15
- Plain integral from 0 to n (n = 1, 2, 3): 2, 6, 12

> **Caution:** If you integrate f(x) plainly from 0 to n, it differs from the sum by (d/2)n. You must **shift by half a unit or add (d/2)n.** This exact agreement is a property that holds when the general term is of degree at most 1.

---

## Step 13. There Are Many Approaches: Choose One and Check

**Key idea:** The same sum can be computed in four forms. Pick the shortest one and check with another method.

- **① Sigma**: when the general term is given as a formula; range sums
- **② Simultaneous equations in An² + Bn**: when values of sums are given
- **③ n(An + B), using the root 0**: the n at which the sum becomes 0; maximum and minimum
- **④ Basic sum formula**: when the first term, common difference, and last term are given

(② and ③ differ only in whether the same expression is written expanded or factored.)

**Solving the same problem three ways** (S₁₀ when the first term is 2 and the common difference is 3)

- Basic sum formula: the last term is a₁₀ = 2 + 27 = 29, so 10 × (2 + 29)/2 = **155**
- Sigma: aₙ = 3n − 1, so Σ(3k − 1) = 3 × 55 − 10 = **155**
- An² + Bn: A = d/2 = 1.5, B = a − d/2 = 0.5, so S₁₀ = 150 + 5 = **155**

The three methods giving the same answer is itself the check.

**Sums with absolute values:** Compute Σ|aₖ| by splitting at **the point where the sign changes.** Add the positive range as it is, and add the negative range after flipping the signs.

### Example 13-A

**Problem.** In an arithmetic sequence {aₙ}, a₁ = 1 and d = 2. What is the value of Σ(k=1 to 10) a₂ₖ?

1. **Read:** The general term is aₙ = 2n − 1. But the terms being added are not a₁, a₂, … but **a₂, a₄, a₆, …, a₂₀** (the even-numbered terms).
2. **Translate into equations:** Putting 2k in place of n in aₙ gives a₂ₖ = 2(2k) − 1 = 4k − 1.
3. **Calculate:** Σ(4k − 1) = 4 × 55 − 10 = **210**.
4. **Check:** The terms are 3, 7, 11, …, 39 (10 terms), the average is (3 + 39)/2 = 21, and 21 × 10 = 210 ✔.
5. **Tip:** If the index of a changes like 2k, substitute that whole expression in the n position.

### Practice Problem 13 (Comprehensive)

**Problem.** In an arithmetic sequence {aₙ}, a₂ = 11 and S₅ = 45. What is the value of Σ(k=1 to 10) |aₖ|?

**Solution**

1. **Read:** One term (a₂) and one sum (S₅) are given. We want **the sum of absolute values** of the first 10 terms.
2. **Translate into equations:**
   - S₅ = a₁ + a₂ + a₃ + a₄ + a₅ (5 terms, an odd number), so it equals the middle term × 5 = 5a₃.
3. **Calculate (Stage 1: find the sequence):**
   - 5a₃ = 45, so a₃ = 9.
   - a₂ = 11 and a₃ = 9, so the common difference is d = −2.
   - aₙ = 11 + (n − 2)(−2) = 15 − 2n.
4. **Calculate (Stage 2: check the signs):** Listing the first 10 terms:
   13, 11, 9, 7, 5, 3, 1, **−1, −3, −5**
   a₇ = 1 is the last positive term, and negative terms start from a₈.
5. **Calculate (Stage 3: sums by range):**
   - Positive range (a₁ to a₇): S₇ = 7 × (13 + 1)/2 = **49**.
   - Negative range (a₈ to a₁₀): the absolute values are 1, 3, 5, so the sum is **9**. (This is the original sum −9 with its sign flipped.)
   - Total: 49 + 9 = **58**.
6. **Check:** Sₙ = n(14 − n) = −n² + 14n, so S₇ = 49 and S₁₀ = 40. The actual sum of the negative range is S₁₀ − S₇ = −9, whose absolute value is 9. 49 + 9 = 58 ✔.
7. **Tip:** When absolute values appear, ① find the term where the sign changes, ② split into two ranges, and ③ add the negative range after flipping its signs. You must not simply write S₁₀ (= 40) as the answer.

**Answer: 58**

---

## Step 14. One-Line Conclusion

> **Arithmetic sequence = the natural-number version of a linear function**
> **Its sum = the natural-number version of a quadratic function with no constant term**

**Why it helps to see it this way**

- Even if it looks like a new unit, it is really the linear and quadratic functions you already know, seen again **over the natural numbers.**
- Problems about terms can be turned into problems about a line, and problems about sums into problems about a parabola.

**Three caveats to remember**

1. **d = 0 is an exception.** The sum is linear, not quadratic.
2. **The domain is the natural numbers.** n = 0 is not an actual term (the ○ in the picture), and there are no fractional-index terms either.
3. **If Sₙ has a constant term, the sequence is not arithmetic from the first term.** (Check a₁ = S₁ separately.)

---

## Checklist: 5 Things to Check When Solving a Problem

1. **Did you use (n−1)?** (Reaching the n-th term takes n−1 additions.)
2. **Did you count the number of terms correctly?** (Σ(k=5 to 10) has 6 terms.)
3. **Did you check n = 1 separately?** (Essential when finding aₙ from Sₙ.)
4. **Did you find the point where the sign changes?** (In maximum/minimum problems and absolute values.)
5. **Did you check with another method?** (count × average, substitution, comparing two solutions)

## Collection of Common Mistakes

- **Mistake ①** a₁₀ = a + 10d → a₁₀ = a + **9**d
- **Mistake ②** Counting Σ(k=5 to 10) as 5 terms → (10 − 5 + 1) = 6 terms
- **Mistake ③** Using Sₙ − Sₙ₋₁ all the way to the first term → use it only for n ≥ 2, and check a₁ = S₁ separately
- **Mistake ④** Plugging in the decimal value of the vertex as is → directly compare a few nearby natural numbers

---

## After Reading This Guide

**What you can solve with this guide:** finding the value of a term, the general term, the index-sum property, finding a and d from two conditions, problems where the value of a sum is given, the relationship between Sₙ and aₙ, maximum and minimum of a sum, differences of partial sums, sums with absolute values, and computing sums with sigma.

**What is not yet covered:**

- Problems with the added condition that all terms are integers
- Problems with various inequalities on sums (e.g., the largest n satisfying Sₙ > 0)
- Problems that handle two arithmetic sequences together
- Problems that embed arithmetic sequences in other units (logarithms, trigonometric graphs)
- Geometric sequences, recursively defined sequences, sums of various sequences

**Suggested next study:** Solve the sequence-related items from the sample items for the 2028 CSAT released by KICE (Korea Institute for Curriculum and Evaluation) (the past-exam board on the CSAT website, mathematics section). The problems in this guide are for concept-by-concept practice. Afterward, studying geometric sequences in the same way (if the common ratio is positive and not 1, it is the natural-number version of an exponential function) makes a clean comparison with arithmetic sequences.

---

## References

- Korea Institute for Curriculum and Evaluation (KICE), Guide to the Sample Items for the 2028 College Scholastic Ability Test (https://files-scs.pstatic.net/2025/04/18/G6ub5vaNTG/[별첨]+2028학년도+대학수학능력시험+예시문항+안내.pdf)
- Summary of the 2028 CSAT mathematics scope, a private summary article (https://www.yugacrew.com/crewletter/suneung-2028-math-scope)
- AQA A-level Mathematics, Sequences and series (https://aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/d-sequences-and-series)
- Common Core HSF-BF.A.2, Smithsonian Learning Lab (https://learninglab.si.edu/standards/CCSS.Math.Content.HSF-BF.A.2/556)
- IB, Mathematics: analysis and approaches guide (https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/dp-mathematics-analysis-and-approaches-guide-en.pdf)
- Japan Cabinet Office material, Structure of high school mathematics subjects (https://www8.cao.go.jp/cstp/ai/suuri/r1_2kai/sanko2.pdf)
- Brian Hayes, "Gauss's Day of Reckoning", American Scientist (https://www.americanscientist.org/node/4372)
