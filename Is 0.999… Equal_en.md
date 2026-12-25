# Is 0.999… Equal to 1? Then What Is $`\dfrac{1-0.999\ldots}{0.999\ldots-1}`$?

*0.999 repeating: proofs, history, and the case against*

## TL;DR

**Conclusion.** In the standard real numbers, **$`0.999\ldots  = 1`$**. The following fraction is therefore $`0/0`$ and is **undefined**.

```math
\frac{1 - 0.999\ldots}{0.999\ldots - 1}
```

**Before taking the limit.** Let $`a_n`$ be the number written with n nines:

```math
a_1 = 0.9, a_2 = 0.99, a_3 = 0.999, \ldots , a_n = 1 - 1/10^n
```

Every $`a_n`$ is less than 1, and differs from 1 by $`1/10^n`$. “Approaching 1” is **a property of this sequence**. At this stage, $`(1 - a_n) / (a_n - 1) = -1`$.

**After taking the limit.** The infinite decimal 0.999… is defined as the limit of this sequence.

```math
0.999\ldots  = \lim a_n = 1
```

0.999… is neither one of the terms of the sequence nor the process of appending 9s. It is **a single fixed number**.

**Why is the limit 1?** However small a positive error bound you choose, from some index onward every term differs from 1 by less than that bound. For example, with a bound of 0.001, every term from $`a₄ = 0.9999`$ onward is within it. Since this holds for every positive bound, the limit is 1.

**Why is it confusing?** The notation “0.999…” can look like a **process** of writing 9s forever, or like a number, a completed **object**. Read as a process, it easily feels as though it “falls short of 1.” In standard mathematics, the notation denotes the number that is the limit of the process.

**What about $`-1`$?** The ratio at every finite stage is $`-1`$, so the limit of those ratios is also $`-1`$. But the original expression, where the limit is taken in the numerator and denominator first, is $`0/0`$. The **limit of the ratios** exists and equals $`-1`$, but the **ratio of the limits** is $`0/0`$ and does not exist.

**What if 0.999… is defined differently?** Two approaches are often mentioned.

- Treat 0.999… as **the sequence $`(0.9, 0.99, 0.999, \ldots )`$ itself** and compute term by term. This sequence differs from the constant sequence $`(1, 1, 1, \ldots )`$, and no term of the denominator is zero, so the fraction equals $`-1`$. The cost is that in this system of objects, division can fail even by nonzero objects, and 0.333… also differs from 1/3.
- In the **hyperreals**, consider $`1 - 1/10^H`$, the number with 9s only up to an infinitely large hypernatural number H of places. It is less than 1 by an infinitesimal amount, and the fraction equals $`-1`$. However, this number terminates at the H-th place and is not the standard 0.999….

Neither case overturns the standard conclusion. Each **computes a different object** (see Part 2).

**The rest of this document.** What follows is reference material: proofs, history, research on learners, and opposing views.

## Collection of proofs

### Setup and definitions

$`\mathbb{R}`$ is a **complete ordered field**: it has the four arithmetic operations and an order, and every nonempty subset bounded above has a least upper bound (supremum).

For $`n \ge  1`$, let $`a_n = \sum_{k=1}^{n}  9/10^k = 0.99\ldots 9`$ (n nines), and **define** the symbol 0.999… as follows.

```math
x = 0.999\ldots  := \sum_{k=1}^{\infty}  9/10^k = \lim a_n
```

What we must prove is $`x = 1`$. Proofs 1\~8 argue within a complete ordered field. Proofs 9\~10 verify the result in two constructions of $`\mathbb{R}`$ from the rationals. Several proofs share the key estimate $`1 - a_n = 1/10^n \to  0`$, so they are not logically independent of one another.

### Lemmas

**Lemma 1 (finite sum).** For every n, $`a_n = 1 - 1/10^n`$.

Proof. $`a_n - a_n/10 = 9/10 - 9/10^{n+1}`$, so $`(9/10)a_n = (9/10)(1 - 1/10^n)`$. ∎

**Lemma 2 (Archimedean property).** For every real number M there is a natural number $`n > M`$.

Proof. Otherwise the set $`\mathbb{N}`$ of natural numbers is bounded above, so $`s = \sup \mathbb{N}`$ exists. Since s − 1 is not an upper bound, there is n ∈ $`\mathbb{N}`$ with $`n > s - 1`$. Then $`n + 1 > s`$, a contradiction. ∎

**Lemma 3.** For every $`\varepsilon  > 0`$ there is N such that $`1/10^n < \varepsilon`$ whenever $`n \ge  N`$. That is, $`1/10^n \to  0`$.

Proof. By induction, $`10^n > n`$ for every n. Using Lemma 2, choose $`N > 1/\varepsilon`$. Then for $`n \ge  N`$, $`10^n \ge  10^N > N > 1/\varepsilon`$. ∎

**Lemma 4 (monotone convergence).** An increasing sequence $`(c_n)`$ bounded above converges to $`\sup\{c_n\}`$.

Proof. Let $`s = \sup\{c_n\}`$. For $`\varepsilon  > 0`$, s − ε is not an upper bound, so there is N with $`c_N > s - \varepsilon`$. For $`n \ge  N`$, $`s - \varepsilon  < c_N \le  c_n \le  s`$. ∎

Hence x is the same number whether defined as the limit or as $`\sup\{a_n\}`$.

### Proof 1. ε-N argument

Given $`\varepsilon  > 0`$, take N from Lemma 3. For $`n \ge  N`$, $`\lvert a_n - 1\rvert = 1/10^n < \varepsilon`$. Therefore $`x = \lim a_n = 1`$. ∎

### Proof 2. Least upper bound

Since every $`a_n < 1`$, 1 is an upper bound of $`\{a_n\}`$. If $`b < 1`$, Lemma 3 gives n with $`1/10^n < 1 - b`$. Then $`a_n > b`$, so b is not an upper bound. Therefore $`x = \sup\{a_n\} = 1`$. ∎

### Proof 3. Geometric series

If $`\lvert r\rvert < 1`$, then $`\sum_{k=1}^{\infty}  a\cdot r^{k-1} = a/(1 - r)`$. Substituting $`a = 9/10`$ and $`r = 1/10`$ gives $`x = (9/10)/(9/10) = 1`$. ∎

### Proof 4. $`10x - x`$

$`(a_n)`$ is increasing and bounded above, so it converges by Lemma 4. For $`n \ge  2`$, $`10a_n = 9 + a_{n-1}`$. Taking limits on both sides gives $`10x = 9 + x`$, so $`x = 1`$. ∎

**Why must convergence be checked first?** If the 9s stop after n places, then $`10a_n = 9 + a_n - 9/10^n`$. At each finite stage there is a leftover term $`9/10^n`$, and because it goes to 0, we get $`10x = 9 + x`$ in the limit. By contrast, $`T_n = 1 + 2 + \ldots  + 2^{n-1}`$ satisfies $`2T_n = T_n - 1 + 2^n`$. The leftover term $`2^n`$ grows, so one cannot discard it and conclude $`S = -1`$.

### Proof 5. Using 1/3

Let $`b_n = \sum_{k=1}^{n}  3/10^k`$. Then $`3b_n = a_n`$, that is, $`b_n = 1/3 - 1/(3\cdot 10^n)`$, so $`0.333\ldots  = \lim b_n = 1/3`$. By the constant multiple rule for limits, $`x = \lim 3b_n = 3 \cdot  (1/3) = 1`$. ∎

The common explanation “multiply both sides of $`1/3 = 0.333\ldots`$ by 3” is complete only once the first equality has been proved.

### Proof 6. A number in between

Since every $`a_n < 1`$, $`x = \sup\{a_n\} \le  1`$. Suppose $`x < 1`$ and let $`m = (x + 1)/2`$, so that $`x < m < 1`$. By Lemma 3 there is n with $`1/10^n < 1 - m`$, so $`a_n > m > x`$, contradicting that x is an upper bound. ∎

### Proof 7. Squeezing the difference

For every n, $`a_n \le  x \le  1`$, so $`0 \le  1 - x \le  1/10^n`$. If $`1 - x > 0`$, Lemma 3 gives n with $`1/10^n < 1 - x`$, a contradiction. ∎

### Proof 8. Nested intervals

$`I_n = [a_n, 1]`$ are closed intervals with $`I_{n+1} \subset  I_n`$, and their length $`1/10^n`$ goes to 0. Both x and 1 belong to $`\bigcap I_n`$. Hence $`\lvert 1 - x\rvert \le  1/10^n`$ for every n, and $`x = 1`$. ∎

### Proof 9. Dedekind cuts

Construct the reals as lower cuts of the rationals. The cut of x is $`L = \{r \in  \mathbb{Q} : r < a_n \text{ for some } n\}`$, and the cut of 1 is $`U = \{r \in  \mathbb{Q} : r < 1\}`$.

- $`L \subset  U`$: because $`r < a_n < 1`$.
- $`U \subset  L`$: write $`r \in  U`$ as $`r = p/q`$ (p, q integers, $`q > 0`$). Since $`p < q`$, we have $`q - p \ge  1`$ and $`1 - r \ge  1/q`$. Choosing n with $`10^n > q`$ gives $`1 - a_n = 1/10^n < 1/q \le  1 - r`$, so $`r < a_n`$.

Therefore $`L = U`$ and $`x = 1`$. ∎

### Proof 10. Cauchy sequences

Construct the reals as equivalence classes of rational Cauchy sequences. Two sequences are equivalent when their difference converges to 0. For $`m \ge  n`$, $`0 \le  a_m - a_n \le  1/10^n`$, so $`(a_n)`$ is a Cauchy sequence, and x is its equivalence class. Since $`1 - a_n = 1/10^n \to  0`$, $`(a_n)`$ is equivalent to the constant sequence $`(1, 1, 1, \ldots )`$. Therefore $`x = 1`$. ∎

## Generalization: numbers with two decimal representations

**Theorem.** Consider expansions $`0.d_1d_2d_3\ldots`$ with integer part 0. A number y with $`0 < y < 1`$ has two representations if and only if it can be written as a terminating decimal. All other numbers in $`[0, 1]`$ have only one representation (that of 1 being 0.999…).

**Proof.** Suppose distinct digit sequences $`(d_k)`$ and $`(e_k)`$ represent the same number $`y = \sum d_k/10^k = \sum e_k/10^k`$. Let m be the first place where they differ, with $`d_m < e_m`$, and let P be the sum of the first m − 1 places. Since $`\sum_{k>m} 9/10^k = 1/10^m`$ by $`x = 1`$,

```math
y = \sum d_k/10^k \le  P + (d_m + 1)/10^m \le  P + e_m/10^m \le  \sum e_k/10^k = y
```

All the inequalities must be equalities, so $`e_m = d_m + 1`$, and $`d_k = 9`$, $`e_k = 0`$ for $`k > m`$. Moreover $`P \le  1 - 1/10^{m-1}`$ and $`e_m \le  9`$, so $`y = P + e_m/10^m < 1`$. Conversely, if $`0 < y < 1`$ is a terminating decimal, then lowering its last nonzero digit by 1 and filling all later places with 9s also represents y, again by $`x = 1`$. ∎

## Transcriptions and early mentions (1685\~1821)

| Author | Treatment of 0.999…-type equalities | Location | Verification |
|---|---|---|---|
| Wallis 1685 | States $`0.333\ldots  = 1/3`$. Judged not to mention $`0.999\ldots  = 1`$ | Ch. 89 | Indirect |
| Brown 1701 | Reads the last repeating digit as ninths, so the equality poses no problem | p.12 | Indirect |
| Cunn 1714 | Explicit statement, no proof | p.63 | Indirect |
| Hatton 1721 | Computations producing repeating 9s, no identification | pp.147\~148 etc. | Indirect |
| Malcolm 1730 | General statement and proof | p.472 | Indirect |
| Marsh 1742 | General statement, examples, explanation, use in computation | Art. 13, p.16 | Original |
| Euler (English tr. 1822) | Computes $`9.999\ldots  = 10`$ as the sum of a series | Art. 524, p.170 | Original |

### Wallis, 1685, *Treatise of Algebra* \[Indirect\]

- **Content:** Chapter 89 treats the relation between repeating decimals and fractions, and the length of the repeating block.
- **Key principle:** Dividing out a fraction yields only finitely many possible remainders, so the decimal expansion either terminates or repeats. The repeating block is shorter than the divisor.
- **Attitude toward infinite expansions:** He explains that if the decimal approximation of √2 is regarded as continuing infinitely, it must be said to equal that root, and that this is as true as 0.3333… continued infinitely being equal to 1/3. The passage, as reproduced in the introduction of Marsh (1742), reads:

> “as truly as 0,3333 &c. infinitely, to equal 1/3”

- **0.999…:** Rittaud & Vivier judge that Wallis did not notice $`0.999\ldots  = 1`$ and did not treat arithmetic with repeating decimals (R&V pp.11, 17).

### George Brown, 1701, *A Compendious, but a Compleat System of Decimal Arithmetick* \[Indirect\]

- **Significance:** Presented as the first author to use repeating decimals in actual computation (R&V p.12).
- **Method:** Reads the final digit of a repeating expansion as ninths rather than tenths (original p.12).

> “you must reckon the figure next the Right hand of an Infinite, as Ninth parts”

- **Calculation rules:** In addition and multiplication, carry 1 for every 9. In subtraction and division, borrowing is also based on 9.
- **Example:** $`1/240 = 0.00416\ldots`$ is read as $`4/10^3 + 1/10^4 + 6/(9\cdot 10^4)`$.
- **Relation to the equality:** With this notation there is no need to examine $`0.999\ldots  = 1`$ separately. Putting d = 9 into $`d/9`$ gives 1, but this is a modern application of the rule. Brown did not discuss that case directly.
- **Priority:** Rittaud & Vivier write that the first two mentions of this equality appear to come from Brown and then Cunn ([journal version](https://scholarworks.umt.edu/cgi/viewcontent.cgi?article=1614&context=tme)). Brown’s is implicit in the rule of reading as ninths, while Cunn’s is a sentence that speaks of .9999… directly.

### Samuel Cunn, 1714, *A New and Compleat Treatise of the Doctrine of Fractions* \[Indirect\]

- **Content:** Treats rules for adding, subtracting, multiplying, and dividing repeating numbers, and presents a theorem concerning 0.999… (original p.63).

> “Instead of .9999 an so on continually, put an Unit, for that is either equal to this, or else wants of it less than any thing assignable.”

- **Meaning:** Put 1 in place of the continuing .9999, because it is either equal to it or falls short of it by less than any assignable quantity.
- **Features:** He does not assert equality but records both possibilities. There is no proof, and he does not carry it into the later rules and examples.
- **Related statement:** He writes that a terminating decimal can be regarded as a repeating one with 0 as the repeating block (R&V pp.13\~14).
- **Assessment:** Considered possibly the first explicit mention of 0.999… (R&V p.14).

### Edward Hatton, 1721, *An Intire System of Arithmetic* \[Indirect\]

- **Notation:** Attaches an r to a repeating digit (original p.134).
- **Computation with continuing 9s:** In computing $`0.12564\ldots  \times  0.00009 = 0.0000113079\ldots`$, he accounts for the carries arising from the repeating places (original pp.147\~148). This is presented as possibly the first explicit computation in which a number with endless 9s appears (R&V p.14).
- **Example without identification:** In one computation, 362139999.9… is not simplified to 362140000 (R&V p.15, Figure 5).
- **Assessment:** He could compute with repeating decimals, but the identification $`0.999\ldots  = 1`$ lay outside his scope.

### Alexander Malcolm, 1730, *A New System of Arithmetick* \[Indirect\]

- **Location:** Book 5, chapter 4, “Of Infinite or Circulating Decimals,” from p.466.
- **General statement:** A repeating block of 9s equals 1 in the place immediately above. Hence a terminating decimal has two decimal expansions (original p.472).
- **Justification:** He proves at length, via sums of geometric series, a theorem converting the value of a repeating decimal into a fraction, and derives the equality from it.
- **Worked form:** The sum of the series with first term 9/10 and ratio 1/10 is $`(9/10) \div  (1 - 1/10) = 1`$.
- **Assessment:** Judged to be possibly the first general statement of the existence of two decimal representations, with a rigorous proof (R&V p.15).

### John Marsh, 1742, *Decimal Arithmetic Made Perfect* \[Original\]

- **Nature of the book:** A specialist work devoted to repeating decimals. The introduction surveys earlier work by Wallis, Brown, Cunn, Malcolm, and others.
- **Theorem (Art. 13, p.16):** If the repeating block is 9, the value of the series is 1 in the place immediately to the left.

> “If the Repetend of any circulating Expression is 9, then the Value, or Sum, of that Series of 9’s is an Unit in the Place next that Repetend on the left Hand.”

- **Examples:** $`9.999\ldots  = 10`$, $`19.999\ldots  = 20`$, $`399.999\ldots  = 400`$.
- **Explanation:** 0.9, 0.99, 0.999, 0.9999 fall short of 1 by 1/10, 1/100, 1/1000, 1/10000 respectively. He concludes that if the 9s continue infinitely, the difference is 1 divided by infinity, that is, nothing:

> “that is, nothing at all.”

- **Modern comment:** Listing the finite-stage differences and passing to infinity resembles Proofs 1 and 7, which use $`1/10^n \to  0`$. This is a modern interpretation.
- **Use:** In later additions he writes 1 in place of 0.999… (e.g., $`0.571428\ldots  + 0.285714\ldots  + 0.142857\ldots  = 1`$, original p.36, R&V p.16).

### Euler, 1770, *Elements of Algebra* (Hewlett’s English translation, 3rd ed., 1822) \[Original\]

- **Art. 523:** Computes the sum of $`3/10 + 3/100 + 3/1000 + \ldots`$ as 1/3.
- **Art. 524 (p.170):** In $`9 + 9/10 + 9/100 + \ldots`$, the first term is 9 and the ratio 1/10, so the sum is $`9 \div  (9/10) = 10`$. He writes this series as the decimal 9.9999999…. That is, he computed **$`10 = 9.999\ldots`$** directly.
- **Modern application:** Subtracting 9 from both sides gives $`1 = 0.999\ldots`$. This last step is not written in Euler’s text.
- **Arts. 527\~531:** Explains that the decimal for 1/3 repeats 3 endlessly, and checks the value of the repeating decimal for 1/7 by denoting it s and subtracting.
- **Art. 535:** For denominator 9, lists only 1/9, 2/9, and 3/9.
- **Art. 537:** If $`s = 0.aaa\ldots`$, then $`10s - s = a`$, so $`s = a/9`$. He does not write the expression with a = 9 substituted.

### Bonnycastle, *An Introduction to Algebra* \[Indirect\]

- **Content:** Justifies the same manipulation by an argument treating a geometric series term by term.
- **Bibliographic note:** Cited as the 1806 first American edition, p.177. Some sources give 1811.

### Cauchy, 1821, *Cours d’analyse* \[General knowledge\]

- **Content:** Laid the foundation for treating the sum of a series as the limit of its partial sums. Whether he discussed 0.999… separately has not been verified.
- **Significance:** The basis that makes Proofs 1 and 3 rigorous.

## Textbooks and early education research (1970\~1999)

### Griffiths & Hilton, 1970, textbook of classical mathematics \[Indirect\]

- **Method:** Constructs the reals from rational Cauchy sequences.
- **Proof:** Verifies that the difference between 1 and the sequence of truncated decimals goes to 0 (same structure as Proof 10). Cited as p.395.

### Apostol, 1974, *Mathematical Analysis*, 2nd ed. \[Indirect\]

- **Method:** Builds the reals on the least upper bound axiom and introduces infinite decimals as suprema (pp.9\~11).
- **Explanation:** A number can have two decimal representations because two different sets can have the same supremum (p.12).

### Rudin, 1976, *Principles of Mathematical Analysis*, 3rd ed. \[General knowledge\]

- **Method:** Defines the sum of a series as the limit of its partial sums (Definition 3.21, around p.59). Decimal expansions are explained via suprema in Section 1.22.
- **Application:** Proofs 2 and 3 hold as they stand. Section and page numbers have not been checked against the original.

### Tall & Schwarzenberger, 1978, *Mathematics Teaching* 82, pp.44\~49 \[Original\]

- **Survey:** Newly admitted first-year mathematics students were asked whether 0.999… equals 1 or is slightly less. A majority answered that it is less. The number of students is not confirmed.
- **Students’ reasons:** Many thought along the lines that the difference is infinitely small.
- **Authors’ diagnosis:** Causes include a weak understanding of limits, reading 0.999… as a very long terminating decimal, the intrusion of infinitesimals, and the expectation that decimals and real numbers correspond one-to-one.
- **Recommendations:** Stress that the limit is an actual value, and introduce the ∞ symbol late. Teach sequences first and leave a gap before series.

### Tall & Vinner, 1981, *ESM* 12, pp.151\~169 \[Indirect\]

- **Concepts:** Distinguishes the “concept image,” the total cognitive structure a student has for a concept, from the “concept definition,” the words used to specify it. These two definitions were verified directly on p.152 of the paper.
- **Findings (secondary summary):** Of 36 first-year university students, 14 (39%) correctly answered that the limit of $`1 + 9/10 + 9/100 + \ldots`$ is 2, while answering that 0.999… is less than 1. Verified via a [literature review](https://mste.illinois.edu/murphy/Papers/LimitConceptsPaper.html). The relevant page of the paper was not read directly.
- **Interpretation:** The two questions evoked different parts of the concept image of the limiting process.

### Sierpinska, 1987, *ESM* 18, pp.371\~397 \[Indirect\]

- **Content:** Analyzes epistemological obstacles related to limits among humanities students. Views such as seeing infinity as an ongoing motion appear in their understanding of 0.999….

### Cornu, 1991, “Limits,” *Advanced Mathematical Thinking*, pp.153\~166 \[Indirect\]

- **Content:** A chapter summarizing obstacles in learning limits. The everyday meanings of words such as “approaches” and “limit” can clash with the mathematical definition.

### Monaghan, 1991, *For the Learning of Mathematics* 11(3), pp.20\~24 \[Original\]

- **Participants:** First-year A-level students in England. The second questionnaire covered 190 students at six schools (114 of them taking mathematics).
- **Question:** Whether, for the sequence 0.9, 0.99, 0.999, …, one can say it ‘tends to, approaches, converges, limit’ 0.9̇ (recurring) or 1.
- **Results (p.21):** 74% of mathematics students and 66% of non-mathematics students thought it ‘tends to’ both 0.9̇ and 1. The proportion who thought it ‘converges’ to 1 was 22%. 60% took the limit to be 0.9̇, while 36% of mathematics students and 24% of others took the limit to be 1.
- **Interpretation (pp.23\~24):** The verbs evoke movement toward an endpoint, while the noun limit evokes the endpoint itself. The limit was understood in two ways: as a final point like a term of the sequence (0.9̇), and as an unreachable boundary beyond it (1).

### Richman, 1999, *Mathematics Magazine* 72(5), pp.396\~400 \[Indirect\]

- **Question:** Can one build a system in which the skeptic is right?
- **Construction:** Treats decimals as digit strings themselves, with lexicographic order. In this order, $`0.999\ldots  < 1.000\ldots`$.
- **Cost:** The result is a semiring with addition and multiplication but no general subtraction, so the $`10x - x`$ argument cannot be used.
- **Examples \[General knowledge\]:** In this system, $`0.999\ldots  + 0.999\ldots  = 1.999\ldots`$. Also, for a non-terminating decimal x, $`0.999\ldots  + x = 1 + x`$, so the two different numbers cannot be told apart by the results of addition.
- **Note:** This is not an article refuting the equality in the standard reals.

## Expansion of education research (2001\~2008)

### Fischbein, 2001, *ESM* 48, pp.309\~329 \[Indirect\]

- **Content:** Treats how tacit models and intuitions about infinity affect the interpretation of formal concepts.
- **Relation to 0.999…:** The original text has not been verified. Check the body before quoting any statement about 0.333… or 0.999….

### Edwards & Ward, 2004, *Amer. Math. Monthly* 111(5), pp.411\~424 \[Original\]

- **Background:** The case comes from research on real analysis students in Edwards’s doctoral dissertation (pp.416\~417).
- **Definition:** In the course, an infinite decimal was defined as the supremum of its finite decimal truncations (footnote, p.416).
- **Case:** A student, Stephanie (pseudonym), could use this definition to explain why $`0.333\ldots  = 1/3`$. However, she argued that dividing 1 by 3 gives 0.333…, but dividing 1 by 1 does not give 0.999…, so 0.999… is not 1 (pp.416\~417).
- **Interpretation:** When the definition and the concept image clashed, the concept image prevailed (p.417).
- **Recommendation:** The nature and role of mathematical definitions should themselves be taught explicitly (pp.419, 422).

### Beswick, 2004, *Australian Mathematics Teacher* 60(4), pp.7\~9 \[Original\]

- **Starting point:** Even some students who can follow the $`10x - x`$ proof do not believe the conclusion, so several alternative explanations are presented (p.7).
- **Explanations:** Three times $`1/3 = 0.333\ldots`$; a long division of 4 ÷ 4 modified to produce the quotient 0.999… (pp.7\~8); the correspondence between repeating decimals and fractions; the three cases of order and finding a “number in between”; computing $`1 - 0.999\ldots`$; and infinite geometric series (pp.8\~9).
- **Series explanation:** The differences between the partial sums and 1, namely 0.1, 0.01, 0.001, …, become arbitrarily small and are 0 in the limit (p.9).
- **Recommendation:** Prompt discussion through a number-ordering activity that includes both 0.999… and 1 (p.9).

### Kim Heung-Ki, 2004, *Journal of Educational Research in Mathematics* 14(1), pp.1\~17 \[Indirect\]

- **Title:** “A study on the treatment of repeating decimals and the introduction of irrational numbers in middle school” (in Korean).
- **Method (abstract):** Analyzes the curriculum and textbooks and compares them with some foreign textbooks.
- **Proposal (abstract):** Introduce repeating decimals simply as decimals rather than as infinite decimals, use 0 as a repeating block, clarify the relation between repeating decimals and rational numbers, and then introduce irrational numbers.
- **Relation to 0.999…:** Not mentioned in the abstract. The body has not been verified.

### Choi & Do, 2005, *For the Learning of Mathematics* 25(3), pp.13\~15 \[Original\]

- **Participants:** 32 gifted second-year middle school students at the Seoul National University Science Gifted Education Center.
- **Results:** Most could derive $`x = 0.999\ldots  \to  10x = 9 + x \to  x = 1`$, but all except two answered that they did not believe the equality.
- **Reasons:** Ideas such as $`1 = 0.999\ldots  + 0.000\ldots 01`$, that there is an extremely fine gap between the two numbers, and that since 0.9, 0.99, … are all less than 1, 0.999… is too (p.14; the same is cited in Melhuish & Czocher, 2020).
- **Interpretation:** The authors linked the doubt to a dynamic image of approaching 1.

### Dubinsky, Weller, McDonald & Brown, 2005, *ESM* 60(2), pp.253\~266 \[Original\]

- **Scope checked:** Section 3.2 of the authors’ public manuscript was read. Page numbers and wording of the journal version were not compared.
- **Theory:** APOS (Action, Process, Object, Schema).
- **First explanation:** If 0.999… is grasped only as a process and 1 as an object, encapsulation does not occur. Once the process is seen as a whole and encapsulated into an object, it becomes a comparison of two fixed numbers. The difference is smaller than every positive number, so it is 0.
- **Second explanation:** The process conception of an infinite decimal is not yet complete, so 0.999… is thought of as a finite string of 9s of unspecified length.
- **Case:** A student in Edwards (1997) accepted $`0.333\ldots  = 1/3`$ but rejected $`0.999\ldots  = 1`$ because dividing 1 by 1 does not produce 0.999….

### Byers, 2007, *How Mathematicians Think*, p.39 \[Indirect\]

- **Point:** The argument of multiplying $`1/3 = 0.333\ldots`$ by 3 is weakly persuasive because the meaning of the equals sign is ambiguous: the left side is read as a number and the right as a process.
- **Observation:** Many undergraduates said 0.999… is “very close” to 1 but did not say it is equal.
- **Follow-up:** Peressini & Peressini (2007) pointed out that an explanation requires infinity and completeness.

### Park Dal-Won, 2007, *Journal of the Korean School Mathematics Society* 10(2), pp.237\~246 \[Indirect\]

- **Content:** “Students’ understanding of infinite decimals” (in Korean). Classifies 97 students’ types of understanding of infinite decimals and seeks the causes of misconceptions in modes of representation and interpretation.
- **Causes (abstract):** Points to the way irrational numbers are defined as non-repeating infinite decimals, the lack of a definition for how dot notation is used in textbooks, and students’ own arbitrary definitions of rational and irrational numbers.
- **Types (abstract):** Repetition-analogy, rule-analogy, repetition/non-repetition analogy, non-analogy, infinite–irrational analogy, and regular-rational/irregular-irrational analogy types.
- **Figures (abstract):** Of 97 students, 58 (59.8%) were of the repetition/non-repetition analogy type and 4 (4.1%) of the rule-analogy type. The participants were students at K University’s Science Gifted Education Center and at Y High School in Daejeon ([ScienceON abstract](https://scienceon.kisti.re.kr/srch/selectPORSrchArticle.do?cn=JAKO200734515976239)).
- **Relation to 0.999…:** 0.999… does not appear in the abstract. The body has not been verified.

### Eisenmann, 2008, *The Teaching of Mathematics* 11(1), pp.35\~40 \[Original\]

- **Three obstacles:** The idea that an infinite sum can never be finished, that the partial sums grow without bound, and that they only approach the sum without reaching it.
- **Teaching method:** Ask what $`1 - 0.999\ldots`$ is. Students come to see that no answer consisting of a 1 after finitely many 0s is correct.
- **Achilles argument:** Achilles runs at 10 m/s, and a tortoise 90 m ahead moves at 1 m/s. Adding the successive distances to catch up gives $`90 + 9 + 0.9 + \ldots  = 99.999\ldots`$ m. The equation $`10t = t + 90`$ gives 100 m. Therefore $`99.999\ldots  = 100`$.

## Hyperreal discussions and recent research (2008\~2024)

### Katz & Katz, “A strict non-standard inequality .999… < 1”, arXiv:0811.0164 \[Original\]

- **Claim:** Choosing an infinite hypernatural number H, by the transfer principle the hyperreal with H nines is $`1 - 1/10^{H}`$, which is less than 1 by an infinitesimal.
- **Relation to the standard value:** Taking the standard part gives 1.
- **Interpretation:** They argue that when the number system is left unspecified, the student intuition that 0.999… falls slightly short of 1 can be rigorously justified.
- **Versions:** Length and wording differ between arXiv versions. When citing, state the version number (v1\~v8).

### Katz & Katz, 2010, “When is .999… less than 1?”, *Montana Mathematics Enthusiast* 7(1), pp.3\~30 \[Original\]

- **Premise:** Accepts that $`0.999\ldots  = 1`$ in the standard reals.
- **Notation:** Lightstone’s extended decimals place infinite-rank digits after a semicolon. .999…;…9 (the last 9 in the H-th place) is $`1 - 1/10^{H}`$.
- **Two values:** Read as a limit it is 1; read as “a string in the order of the natural numbers as they stand” it is $`1 - 1/10^{[\mathbb{N}]}`$. $`[\mathbb{N}]`$ is the hypernatural number represented by the sequence 1, 2, 3, ….
- **Comparison with Richman:** The hyperreals are considered better because they form a field and satisfy the transfer principle.

**Hyperreal computation**

1. $`u_H = 0.99\ldots 9`$ (H nines) = $`1 - 1/10^{H}`$.
2. Since H is infinite, $`1/10^{H}`$ is greater than 0 and smaller than every positive real number.
3. Therefore $`u_H < 1`$.
4. Taking the standard part gives $`\mathrm{st}(u_H) = 1`$, which is the usual limit value.

### Katz & Katz, 2010, “Zooming in on infinitesimal 1 − .9..”, *ESM* 74(3), pp.259\~273 \[Original\]

- **Scope checked:** The arXiv version (1003.1501) was read. Page numbers of the journal version were not compared.
- **Content:** Analyzes the meaning of the ellipsis from the process–concept (procept) perspective. Implements Cornu’s and Tall’s notion of a “generic limit” as the choice of a hypernatural number.
- **Two values:** Substituting $`[\mathbb{N}]`$, represented by the natural sequence, gives $`1 - 1/10^{[\mathbb{N}]}`$. A picture of an infinite-magnification microscope shows the gap from 1.
- **Citation of Tall (2009):** Notes that the notation is meant to signify the limit value 1 but is often imagined as a process that never gets there.

### Ely, 2010, *JRME* 41(2), pp.117\~146 \[Original\]

- **Method:** One student (Sarah) was selected from a survey of 233 calculus students and given two further interviews.
- **Finding:** She said there is an infinitely small gap between 0.999… and 1, and created notation such as 0.000…1. She kept her view even after explanations.
- **Interpretation:** Wrong in the standard reals but internally consistent, and resembling the infinitesimals of Leibniz or Robinson.

### Norton & Baldwin, 2012, *The Mathematics Educator* 21(2), pp.58\~67 \[Original\]

Summarizes four arguments and the expected objections (pp.59\~61).

| Argument | Possible student objection |
|---|---|
| Multiply $`1/3 = 0.333\ldots`$ by 3 | Then perhaps 0.333… is not 1/3 either |
| $`10x - x = 9`$ | Doubts whether the 0.999… tails can cancel |
| The average must lie in between | There are other digits after 0.999… in between |
| ε-N limit | A dynamic, approximate image remains |

- **Conclusion:** In the hyperreals, the difference can be an infinitesimal. To reject the equality, one must give up either the Archimedean property or the definition by limits (p.66).

### Dubinsky, Arnon & Weller, 2013, *CJSMTE* 13(3), pp.232\~258 \[Indirect\]

- **Subject:** Preservice teachers’ understanding of the relation between a fraction or integer and its decimal expansion, with 0.999… and 1 as the case.
- **Cited content:** Cited as the study proposing a “Totality” stage between process and object in APOS.
- **Bibliographic caution:** The order of authors differs between sources. The DOI is 10.1080/14926156.2013.816389.

### Lee Ji-Hyun, 2014, *School Mathematics* 16(3), pp.491\~502 \[Original\]

- **Title:** “How do preservice teachers refute the claim that $`0.99\ldots <1`$?” (in Korean)
- **Participants and method:** Nine fourth-year preservice teachers who had taken mathematics major courses were given an imaginary dialogue and wrote, for about 40 minutes, a response to a student’s claim that $`0.99\ldots  < 1`$.
- **Types of refutation:** Answers treating $`1 - 0.99\ldots`$ as a negligible infinitesimal, answers that the difference becomes 0 at infinity, answers that an explanation is insufficient without addressing the difference between finite and infinite, and others.
- **Conclusion:** The preservice teachers accepted the equality as true but could not derive it logically from the assumptions about the reals (complete ordered field), relying instead on intuition or authority.
- **Recommendation:** Since $`0.99\ldots  < 1`$ is not contradictory in nonstandard real number systems, preservice teacher education should address the assumptions of number systems.

### Lee Dong-Hwan & Cho Jin-Seok, 2024, *Journal of Educational Research in Mathematics* 34(4), pp.1087\~1095 \[Indirect\]

- **Content:** “A note on the definition of real numbers using infinite decimals” (in Korean). Examines the approach of defining the reals by infinite decimals.
- **Background (abstract):** Li (2011) defined the reals by infinite decimals, and Park (2016) judged that paper to contain circular reasoning.
- **Claim (abstract):** Park misunderstood the introduction of Li’s paper, and suitable axioms must be assumed to avoid circularity when constructing the reals.
- **Relation to 0.999…:** Not mentioned in the abstract. The study connects to the question of assuming completeness (the premise of Proofs 1\~10).

### Rittaud & Vivier, 2024, *The Mathematics Enthusiast* 21(1\~2), pp.3\~34 \[Original\]

- **Topic:** Reconstructs the field of rationals using circular words (finite words in which the first letter follows the last), treating $`0.999\ldots  = 1`$ within the rationals.
- **Algebraic argument:** In the addition of repeating blocks, adding 9…9 leaves every other nonzero block unchanged. For addition to form a group, 0…0 and 9…9 must be regarded as the same. That is, the identification is required not only by completeness in analysis but also by the additive structure (R&V pp.22\~25).
- **Cancellation law:** Preserving the property that $`a + x = b + x`$ implies $`a = b`$ requires $`0.999\ldots  = 1`$. The step from $`10x = 9 + x`$ to $`9x = 9`$ also uses this property.
- **Summary of earlier surveys (R&V pp.9\~10):** Proportions answering $`0.999\ldots  < 1`$ include 28 of 43 undergraduates, 20 of 36 in Tall (1980), 23 of 40 teachers and preservice teachers, 12 of 19 teachers in a master’s program in education, 73.5% of 204 preservice elementary teachers, and all 113 secondary students. Participants and questions differ, so they cannot be compared directly.
- **Educational interpretation:** The APOS transition from process to object also appears in the development of the 18th-century authors.

## Analysis of the fraction $`(1-0.999\ldots )/(0.999\ldots -1)`$

**In the standard reals, this expression is undefined.** No paper or textbook devoted to this fraction itself was found in this search. What follows is original analysis.

### Proof that it is undefined

1. Since $`0.999\ldots  = 1`$, the numerator $`1 - 0.999\ldots`$ = 0 and the denominator $`0.999\ldots  - 1`$ = 0.
2. $`p \div  q`$ is the **unique** r satisfying $`q \times  r = p`$.
3. $`0 \times  r = 0`$ holds for every r. Since r is not unique, no value can be assigned.

### Values under different readings

| Expression | Value | Reason |
|---|---|---|
| Substituting the standard real 0.999… | Undefined | $`0/0`$ |
| $`\lim (1-a_n)/(a_n-1)`$ | $`-1`$ | The denominator is nonzero for every n |
| $`\lim (1-a_n)/(b_n-1), b_n = 1 - 2/10^n`$ | $`-1/2`$ | bₙ also has limit 1, but at a different rate |
| Substituting the hyperreal $`u_H`$ into numerator and denominator | $`-1`$ | $`1 - u_H = 1/10^{H} \ne  0`$ |
| Richman’s system | Cannot be computed as written | Subtraction is not generally defined |

The third row shows that the “ratio of two quantities going to 0” is not determined by the notation 0.999… alone.

## Detailed list of sources

As searched on 2026-12-25. “Unverified” next to a link means only the location of the file was found and the relevant page was not read. The body of \[Indirect\] materials was not read directly, so check volume, issue, page numbers, and content against the originals before citing.

### Materials whose content was checked directly

1. Tall, D. & Schwarzenberger, R. L. E. (1978). Conflicts in the learning of real numbers and limits. *Mathematics Teaching*, 82, 44–49. [PDF](https://core.ac.uk/download/48995.pdf)
2. Choi, Y. & Do, J. (2005). Equality involved in 0.999… and (−8)^⅓. *For the Learning of Mathematics*, 25(3), 13–15, 36. [PDF](https://flm-journal.org/Articles/5499A60DCA57FC9106BD248B6CFA45.pdf) · [JSTOR](https://www.jstor.org/stable/40248503)
3. Eisenmann, P. (2008). Why is it not true that 0.999… < 1? *The Teaching of Mathematics*, 11(1), 35–40. [PDF](https://www.teaching.math.rs/vol/tm1114.pdf)
4. Katz, K. U. & Katz, M. G. (2010). When is .999… less than 1? *The Montana Mathematics Enthusiast*, 7(1), 3–30. [arXiv:1007.3018](https://arxiv.org/pdf/1007.3018)
5. Ely, R. (2010). Nonstandard student conceptions about infinitesimals. *Journal for Research in Mathematics Education*, 41(2), 117–146. [PDF](https://u.math.biu.ac.il/~katzmik/ely10.pdf)
6. Norton, A. & Baldwin, M. (2012). Does 0.999… really equal 1? *The Mathematics Educator*, 21(2), 58–67. [PDF](https://openjournals.libs.uga.edu/tme/article/download/1969/1874)
7. Lee Ji-Hyun (2014). How do preservice teachers refute the claim that 0.99…<1? (in Korean). *School Mathematics*, 16(3), 491–502. [PDF](https://koreascience.kr/article/JAKO201409162415805.pdf)
8. Rittaud, B. & Vivier, L. (2024). The field Q and the equality 0.999… = 1 from combinatorics of circular words and history of practical arithmetics. *The Mathematics Enthusiast*, 21(1–2), 3–34. [Journal version](https://scholarworks.umt.edu/cgi/viewcontent.cgi?article=1614&context=tme) · [arXiv:2210.07951](https://arxiv.org/pdf/2210.07951). Basis for the entries on Brown, Cunn, Hatton, and Malcolm.
9. English Wikipedia, [0.999…](https://en.wikipedia.org/wiki/0.999...). Indirect basis for Euler, Bonnycastle, Apostol, Griffiths & Hilton, and Byers.
10. Melhuish, K. & Czocher, J. A. (2020). Division is pretty much just multiplication. *For the Learning of Mathematics*, 40(1), 38–43. [PDF](https://flm-journal.org/Articles/42F89C466253F106FD0C49A93542A3.pdf)
11. Marsh, J. (1742). *Decimal Arithmetic Made Perfect*. London. [Scanned text](https://archive.org/stream/bim_eighteenth-century_decimal-arithmetic-made-_marsh-john-writing-mas_1742/bim_eighteenth-century_decimal-arithmetic-made-_marsh-john-writing-mas_1742_djvu.txt)
12. Euler, L. (1822). *Elements of Algebra*, trans. J. Hewlett, 3rd ed., Part I, Section III, ch. 11–12. [Ch. 11 scan](https://jordanbell2357.github.io/EulerAlgebra/en/III-11.pdf) · [Ch. 11 transcription](https://jordanbell2357.github.io/euler/euler-algebra-I-III-11.html) · [Ch. 12 transcription](https://jordanbell.info/euler/euler-algebra-I-III-12.html)
13. Beswick, K. (2004). Why does 0.999… = 1? A perennial question and number sense. *Australian Mathematics Teacher*, 60(4), 7–9. [PDF](https://files.eric.ed.gov/fulltext/EJ717818.pdf)
14. Katz, K. U. & Katz, M. G. A strict non-standard inequality .999… < 1. [arXiv:0811.0164](https://arxiv.org/abs/0811.0164v8)
15. Katz, K. U. & Katz, M. G. (2010). Zooming in on infinitesimal 1−.9.. in a post-triumvirate era. *ESM*, 74(3), 259–273. [arXiv:1003.1501](https://arxiv.org/pdf/1003.1501)
16. Edwards, B. S. & Ward, M. B. (2004). Surprises from mathematics education research: Student (mis)use of mathematical definitions. *Amer. Math. Monthly*, 111(5), 411–424. [Authors’ public copy](https://people.wou.edu/~wardm/FromMonthlyMay2004.pdf)
17. Dubinsky, E., Weller, K., McDonald, M. A. & Brown, A. (2005). Some historical issues and paradoxes regarding the concept of infinity: An APOS analysis: Part 2. *ESM*, 60(2), 253–266. [Authors’ manuscript](https://www.math.kent.edu/~edd/HistPart2RevSubmit1.pdf) · [Journal](https://link.springer.com/doi/10.1007/s10649-005-0473-0)
18. Monaghan, J. (1991). Problems with the language of limits. *For the Learning of Mathematics*, 11(3), 20–24. [PDF](https://flm-journal.org/Articles/3905D8E2472320B3602153840B1E86.pdf)

### Indirectly verified materials: transcriptions and textbooks

- Wallis, J. (1685). *A Treatise of Algebra*. [Scan (Internet Archive)](https://archive.org/details/bim_early-english-books-1641-1700_a-treatise-of-algebra-_wallis-john_1685) · Chapter 89 unverified
- Brown, G. (1701). *A Compendious, but a Compleat System of Decimal Arithmetick*.
- Cunn, S. (1714). *A New and Compleat Treatise of the Doctrine of Fractions, Vulgar and Decimal*. Cited via Rittaud & Vivier.
- Hatton, E. (1721). *An Intire System of Arithmetic*. Cited via Rittaud & Vivier. [1721 edition scan](https://archive.org/details/anintiresystema00hattgoog) · [1731 edition scan](https://archive.org/details/bim_eighteenth-century_an-intire-system-of-arit_hatton-edward-gent_1731) · Relevant pages unverified
- Malcolm, A. (1730). *A New System of Arithmetick, Theorical and Practical*. London. Cited via Rittaud & Vivier. [Scanned text](https://archive.org/stream/anewsystemarith00malcgoog/anewsystemarith00malcgoog_djvu.txt) · [PDF (about 595 MB)](https://archive.org/download/bim_eighteenth-century_a-new-system-of-arithmet_malcolm-alexander-teac_1730/bim_eighteenth-century_a-new-system-of-arithmet_malcolm-alexander-teac_1730.pdf) · Relevant pages unverified
- Bonnycastle, J. (1806). *An Introduction to Algebra*, 1st American ed., 177.
- Cauchy, A.-L. (1821). *Cours d’analyse*.
- Griffiths, H. B. & Hilton, P. J. (1970). *A Comprehensive Textbook of Classical Mathematics*. Van Nostrand Reinhold.
- Apostol, T. M. (1974). *Mathematical Analysis*, 2nd ed. Addison-Wesley.
- Rudin, W. (1976). *Principles of Mathematical Analysis*, 3rd ed. McGraw-Hill.

### Indirectly verified materials: research papers and books

- Tall, D. & Vinner, S. (1981). Concept image and concept definition in mathematics. *ESM*, 12, 151–169. [Springer](https://link.springer.com/article/10.1007/BF00305619) · [Repository PDF (failed to open)](https://wrap.warwick.ac.uk/id/eprint/507/1/WRAP_Tall_dot1981a-concept-image.pdf) · [Front section PDF](http://homepages.math.uic.edu/~bshipley/Tall_David.short.pdf)
- Sierpinska, A. (1987). Humanities students and epistemological obstacles related to limits. *ESM*, 18, 371–397.
- Cornu, B. (1991). Limits. In D. Tall (Ed.), *Advanced Mathematical Thinking*, 153–166. Kluwer.
- Richman, F. (1999). Is 0.999… = 1? *Mathematics Magazine*, 72(5), 396–400. [nLab bibliography](https://ncatlab.org/nlab/show/Fred+Richman)
- Dubinsky, E., Arnon, I. & Weller, K. (2013). Preservice teachers’ understanding of the relation between a fraction or integer and its decimal expansion: The case of 0.999… and 1. *CJSMTE*, 13(3), 232–258. [doi:10.1080/14926156.2013.816389](https://doi.org/10.1080/14926156.2013.816389)
- Fischbein, E. (2001). Tacit models and infinity. *ESM*, 48, 309–329.
- Weller, K., Arnon, I. & Dubinsky, E. (2009). Preservice teachers’ understanding of the relation between a fraction or integer and its decimal expansion. *CJSMTE*, 9(1). From Rittaud & Vivier’s references.
- Byers, W. (2007). *How Mathematicians Think*. Princeton University Press.
- Peressini, A. & Peressini, D. (2007). In *Perspectives on Mathematical Practices*, 186.

### Korean materials (indirectly verified)

- Kim Heung-Ki (2004). A study on the treatment of repeating decimals and the introduction of irrational numbers in middle school. *Journal of Educational Research in Mathematics*, 14(1), 1–17. [KCI](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART000928813) · [Abstract](https://koreascience.kr/article/JAKO200411922294481.page?&lang=ko)
- Park Dal-Won (2007). Students’ understanding of infinite decimals. *Journal of the Korean School Mathematics Society*, 10(2), 237–246. [ScienceON](https://scienceon.kisti.re.kr/srch/selectPORSrchArticle.do?cn=JAKO200734515976239) · [Abstract](https://koreascience.kr/article/JAKO200734515976239.page?lang=ko)
- Lee Dong-Hwan & Cho Jin-Seok (2024). A note on the definition of real numbers using infinite decimals. *Journal of Educational Research in Mathematics*, 34(4), 1087–1095. [KCI](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003144104) · [Abstract](https://scholar.kyobobook.co.kr/article/detail/4010070213385)

# Part 2. The opposing view: seeing it as a process of approaching

**If 0.999… is read as “the state of getting closer to 1, before the limit is taken,” one cannot say it equals 1.** However, this 0.999… is a different object from the 0.999… of standard mathematics. Verification labels are the same as in Part 1.

## Core of the view

1. Writing out infinitely many 9s never finishes.
2. Wherever you stop, the value is less than 1.
3. Therefore 0.999… is not “a value that has arrived” but is “on the way.”

## Currents close to this view

The claims differ between currents, and not all of them assert $`0.999\ldots  \ne  1`$.

| Current | Content | Claims $`0.999\ldots  \ne  1`$? |
|---|---|---|
| Zeno’s paradoxes (antiquity) \[General knowledge\] | If one must go half the remaining distance endlessly, can one arrive? | Does not address this notation |
| Aristotle, *Physics* Book 3 \[General knowledge\] | The infinite exists only potentially and is not completed | Does not address this notation |
| Gauss, letter of 1831 \[General knowledge\] | Objected to using an infinite magnitude as a completed one, viewing it as a way of speaking about limits | Does not address this notation |
| Kronecker, Brouwer \[General knowledge\] | Wary of completed infinity or non-constructible objects | $`0.999\ldots  = 1`$ is provable even for constructive reals |
| Modern finitism (Wildberger, Zeilberger) \[Indirect\] | Rejects infinite sets or the real numbers themselves | Challenges the premise of the question |

## How it appears in research on learners \[Indirect\]

The scholars below are **researchers, not proponents**, of this view.

- **Tall & Schwarzenberger (1978):** A majority of new university students answered that it is less than 1 \[Original\].
- **Cornu (1991):** Everyday words such as “approaches” and “limit” can clash with the definition of a limit.
- **Sierpinska (1987):** Viewing infinity as an ongoing motion is an obstacle.
- **Dubinsky et al. (2005):** There is a stage in which it is understood as a process but not seen as a single object.
- **Choi & Do (2005):** Even gifted students held a dynamic image of approaching 1 \[Original\].

## Formalizing the process view

The following is a model constructed here to make this view as consistent as possible.

**Convention:** Regard 0.999… as the sequence $`a = (0.9, 0.99, 0.999, \ldots )`$ itself. 1 is $`(1, 1, 1, \ldots )`$. Two objects are equal only when all their terms are equal, and computation is term by term.

### Result 1. Not equal to 1

For every n, $`a_n = 1 - 1/10^n \ne  1`$, so $`a \ne  1`$, and $`a < 1`$ term by term.

### Result 2. The difference is not 0

$`1 - a = (0.1, 0.01, 0.001, \ldots )`$, and every term is positive.

### Result 3. The fraction is $`-1`$

1. Numerator: $`(0.1, 0.01, 0.001, \ldots )`$
2. Denominator: $`(-0.1, -0.01, -0.001, \ldots )`$
3. Dividing term by term: $`(-1, -1, -1, \ldots ) = -1`$

**Within this convention, the intuition that it is “obviously $`-1`$” is exactly right.**

### The cost

- **Other repeating decimals:** 0.333… also ceases to be 1/3, because every term of $`1/3 - (0.333\ldots )`$ is positive.
- **Division is often blocked:** $`u = (1, 0, 1, 0, \ldots )`$ and $`v = (0, 1, 0, 1, \ldots )`$ are both nonzero, yet $`u \times  v = 0`$. So there are cases where one cannot divide even by a nonzero object.
- **Cases with no size comparison:** It cannot be decided which of u and v is larger.

### Relation to the hyperreals

The hyperreals can be viewed as the system obtained by identifying such real sequences according to a non-principal ultrafilter, so that division and order comparison work. There, the number represented by a is not a moving process but **a fixed number infinitesimally less than 1**.

## Point-by-point exchange

| Claim of the opposing view | Reply of the standard view |
|---|---|
| Writing infinitely never ends | The value is set by the definition of the limit, not by the act of writing |
| It is less than 1 at every stage | A property of each term does not necessarily carry over to the limit |
| It never reaches 1 | What never reaches it are the terms of the sequence, and 0.999… is not a term |
| There is no completed infinity | The ε-N definition states the limit through conditions on individual finite n and does not require completing infinitely many tasks |
| That definition is just a convention | It is a convention, but changing it means accepting the costs above |

## A modern example of advocacy

A philosophy blog post from December 2026 proposes a “hyperfinite decimal continuum,” in which decimal expansions end at the H-th place, as an alternative to the real numbers. It has not been confirmed as peer-reviewed literature. [View post](https://againstprofphil.org/2026/12/13/the-hyperfinite-decimal-continuum-a-finitist-alternative-to-real-numbers-and-cantorian-set-theory/) \[Indirect\]

## Summary

| What is called 0.999… | Equal to 1? | Value of the fraction |
|---|---|---|
| The limit value (standard) | Equal | Undefined |
| The sequence itself (process) | Different | $`-1`$ (term by term) |
| Hyperreal with H nines | Different | $`-1`$ |

**A sentence stating this view precisely:** “If 0.999… is defined not as the limit value but as the sequence 0.9, 0.99, 0.999, …, then it differs from 1, and $`(1-0.999\ldots )/(0.999\ldots -1)`$ is $`-1`$ in every term.”

## Sources for Part 2

- Tall & Schwarzenberger, Choi & Do, Cornu, Sierpinska, Dubinsky et al.: bibliographic details are the same as in the source list of Part 1.
- Aristotle, *Physics* Book 3, and Gauss’s letter to Schumacher of 12 July 1831: widely known content, not checked against the originals this time.
- Wildberger’s position (non-peer-reviewed blog material): [commentary](https://againstprofphil.org/2025/06/08/mathematical-skepticism-infinity-and-real-numbers-2/). Zeilberger’s position: mentioned in [arXiv:2403.14880](https://arxiv.org/pdf/2403.14880).
