# From Coin Flips to Cities: A Reader's Guide to the Random Walk Series

*Coins, compasses, gravity, and entropy: the math behind a drunken walk*

**B. Sun | Seoul Inside**
Dec 07, 2026

---

## 1. Starting Point: From Coefficients to the Bell Curve (R.0)

Expand (x+y)ⁿ and pull out just the coefficients, and you get Pascal's triangle. Each row sums to 2ⁿ, and the coefficient C(n,k) is "the number of ways to choose k out of n." Divide these coefficients by 2ⁿ and you get the probability of k heads in n coin flips; the Galton board, where balls split left and right as they hit pegs, shows this visually.

As the number of trials grows, this bar chart approaches a normal distribution (the bell curve) with mean np and variance np(1−p) (de Moivre–Laplace). The key is the ratio of adjacent bars. Near the mean, this ratio takes the form e^(−x/σ²), so the height falls off like e^(−distance²).

The same binomial distribution can also wear a different face depending on the conditions. When n is very large and p is very small so that np = λ stays fixed, it converges to a Poisson distribution instead of a bell curve, and the distribution becomes lopsided. The fact that the same starting point arrives at different destinations depending on which limit you take previews the intuition of the entire series.

In its generating-function chapter, [R.0](https://seoulinside.substack.com/p/a-mathematical-stroll-starting-from) also sketches the outline of the central limit theorem through cosⁿ(t/√n) → e^(−t²/2). The transformation used here, such as cos x = (e^(ix) + e^(−ix))/2, is covered in [C.4](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-73d) Trigonometric Functions from e^(ix) Alone.

[R.0](https://seoulinside.substack.com/p/a-mathematical-stroll-starting-from) continues on to Stirling's formula and binary entropy. As n grows, the share of cases where the ratio deviates from 1/2 shrinks exponentially relative to the total. This is the combinatorial reason behind the law of large numbers, and we will meet this connection again in [R.5](https://seoulinside.substack.com/p/entropy-across-physics-and-information).

Original post: [R.0 A Mathematical Stroll Starting from (x+y)²](https://seoulinside.substack.com/p/a-mathematical-stroll-starting-from)

---

## 2. One Dimension: Flipping Coins Is Walking (R.1)

If heads means one step to the right and tails one step to the left, your position after n flips is D = 2N_H − n. "How many heads came up?" and "Where are you after n steps?" are the same question phrased differently.

This brings out the series' first key point.

- Squaring the position and averaging makes the cross terms (those with mixed ± signs) vanish, giving ⟨Dₙ²⟩ = n, that is, D_rms = √n.
- The law of large numbers: the relative difference between the average and the theoretical value shrinks as 1/√n.
- But the absolute spread of an individual trial actually grows as √n.

"The larger n is, the more accurate it gets" is true only in the relative sense. The disorder does not disappear; it merely becomes small compared to the whole. This distinction keeps coming back in three dimensions and in the stories about cities.

Original post: [R.1 Coin Flips and Random Walks: The Basics](https://seoulinside.substack.com/p/coin-flips-and-random-walks-the-basics)

---

## 3. Two Dimensions: Walking with a Spinning Compass (R.2)

If the direction of each step is chosen at random from 0 to 2π, the final position can be written as the complex number Zₙ = Σ e^(iθₖ). By the two-dimensional central limit theorem, the real and imaginary parts each converge to a normal distribution with mean 0 and variance n/2. Because the two are independent, the joint distribution is circularly symmetric.

The distance, however, is not normally distributed. Switching to polar coordinates multiplies in the Jacobian r, so the distance R follows a Rayleigh distribution. Near the origin the density is high but the circumference is small; far away the density falls off exponentially, so the most common distance is in between (r = σ). The famous 1905 exchange between Pearson and Rayleigh, "the most probable place to find a drunk is near the starting point," is the same story.

The same mathematics shows up everywhere under different names: Brownian motion (Perrin's experiments supporting the reality of atoms), Rayleigh fading in wireless communications, laser speckle, GPS error CEP (median ≈ 1.1774σ), polymer chains, and Bachelier's stock price model.

**If e^(iθ) feels unfamiliar** The key expression in this chapter, Σ e^(iθₖ), means "adding up several points moving around a circle." Start with [C.1](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow), where you plot 41 points on a calculator and watch e^(it) go around the circle, then continue to [C.2](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-21d), which confirms that the coordinates of those points are exactly cos and sin. A map of the whole series is in [One Rotating Point, Eight Posts](https://seoulinside.substack.com/p/one-rotating-point-eight-posts-a).

This series' [C.6](https://seoulinside.substack.com/p/sigma-and-integral-what-a-sum-of) Sigma and Integral covers the view that "when you add vectors, things cancel and what remains is the displacement," along with the √n of the random walk, so it pairs well with this chapter.

Original post: [R.2 From Coins to Compasses: The 2D Random Walk](https://seoulinside.substack.com/p/from-coins-to-compasses-the-2d-random)

---

## 4. Three Dimensions: Dimension Changes the Shape (R.3)

Move the same walk into three dimensions and the variance of each component becomes n/3, while the distance distribution changes from Rayleigh to the Maxwell distribution. In 2D the circumference (r dr) is multiplied in, and in 3D the area of the shell (r² dr), so the behavior near the origin and the most likely distance differ. By contrast, ⟨R²⟩ = n is independent of dimension. All dimension changes is the shape of the distribution and the number dividing σ² (2 or 3).

Dimension also changes whether "you can make it back home." Walking on a lattice forever, you return to the starting point with 100% probability in one and two dimensions, but only about 34% in three. Kakutani's remark, "a drunk man will find his way home, but a drunk bird may get lost," sums up this result.

The most concrete demonstration of universality is walking on lattices. Even when the set of allowed directions differs (6 directions for a cube, 8, 12, or 24), the traces of the lattice show only when n is small, and as n grows they all collapse onto the same Maxwell curve. All that remains is the fact that "no direction is preferred," however the steps are shaped. The return probability, however, decreases as the number of directions increases (simple cubic 0.3405, BCC 0.2822, FCC 0.2563).

The applications are rich as well. Energy from the Sun's core takes tens of thousands to hundreds of thousands of years to reach the surface because photons forget their direction before traveling even 1 cm, a 3D random walk (energy is passed along like a relay from photon to photon). E. coli's run-and-tumble motion and diffusion-limited reactions are explained within the same framework.

Original post: [R.3 The Drunken Sailor Walks in 3D](https://seoulinside.substack.com/p/the-drunken-sailor-walks-in-3d)

---

## 5. Gravity: The Shape It Piles Into and the Time It Takes Are Different Questions (R.4)

Now we add a small bias that makes it slightly easier to step downward, namely "gravity." This bias changes the answers to three questions.

**Where does it pile up?** When gravity and diffusion balance, the distribution decays exponentially with height. The scale height of Earth's atmosphere is about 8.43 km, and Perrin observed the same exponential distribution with particles in water to determine Avogadro's number. Only the size of the ruler is about 200 million times smaller; the shape is the same.

**How long does it take?** The time for muddy water to clear must be calculated separately from the final shape. Entropy tells you the shape it piles into, but the time it takes is set by the rules of the steps (the dynamics).

**Does it come back?** Above a floor, a path to escape sideways is open, so even if it returns, the mean time is infinite; only when it is attracted to a single point is the mean return time finite.

The one thing to take away from this chapter is that you must not read step count as time. In a Metropolis-rule simulation, when a proposal to move up is rejected, the sideways movement is erased along with it, so the stronger the gravity, the slower the sideways spreading appears. This is a property of the algorithm, not of physics. The shape it piles into is right under any rule; only the timetable goes off. This is the key link that returns in [R.6](https://seoulinside.substack.com/p/is-urban-growth-entropy-or-a-random) as "the entropy model gives only the final distribution, while the random walk bills you for the time to get there."

Original post: [R.4 A 3D Random Walk Under Gravity](https://seoulinside.substack.com/p/a-3d-random-walk-under-gravity-what)

---

## 6. Entropy: The Perspective of Overwhelming Probability (R.5)

[R.5](https://seoulinside.substack.com/p/entropy-across-physics-and-information) organizes the faces entropy takes across mathematics, thermodynamics, statistical mechanics, quantum and gravity, and stochastic processes. Three formulas form the backbone.

- Shannon: H = −Σ p log p
- Boltzmann: S = k_B ln Ω
- Bekenstein–Hawking: S_BH = A/4

"Disorder" is a subjective word, so "number of possibilities" is more accurate. There is 1 way for two dice to sum to 2 and 6 ways to sum to 7, so 7 comes up far more often. It is the same story as the binomial coefficients in [R.0](https://seoulinside.substack.com/p/a-mathematical-stroll-starting-from). A tidy room has effectively one arrangement, while a messy room has countlessly many.

The most enjoyable passage is Loschmidt's paradox. Newtonian mechanics holds when time is reversed, so why doesn't cold coffee spontaneously heat up? Because the probability of 10²³ molecules reversing their directions at once is effectively zero. The increase of entropy is not a law but an overwhelming probability. (Strictly speaking, Boltzmann's H-theorem includes the statistical assumption that velocities are uncorrelated before collisions, and the asymmetry of time enters there.)

[R.5](https://seoulinside.substack.com/p/entropy-across-physics-and-information) also lays out the connection to random walks. The velocity distribution of a 2D hard-disk gas is a Rayleigh distribution, and the solution of the diffusion equation has a differential entropy that increases with time. The bell curve is where four paths all arrive: the central limit theorem, maximum entropy, the diffusion equation, and Brownian motion. It also distinguishes between different levels of description. A random walk addresses "how things move," while entropy addresses "how they arrange themselves without overlapping," so S = k_B ln Ω holds as is only on the premise that the particles are mutually exclusive.

Original post: [R.5 Entropy Across Physics and Information: A Structural Guide](https://seoulinside.substack.com/p/entropy-across-physics-and-information)

---

## 7. Urban Growth (R.6)

[R.6](https://seoulinside.substack.com/p/is-urban-growth-entropy-or-a-random) applies the preceding tools to cities. This post is not a verified research result but a thought experiment that writes down in advance the conditions under which the model could be called wrong.

The core claim is this. The observation that Seoul grows near its old center is not evidence of a force pulling toward the center (a well). It is exactly what unbiased diffusion already predicts. So two baselines are set first.

- **Unconstrained entropy maximization:** it spreads uniformly over the entire permitted region, does not remember the starting point, and spreads instantly.
- **Unconstrained random walk:** it is a Gaussian centered on the starting point, remembers the starting point, and spreads gradually as √t.

The two models answer different questions. Entropy is an inference principle asking "if this constraint is all we know, what is the least biased distribution?", while the random walk is a dynamical hypothesis asking "if people move this way, how does the distribution change?" [R.4](https://seoulinside.substack.com/p/a-3d-random-walk-under-gravity-what)'s "entropy for the shape, dynamics for the time" is applied here as is.

Then constraints are added one at a time.

- **Walls:** inside the walls of a finite land, the entropy model is uniform, while the random walk is dense at the center and piles up when it reaches the walls.
- **Walls with gaps:** a wall that thickens and thins over time, like the greenbelt (24.6% of Seoul's administrative area), becomes a point where the two models are distinguished by their response to connectivity.
- **Wells:** adding a restoring force gives the same long-run distribution but a different path of arrival. In the random walk, emptying becomes a "front" spreading from the edge inward, which is why "does the onset of population decline appear in order of distance from the hub?" becomes a testable statement.
- **Corridors:** the entropy model assumes everywhere is reachable, but the random walk bills that assumption in time. Reaching distance L with local steps alone takes L²/D; with a corridor (flow) it takes L/v.

The entropy model assumes equilibrium can be reached; the random walk bills the time to get there. A distant well without a corridor is a matter of time, not equilibrium. From this perspective, the post compares innovation cities and Sejong (a case where a designed well was placed far away) with Pangyo (a case where adjacent diffusion, a well, and a corridor overlap). Since this is not a controlled comparison, the post states the limitation that it is used only as a case comparison. To prevent curve fitting, it also sets rules to write down baselines and failure conditions before looking at the data, and to do out-of-sample validation by estimating on an earlier period and predicting a later one.

Original post: [R.6 Is Urban Growth Entropy or a Random Walk?](https://seoulinside.substack.com/p/is-urban-growth-entropy-or-a-random)
