From Equals to Functions, Through Recurrences, to Chaos

Condensed summaries of a 13-part series, with links to the full originals

---

## S.1 The Equals Sign Has Five Readings

Original: https://seoulinside.substack.com/p/the-equals-sign-has-five-readings

The same = symbol actually does five different jobs. If it confuses you, that is not the reader’s fault. The role of = changes with context, and we rarely stop to notice which one is in play.

### The five readings

- **Computation result** (3+4=7): Compute the left side and you get the right side. You don’t swap the sides, and no time passes.
- **Identity** (3+4=5+2): Both sides are the same value. You can swap them, and no time passes.
- **Definition** (f(x)=x²+1): This name means this object. Once set, the two are interchangeable, and no time passes.
- **Assignment** (x = x + 1 in code): Compute the right side and store it on the left. You can’t swap the sides, and here time does pass.
- **Question** (x²−4=0): Asks for the values that make both sides equal. No time passes.

Four questions help you tell them apart. Can you swap the two sides? Does the previous value disappear? Does it state something already true, or something that must be made true? Is it creating something new, or describing something that already exists?

### How programming languages turned this distinction into syntax

Computers can’t read between the lines, so each language had to build the distinction into its grammar.

- **C family**: = is assignment, == is comparison. Pitfalls remain: if (x = 3) doesn’t ask whether x is 3; it stores 3 in x and then uses that value as the condition.
- **Algol family**: Uses := for assignment to set it apart from equality.
- **BASIC**: Uses one symbol for both purposes and tells them apart by context.
- **Python**: = binds a name to a value. If x doesn’t exist yet, running x = x + 1 raises a NameError, because the right side is evaluated first.
- **Haskell**: = is a definition, as in mathematics. z = z + 1 is accepted as code, but the moment the value of z is needed, it refers to itself endlessly.
- **Spreadsheets**: Enter =A1+1 in cell A1 and Excel warns about a circular reference, because Excel’s = is also a definition, not an assignment.

The same x = x + 1 is an overwrite in Python and an unsolvable definition in Haskell.

---

## S.2 Quadratic Functions Revisited: Much Easier Than You Remember

Original: https://seoulinside.substack.com/p/quadratic-functions-revisited-much

There is more than one way to find the vertex of a quadratic. Taking the same function f(x)=x²−4x+3, we’ll go down six paths.

### ① Completing the square: a square is smallest when it is zero

Rewrite it in the form (x−p)²+q and the answer is right there.

f(x) = x²−4x+3 = (x−2)²−1

A square can’t be negative, and it is 0 when x=2. So the vertex is (2, −1). The tip “halve the coefficient of x and square it” comes from (x+m)²=x²+2mx+m².

The general form is f(x)=a(x+b/2a)²−(b²−4ac)/4a, and the vertex is (−b/2a, −(b²−4ac)/4a). You get both coordinates at once, but the arithmetic gets tedious when the coefficients are messy.

### ② Translation: every quadratic is y=ax² moved

Move y=x² two units to the right and you get y=(x−2)²; move it down one unit and you get y=(x−2)²−1. A number inside the parentheses shifts left or right with the sign flipped; a number outside shifts up or down with the sign kept.

In the general form y−q=a(x−p)², setting X=x−p and Y=y−q gives Y=aX². The a decides the shape of the parabola, and once a is fixed, b and c decide its position.

### ③ Midpoint of the two roots: the quadratic formula is “center ± spread”

The roots of (x−1)(x−3)=0 are 1 and 3, and the midpoint is 2. Split the quadratic formula and the structure shows.

x = −b/2a ± √(b²−4ac)/2a

The first part is the center shared by both roots; the second is the spread to the left and right. Add the two roots and the spread cancels, leaving (x₁+x₂)/2=−b/2a. This path works only when real roots exist.

### ④ Two points at the same height: symmetry works at every height

This widens ③ by one step. The mirror doesn’t work only at y=0. Find the points at height 3 and you get x=0 and x=4, with midpoint 2.

The same goes for x²+2x+5, which has no real roots. The two points at equal height, x=0 and x=−2, have midpoint −1, which gives the vertex (−1, 4). So whenever you see the condition f(m)=f(n) (m≠n), think of the axis of symmetry x=(m+n)/2.

### ⑤ The discriminant: the boundary of the function values is the vertex

This time we find the y-coordinate first. For the function to take the value k, x²−4x+(3−k)=0 must have a real root.

D = 4+4k ≥ 0, so k ≥ −1

The minimum is −1, reached at x=2. The discriminant is a tool for counting roots, and also a tool for finding maxima and minima.

### ⑥ Calculus: at the bottom, the slope is 0

At the bottom of a bowl, a ball rolls in neither direction. From f′(x)=2x−4=0 we get x=2. The slope is −2 at x=1 (downhill) and +2 at x=3 (uphill), so it is indeed a minimum.

For a quadratic, the earlier methods may be faster. But calculus carries over unchanged to cubics, quartics, and far more complicated functions.

So what symmetry does the cubic, obtained by integrating a quadratic, have? We pick that up in S.3.

---

## S.3 Symmetry and Ratios in Cubic Functions: Why Does This Happen?

Original: https://seoulinside.substack.com/p/symmetry-and-ratios-in-cubic-functions

Cubic functions have symmetry too. Not mirror symmetry, but **point symmetry about the inflection point**. We’ll hold on to a single example, f(x)=x³−6x²+9x+2, all the way through. At x=0, 1, 2, 3 the function values are 2, 6, 4, 2. x=1 is the local maximum, x=2 is the inflection point, and x=3 is the local minimum.

The x-coordinate of the center of symmetry is x₀=−b/(3a), and the following holds:

f(x₀−t) + f(x₀+t) = 2f(x₀)

### Why is a cubic always point-symmetric?

- **Degree 1**: It is a line, so every point on it is a center of symmetry.
- **Degree 2**: Mirror-symmetric about its axis.
- **Degree 3**: Remove the x² term and only odd-degree terms (plus a constant) remain, so it is point-symmetric.
- **Degree 4**: Even after removing the x³ term, an x term remains, so in general there is no symmetry.

### Proof 1: shift the function into an odd function

Substituting x=t+2 into the example gives f(t+2)=t³−3t+4, and the t² term vanishes. For a general cubic, substituting x=t−b/(3a) gives g(t)=at³+pt+q. Since g(t)+g(−t)=2q, it is point-symmetric about (0, q).

### Proof 2: use only the fact that the derivative is a parabola

The axis of symmetry of the derivative is exactly x₀. In the example, f′(2+t)=f′(2−t)=3t²−3. Let k(t)=f(x₀+t)+f(x₀−t)−2f(x₀). Then k′(t)=0 and k(0)=0, so k(t) is always 0.

Two proofs with entirely different ingredients reach the same place. This symmetry is not an accident; it is structure.

### Ratios that grow out of the symmetry

**1:1:1 trisection.** Put the inflection point at the origin and “the point at the same height as an extremum, the extremum, the inflection point, the opposite extremum” sit at equal spacing: −2k, −k, 0, k. Of the three roots of g(t)=g(k), k is a double root, and since the roots sum to 0, the remaining one is −2k. In the example they are 0, 1, 2, 3.

**1:√3.** The horizontal distance from the inflection point to an extremum, and the distance from the inflection point to the intersections with the horizontal line through it, are in the ratio 1:√3. For g(t)=at³−3ak²t, the extremum is at t²=k² and the intersections are at t²=3k². In the example, the intersections are 2±√3.

**Five equally spaced points.** The horizontal tangent drawn at an extremum meets the curve once more on the opposite side. Combine both sides and you get −2k, −k, 0, k, 2k. In the example: 0, 1, 2, 3, 4. This is the 1:1:1 result applied on both sides.

**Area between the tangent and the curve.** If f(x)−g(x)=a(x−α)²(x−β), the area is S=|a|(β−α)⁴/12. In the example, the tangent at the maximum has α=1 and β=4, so S=6.75.

**Difference of the extrema.** If d is the horizontal distance between the two extrema, the difference in extreme values is |a|d³/2. In the example, 2³/2=4, which matches 6−2.

### A combined problem

For a cubic with leading coefficient 1, inflection point (2, 4), and extreme-value difference 4, find the area between the tangent at the maximum and the curve.

1. From 4=d³/2, we get d=2.
2. The maximum is at x=1, and by the 1:1:1 principle the tangent meets the curve again at x=4.
3. The area is 3⁴/12=6.75.

You get the answer without finding the whole function. When you see a symmetry signal, try this order: “put the inflection point at the origin → reduce to an odd function → factor.”

---

## S.4 The Geometric Series: From Savings Accounts to Option Pricing

Original: https://seoulinside.substack.com/p/the-geometric-series-from-savings

Savings interest and option pricing look like entirely different worlds, but they share a root. Put 1+r into the common ratio of a geometric series and you get finance; slice the compounding period infinitely thin and e appears; add random fluctuation and you arrive at the Black–Scholes formula.

### First, by hand: shift and subtract

Consider S = 3+6+12+24+48+96+192. Then 2S is 6+12+…+192+384. Subtract the two and all the overlapping terms vanish, leaving S=384−3=381. With first term a, common ratio ρ, and n terms, the same method gives:

Sₙ = a(ρⁿ−1)/(ρ−1)  (ρ≠1)

If |ρ|<1, the sum converges to a/(1−ρ) even when you add forever.

### Seven faces of discrete compounding

When the money moves determines the shape of the formula. A deposit at the start of the month earns interest one more time than a deposit at the end of the month, so the start-of-month amount = (1+r) × the end-of-month amount.

- ① Lump-sum compounding: S=a(1+r)ⁿ
- ② Installment savings (paid at month-end): S=a{(1+r)ⁿ−1}/r
- ③ Monthly payment to reach a target amount (start of month): a=Sr/[(1+r){(1+r)ⁿ−1}]
- ④ Present value: a=S/(1+r)ⁿ
- ⑤ Level-payment loan repayment (month-end): a=Sr/{1−(1+r)⁻ⁿ}
- ⑥ Present value of an annuity (month-end): P=a{1−(1+r)⁻ⁿ}/r
- ⑦ Perpetuity: P=a/r

For example, paying 200,000 won a month for 24 months at 0.4% per month gives about 5,027,415 won with month-end payments, and about 5,047,525 won with start-of-month payments. Repaying a 300 million won loan over 20 years at 4.8% a year costs about 1,946,870 won per month.

A perpetuity is intuitive, too. Withdraw only the interest Pr on a principal P and you can receive it forever, so P=a/r. The real-estate income capitalization method is the same formula. With annual net rental income of 36 million won and a cap rate of 3.6%, the price is 1 billion won.

This assumes rent never rises, though. If the payment grows by g each year, P=a/(r−g) (r>g), and the cap rate corresponds to r−g. If g≥r, the series diverges and the model can’t be used.

### Continuous compounding: when the sum becomes an integral

Slice the compounding finer and (1+r/m)^m heads to e^r. This is the limit Jacob Bernoulli met in 1683 while studying a compound-interest problem. Now Σ becomes ∫, and the seven formulas turn into the language of e^(rt). For example, ① becomes ae^(rt), ② becomes (a/r)(e^(rt)−1), and ⑥ becomes (a/r)(1−e^(−rt)).

One caution: the r in the two worlds is not the same number. To describe the same account, the continuous rate must be r_c=ln(1+r). Also, in the continuous formulas, a is not a single payment but a flow per unit time.

With a nominal annual rate of 6%, the effective rates are 6.000% for annual compounding, 6.168% for monthly, 6.183% for daily, and 6.184% for continuous. Daily and continuous compounding are nearly the same, but the gap widens as rates rise.

Real contracts and repayment schedules call for discrete compounding; theory and option pricing are easier with calculus-friendly continuous compounding.

### Prices: where subtraction becomes exact

“Real rate = nominal rate − inflation rate” is an approximation. The exact formula is (1+r)/(1+i)−1. With r=5% and i=3.5%, the approximation gives 1.50% and the exact value is 1.449%. With r=25% and i=20%, the error exceeds 0.8 percentage points.

With continuous compounding, e^(rt)/e^(it)=e^((r−i)t), so subtraction is exact. It isn’t free: you first converted the interest rate and inflation rate to log coordinates (ln(1+r), ln(1+i)).

### Adding randomness

Stock prices don’t grow smoothly. Add a random term σW inside the exponent and you get geometric Brownian motion.

Sₜ = a·exp[(r−σ²/2)t + σWₜ]

Here a is the current stock price, σ is volatility, and W is Brownian motion. The stock’s original growth rate is μ, but when pricing options we replace it with the risk-free rate r (risk-neutral valuation).

Where does −σ²/2 come from? In ordinary calculus you discard (dx)², but Brownian motion wiggles at the scale of √dt, so (dW)²=dt survives. This leftover second-order term produces the correction. As a result, log returns are normally distributed and prices are lognormal, and the price of a European call option is:

C = a·N(d₁) − Ke^(−rT)·N(d₂)

Here d₁=[ln(a/K)+(r+σ²/2)T]/(σ√T) and d₂=d₁−σ√T, where K is the strike price and T is the time to maturity. Ke^(−rT) is exactly the present-value calculation we just saw.

### Where the model wobbles

- **Fat tails**: Sharp market moves are far more frequent than the normal distribution predicts. Mandelbrot pointed this out early on.
- **Volatility skew**: The model assumes σ is constant, but the σ backed out of market prices differs by strike and by maturity.
- **Price dynamics**: Chavas, Li, and Wang (2024) examined the model’s dynamic assumptions quantile by quantile in commodity markets.
- **Explanation vs. prediction**: Cifuentes and Charlin (2024) argue that the power to explain prices differs from the power to predict them.
- **Rebuttal**: Rogers and Satchell (2000) say that the shape of real-world returns alone cannot establish that the risk-neutral pricing formula is wrong.

The emblematic case is LTCM in 1998. Nobel laureates Scholes and Merton were on the board, yet the fund lost about $4.6 billion. High leverage, assets that moved together, and liquidity that dried up all hit at once. The problem was less that the formula’s mathematics was wrong than that a model assuming a frictionless world was trusted as if it described the real market.

### In practice

- **Put–call parity** C−P=a−Ke^(−rT) holds without any assumption about the distribution, as long as there is no arbitrage (for European options with no dividends).
- **Greeks** are the sensitivities you get by differentiating the option price with respect to the stock price, volatility, time, and interest rate. For example, a call’s Delta is N(d₁).
- **Implied volatility** is the σ that reproduces the market price, solved backward. Newton’s method can find it.
- **GARCH** models the fact that σ is not constant but clusters.

---

## S.5 Recurrence Relations Step by Step: From Bank Accounts and Game Characters to Stability and Applications

Original: https://seoulinside.substack.com/p/recurrence-relations-step-by-step

A recurrence relation is **a rule that determines the next value from the current one**. You need two ingredients: the rule and the initial value. For a savings account, “add 1,000 won each month” is the rule and “start at 50,000 won” is the initial value.

If you look back one step, it is first order; two steps, second order; and you need as many initial values as the order. The state doesn’t have to be a single number, either. Coordinates, velocities, probability distributions, and strings share the same structure (a broader view than textbooks take). A formula that gives the answer directly from n is called a closed form (general term), but one doesn’t always exist.

This idea ran from Euclid’s algorithm, through ancient Indian studies of poetic meter and Fibonacci, and gathered into the theories of de Moivre, Euler, and Laplace.

### Top speed in a game

velocity = 0.9×velocity + 1

Hold the key and the speed grows as 1, 1.9, 2.71, … but never exceeds 10. Solving v=0.9v+1 gives 10. Such a value is a **fixed point**. No one set a top speed; it emerges from inside the rule. Release the key and the speed drops as 10, 9, 8.1, …, and the total distance slid is 90.

### A jump is a parabola

Add gravity 2 to the velocity each frame, then add that new velocity to the position. Starting with an upward velocity of −8 at height 100, the positions are 100, 94, 90, 88, 88, 90, 94, 100. Two lines of addition create the parabola yₙ=n²−7n+100.

### The enemy that chases you

**Basic pursuit.** Take an enemy that closes 20% of the remaining distance each frame, while the target runs away 2 per frame: dₙ₊₁=0.8dₙ+2. The distance settles at 10, which is the fleeing speed divided by the pursuit ratio.

**When it can only look occasionally.** Now the enemy checks the opponent’s position once every 3 seconds. Heading to the current position always leaves it a step late. So it looks at the previous movement v(n)=P(n)−P(n−1) and aims ahead.

d(n) = (P(n)−M(n)) + w·v(n)

M is the enemy and P is the opponent’s position, and the enemy moves in direction d by at most s. w=0 is simple pursuit; w=1 is pursuit that trusts the prediction fully. If the opponent runs straight at speed 9 and the enemy’s speed is 12, the remaining gap is (1−w)×9. With w=0, even a faster enemy stays 9 behind forever; with w=1, it catches up.

**When the opponent changes direction.** The more you trust the prediction, the bigger the wasted steps. In an experiment with repeated 90° turns, the average gap for w=0.5 was about 7.4, smaller than for w=0 (9.0) and w=1 (8.0).

**Adding inertia.** Blend the new velocity as (1−α)×previous velocity + α×desired velocity. The enemy then turns gradually, so even an opponent running straight is hard to catch perfectly. Turning ability matters as much as speed. These results come from experiments on fixed paths, not from a general proof.

### Recurrences in many settings

**Loans.** For 1 million won at 2% a month, Bₙ₊₁=1.02Bₙ−P. Repay 20,000 won a month and the principal stays the same; repay 25,000 won and it takes 82 months to pay off.

**Tower of Hanoi.** aₙ=2aₙ₋₁+1, so aₙ=2ⁿ−1. Moving 64 disks at one per second takes about 42 times the age of the universe. The legend was invented in 1883 by Lucas, along with the puzzle.

**Collatz conjecture.** If the number is even, halve it; if odd, triple it and add 1. Starting from 27, it climbs to 9,232 and then reaches 1 after 111 steps. It has been checked up to a very large range, but there is no proof for all numbers.

**Climbing stairs.** The number of ways to climb taking 1 or 2 steps at a time is sₙ=sₙ₋₁+sₙ₋₂, which is Fibonacci. For 10 steps there are 89 ways, and the ratio of neighboring terms tends to the golden ratio.

**Binary search.** T(n)=T(n/2)+1. Even a sorted list of a million items takes 20 steps.

**Computing √2.** xₙ₊₁=(xₙ+2/xₙ)/2 closes in quickly: 1, 1.5, 1.41667, 1.4142157. S.7 covers this in detail.

**Gambler’s ruin.** Bet 1 won at a time on a fair coin with a goal of 10 won. Starting from i won, the probability of success is exactly i/10.

**Logistic map.** xₙ₊₁=r·xₙ(1−xₙ) passes through one value, two values, and four values as r grows, and then becomes chaos. It continues in S.11 and S.12.

### Bonus cards

- **Catalan numbers** 1, 1, 2, 5, 14, 42, … count the ways to match parentheses correctly.
- **Euclid’s algorithm** gcd(a, b)=gcd(b, a mod b) is a recurrence that is itself an algorithm.
- **The Mandelbrot set** is the set of c for which zₙ₊₁=zₙ²+c does not diverge.
- **The Josephus problem**’s answer is the number you get by writing n in binary and moving the leading 1 to the end.

Recurrences are learned fastest by filling them in one step at a time rather than just reading. Try a₀=3, aₙ₊₁=2aₙ−1. You get 3, 5, 9, 17, ….

---

## S.6 The Arithmetic Mean–Geometric Mean Inequality

Original: https://seoulinside.substack.com/p/the-arithmetic-meangeometric-mean

The average of two non-negative numbers is never smaller than the square root of their product.

(a+b)/2 ≥ √(ab)

For 4 and 9, that is 6.5 ≥ 6. Equality holds only when the two numbers are equal. With n numbers, (the sum divided by n) ≥ (the nth root of the product). Here is why it is useful: **if the sum is fixed, the product is largest when all the numbers are equal.**

### Why does it hold?

For two numbers, expand (√a−√b)²≥0 and you’re done.

For n numbers there are many routes. The original collects eight proofs, counting the perfect-square one: Cauchy’s forward–backward induction (1821), Jensen using the concavity of the logarithm, Pólya’s exponential inequality, smoothing, Lagrange multipliers, Chrystal’s induction, and Bernoulli’s inequality.

The logarithm route widens directly to a weighted form.

λ₁x₁+⋯+λₙxₙ ≥ x₁^λ₁⋯xₙ^λₙ  (weights are ≥ 0 and sum to 1)

AM-GM is also one link in a longer chain: harmonic mean ≤ geometric mean ≤ arithmetic mean ≤ quadratic mean. For 1 and 4, that is 1.6 ≤ 2 ≤ 2.5 ≤ 2.92.

### Finding maxima without calculus

- A rectangle with perimeter 20 has area at most 25, and the maximum occurs for a square.
- A cuboid with surface area 54 has volume at most 27, and the maximum occurs for a cube.
- For x>0, the minimum of x+4/x is 4 (at x=2).
- A cylinder of fixed volume has the smallest surface area when its height equals its diameter.

### Investing: the return that volatility eats away

If returns are +40%, −30%, and +20%, the arithmetic mean is 10%. But 100,000 won becomes only 117,600 won, and the actual yearly average is about 5.55%. This gap is “volatility drag,” roughly σ²/2. Doubling the leverage makes the drag about four times as large. That is why long-run performance is judged by the geometric mean (CAGR).

### The same inequality in other fields

- **Electricity**: Delivered power is greatest when the load resistance equals the internal resistance.
- **Resource allocation**: If delay is inversely proportional to the amount allocated, total delay is smallest when everything is split equally.
- **Economics**: The optimal capital–labor ratio in Cobb–Douglas cost minimization comes straight from the equality condition.
- **Information theory**: Gibbs’ inequality, which says KL divergence is nonnegative, is weighted AM-GM with a logarithm taken.
- **Optimization**: SAGE certificates, which prove that a polynomial is nonnegative, use AM-GM.
- **Machine learning**: Lai and Lim (2020) showed that the matrix version of the AM-GM conjecture is false in general.

### Alternating the two means

Let aₙ₊₁ be the arithmetic mean and bₙ₊₁ the geometric mean, and iterate; the two numbers meet at a single value very quickly. This is Gauss’s arithmetic–geometric mean. Starting from 1 and 2, after three steps the difference is about 3×10⁻⁸. The Brent–Salamin algorithm built on this roughly doubles the number of digits at each step when computing π.

### Two tricks for competition problems

**Add terms.** a⁴+a⁴+b⁴+c⁴ ≥ 4a²bc follows immediately if you count a⁴ twice.

**Pair terms.** Build x²/y+y ≥ 2x three times and add them up: x²/y+y²/z+z²/x ≥ x+y+z.

More broadly, there is Muirhead’s inequality. When the skew of the exponents can be compared, the symmetric sum on the more skewed side is larger. AM-GM is a special case of it.

### Common mistakes

- It can’t be applied as-is to negative numbers.
- The weights must sum to exactly 1.
- If the value that achieves equality isn’t inside the domain, the bound you found is not the maximum or minimum.
- AM-GM isn’t a cure-all. When the structure of the expression doesn’t fit, use Cauchy–Schwarz or Lagrange’s method.

---

## S.7 How Do You Compute Irrational Numbers? How Do You Get √2?

Original: https://seoulinside.substack.com/p/how-do-you-compute-irrational-numbers

√2 runs on forever as 1.41421356237309504880…, and no block of digits ever repeats. Writing it all out is impossible. What we can do is **find a value as close as we like**. The method is surprisingly simple: keep turning a wrong guess into a slightly better guess.

### Guess, then average

1.4 squared is 1.96, a bit small; 1.42 squared is 2.0164, a bit large. The question is how much to raise or lower the guess. The answer is one line:

new guess = (previous guess + 2 ÷ previous guess) ÷ 2

Starting from 1.4, one step gives 1.41429 and two steps give 1.41421356….

Why an average? If x is larger than √2, then 2/x is smaller than √2, because the product has to be 2. The two numbers sit on either side of the true value, so you take the middle.

### Newton’s method: treating a curve as a line for a moment

Zoom in very close on a curve and it looks like a straight line. Draw the tangent at your current position and jump to where the tangent meets the x-axis.

xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)

Plug in f(x)=x²−2 and you get exactly the averaging formula above. kth roots and the golden ratio only need a different f. But if the starting point is too bad, you can end up somewhere absurd.

### A method nearly 4,000 years old

- **Babylon**: The clay tablet YBC 7289 carries √2 as about 1.41421296. It is presumed they used the same procedure as the averaging above.
- **Heron** (around the 1st century): Wrote out a procedure for square roots explicitly.
- **Newton and Raphson** (17th century): Extended it into a method for finding the roots of general equations.
- **Today**: Used in arbitrary-precision computing. The fast inverse square root in the game Quake III also includes one Newton iteration.

### Why do the digits double?

Let r=√2 and let the error be eₙ=xₙ−r. The update formula gives, exactly:

eₙ₊₁ = eₙ² / (2xₙ)

If the error is 10⁻⁵, the next one is around 10⁻¹⁰. This is called **quadratic convergence**. So even if you need 100,000 digits, around twenty iterations are enough. Also, if you start from a positive number, the values after the first step never go below √2; they approach from above.

### A tool that really computes 500,000 digits

A computer’s default floating-point number (double) is limited to 15–17 digits. The tool we built together uses integers of unlimited size (BigInt). For example, 2.236 is stored as 2236 by multiplying by 1000 (fixed point).

- The starting point is found quickly with double.
- To guard against truncation error in division, it computes 30 extra digits and then trims them off.
- It computes √2, √5, ∛7, the golden ratio, and more up to 500,000 digits, and shows the convergence as a table and a graph.

The number of iterations is small, but as the digit count grows, each multiplication and division gets heavy. At the maximum number of digits, the wait can be noticeably longer. The code is in the original.

### Many other roads

- **Bisection**: Halves the interval that contains the answer. Safe. About 3,300 steps for 1,000 digits.
- **Continued fractions**: √2=[1; 2, 2, 2, …]. A beautiful form. Constant speed (linear).
- **CORDIC**: Built around addition and bit shifts. About 1 bit per step.
- **Secant method**: Connects two points instead of using a derivative. Convergence order about 1.618.
- **Newton**: Follows the tangent. About 10 steps for 1,000 digits.
- **Goldschmidt**: Multiplication-heavy, which suits hardware. Second order.
- **Halley and others**: More complicated formulas. Third order.

Beyond these there are binomial series, ruler-and-compass construction, and differential-equation approaches. Newton is not the only method. But for √2, its simple derivative and its speed make it the best fit. It is like how the KTX is not the only way to get from Seoul to Busan, yet most people take it.

### Why isn’t √2 a fraction?

Suppose √2=p/q in lowest terms. Then p²=2q², so p is even, and substituting p=2k makes q even too. If both are even, the fraction is not in lowest terms, a contradiction.

√2 is irrational, but it is an algebraic number, a root of x²−2=0. π and e are transcendental numbers, roots of no integer-coefficient polynomial, so different tools are usually used. That story is S.8 and S.9.

---

## S.8 Formulas for Calculating π, and an Interactive Page

Original: https://seoulinside.substack.com/p/formulas-for-calculating-and-an-interactive

There are very many ways to compute π, and new ones keep appearing. Rather than digging into why each formula gives π, this post runs them hands-on and compares which is faster.

We collected 18 formulas—series, infinite products, continued fractions, polygons, probability, iterative algorithms, and digit extraction—in Unicode, LaTeX, Mathematica, and Python. For 17 of them, the interactive page lets you watch the computation unfold.

The speed differences are especially fun. The Leibniz series is very slow, while the Ramanujan series adds about 8 digits per term and the Chudnovsky algorithm about 14 digits.

At the end we also added some curious approximations that π and e make together, along with previews of the proofs of a few formulas.

---

## S.9 Ways to Compute the Natural Constant e, and a Few Coincidences

Original: https://seoulinside.substack.com/p/ways-to-compute-the-natural-constant

Deposit $1 at 100% annual interest and keep increasing how often it compounds; the amount does not grow without bound. The limit is e ≈ 2.71828. It is the very same number we met in S.4.

This post lines up many roads to e side by side: limits, series, infinite products, continued fractions, probability, calculus, and the spigot, CORDIC, and AGM algorithms.

For example, add random numbers between 0 and 1 until the sum exceeds 1, and on average you need e of them. In a gift exchange, the probability that nobody receives their own gift approaches 1/e as the group gets larger.

At the end are coincidences like e^π − π ≈ 20, and ways to memorize the digits of e.

---

## S.10 Same x²+c, Completely Different Creatures: Feeding a Quadratic Its Own Output

Original: https://seoulinside.substack.com/p/same-x-c-completely-different-creature

In S.2 we plugged a number into a quadratic once and found the vertex. This time we make one small change. **Feed the output back in.**

z → z²+c

Starting from 0, square and add c, over and over. c is the “seasoning” we get to choose.

- c=1: 0 → 1 → 2 → 5 → 26 → 677 → … (it blows up.)
- c=−1: 0 → −1 → 0 → −1 → … (it bounces between two places.)

This post asks one question. **Which c survive?**

### Complex c: a point in the plane

Treat c as a point in the plane, and the computation needs only (x+yi)²=(x²−y²)+2xyi. For c=1+i, it flies far away in two steps. For c=0.3+0.5i, it circles around the plane and is still there after 5,000 iterations.

When do we declare a “blow-up”? Once the distance exceeds 2, it is certain to grow without bound. If |c|≤2 and r=|z|>2, the next distance is at least r²−2, so the amount by which it exceeds 2 more than quadruples each time.

### On the real axis: a single interval

Looking only at real c, the range that survives is −2 ≤ c ≤ 1/4.

The right end is decided by the discriminant. The places where values can settle are the roots of z=z²+c, with D=1−4c. When c exceeds 1/4, the resting places disappear. At the left end, c=−2, it just barely stops: 0 → −2 → 2 → 2 → ….

### The ghost of a vanished place

c=0.25 survives, but c=0.2501 escapes only at step 312. Values linger for a long time near the spot where a resting place has just vanished. The time is roughly π/√(c−1/4).

### Painting the whole plane

Paint the surviving points black and the Mandelbrot set appears: a round body and bulb, and an edge that splits endlessly. The real interval we looked at was a single line across this picture.

The colors aren’t decoration. They show **at which step the point escaped**. The picture is an approximation checked up to a finite number of steps, and it is harder to compute near the boundary.

### The opposite direction: Julia sets

- Mandelbrot: the starting point is 0; vary c.
- Julia: fix c; vary the starting point.

For c=0 the boundary is a circle; for c=−1 it is the “basilica”; for c=−0.123+0.745i it is shaped like a “rabbit.” If c is inside the Mandelbrot set, the Julia set is one connected piece; if c is outside, it scatters like dust.

### Why this shape?

Squaring **squares the length and doubles the angle**. Meanwhile, c pushes in one direction. The tug-of-war between the twisting force and the pushing force makes the fractal.

If a quadratic was “input → output,” this time we followed the journey of the function. The Python code to run it yourself is in the original.

---

## S.11 The Quadratic Function and One Very Similar Formula: The Logistic Map

Original: https://seoulinside.substack.com/p/the-quadratic-function-and-one-very

x → r·x·(1−x)

This formula can be iterated, too. As r grows, the long-term behavior changes.

quiet pond → two beats → four beats → … → chaos

At r=3.9, two starting points that differ only slightly go down completely different paths before long.

### The same machine in a different outfit

Substitute y=r(1/2−x) and the formula becomes y → y²+c, with c=r(2−r)/4. As r goes from 1 to 4, c goes from 1/4 to −2. These are exactly the two ends of the real interval from S.10. The big heart shape of the Mandelbrot set corresponds to the “quiet pond,” and the disk next to it corresponds to “two beats.”

### When do the beats split?

The slope at the fixed point is 2−r, so it is stable for 1<r<3. The two-beat orbit splits again at r=1+√6. The ratio of successive splitting intervals approaches the **Feigenbaum constant δ≈4.669**.

### Rules inside chaos

At r=4 (c=−2), this formula becomes the same as “doubling the angle.” It amounts to reading off the binary digits of the starting value one at a time, so an ordinary computer loses track of the original trajectory after about 50 steps. The Lyapunov exponent is ln 2.

Chaos also has windows of order. At r=1+√8≈3.828 a period-3 window opens, and inside it sits a small copy of the Mandelbrot set. The bifurcation diagram and the Mandelbrot set are the same object seen from different angles.

The original also includes a historical timeline, pencil exercises, a glossary, and ten questions.

---

## S.12 Chaos Theory: Concepts and Formulas

Original: https://seoulinside.substack.com/p/chaos-theory-concepts-and-formulas

Chaos is not the “mess” people usually mean by the word. It is **a phenomenon in which the rules are perfectly determined, yet the outcome can’t be foreseen for long**. Start from the same point and you get the same result. But if the starting point differs even slightly, things become completely different as time passes. This is the so-called butterfly effect.

### How fast errors grow: the Lyapunov exponent λ

- λ<0: errors shrink (stable).
- λ=0: roughly maintained (neutral).
- λ>0: errors grow exponentially. Within a bounded range, this is a hallmark sign of chaos.

### Three scenes

**The logistic map.** At r=4 it is fully chaotic, with λ=ln 2. The values form a distribution piled up at both ends.

**The Lorenz system.** Three equations that came out of weather research in 1963. It never repeats the same path, yet the whole draws a butterfly shape. λ₁≈0.906.

**The Van der Pol oscillator.** This equation, used as a model of the heartbeat, shows stable periodic motion rather than chaos. It is worth contrasting with an irregular beat.

### Can integers imitate it, too?

Start x → 2x mod 1000 at 123 and at 124. The difference doubles—1, 2, 4, …, 256—and then gets folded and scrambled by the remainder operation. You can see the principle of chaos: stretch and fold. But since integers have only finitely many possibilities, the sequence eventually repeats, so it is not chaos in the strict sense.

### Where it meets fractals

Chaotic attractors can have a non-integer dimension. By analogy, there is the Koch snowflake. Its length is infinite while its area is finite, and its dimension is about 1.262.

### Where it is used

- **Control (OGY)**: Catches unstable periodic orbits inside chaos with tiny interventions.
- **Synchronization**: Couples two chaotic systems so they follow the same trajectory. Studied in communications, lasers, and biological rhythms.
- **Data diagnostics**: Estimates λ from a time series without any equations. The Wolf, Rosenstein, and Kantz methods are the standard ones. They are easily fooled by noise, so caution is needed.

### The quantum world and black holes

Quantum mechanics has no classical trajectories, so chaos is read through traces such as the statistics of energy levels. And the rate at which chaos can grow in quantum systems has a limit, λ_L ≤ 2πk_BT/ℏ (the MSS bound), which black holes are understood to reach.

### Going deeper: the original’s 40 chapters

- **Part 1. Foundations**: Lyapunov exponent, KS entropy
- **Parts 2–3. Maps and continuous systems**: logistic, tent, Gauss, Hénon, Lorenz, Rössler, and more
- **Part 4. Hamiltonian chaos**: the standard map, the KAM theorem
- **Part 5. Universality and fractals**: Feigenbaum, multiple dimensions, transient chaos
- **Parts 6–7. Quantum and statistical**: random matrices, black holes, irreversibility
- **Part 8. Topological theory**: Devaney, Li–Yorke, Smale horseshoe, Takens
- **Part 9. Applications**: control, synchronization, time-series estimation

The appendices include Python verification code, a summary table, the Melnikov method, and attractors that are fractal but not chaotic.

> Simple rules produce complex results, and even what is determined is hard to predict. That is the charm of chaos.

---

## S.13 The Three-Body (and N-Body) Problem: Concepts and Formulas

Original: https://seoulinside.substack.com/p/the-three-body-and-n-body-problem

The two-star problem was solved more than 300 years ago. For three stars there is no useful general formula. In digging into why, humanity met chaos.

### Two stars can be solved

The orbits of two stars pulling on each other are conic sections: circles, ellipses, parabolas, and hyperbolas. For two bound stars, it is an ellipse.

- Gravity: F=Gm₁m₂/r²
- Orbit: r(θ)=p/(1+e cos θ)
- Period: T²=4π²a³/G(m₁+m₂)

You can compute the positions a million years ahead. Problems like this are called **integrable**.

### Add one more star

Now each star must account for both of the others, and those two pull on each other as well.

r̈ᵢ = −G Σ(j≠i) mⱼ(rᵢ−rⱼ)/|rᵢ−rⱼ|³

Writing down the equations is easy. Solving them is hard. To specify the state of three stars you need 18 numbers, but only 10 quantities are always conserved (center of mass 6, angular momentum 3, energy 1). Bruns (1887) and Poincaré (1889) showed that new conserved quantities of a certain kind cannot fill this gap.

### Poincaré and King Oscar II’s prize

In 1885, a mathematics prize competition was announced to mark the 60th birthday (in 1889) of King Oscar II of Sweden and Norway. The N-body problem, tied to the question “Is the solar system stable?”, was one of the topics, and in 1889 Poincaré won the prize. He worked on the restricted three-body problem, which ignores the mass of the third body.

But during printing, Phragmén, who was helping with the editing, asked about a passage he could not understand. Rechecking, Poincaré realized that his key conclusion was wrong. The copies already sent out were recalled, and the corrected paper grew much longer. The cost of reprinting, 3,500 crowns, was more than the 2,500-crown prize. He won the prize and lost money.

### What he found while fixing the error

The curves he had believed were closed crossed one another infinitely often (homoclinic points). Near them, a small difference in the starting point leads to a completely different outcome.

δ(t) ≈ δ₀·e^(λt),  λ>0

In the original’s numerical experiment, a difference of 0.000001 stays quiet for a while and then suddenly blows up the moment the stars pass close to each other. It is quiet, and then it bursts all at once.

### So why is the solar system so orderly?

- The Sun accounts for about 99.8% of the total mass. The planets’ influence on one another is only a small tremor.
- The structure is hierarchical. A close pair looks like a single lump from far away.

So this does not mean that “three bodies immediately fall into a mess.” Depending on the mass distribution and the configuration, chaos shows up very slowly or recedes.

### No general formula, but special solutions exist

- **Euler’s collinear solution** (1767)
- **Lagrange’s equilateral-triangle solution** (1772)
- **The figure-eight orbit**: Three stars of equal mass chase one another along a single curve. Discovered by computer in 1993 and proved to exist in 2000.

Jupiter’s Trojan asteroids gather near Lagrange points, and the James Webb Space Telescope sits near the Sun–Earth L2 point. Since 2013, computer searches have been finding large numbers of new periodic orbits.

### A twist: Sundman’s series solution

In 1912, Sundman wrote the solution of the three-body problem, for almost all starting conditions (those with nonzero total angular momentum), as a **convergent series** in a new time variable τ. But the convergence is far too slow. By one estimate, astronomical-observation-level precision requires something like 10^(8,000,000) terms. A formula that exists but can’t be used.

### Deterministic, so why unpredictable?

- **Determinism** (initial conditions fix the future uniquely): In the three-body problem, this holds as long as there are no collisions.
- **Long-term prediction** (hitting the far future with finite precision): Hard in the chaotic regime.
- **Closed formula** (plug t into a finite expression and get the answer): Generally none exists.

“Unsolvable” does not mean there is no solution or that determinism has broken down. **What exists, what can be written simply, and what can actually be predicted** are different things. When collisions occur, how to continue the solution has to be considered separately.

### With more stars

The conserved quantities are still 10, so the gap (6N−10) only widens. For N≥5, there are solutions in which bodies fly off to infinity in finite time even without collisions (Xia, 1992).

In the original’s simulator, you can see for yourself the equilateral-triangle solution, the figure-eight orbit, the star-pentagon orbit, and an only-slightly-different “chaos twin.”




----
 

## Contents

- [S.1 The Equals Sign Has Five Readings](https://seoulinside.substack.com/p/the-equals-sign-has-five-readings)
- [S.2 Quadratic Functions Revisited: Much Easier Than You Remember](https://seoulinside.substack.com/p/quadratic-functions-revisited-much)
- [S.3 Symmetry and Ratios in Cubic Functions: Why Does This Happen?](https://seoulinside.substack.com/p/symmetry-and-ratios-in-cubic-functions)
- [S.4 The Geometric Series: From Savings Accounts to Option Pricing](https://seoulinside.substack.com/p/the-geometric-series-from-savings)
- [S.5 Recurrence Relations Step by Step: From Bank Accounts and Game Characters to Stability and Applications](https://seoulinside.substack.com/p/recurrence-relations-step-by-step)
- [S.6 The Arithmetic Mean–Geometric Mean Inequality](https://seoulinside.substack.com/p/the-arithmetic-meangeometric-mean)
- [S.7 How Do You Compute Irrational Numbers? How Do You Get √2?](https://seoulinside.substack.com/p/how-do-you-compute-irrational-numbers)
- [S.8 Formulas for Calculating π, and an Interactive Page](https://seoulinside.substack.com/p/formulas-for-calculating-and-an-interactive)
- [S.9 Ways to Compute the Natural Constant e, and a Few Coincidences](https://seoulinside.substack.com/p/ways-to-compute-the-natural-constant)
- [S.10 Same x²+c, Completely Different Creatures: Feeding a Quadratic Its Own Output](https://seoulinside.substack.com/p/same-x-c-completely-different-creature)
- [S.11 The Quadratic Function and One Very Similar Formula: The Logistic Map](https://seoulinside.substack.com/p/the-quadratic-function-and-one-very)
- [S.12 Chaos Theory: Concepts and Formulas](https://seoulinside.substack.com/p/chaos-theory-concepts-and-formulas)
- [S.13 The Three-Body (and N-Body) Problem: Concepts and Formulas](https://seoulinside.substack.com/p/the-three-body-and-n-body-problem)
