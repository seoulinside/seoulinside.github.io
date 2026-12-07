# One Rotating Point, Eight Posts: A Guide to the e^(it) Series

*From e^(it) to Orbits: Rotation, Cancellation, and Displacement*

**B. Sun | Seoul Inside**
Dec 06, 2026

---

## Three Ideas Running Through the Series

There are eight posts, but the backbone is three ideas.

1. e^(it) is a point going around a circle. (rotation)
2. Things rotating at different speeds erase each other when averaged over one full turn. (orthogonality)
3. When you add, things cancel, and what remains after the cancellation is the displacement. (sums and telescoping sums)

### Part 1

① A point rotates: [C.1](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow) → [C.2](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-21d) → [C.3](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-d5d) → [C.4](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-73d)

### Part 2

② Add up the rotating things: [C.5](https://seoulinside.substack.com/p/what-does-it-feel-like-to-add-complex) (chains of circles, Fourier)

③ What "adding" means: [C.6](https://seoulinside.substack.com/p/sigma-and-integral-what-a-sum-of) (sigma, integral, displacement)

④ The language of vectors and transformations: [C.7](https://seoulinside.substack.com/p/linear-algebra-and-its-applications) (linear algebra)

⑤ From planar rotation to 3D space: [C.8](https://seoulinside.substack.com/p/ei-in-space) (e^(iθ) in Space)

---

## Part 1: Observe, Then Prove (C.1–C.4)

### 1. A Point Rotates: Starting with a Calculator

The starting point is [C.1](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow) Watching a Complex Number Rotate: e^(it) on the Complex Plane. A complex number is a single point on a plane (z = x + iy). Plug e^(it) into a calculator 41 times, for t = 0, 0.25, 0.5, …, and plot the resulting points. Three things stand out.

- The point starts at (1, 0) and keeps rotating counterclockwise.
- Every point is at the same distance (1) from the origin.
- Around t ≈ 6.25 it returns to near the starting point and begins a second lap.

This post lets you see with your own eyes, with no theory, that this is exactly what advanced math calls a "rotating complex number."

### 2. What the Point Really Is: cos and sin

In [C.2](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-21d) Finding Sine and Cosine in 101 Points, we run the same experiment with a denser set of 101 points. The rule was "temporarily forget the names you learned in school," yet the table still reveals the same thing.

- Record the horizontal and vertical coordinates separately and you get two waves of the same shape, with the vertical one lagging by about 1.57.
- Compare them with the calculator's cos and sin values and they match. Hence e^(it) = cos t + i·sin t.

The shadow cast from above is cos, and the shadow cast from the side is sin. The point moves at constant speed, but its shadow does not, which is why the sine wave surges up and down.

t is the length walked along the circle (in radians), and one full turn is the circumference, 2π ≈ 6.28. The 1.57 we saw earlier is π/2, a quarter turn.

However, as noted at the end of that post, everything up to here is observation, not proof. The homework question "But why?" is handed to the next post.

### 3. Why It Works: Five Proofs

[C.3](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-d5d) Five Proofs of Euler's Formula: e^(it) = cos t + i·sin t answers "why?" First, "multiplying e by itself i·t times" is meaningless, so e^(it) has to be defined, and there are four definitions (the inverse of the logarithm, a limit, a differential equation, and a series). The point of the post is that whichever definition you start from, you arrive at the same function.

Two routes are the shortest and most intuitive.

- **Differential equation:** e^(it) is the unique function satisfying f′ = i·f, f(0) = 1. The velocity is the position rotated by 90°, so the point travels around the circle at constant speed.
- **Plane geometry:** From x′ = −y, y′ = x, the distance from the origin is constant and the speed is 1. So t is exactly the arc length.

The post also includes some history. Bernoulli, Leibniz, and d'Alembert argued over the logarithm of a negative number, and Euler settled it: the logarithm has infinitely many values, differing by multiples of 2πi. And the picture of "a point going around a circle" appeared together with the complex plane around 1800, about half a century after the formula. In [C.1](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow) we saw the picture first and then checked the formula, but history ran the other way around.

### 4. Rebuilding Trigonometry from This One Line

In [C.4](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-73d) Trigonometry with Just e^(ix): Nothing to Memorize, we change direction and use e^(it) as a tool. The key is a two-line dictionary:

> cos x = (e^(ix) + e^(−ix)) / 2, sin x = (e^(ix) − e^(−ix)) / (2i)

It says that adding a point and its mirror image leaves the horizontal coordinate, and subtracting leaves the vertical one. Add two more rules and there is nothing left to memorize.

- **Adding angles means multiplying** (e^(i(a+b)) = e^(ia)·e^(ib)): the addition formulas, double angles, beats, and superposition all come from this.
- **Differentiating means multiplying by i:** the minus sign in (cos)′ = −sin comes from i² = −1.

And one companion fact opens the door to the next stage.

> Anything that rotates an integer number of times averages to 0 over one full turn. ∫₀^(2π) e^(ikx) dx = 0 (k ≠ 0)

From this single line comes orthogonality, and from orthogonality comes the formula for Fourier coefficients: "multiply f by e^(−imx) (spin it backward) and take the average." As a result, a square wave becomes a sum of odd sine waves, and at the discontinuity, no matter how many terms you add, about 9% (8.95%) of the jump remains as overshoot. This is the Gibbs phenomenon.

---

## Part 2: Applications and Extensions (C.5–C.8)

### 5. Chain Rotating Things Together and You Get a Picture

Part 1 dealt with one point (or two). In [C.5](https://seoulinside.substack.com/p/what-does-it-feel-like-to-add-complex) Adding Rotating Circles to Draw Shapes: Fourier Series and the DFT, we chain many together. Connect circles of radius |cₙ| and speed n end to end, and the path traced by the endpoint is no longer a circle. Conversely, given a drawing, you can extract the circles from it. An interactive page you can play with is included.

The parts that connect to [C.4](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-73d) are as follows.

- **Reading the coefficients:** Multiply the curve by e^(−int) to spin it backward, then take the average. This is the same idea as the Fourier coefficient formula in [C.4](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-73d), and on a computer it is the DFT (np.fft.fft).
- **The square example:** One circle holds about 98.6% of the energy, and the radii of the remaining circles shrink roughly like 1/n², because the square has corners. With 1, 3, 9, and 33 circles, the shape gets closer and closer to a square.
- **Why we keep the big circles first:** By Parseval's identity (total energy = the sum of the energies of the individual circles), the total energy of the discarded circles is exactly the error.
- **When there are too few samples:** With only 4 sample points, the square is read as a circle (aliasing).
- **Sigma and integral are the same story:** An integral is a sigma with N → ∞. This one line is the topic of the next post.

The latter part of the same post contrasts this chain of circles with robot arms and double pendulums, which look the same but obey different laws, and even shows how a star gets distorted when gravity is added. I recommend it to anyone curious about the difference between writing the angles directly as functions of time (addition) and solving them from an equation (the pendulum).

### 6. What Does Adding Tell Us?

[C.6](https://seoulinside.substack.com/p/sigma-and-integral-what-a-sum-of) Sigma and Integral: Why a Sum of Vectors Gives Displacement takes on the "adding" we have just passed through, head on. It can be summarized in one sentence.

> Adding or integrating the vectors themselves gives displacement; adding or integrating the magnitudes of the vectors gives distance traveled.

The key tool is the telescoping sum. Each move is a difference of partial sums (vₖ = Sₖ − Sₖ₋₁), so everything in the middle cancels and only the start and end remain. The continuous version is the Fundamental Theorem of Calculus, ∫v dt = r(b) − r(a). A segment where you turn back vanishes from the displacement but keeps accumulating in the distance traveled. A full lap around a circle has displacement 0 and distance traveled 2πR.

There is a point where this meets the earlier posts. In Section 10.4, the post revisits the sum of rotating arrows (Fourier) and explains that integrating e^(ikt) over one period gives zero displacement, and that the integral that extracts a Fourier coefficient is a device that leaves uncancelled only the component of the same speed. In other words, ∫e^(ikx)dx = 0 in [C.4](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-73d) is another face of "the displacement of going once around a circle is zero." Here cancellation, displacement, and orthogonality are tied together into one story.

The application chapters of this post (Euler's method and game engines, error accumulation in inertial navigation, the √n of random walks, gradient descent) are all variations on "new state ← state + small change." It also includes 20 practice problems. If you are following only the complex-function thread you can skip it, but it is a good read when you want to see the properties of sums confirmed in other fields.

### 7. The Language of Vectors and Transformations

[C.7](https://seoulinside.substack.com/p/linear-algebra-and-its-applications) Linear Algebra and Its Applications: Matrices, Eigenvalues, and SVD gives names to the tools we have been using. Here are just the points that connect to the earlier posts.

- **In an orthonormal basis, a coordinate comes from a single inner product.** This is the prototype of the Fourier coefficient formula. Section 9.3 contains a correspondence table between the world of vectors and the world of functions: vector → function, inner product Σ → integral ∫, orthogonal basis → sin(nx), cos(nx), coordinate → Fourier coefficient.
- **A matrix is a blueprint recording "where the basis goes."** Just by reading the columns, the rotation matrix appears on its own, and it is the same transformation as multiplying by e^(iθ) in the complex numbers.
- **SVD writes any table as a "sum of rank-1 pieces."** Keep only the important pieces and you get compression. This is the same way of thinking as "keep the big circles first" in [C.5](https://seoulinside.substack.com/p/what-does-it-feel-like-to-add-complex).

The rest (neural networks, recommender systems, image compression, 3D graphics) are applications of linear algebra. But I suggest reading, independently of the surrounding posts, the passages that point out the limits of linearity, such as "the origin goes to the origin, so translation is not linear" and "no matter how many linear layers you stack, it is still one layer." The teaser for the next installment at the end of this post, "break a function into pieces," is exactly the Fourier analysis we saw earlier.

### 8. Standing the Planar Rotation Up in Space

The last post, [C.8](https://seoulinside.substack.com/p/ei-in-space) e^(iθ) in Space: Rotating Plates, Precession, and Orbits, merges the two threads. The point Re^(iθ) in the complex plane is a "point on a sheet of paper." To stand this sheet up in 3D, three pieces of information are needed.

- The position c
- The normal n (the direction the sheet faces)
- The reference direction e₁ (where θ = 0 is)

Then a point on the plate is p = c + R(cos θ·e₁ + sin θ·e₂) (e₂ = n × e₁). What I most wanted to say in this post fits in one line.

> Multiplying a complex number by i is the same as taking n × (·) in space.

The "multiplying by e^(iφ) turns the angle by φ" from [C.1](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow) becomes, in the language of the cross product and rotation matrices from [C.7](https://seoulinside.substack.com/p/linear-algebra-and-its-applications), "rotation by φ about the axis n" in space. Which component of the plate changes over time determines the kind of motion. If only θ changes, it is spin or circular motion; if R changes too, an elliptical orbit (Kepler); if n changes, precession; if c changes, translation. The Sun, Earth, and Moon are this plate stacked up with only the reference point changed, and even tidal locking, where the Moon always shows the same face to the Earth, can be written in one line in the same framework.

---

## Suggested Reading Orders

- **If you want to follow only the complex-number thread:** [C.1](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow) → [C.2](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-21d) → [C.4](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-73d) (Sections 1–5 and 10) → [C.5](https://seoulinside.substack.com/p/what-does-it-feel-like-to-add-complex) → [C.8](https://seoulinside.substack.com/p/ei-in-space)
- **If you are curious about "why it works":** After [C.2](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-21d), go to [C.3](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-d5d), starting with Section 4 (differential equation) and Section 6 (plane geometry)
- **If you want to survey the mathematical tools:** After [C.5](https://seoulinside.substack.com/p/what-does-it-feel-like-to-add-complex), [C.6](https://seoulinside.substack.com/p/sigma-and-integral-what-a-sum-of) → [C.7](https://seoulinside.substack.com/p/linear-algebra-and-its-applications)
- **Advanced and applied:** the history of the logarithm dispute in [C.3](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow-d5d), the pendulum and gravity part of [C.5](https://seoulinside.substack.com/p/what-does-it-feel-like-to-add-complex), the applications chapter of [C.6](https://seoulinside.substack.com/p/sigma-and-integral-what-a-sum-of), and the neural network, compression, and recommender chapters of [C.7](https://seoulinside.substack.com/p/linear-algebra-and-its-applications)

## Further Reading

### Same x² + c, Completely Different Creature (Part 0.5)

[Read the original post](https://seoulinside.substack.com/p/same-x-c-completely-different-creature)

This post takes the quadratic from the earlier quadratic-functions article and changes one thing: the output is fed back in as the next input (z → z² + c, starting from 0). With real numbers, c = 1 blows up (0 → 1 → 2 → 5 → 26 …) while c = −1 shuttles between two values. The question becomes "which c survive?", and extending c to the complex plane gives the Mandelbrot set.

- **The escape test:** once |z| exceeds 2 (for |c| ≤ 2), the orbit is guaranteed to blow up, because the excess over 2 grows at least fourfold each step. That is why a computer can safely declare "escaped."
- **The real axis:** the surviving real c form the interval −2 ≤ c ≤ 0.25. The right end 0.25 is the discriminant D = 1 − 4c reaching 0 (the parabola just grazes the line y = z), and the left end −2 is where the orbit lands exactly on 2. Just above 0.25 the escape time is about π/√(c − ¼), so the orbit lingers near the vanished resting point.
- **Seeing the plane:** text pictures (░▒▓█) show the Mandelbrot set, a build-up over iteration counts k = 1 to 30, and the numpy version that only computes still-alive points.
- **Julia sets:** fix c and vary the starting point instead. The code differs in two places. c = 0 gives a circle, c = −1 two touching circles, and c ≈ −0.123 + 0.745i the "rabbit." Inside the Mandelbrot set the Julia set is connected; outside it shatters into dust.
- **Why arms split:** writing z = r·e^(iθ), squaring gives z² = r²·e^(2iθ), so length is squared and the angle doubles. The "+ c" pushes the result in a fixed direction, and the tug-of-war between winding and pushing is the fractal. This ties back to the rotating point of [C.1](https://seoulinside.substack.com/p/complex-functions-made-easy-to-follow).

The post also lists common misconceptions (the picture is only an approximation of the set, color encodes escape time, and so on) and previews zooming, orbit paths, z³ + c, and the Newton fractal.

### The quadratic function, and one very similar-looking formula (Part 0.5, Side B)

[Read the original post](https://seoulinside.substack.com/p/the-quadratic-function-and-one-very)

The second machine is the logistic map x → r·x·(1−x), iterated like the first. As r increases, the long-run behavior goes through settling, flip-flopping, a four-beat, and then chaos. Two starting values differing by 1/2000 become completely different within about 15 to 20 steps at r = 3.9.

- **The costume change:** the substitution y = r(½ − x) turns the logistic map into y → y² + c with **c = r(2 − r)/4**. The two machines are conjugate: the same journey in two languages, checked number by number.
- **The dictionary:** r from 1 to 4 maps one-to-one onto c from ¼ down to −2, in the opposite direction. r = 1 corresponds to c = ¼, and r = 4 to c = −2, the two ends of the real interval from the first post. The main cardioid corresponds to the calm pond, and the period-2 disk to the flip-flop.
- **Stability by slope:** at the settling value the slope is 2 − r, so the pond is stable for 1 < r < 3. The two-beat has round-trip slope 4 + 2r − r², which gives the next fork at r = 1 + √6.
- **Feigenbaum's constant:** the ratios of successive period-doubling gaps converge to δ ≈ 4.669. Measured at window centers it converges faster, and it comes out the same in both r and c, because a smooth dictionary does not change the limit.
- **r = 4 and c = −2:** the map is exactly "double the angle" (θ → 2θ mod 1), which is the same squaring of a rotating point from this series. The pond reads one binary digit of its start per year, so a double-precision computer loses track after about 50 years. The Lyapunov exponent is ln 2.
- **Windows of order:** the period-3 window opens at r = 1 + √8 ≈ 3.8284. The center satisfies c³ + 2c² + c + 1 = 0, and the window contains a tiny copy of the whole Mandelbrot set (Douady–Hubbard renormalization).
- **The finale:** plotting orbit points in 3D and rotating the view by 90° turns the pond's bifurcation diagram into the Mandelbrot set seen from above.

The post also includes a history timeline (Verhulst, Ulam–von Neumann, Lorenz, Sharkovsky, Li–Yorke, Feigenbaum, May, Mandelbrot, Douady–Hubbard), pencil exercises, a glossary, and ten questions with answers.

### From Coins to Compasses: The 2D Random Walk (Part 2)

[Read the original post](https://seoulinside.substack.com/p/from-coins-to-compasses-the-2d-random)

This is the full version of the post summarized in the Random Walk guide as [R.2](https://seoulinside.substack.com/p/from-coins-to-compasses-the-2d-random). It starts from the 1905 letter exchange between Karl Pearson (the mosquito and drunken-man problem) and Lord Rayleigh, who had already solved the same problem for sound waves in 1880.

- **The math core:** the sum Zₙ = Σ e^(iθₖ) of random unit vectors. By the 2D central limit theorem the real and imaginary parts are independent Gaussians with variance n/2, and the joint density depends only on x² + y², which is circular symmetry.
- **Rayleigh distribution:** moving to polar coordinates multiplies in the Jacobian r, so the distance has density f(r) = (r/σ²)·exp(−r²/2σ²) with σ² = n/2. The peak is at r = σ, and the angle is uniform and independent of the distance. For small n, Rayleigh (1919) derived exact forms, for example 2/(π√(4−r²)) for n = 2.
- **Physics:** Brown's pollen grains (1827), Einstein's 1905 diffusion theory (D = k_BT/6πηa), and Perrin's experiments, which gave Avogadro's number and the 1926 Nobel Prize.
- **Engineering:** Rayleigh fading in wireless links (and the Rician case when a direct path exists), laser speckle (Rayleigh amplitude, exponential intensity), GPS CEP ≈ 1.1774σ, polymer chains in 3D (Maxwell distribution, ⟨R²⟩ = nb²), and Bachelier's 1900 stock-price model.
- **Feynman:** the drunken sailor of the Feynman Lectures and the QED sum of arrows are the same mathematical operation, but the interpretation differs: probabilities of displacement versus interfering probability amplitudes.
- **Universality:** the limiting shape depends only on the first two moments, not on the microscopic details of each step. The appendix links each section to a panel of the interactive simulation.
