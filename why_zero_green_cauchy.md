# Why Is a Loop Integral Zero? Green's and Cauchy's Theorems
Steps add up to zero. What changes when you multiply?
 
 

## TL;DR:  

 When you return to where you started, your steps always add up to $0$. But if you multiply each step by a wind or a function value before adding, the total is sometimes $0$ and sometimes not. **Why?** This article starts from addition and works its way to the reason.

### Key Idea ①: Position, Derivative, Integral

Let the **position vector** 𝐫(t) be the place where I am standing at time t. The derivative 𝐫′(t) is the velocity at that instant, and 𝐫′(t) dt is **one very small step**. Integrating means adding up all these small steps from beginning to end.

$$\int_a^b\mathbf r'(t)\,dt=\mathbf r(b)-\mathbf r(a)$$

∫ₐᵇ 𝐫′(t) dt = 𝐫(b) − 𝐫(a)

(We assume 𝐫(t) is continuous and piecewise smooth.) If you go once around and come back, 𝐫(b) = 𝐫(a), so the following holds.

$$\oint\mathbf r'(t)\,dt=\mathbf 0$$

∮ 𝐫′(t) dt = 𝟎

**What we add is not the position 𝐫 but the change in position, 𝐫′ dt.** Do not lose sight of this distinction.

### Key Idea ②: Now We Multiply by Something

At each step, we multiply (take the dot product) by a wind 𝐅 that depends on position, and add.

$$\oint\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt$$

∮ 𝐅(𝐫(t)) · 𝐫′(t) dt

Let's go counterclockwise around a circle of radius 1: 𝐫(t) = (cos t, sin t), 𝐫′(t) = (−sin t, cos t), 0 ≤ t ≤ 2π.

| Wind 𝐅 | 𝐅 · 𝐫′ | Integral once around |
|---|---|---|
| Constant wind (1, 0) | −sin t | **0** |
| Spreading wind (x, y) | 0 | **0** |
| Swirling wind (−y, x) | 1 | **2π** |

Same circle, same steps, yet the answer changes **depending on what you multiply by**.

### Key Idea ③: When Is It Still Zero?

If the product is **the derivative of a single function φ(𝐫(t))**, we get "end − start" again.

$$\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)=\frac{d}{dt}\,\phi(\mathbf r(t))$$

𝐅(𝐫(t)) · 𝐫′(t) = (d/dt) φ(𝐫(t))

For the constant wind (1, 0), φ = x; for the spreading wind, φ = (x² + y²)/2. The swirling wind has no such φ. **Green's theorem** tells us that the value left over in that case is the swirl inside, all gathered together.

### Key Idea ④: Switch to Complex Numbers and You Get Cauchy's Theorem

Replace the position with a complex number z(t), and the multiplier with a function f.

$$\oint f(z(t))\,z'(t)\,dt$$

∮ f(z(t)) z′(t) dt

On the unit circle z(t) = eⁱᵗ, the integral is 0 for f = z, but 2πi for f = 1/z. **It is 0 if f is analytic on a region with no holes**: this is Cauchy's integral theorem. The function 1/z is undefined at the origin, inside the circle, so it does not meet this condition.

What follows tells the same story from the beginning. Scenes 1–5 of the animation correspond to Sections 1, 2, 3, 5, and 7.


<img width="900" height="600" alt="loop_integral_summary" src="[https://github.com/user-attachments/assets/6b3851df-e56c-40ad-b828-42ad1a9b4e73](https://substackcdn.com/image/fetch/$s_!4n5y!,w_1272,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F48543cf0-fd24-4052-96c4-d2fdb64fcdbc_900x600.gif)" />


 
### 1. Sigma Means "Add Everything in Order"

$$\sum_{k=1}^{4}a_k=a_1+a_2+a_3+a_4$$

∑ₖ₌₁⁴ aₖ = a₁ + a₂ + a₃ + a₄

Mark points in the order 𝐫₀, 𝐫₁, …, 𝐫ₙ. One step is "position arrived at − position departed from," and when you add them all, the intermediate points cancel.

$$\sum_{k=1}^{n}(\mathbf r_k-\mathbf r_{k-1})=\mathbf r_n-\mathbf r_0$$

∑ₖ₌₁ⁿ (𝐫ₖ − 𝐫ₖ₋₁) = 𝐫ₙ − 𝐫₀

If the end point is the starting point, then 𝐫ₙ = 𝐫₀, so the answer is 0. It does not matter whether the path is round, squashed, or twisted.

### 2. A Misconception: We Are Not Adding Positions

What becomes 0 is the sum of **differences of position (steps)**. It is not the sum of the **position vectors** pointing from the origin to each point.

For the square with vertices (0,0), (2,0), (2,2), (0,2), the sum of the steps is (0,0), but the sum of the positions is (4,4). The sum of positions is 0 only when the average of the points is the origin, and its value changes if you move the origin. The steps stay the same when the origin moves.

### 3. Multiplying Changes the Story

Now a wind 𝐅 blows at every position. At each step we add "how much the wind helped." In scene 3 of the animation, black arrows are steps, red arrows are the wind (drawn shortened), and blue numbers are each step's contribution. The wind is measured at the middle of each side.

$$\sum_{k}\mathbf F_k\cdot\Delta\mathbf r_k$$

∑ₖ 𝐅ₖ · Δ𝐫ₖ

The swirling wind gives 0 + 4 + 4 + 0 = **8**. The spreading wind gives 2 + 2 − 2 − 2 = **0**. The path is the same; only the wind differs.

### 4. What Does This Mean for Integrals?

The integral is the limit of the sum as the steps are cut ever finer. ∑ becomes ∮ (the integral once around), and Δ becomes d. The fact in Section 1 then reads as follows.

$$\oint_C d\mathbf r=\mathbf 0$$

∮_C d𝐫 = 𝟎

More generally, for a smooth quantity φ that **has a single value at each point** (think of height), you must come down as much as you went up to be back where you started.

$$\oint_C d\phi=\phi(\text{end})-\phi(\text{start})=0$$

∮_C dφ = φ(end) − φ(start) = 0

So **if the product 𝐅 · d𝐫 can be rewritten as the change dφ of some φ, the total is 0**. For the spreading wind (x, y), it is the change of φ = (x² + y²)/2. The swirling wind (−y, x) has no such φ.

The integral corresponding to a sum of positions is ∮ 𝐫 ds (ds is a piece of length). This is "length of the curve × centroid of the curve," so it is generally not 0. It is a completely different calculation from adding d𝐫.

### 5. Green's Theorem: The Inside Cancels and the Boundary Remains

Divide the region into small cells and go once around each. Neighboring cells traverse their shared edge in opposite directions, so those values cancel.

Therefore, **the sum around the boundary = the rotation of all the small cells added together**.

$$\oint_C(P\,dx+Q\,dy)=\iint_D(Q_x-P_y)\,dA$$

∮_C (P dx + Q dy) = ∬_D (Q_x − P_y) dA

Here 𝐅 = (P, Q), and Q_x − P_y is the swirl per unit area. The boundary is traversed counterclockwise, and P, Q and their partial derivatives must be continuous on the region and its boundary. For the swirling wind, Q_x − P_y = 2 and the area is 4, giving 8.

### 6. Cauchy's Integral Theorem: Multiply and Add with Complex Numbers

Instead of a wind we use a complex function f, and instead of a step we use Δz. The sum of the products f Δz becomes ∮ f dz.

**If f is analytic (complex differentiable at every point) on a region with no holes**, then the following holds for closed paths in it. (The path must be piecewise smooth.)

$$\oint_C f(z)\,dz=0$$

∮_C f(z) dz = 0

This is because, writing f = P − iQ, the analyticity condition makes both the swirl and the outflow of the wind 0.

### 7. When There Is a Hole: The Exception of the Angle

The **angle** θ around the origin can increase by 2π even when you return to the same place. It does not have a single value at each point.

f = 1/z is exactly this case. Going once counterclockwise around the origin gives the following.

$$\oint_C\frac{dz}{z}=2\pi i$$

∮_C dz/z = 2πi

However, **a hole does not necessarily mean the result is nonzero.** For example, the integral of 1/z² once around is 0.

### Summary at a Glance

- Adding steps only: always 0 on a closed path
- Adding positions: a different calculation from the sum of steps, with no guarantee of being 0
- Multiplying and adding: 0 when it can be rewritten as the change of a single function φ
- Green's theorem: sum around the boundary = sum of the swirl inside
- Cauchy's theorem: 0 if analytic on a region with no holes

**You can stop here if you like.** If you are curious about the proofs, applications, and history, read on.

---

**Flow:** adding with vectors → adding with complex numbers → cancellation of interior edges → integrals → proofs → holes → applications → history → original sources

**Reading paths:** First-time readers should read Sections 1–5 and 9.1–9.3; if you are interested in complex analysis and applications, Sections 6–8 and 9.4–9.18; if in the history of mathematics, Sections 10–11. If the basics are unfamiliar, start with Appendix A. Exercises are in Section 13.

## 0. Before You Read

| Symbol | Meaning |
|---|---|
| $\sum$ | Add everything in order |
| $\Delta x$ | A small change in $x$ (arrival − departure) |
| $\oint_C$ | Add while going once around the closed path $C$ |
| $\iint_D$ | Add over the whole region $D$ |
| $\partial D$ | The boundary of $D$ |
| $Q_x$ | The derivative in $x$ with $y$ held fixed, $\partial Q/\partial x$ |

Unless stated otherwise, boundaries are traversed **counterclockwise** (with the region on your left as you walk).

---

## 1. Walking with Vectors

### 1.0 How to Read Sigma
$$\sum_{k=1}^{4}a_k=a_1+a_2+a_3+a_4$$

∑ₖ₌₁⁴ aₖ = a₁ + a₂ + a₃ + a₄

The $k=1$ below is the starting number, the $4$ above is the ending number, and $a_k$ is the thing added $k$-th. If $a_k=k^2$, the result is $1+4+9+16=30$. The letter $k$ is only a placeholder, so replacing it with $j$ gives the same value.

In this article, $a_k$ is almost always **"a value measured at that spot × one step."** Mark points $\mathbf r_0,\mathbf r_1,\dots,\mathbf r_n$ in order and form the $k$-th step $\Delta\mathbf r_k=\mathbf r_k-\mathbf r_{k-1}$. A closed path is one with $\mathbf r_n=\mathbf r_0$.

> **Sigma in history.** Gauss, too, described complex integration in an 1811 letter as repeatedly adding small steps (10.3).

### 1.1 Adding Steps Only
Let the steps be arrows $\Delta\mathbf r_k$ and let $\mathbf r_k$ be the position after the $k$-th step. Then $\Delta\mathbf r_k=\mathbf r_k-\mathbf r_{k-1}$.

$$\sum_{k=1}^n\Delta\mathbf r_k=(\mathbf r_1-\mathbf r_0)+(\mathbf r_2-\mathbf r_1)+\cdots+(\mathbf r_n-\mathbf r_{n-1})=\mathbf r_n-\mathbf r_0$$

∑ₖ₌₁ⁿ Δ𝐫ₖ = (𝐫₁ − 𝐫₀) + (𝐫₂ − 𝐫₁) + ⋯ + (𝐫ₙ − 𝐫ₙ₋₁) = 𝐫ₙ − 𝐫₀

Everything in between cancels, leaving only **end − start**. Going once around gives $\mathbf r_n=\mathbf r_0$, so the sum is $\mathbf 0$.

### 1.2 Multiplying by the Wind and Adding
A wind $\mathbf F=(P,Q)$ blows at every position. The amount the wind helps over one step is

$$\mathbf F\cdot\Delta\mathbf r=P\,\Delta x+Q\,\Delta y$$

𝐅 · Δ𝐫 = P Δx + Q Δy

It is positive if the wind points the same way as the step, negative if opposite, and $0$ if at a right angle.

### 1.3 First Example: $\mathbf F=(-y,x)$
Go around the square with vertices $(0,0),(2,0),(2,2),(0,2)$. The wind is measured at the middle of each side.

| Side | Middle | Wind | Step | Help |
|---|---|---|---|---:|
| Bottom | (1,0) | (0,1) | (2,0) | 0 |
| Right | (2,1) | (−1,2) | (0,2) | 4 |
| Top | (1,2) | (−2,1) | (−2,0) | 4 |
| Left | (0,1) | (−1,0) | (0,−2) | 0 |
| **Total** | | | | **8** |

Even though we return to the start, the sum is not $0$.

### 1.4 Four Rules of Sigma
Everything that follows comes from these four rules.

| Rule | Formula | What it does later |
|---|---|---|
| Splitting a sum | $\sum(a_k+b_k)=\sum a_k+\sum b_k$ | Compute horizontal ($P\Delta x$) and vertical ($Q\Delta y$) parts separately |
| Pulling out a constant | $\sum c\,a_k=c\sum a_k$ | A constant wind sums to $0$ |
| Breaking into blocks | $\sum_1^n=\sum_1^m+\sum_{m+1}^n$ | Split a path into several pieces |
| Walking backwards | Every step changes sign | Cancellation of interior edges |

The last rule holds when the measurement points stay the same. Care is also needed once multiplication is involved: $\sum a_kb_k$ is generally **not the same** as $(\sum a_k)(\sum b_k)$. This is exactly why the steps can sum to $0$ while the sum of "wind × step" does not.

**A small example.** The steps $+1,-1$ sum to $0$. But if the wind is $3$ on the way out and $1$ on the way back, then $3\cdot(+1)+1\cdot(-1)=2$. **What remains is the difference between going and returning**, and the $Q_x-P_y$ of Green's theorem measures precisely this "difference between opposite sides."

### 1.5 End − Start: The Key to Computing a Sigma in One Shot
For any numbers $\phi_0,\phi_1,\dots,\phi_n$,

$$\sum_{k=1}^n(\phi_k-\phi_{k-1})=\phi_n-\phi_0$$

∑ₖ₌₁ⁿ (φₖ − φₖ₋₁) = φₙ − φ₀

For example, if $\phi_k=k^2$, then $\phi_k-\phi_{k-1}=2k-1$, so

$$1+3+5+7=4^2-0^2=16$$

1 + 3 + 5 + 7 = 4² − 0² = 16

So if $a_k$ can be rewritten as **the change in some quantity**, you know the answer without computing anything in between. On a closed path $\phi_n=\phi_0$, so the sum is $0$.

> **First answer to "Why is it zero?":** It is $0$ if what you add is the change in some quantity determined by position alone.

### 1.6 Finding Winds That Give Zero
**① Constant wind** $\mathbf F=(a,b)$. Pulling out the constants,

$$\sum\mathbf F\cdot\Delta\mathbf r_k=\mathbf F\cdot\sum\Delta\mathbf r_k=\mathbf F\cdot\mathbf 0=0$$

∑ 𝐅 · Δ𝐫ₖ = 𝐅 · ∑ Δ𝐫ₖ = 𝐅 · 𝟎 = 0

it is $0$ on a closed path of any shape. This is not an approximation.

**② Outward-blowing wind** $\mathbf F=(x,y)$. Measuring at the **middle** of a step, $\dfrac{\mathbf r_k+\mathbf r_{k-1}}2$,

$$\frac{\mathbf r_k+\mathbf r_{k-1}}{2}\cdot(\mathbf r_k-\mathbf r_{k-1})=\frac{|\mathbf r_k|^2-|\mathbf r_{k-1}|^2}{2}$$

(𝐫ₖ + 𝐫ₖ₋₁)/2 · (𝐫ₖ − 𝐫ₖ₋₁) = (|𝐫ₖ|² − |𝐫ₖ₋₁|²)/2

This has the form of a "change," so on a closed path it is **exactly $0$**.

**③ Swirling wind** $\mathbf F=(-y,x)$. Measuring at the middle and expanding,

$$\mathbf F\cdot\Delta\mathbf r_k=x_{k-1}y_k-x_ky_{k-1}$$

𝐅 · Δ𝐫ₖ = xₖ₋₁ yₖ − xₖ yₖ₋₁

This is not the change of any quantity. It is twice the (signed) area of the triangle formed by the origin and one step, and adding them all gives **twice the enclosed area**. That is the $8=2\times4$ of 1.3.

| Wind | Contribution of one step | Sum over a closed path |
|---|---|---|
| Constant | $\mathbf F\cdot\Delta\mathbf r_k$ | $0$ |
| $(x,y)$ | $\tfrac12\Delta(x^2+y^2)$ | $0$ |
| $(-y,x)$ | Twice the triangle's area | Twice the area |

### 1.7 Where You Measure Matters
Let's add $\mathbf F=(x,y)$ in four steps around the square of 1.3.

| Measured at | Bottom | Right | Top | Left | Sum |
|---|---:|---:|---:|---:|---:|
| Start of step | 0 | 0 | −4 | −4 | **−8** |
| Middle of step | 2 | 2 | −2 | −2 | **0** |
| End of step | 4 | 4 | 0 | 0 | **8** |

Same path and same wind, yet the values differ, because the wind changes within a single step.

### 1.8 Finer Steps Make the Difference Vanish
Divide each side into $N$ equal parts: there are $4N$ steps, each of length $2/N$. Measuring at the starting points,

$$\mathbf r_{k-1}\cdot\Delta\mathbf r_k=\frac{|\mathbf r_k|^2-|\mathbf r_{k-1}|^2}{2}-\frac{|\Delta\mathbf r_k|^2}{2}$$

𝐫ₖ₋₁ · Δ𝐫ₖ = (|𝐫ₖ|² − |𝐫ₖ₋₁|²)/2 − |Δ𝐫ₖ|²/2

The sum of the first term is $0$, and what remains is $-\tfrac12\cdot4N\cdot\tfrac{4}{N^2}=-\tfrac8N$.

| $N$ | 1 | 2 | 10 | 100 | 1000 |
|---|---:|---:|---:|---:|---:|
| Start-point sum | −8 | −4 | −0.8 | −0.08 | −0.008 |

The number of steps grows by a factor of $N$, but the error per step shrinks like $1/N^2$, so the total error vanishes like $1/N$. **The integral is this limiting value.**

$$\lim\sum\mathbf F\cdot\Delta\mathbf r=\oint\mathbf F\cdot d\mathbf r$$

lim ∑ 𝐅 · Δ𝐫 = ∮ 𝐅 · d𝐫

Only $\sum$ becomes $\oint$ and $\Delta$ becomes $d$; the meaning, "add up all the measured value × step," is the same.

### 1.9 A Sigma Inside a Sigma
When there are several cells, we write "for each cell, add all of that cell's edges."

$$\sum_{\text{cell }c}\ \sum_{\text{edge }e}a_{c,e}$$

∑(cell c) ∑(edge e) a(c, e)

A finite sum is **the same in any order**. So instead of grouping by cell, we can group by line segment.

- An interior segment appears once in each of two cells, in opposite directions: $a+(-a)=0$.
- An outer segment appears only once.

**Grouping the same sum in two ways** is the cancellation of Section 3, and the backbone of Green's theorem.

### 1.10 Check by Hand
1. What is $\sum_{k=1}^{5}(2k-1)$?
2. What is $\sum_{k=1}^{99}\Big(\dfrac1k-\dfrac1{k+1}\Big)$?
3. What is the sum of $\mathbf F=(3,-2)$ over any closed path?
4. If $\mathbf F=(y,x)$ is measured at the middle, one step's contribution is the change in which quantity?

**Answers.** 1) $25$. 2) It has the "end − start" form, so $1-\tfrac1{100}=0.99$. 3) $0$. 4) The change in $xy$. Hence the sum over a closed path is $0$.

---

## 2. Walking with Complex Numbers

### 2.1 An Arrow as a Single Number
$$\Delta z=\Delta x+i\,\Delta y$$

Δz = Δx + i Δy

### 2.2 The Wind as a Single Number, Too
For a wind $(P,Q)$, set **$f=P-iQ$**. Note the minus sign in front of $Q$. Since $i^2=-1$,

$$f\,\Delta z=(P-iQ)(\Delta x+i\Delta y)=(P\Delta x+Q\Delta y)+i\,(P\Delta y-Q\Delta x)$$

f Δz = (P − iQ)(Δx + iΔy) = (PΔx + QΔy) + i (PΔy − QΔx)

- **Real part:** the amount of help along the path
- **Imaginary part:** the amount going across the path to the outside (to the right of the direction of travel)

This way of viewing the complex conjugate $\bar f$ of a function $f$ as a wind is known as the **Pólya vector field**. Here the wind is $(P,Q)=\bar f$.

### 2.3 Recomputing the Same Wind
If $\mathbf F=(-y,x)$, then $f=-y-ix$.

| Side | $f$ | $\Delta z$ | $f\,\Delta z$ |
|---|---|---|---|
| Bottom | $-i$ | $2$ | $-2i$ |
| Right | $-1-2i$ | $2i$ | $4-2i$ |
| Top | $-2-i$ | $-2$ | $4+2i$ |
| Left | $-1$ | $-2i$ | $2i$ |
| **Total** | | | $8+0i$ |

The real part, $8$, matches the answer in 1.3.

### 2.4 Meeting Cauchy's Theorem with Sigma Alone
Let $z_k$ be points marked in order, $m_k=\dfrac{z_k+z_{k-1}}2$ the middle of a step, and $\Delta z_k=z_k-z_{k-1}$. On a closed path $z_n=z_0$, let's add up four functions.

**① $f=1$.** $\sum\Delta z_k=z_n-z_0=0$.

**② $f=z$.** Since $m_k\Delta z_k=\tfrac12(z_k^2-z_{k-1}^2)$, the sum is **exactly $0$**.

**③ $f=z^2$.** Expanding, $z_k^3-z_{k-1}^3=3m_k^2\Delta z_k+\tfrac14\Delta z_k^3$. The left side sums to $0$, so

$$\sum m_k^2\,\Delta z_k=-\frac1{12}\sum\Delta z_k^3$$

∑ mₖ² Δzₖ = −(1/12) ∑ Δzₖ³

It is not $0$, but if the step length is $h$, the number of steps is proportional to $1/h$ and each term is of size $h^3$, so the sum vanishes like $h^2$.

**④ $f=\bar z$.** Expanding,

$$\bar m_k\,\Delta z_k=\frac{|z_k|^2-|z_{k-1}|^2}{2}+i\,(x_{k-1}y_k-x_ky_{k-1})$$

m̄ₖ Δzₖ = (|zₖ|² − |zₖ₋₁|²)/2 + i (xₖ₋₁ yₖ − xₖ yₖ₋₁)

The real parts cancel and the imaginary parts leave the shoelace formula, giving $\sum=2iA$. **It does not become $0$, no matter how finely you divide.**

**⑤ $f=1/z$.** Divide each side of the square with vertices $\pm1\pm i$ into $N$ equal parts and compute $\sum\Delta z_k/m_k$:

| $N$ | Sum |
|---:|---:|
| 1 | $8i$ |
| 2 | $6.40000\,i$ |
| 10 | $6.28985\,i$ |
| 100 | $6.28325\,i$ |
| Limit | $2\pi i\approx6.28319\,i$ |

The path is a square, yet the sum approaches $2\pi i$, the value we will obtain along a circle in Section 8.

| $f$ | Finely divided sum | Reason |
|---|---|---|
| $1,\ z$ | $0$ | Exactly "end − start" |
| $z^2$ | Tends to $0$ | "End − start" + vanishing error |
| $\bar z$ | $2iA$ | A part that cannot be turned into a change remains |
| $1/z$ | $2\pi i$ | Going around the origin accumulates an angle of $2\pi$ |

Cauchy's integral theorem says that what we saw in ①–③ happens for **all analytic functions**, provided there are no holes.

### 2.5 Gauss's Question: Do Two Paths Give the Same Sum?
Take three paths from $0$ to $1+i$.

- **Path A:** right by $1$, then up by $1$
- **Path B:** up by $1$, then right by $1$
- **Path D:** the diagonal

**① Measuring $f=z$ at the start of each step.** Adding up the identity $z_{k-1}\Delta z_k=\tfrac12(z_k^2-z_{k-1}^2)-\tfrac12(\Delta z_k)^2$ over all steps gives

$$\sum z_{k-1}\Delta z_k=\frac{(1+i)^2}{2}-\frac12\sum(\Delta z_k)^2=i-\frac12\sum(\Delta z_k)^2$$

∑ zₖ₋₁ Δzₖ = (1 + i)²/2 − ½ ∑ (Δzₖ)² = i − ½ ∑ (Δzₖ)²

Divide each segment into $N$ equal parts. On paths A and B, the square of a horizontal step is $+1/N^2$ and that of a vertical step is $-1/N^2$, so they cancel. On path D, $(\Delta z)^2=2i/N^2$ accumulates $N$ times.

| $N$ | Path A | Path B | Path D |
|---:|---:|---:|---:|
| 1 | $i$ | $i$ | $0$ |
| 10 | $i$ | $i$ | $0.9\,i$ |
| 100 | $i$ | $i$ | $0.99\,i$ |
| Limit | $i$ | $i$ | $i$ |

Before refining, the values may differ from path to path, but **in the limit they agree.**

**② $f=\bar z$.** On straight segments, measuring at the middle is exact.

| | Path A | Path B | Path D |
|---|---:|---:|---:|
| $\int\bar z\,dz$ | $1+i$ | $1-i$ | $1$ |

They differ no matter how finely you divide. Going by A and returning by B gives $(1+i)-(1-i)=2i$, that is, $2i\times$ (area $1$).

**Something to think about.** $\bar z$ never becomes infinite anywhere, yet its value depends on the path. So "there is no point where it blows up" is not enough; we need the condition of Section 6. It is natural to read the $\varphi$ Gauss had in mind as what we would now call an analytic function (this is the author's interpretation).

To learn when values agree across paths, we must first look at the backbone of the whole story, "the cancellation of interior edges." Cauchy's way of handling sums along curves is taken up in 7.4 and 7.5.

---

## 3. The Core Principle: Interior Edges Cancel

Divide a square into small cells. Two neighboring cells traverse their shared edge **in opposite directions**. The wind at the same spot is the same and only the steps are $\Delta\mathbf r$ and $-\Delta\mathbf r$, so

$$\mathbf F\cdot\Delta\mathbf r+\mathbf F\cdot(-\Delta\mathbf r)=0$$

𝐅 · Δ𝐫 + 𝐅 · (−Δ𝐫) = 0

Therefore

$$\boxed{\sum_{\text{outer boundary}}=\sum_{\text{all cells}}\ \sum_{\text{boundary of cell}}}$$

【 ∑(outer boundary) = ∑(all cells) ∑(boundary of cell) 】

(This holds exactly when both sides use the same small segments and the same measurement points.)

> **Historical note.** The idea that internal forces cancel also appears in d'Alembert's 1752 study of fluids (3.3).

### 3.1 Seeing It for Yourself: A Square Divided into Four Cells
Divide the square of 1.3 into four cells of side $1$. For $\mathbf F=(-y,x)$, the sum once around each cell is as follows.

| Cell | Bottom | Right | Top | Left | Sum |
|---|---:|---:|---:|---:|---:|
| Lower left | 0 | 1 | 1 | 0 | 2 |
| Lower right | 0 | 2 | 1 | −1 | 2 |
| Upper left | −1 | 1 | 2 | 0 | 2 |
| Upper right | −1 | 2 | 2 | −1 | 2 |
| **Total** | | | | | **8** |

The right side of the lower-left cell is $+1$, and the left side of the lower-right cell is $-1$, because the same segment was walked in opposite directions. All four interior segments cancel this way, leaving only the sum $8$ of the eight outer pieces.

### 3.2 Clairaut on a Grid: If Every Cell Sums to 0
On a checkerboard-like grid, write one number on each segment (the "help" gained when walking it). Walking it the other way flips the sign.

**One direction.** If the help is the difference in some height $\phi$, that is, $\phi(\text{arrival})-\phi(\text{departure})$, then by 1.5 the sum over every closed path is $0$.

**The other direction.** On a rectangular grid with no holes, suppose **every small cell sums to $0$**. By the cancellation of Section 3, the boundary sum of any collection of cells is also $0$. Then the sum from a base point is the same along any path, so

$$\phi(\text{point})=\sum_{\text{from base point to that point}}(\text{help})$$

φ(point) = ∑(from base point to that point) (help)

defines a height. Clairaut's condition $P_y=Q_x$ (10.2) is the continuous version of "each cell sums to $0$."

**If there is a hole.** Consider a $3\times3$ grid with the center cell removed. Even if all eight remaining cells sum to $0$, the sum going around the center need not be $0$. Write on each segment the change in angle as seen from the center of the hole (the four sides of the hole are $\tfrac{\pi}{2}$ each, counterclockwise): every remaining cell sums to $0$, but the sum once around is $2\pi$. D'Alembert's 1768 counterexample is the continuous version of this situation. [1]

### 3.3 D'Alembert's Columns, Extended to Many Cells
In 1752, examining the forces in channels within a fluid in equilibrium, d'Alembert argued that the forces between interior particles cancel one another and only the forces on the boundary remain. [1] Written with sigma,

$$\underbrace{\sum_{\text{cells}}\ \sum_{\text{edges of cell}}}_{\text{all channels}}=\sum_{\text{outer boundary}}$$

∑(cells) ∑(edges of cell) [= all channels] = ∑(outer boundary)

and **if every small channel is in equilibrium, so is the large channel.** Conversely, if channels of every size are in equilibrium, the equation for a small cell yields $\partial Y/\partial x=\partial X/\partial y$ (11.2).

### 3.4 Functions for Which a Single Cell Sums to 0
On a square with center $c$ and side $h$, measure $f$ at the middle of each side.

$$\square f=h\Big[f\big(c-\tfrac{ih}{2}\big)-f\big(c+\tfrac{ih}{2}\big)\Big]+ih\Big[f\big(c+\tfrac h2\big)-f\big(c-\tfrac h2\big)\Big]$$

□f = h [ f(c − ih/2) − f(c + ih/2) ] + ih [ f(c + h/2) − f(c − h/2) ]

The first group is "bottom − top," and the second is "right − left."

| $f$ | $\square f$ |
|---|---|
| $1$ | $0$ |
| $z$ | $0$ |
| $z^2$ | $0$ |
| $z^3$ | $\tfrac i2h^4$ |
| $\bar z$ | $2ih^2$ |

**Checking $z^2$.** Bottom − top is $-2ich$, and right − left is $2ch$. Hence $h(-2ich)+ih(2ch)=0$.

If a region of side $1$ is divided into $1/h^2$ cells, the sum for $z^3$ vanishes like $h^2$, while the sum for $\bar z$ remains $2i$. **Whether a cell's sum shrinks faster than $h^2$** is the dividing line. The Cauchy-Riemann equations are precisely the condition that makes the $h^2$ term $0$.

> **Sigma in history.** Cauchy swapped the order of integration in the $x$ and $y$ directions over a rectangle and obtained that the values along two paths agree (11.5). [1] This is the continuous version of the fact that, in a finite sum, "adding across first" and "adding down first" give the same result.

---

## 4. The Value of One Small Cell, and the Integral

### 4.1 A Small Cell
In a cell with center $(x,y)$, width $h$, and height $k$,

$$\text{sum}=\big[Q(x+\tfrac h2,y)-Q(x-\tfrac h2,y)\big]k-\big[P(x,y+\tfrac k2)-P(x,y-\tfrac k2)\big]h\approx(Q_x-P_y)\,hk$$

sum = [Q(x + h/2, y) − Q(x − h/2, y)] k − [P(x, y + k/2) − P(x, y − k/2)] h ≈ (Q_x − P_y) hk

$Q_x-P_y$ is the **swirl per unit area**.

### 4.2 An Example That Gets More Accurate as Cells Shrink
Consider $\mathbf F=(0,x^3)$ on the same square. Integrating exactly around the boundary gives $8\times2=16$ on the right side and $0$ elsewhere. Meanwhile $Q_x-P_y=3x^2$, so adding (value of $3x^2$ at the center) × (area) over the cells gives the following.

| Cell side | Number of cells | $\sum 3x^2\cdot$ area | Difference from 16 |
|---|---:|---:|---:|
| 2 | 1 | 12 | 4 |
| 1 | 4 | 15 | 1 |
| 0.5 | 16 | 15.75 | 0.25 |
| 0.25 | 64 | 15.9375 | 0.0625 |

Halving the side length reduces the difference to $\tfrac14$.

### 4.3 From Sigma to Integral
$$\sum(P\Delta x+Q\Delta y)\ \to\ \oint_C(P\,dx+Q\,dy),\qquad\sum(Q_x-P_y)\,hk\ \to\ \iint_D(Q_x-P_y)\,dA$$

∑(PΔx + QΔy) → ∮_C (P dx + Q dy),    ∑(Q_x − P_y) hk → ∬_D (Q_x − P_y) dA

If the curve is given by $(x(t),y(t))$, $a\le t\le b$, the line integral is computed as follows.

$$\oint_C(P\,dx+Q\,dy)=\int_a^b\big(P\,x'(t)+Q\,y'(t)\big)\,dt$$

∮_C (P dx + Q dy) = ∫ₐᵇ (P x′(t) + Q y′(t)) dt

The "$\approx$" in 4.1 is not yet a proof. We must show that the small errors in all the cells vanish even when accumulated. The next part, 4.4, fills this gap, and Section 5 proves the theorem without using any approximation.

### 4.4 Turning "≈" into a Proof
If the partial derivatives of $P,Q$ are continuous, the approximation of 4.1 on rectangles becomes a proof. By the mean value theorem,

$$Q(x+\tfrac h2,y)-Q(x-\tfrac h2,y)=Q_x(x^*,y)\,h,\qquad P(x,y+\tfrac k2)-P(x,y-\tfrac k2)=P_y(x,y^*)\,k$$

Q(x + h/2, y) − Q(x − h/2, y) = Q_x(x⋆, y) h,    P(x, y + k/2) − P(x, y − k/2) = P_y(x, y⋆) k

there exist such $x^*,y^*$ inside the cell. So the sum for one cell is **exactly** $[Q_x(x^*,y)-P_y(x,y^*)]\,hk$. It differs from the center value $(Q_x-P_y)hk$ by at most $\delta\cdot hk$, where $\delta$ is the maximum variation of the partial derivatives within one cell (the two terms combined).

Adding over all cells, the total error is at most $\delta\times$ (total area). A function continuous on a closed rectangle is uniformly continuous, so $\delta\to0$ as the cells shrink. Interior edges cancel exactly and the outer boundary sum tends to the line integral, so the two limits are equal. $\qquad\blacksquare$

**Key point:** The number of cells grows like $1/h^2$, but the error per cell shrinks faster than $h^2$.

### 4.5 Riemann's Strips: Adding Across First
Riemann cut the region into thin horizontal strips and used the fact that integrating $\partial X/\partial x$ over each strip leaves only "value at the right end − value at the left end." [1]

$$\iint_D\frac{\partial X}{\partial x}\,dA\approx\sum_{k}\big[X(\text{right end}_k)-X(\text{left end}_k)\big]\,\Delta y$$

∬_D (∂X/∂x) dA ≈ ∑ₖ [X(right endₖ) − X(left endₖ)] Δy

**Within a strip it is the "end − start" of 1.5; across strips it is an ordinary sigma.**

**Example.** $X=x^2$ on the triangle with vertices $(0,0),(1,0),(0,1)$. The strip at height $y$ runs from $x=0$ to $x=1-y$, so its value is $(1-y)^2\Delta y$. Measuring at the middle height of each strip:

| Number of strips $N$ | Sum | Difference from $1/3$ |
|---:|---:|---:|
| 1 | 0.25 | 0.083333 |
| 2 | 0.3125 | 0.020833 |
| 4 | 0.328125 | 0.005208 |
| 8 | 0.332031 | 0.001302 |

Doubling the number of strips reduces the difference to $\tfrac14$, the same pattern as in 4.2.

---

## 5. Proof of Green's Theorem

> **Theorem.** If the boundary $C$ of $D$ is a piecewise smooth simple closed curve, and $P,Q$ and their partial derivatives are continuous on $D$ and its boundary, then
> $$\oint_C(P\,dx+Q\,dy)=\iint_D(Q_x-P_y)\,dA$$
>
> ∮_C (P dx + Q dy) = ∬_D (Q_x − P_y) dA

Here we prove it for the shapes below.

### 5.1 Regions Bounded Above and Below by Functions
Let $D=\{a\le x\le b,\ g_1(x)\le y\le g_2(x)\}$, where $g_1,g_2$ are piecewise smooth.

**The inside.** Integrate vertically first and use the fundamental theorem of calculus.

$$\iint_D P_y\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}P_y\,dy\,dx=\int_a^b\big[P(x,g_2(x))-P(x,g_1(x))\big]dx$$

∬_D P_y dA = ∫ₐᵇ ∫[g₁(x) → g₂(x)] P_y dy dx = ∫ₐᵇ [P(x, g₂(x)) − P(x, g₁(x))] dx

**The boundary.** The lower curve is traversed $a\to b$ and the upper curve $b\to a$. On the vertical sides, $dx=0$.

$$\oint_C P\,dx=\int_a^b P(x,g_1(x))\,dx+\int_b^a P(x,g_2(x))\,dx=-\iint_D P_y\,dA\qquad(\mathrm A)$$

∮_C P dx = ∫ₐᵇ P(x, g₁(x)) dx + ∫[b → a] P(x, g₂(x)) dx = −∬_D P_y dA    (A)

### 5.2 Regions Bounded Left and Right by Functions
If $D=\{c\le y\le d,\ h_1(y)\le x\le h_2(y)\}$, then in the same way

$$\oint_C Q\,dy=\int_c^d\big[Q(h_2(y),y)-Q(h_1(y),y)\big]dy=\iint_D Q_x\,dA\qquad(\mathrm B)$$

∮_C Q dy = ∫[c → d] [Q(h₂(y), y) − Q(h₁(y), y)] dy = ∬_D Q_x dA    (B)

### 5.3 Conclusion
For **regions that can be described both ways**, such as rectangles, disks, and triangles, adding (A) and (B) gives the theorem. $\qquad\blacksquare$

### 5.4 Regions Glued from Several Pieces
For a region made by joining finitely many of the above pieces without overlap, apply the theorem to each piece and add. Shared edges cancel as in Section 3, leaving only the outer boundary. $\qquad\blacksquare$

A complete proof for every simple closed curve requires more about the properties of curves, so we simply cite it here.

### 5.5 Checks
- $\mathbf F=(-y,x)$: $Q_x-P_y=2$, area $4$, value $8$.
- $\mathbf F=(0,x^2)$: the four cells have different values $1,3,1,3$, but they sum to $8$, and $\iint 2x\,dA=8$.

> **Historical note.** Cauchy wrote down this planar formula without proof in 1846, and Riemann proved it in 1851. The 1828 book by Green, whose name it bears, contains its form in space (10.5).

---

## 6. Complex Numbers and the Cauchy-Riemann Equations

### 6.1 The Complex Derivative
$$f'(z_0)=\lim_{\Delta z\to0}\frac{f(z_0+\Delta z)-f(z_0)}{\Delta z}$$

f′(z₀) = lim(Δz→0) [f(z₀ + Δz) − f(z₀)] / Δz

The value must be the same **from whatever direction** $\Delta z$ tends to $0$. A function that is complex differentiable at every point of a region is called **analytic**.

### 6.2 Approaching from Two Directions
Let $f=u+iv$.

- Horizontally ($\Delta z=h$): $f'=u_x+iv_x$
- Vertically ($\Delta z=ih$): $f'=\dfrac{u_y+iv_y}{i}=v_y-iu_y$

The two values must be equal, so

$$\boxed{u_x=v_y,\qquad u_y=-v_x}$$

【 u_x = v_y,    u_y = −v_x 】

### 6.3 Translating into the Language of Wind
Substituting $u=P,\ v=-Q$,

- $u_y=-v_x$ → $Q_x-P_y=0$ : **no swirl**
- $u_x=v_y$ → $P_x+Q_y=0$ : **no outflow**

> **Historical note.** These equations appeared in the fluid studies of d'Alembert and Euler before Cauchy and Riemann (10.2).

---

## 7. Cauchy's Integral Theorem

### 7.1 Proof Using Green's Theorem
> **Theorem.** If $f$ is analytic on a region with no holes and $f'$ is continuous, then $\oint_C f\,dz=0$ for every piecewise smooth simple closed curve $C$ in it.

**Proof.** By 2.2,
$$\oint_C f\,dz=\oint_C(P\,dx+Q\,dy)+i\oint_C(P\,dy-Q\,dx)$$

∮_C f dz = ∮_C (P dx + Q dy) + i ∮_C (P dy − Q dx)

The interior $D$ of $C$ has no holes, so $f$ is analytic on all of $D$. Applying Green's theorem twice,
$$=\iint_D(Q_x-P_y)\,dA+i\iint_D(P_x+Q_y)\,dA$$

= ∬_D (Q_x − P_y) dA + i ∬_D (P_x + Q_y) dA

By 6.3, both integrands are $0$. $\qquad\blacksquare$

### 7.2 A Proof Without Assuming $f'$ Is Continuous (Rectangles, Goursat)
Here too, **the cancellation of interior edges** plays the leading role.

> **Theorem.** If $f$ is analytic on an open region containing the rectangle $R$ (boundary included), then $\oint_{\partial R}f\,dz=0$.

> **Lemma (ML inequality).** If $|g|\le M$ on a path of length $L$, then $\big|\int g\,dz\big|\le ML$. This is because the triangle inequality applied to the sum gives $\big|\sum g\,\Delta z\big|\le\sum|g|\,|\Delta z|\le M\sum|\Delta z|\le ML$. It is used in Step 4 below and in 9.8.

**Step 1.** Let $I=\oint_{\partial R}f\,dz$. Divide $R$ into four equal parts; the interior edges cancel, so $I$ is the sum of four values. At least one of them, $R_1$, satisfies
$$\Big|\oint_{\partial R_1}f\,dz\Big|\ge\frac{|I|}{4}$$

|∮_∂R₁ f dz| ≥ |I|/4

**Step 2.** Repeating this produces ever smaller rectangles $R_1\supset R_2\supset\cdots$ with
$$\Big|\oint_{\partial R_n}f\,dz\Big|\ge\frac{|I|}{4^n}$$

|∮_∂Rₙ f dz| ≥ |I|/4ⁿ

and these rectangles all contain a common point $z_0$.

**Step 3.** Since $f$ is differentiable at $z_0$,
$$f(z)=f(z_0)+f'(z_0)(z-z_0)+\varepsilon(z)(z-z_0),\qquad \varepsilon(z)\to0\ (z\to z_0)$$

f(z) = f(z₀) + f′(z₀)(z − z₀) + ε(z)(z − z₀),    ε(z) → 0  (z → z₀)

The first two terms are a first-degree expression with antiderivative $f(z_0)z+\tfrac12 f'(z_0)(z-z_0)^2$, so their integral once around is $0$.

**Step 4.** Let $d$ be the diagonal of $R$ and $L$ its perimeter; those of $R_n$ are $d/2^n$ and $L/2^n$. Hence
$$\frac{|I|}{4^n}\le\Big|\oint_{\partial R_n}\varepsilon(z)(z-z_0)\,dz\Big|\le\max_{\partial R_n}|\varepsilon|\cdot\frac{d}{2^n}\cdot\frac{L}{2^n}$$

|I|/4ⁿ ≤ |∮_∂Rₙ ε(z)(z − z₀) dz| ≤ max_∂Rₙ |ε| · (d/2ⁿ) · (L/2ⁿ)

that is, $|I|\le\max_{\partial R_n}|\varepsilon|\cdot dL$. As $n\to\infty$ the right side tends to $0$, so $I=0$. $\qquad\blacksquare$

This proof is for rectangles. Extending it to general curves requires an additional step of constructing an antiderivative.

> **Historical note.** The theorem above proves, for rectangles, the result that bears Goursat's name (1884, 1900). The story of how the continuity assumption was completely removed is in 10.7.

### 7.3 Why "Uniformly" Is Needed
Differentiability gives, at each step,

$$f(z)\approx(\text{first-degree expression})+\varepsilon_k\times(\text{small distance})$$

f(z) ≈ (first-degree expression) + εₖ × (small distance)

and the sum of all the errors is, roughly, no more than a constant multiple of $\max_k|\varepsilon_k|$. But what we need is not that **each** $\varepsilon_k\to0$, but that **the largest** $\varepsilon_k\to0$, because finer division increases the number of terms and keeps creating new points.

Briot and Bouquet's proof had a gap in that it took this uniform shrinking for granted. [1] If the derivative is continuous, uniform shrinking can be shown on a closed bounded region (4.4), and Goursat's method avoids the issue by narrowing down to a single point (7.2).


### 7.4 Cauchy's 1825 Sum: A Sigma Along a Curve
Now we move beyond rectangles to curves. First let's follow Cauchy's idea using the sigma of Section 2.

Cauchy thought of the integral as the limit of the following sum. [1]

$$S=\sum_k f(z_k)\,(z_{k+1}-z_k)$$

S = ∑ₖ f(zₖ) (zₖ₊₁ − zₖ)

If the path is written $z=\gamma(t)$, the mean value theorem used as an approximation gives $\Delta z_k\approx\gamma'(t_k)\,\Delta t_k$, and

$$S\approx\sum_k f(\gamma(t_k))\,\gamma'(t_k)\,\Delta t_k\ \longrightarrow\ \int f(\gamma(t))\,\gamma'(t)\,dt$$

S ≈ ∑ₖ f(γ(tₖ)) γ′(tₖ) Δtₖ ⟶ ∫ f(γ(t)) γ′(t) dt

**the sum of complex numbers becomes two sums over the real variable $t$** (real and imaginary parts). Cauchy's original discussion used curves along which both $x(t),y(t)$ increase. [1]

**Example: $f=1/z$ on the unit circle.** Mark $N$ points $z_k=e^{2\pi ik/N}$ and add in three ways.

| Method of adding | One term | Sum |
|---|---|---|
| Start point + chord | $\Delta z/z_{k-1}=e^{2\pi i/N}-1$ | $N(e^{2\pi i/N}-1)$ |
| Midpoint + chord | $2i\tan(\pi/N)$ | $2Ni\tan(\pi/N)$ |
| Parameter $t$ | $i\,\Delta t$ | $2\pi i$ for every $N$ |

| $N$ | Start-point sum | Midpoint sum |
|---:|---:|---:|
| 4 | $-4+4i$ | $8i$ |
| 10 | $-1.90983+5.87785i$ | $6.49839\,i$ |
| 100 | $-0.19733+6.27905i$ | $6.28525\,i$ |
| 1000 | $-0.01974+6.28314i$ | $6.28321\,i$ |

The methods differ, but they arrive at the same place, $2\pi i\approx6.28319\,i$.

### 7.5 How Much Does the Sum Change If One Point Moves?
Cauchy tried to show that the integral does not change when the path is shaken slightly (10.4). With sigma, it suffices to move **just one point**. In the sum that uses the average of the two end values on each step,

$$T=\sum_k\frac{f(z_{k-1})+f(z_k)}{2}\,\Delta z_k$$

T = ∑ₖ [f(zₖ₋₁) + f(zₖ)]/2 · Δzₖ

move the middle point $p$ of three neighboring points $a\to p\to b$ to $p+\delta$. Only two terms are involved, and simplifying gives

$$T_{a,p,b}=\tfrac12\big[f(a)(p-a)+f(b)(b-p)+f(p)(b-a)\big]$$

T(a, p, b) = ½ [f(a)(p − a) + f(b)(b − p) + f(p)(b − a)]

$$\Delta T=\tfrac12\Big[\big(f(p+\delta)-f(p)\big)(b-a)-\delta\,\big(f(b)-f(a)\big)\Big]$$

ΔT = ½ [ (f(p + δ) − f(p))(b − a) − δ (f(b) − f(a)) ]

This formula is **not an approximation.** It means that the closer the rate of change of $f$, $\dfrac{f(p+\delta)-f(p)}{\delta}$, is to $\dfrac{f(b)-f(a)}{b-a}$, the smaller $\Delta T$ becomes.

| $f$ | $\Delta T$ | Meaning |
|---|---|---|
| $1$ | $0$ | Exactly unchanged |
| $z$ | $0$ | Exactly unchanged |
| $z^2$ | $\tfrac12\delta\,(b-a)(2p+\delta-a-b)$ | Of size $h^3$ if the step is $h$ |
| $\bar z$ | $\tfrac12\big[\bar\delta\,(b-a)-\delta\,\overline{(b-a)}\big]$ | Of size $h^2$; remains after accumulating |

The last row is $i\times\operatorname{Im}\big[\bar\delta(b-a)\big]$, which is $2i$ times the (signed) area swept by the path.

Moving a path through an area of $1$ takes about $1/h^2$ moves of size $h$. If each error is $h^3$, the total vanishes like $h$; if it is $h^2$, it remains to the end. **Cauchy's observation that "the first-order term vanishes" can be seen, in sigma terms, as "the term of size $h^2$ vanishes."** Section 7.6 completes the same idea with derivatives.


### 7.6 Shaking the Path Leaves the Value Unchanged (Falk's Method)
In 1825 Cauchy tried to show that the integral does not change when the path is shaken slightly (10.4). If $f'$ is continuous, that idea can be completed cleanly in a few lines. This argument also appears in the writing of Falk (1883). [1]

In a convex region (where the segment joining any two points stays in the region), consider two paths $\gamma,\ \tilde\gamma\ (a\le t\le b)$ that start at the same point and end at the same point. Setting $W=\tilde\gamma-\gamma$, we have $W(a)=W(b)=0$.

$$\gamma_\epsilon=\gamma+\epsilon W,\qquad I(\epsilon)=\int_a^b f(\gamma_\epsilon)\,\gamma_\epsilon'\,dt\qquad(0\le\epsilon\le1)$$

γ_ε = γ + εW,    I(ε) = ∫ₐᵇ f(γ_ε) γ_ε′ dt    (0 ≤ ε ≤ 1)

$\epsilon=0$ gives the first path and $\epsilon=1$ the second. Differentiating with respect to $\epsilon$,

$$I'(\epsilon)=\int_a^b\big[f'(\gamma_\epsilon)\,W\,\gamma_\epsilon'+f(\gamma_\epsilon)\,W'\big]dt=\int_a^b\frac{d}{dt}\big[f(\gamma_\epsilon)\,W\big]dt=\Big[f(\gamma_\epsilon)W\Big]_a^b=0$$

I′(ε) = ∫ₐᵇ [f′(γ_ε) W γ_ε′ + f(γ_ε) W′] dt = ∫ₐᵇ (d/dt)[f(γ_ε) W] dt = [f(γ_ε) W]ₐᵇ = 0

Therefore $I(0)=I(1)$. $\qquad\blacksquare$

The middle equality is the product rule, and the last is the "end − start" of 1.1. The same conclusion holds for closed paths with $W(a)=W(b)$. So the integral of Section 8 is $2\pi i$ even if the circle is replaced by an ellipse or a square, **as long as it can be deformed without passing through the origin**. Paths that can be changed into one another only by crossing the hole may give different values.

| Proof | Assumption needed | Key move |
|---|---|---|
| 7.1 Green's theorem | $f'$ continuous | Add up the swirl inside |
| 7.2 Goursat's method | Differentiable | Subdivide cells endlessly |
| 7.6 Shaking the path | $f'$ continuous | Differentiate with respect to the path |

### 7.7 From Rectangles to the Whole Disk: Building an Antiderivative
Let's extend 7.2 to arbitrary curves. Suppose $f$ is analytic on a disk. Define $F(z)$ as the integral along the path from the center $z_0$ to $z$ that goes **horizontally, then vertically**. This path and the other two sides of its rectangle lie inside the disk.

By 7.2, going **vertically first, horizontally last** gives the same value. The last leg of the first path is vertical, so $F_y=if$; the last leg of the second is horizontal, so $F_x=f$. Hence $F_y=iF_x$, that is, $F$ satisfies the Cauchy-Riemann equations and $F'=f$. Therefore, for every closed path in the disk,

$$\oint_C f\,dz=F(\text{end})-F(\text{start})=0$$

∮_C f dz = F(end) − F(start) = 0

Continuity of $f'$ was never used. $\qquad\blacksquare$

### 7.8 Cauchy's Integral Formula, Without Gaps
Up to 7.7 we dealt only with disks without holes. Since $f(z)/(z-a)$ is undefined at $a$, we cannot use this directly. We use a method that fills in one point. When $f$ is analytic, set

$$g(z)=\frac{f(z)-f(a)}{z-a}\quad(z\ne a),\qquad g(a)=f'(a)$$

g(z) = [f(z) − f(a)] / (z − a)  (z ≠ a),    g(a) = f′(a)

Then $g$ is **continuous** on the whole disk and analytic away from $a$.

**Step 1: The rectangle sum is $0$ even with one exceptional point.** If $a$ is inside or on the boundary of a rectangle, take a small rectangle containing $a$ with sides at most $\delta$ and divide the rest into rectangles. Interior edges cancel. Pieces without $a$ give $0$ by 7.2. By the ML inequality, the sum for the remaining small rectangle is at most $\max|g|\cdot4\delta$. Since $\delta$ can be taken as small as we like, the total is $0$.

**Step 2.** The antiderivative construction of 7.7 used only that $g$ is continuous and that rectangle sums are $0$. Therefore $\oint_C g\,dz=0$ on a circle $C$ in the disk, that is,

$$\oint_C\frac{f(z)}{z-a}\,dz=f(a)\oint_C\frac{dz}{z-a}\qquad(a\text{ not on }C)$$

∮_C f(z)/(z − a) dz = f(a) ∮_C dz/(z − a)    (a not on C)

**Step 3.** When $a$ is inside $C$, differentiating $J(a)=\oint_C\frac{dz}{z-a}$ with respect to $a$ gives $\oint_C\frac{dz}{(z-a)^2}$. This is $0$ because the function has the antiderivative $-1/(z-a)$. So $J$ is constant, and its value when $a$ is the center is $2\pi i$ by Section 8. Therefore

$$\boxed{f(a)=\frac{1}{2\pi i}\oint_C\frac{f(z)}{z-a}\,dz}$$

【 f(a) = (1/2πi) ∮_C f(z)/(z − a) dz 】

Continuity of $f'$ was not used anywhere. $\qquad\blacksquare$

### 7.9 The Flood of Consequences from Cauchy's Theorem
**① Infinitely differentiable.** Differentiating the integral formula of 7.8 repeatedly with respect to $a$ (one may differentiate under the integral since the denominator stays away from $0$),

$$f^{(n)}(a)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-a)^{n+1}}\,dz$$

f⁽ⁿ⁾(a) = (n!/2πi) ∮_C f(z)/(z − a)ⁿ⁺¹ dz

**② The converse also holds (Morera's theorem).** If a continuous function $f$ satisfies $\oint f\,dz=0$ on every rectangle in a region, then $f$ is analytic. Build $F$ as in 7.7; then $F'=f$, and by ① the derivative of the analytic function $F$ is also analytic.

**③ Liouville's theorem.** If $f$ is analytic on the whole plane and $|f|\le M$, take $n=1$ in ① with a circle of radius $R$ to get $|f'(a)|\le M/R$. Letting $R\to\infty$ gives $f'=0$, so $f$ is constant.

**④ The fundamental theorem of algebra.** If a nonconstant polynomial $p$ had no roots, $1/p$ would be analytic on the whole plane. Since $|1/p|$ is close to $0$ for large $|z|$, it is bounded, and by ③ it is constant. Contradiction. **Every polynomial has a root in the complex numbers.**

The single fact that "the sum once around is $0$" leads all the way to the fundamental theorem of algebra.

---

## 8. When There Is a Hole

$f(z)=1/z$ is undefined at $z=0$. On the circle $z=re^{it}$ of radius $r$, $0\le t\le2\pi$, we have $dz=ire^{it}dt$, so

$$\oint\frac{dz}{z}=\int_0^{2\pi}\frac{ire^{it}}{re^{it}}\,dt=\int_0^{2\pi}i\,dt=2\pi i$$

∮ dz/z = ∫[0 → 2π] (i r eⁱᵗ)/(r eⁱᵗ) dt = ∫[0 → 2π] i dt = 2πi

it equals $2\pi i$ regardless of the radius. As a wind it is $\mathbf F=\big(\tfrac{x}{x^2+y^2},\tfrac{y}{x^2+y^2}\big)$, gushing out from the origin. The circulation is $0$ and the outflow is $2\pi$.

It is analytic away from the origin, but not on the **whole interior** of the circle, so Cauchy's integral theorem cannot be used.

> **Historical note.** In 1768 d'Alembert gave a counterexample showing that $P_y=Q_x$ alone does not guarantee that the sum once around is $0$. At its center, too, is a hole at the origin (10.2).

### 8.1 All Powers at Once
Let $C$ be the circle of radius $r$ centered at the origin. Substituting $z=re^{it}$, for an integer $n$,

$$\oint_C z^n\,dz=i\,r^{n+1}\int_0^{2\pi}e^{i(n+1)t}\,dt=\begin{cases}2\pi i&(n=-1)\\0&(n\ne-1)\end{cases}$$

∮_C zⁿ dz = i rⁿ⁺¹ ∫[0 → 2π] e^(i(n+1)t) dt = { 2πi (n = −1),  0 (n ≠ −1) }

If $n\ne-1$, the arrow $e^{i(n+1)t}$ rotates evenly and cancels itself out. If $n=-1$, the arrow **does not rotate** and everything piles up in one direction. In terms of antiderivatives, for $n\ne-1$ we have $z^{n+1}/(n+1)$, but the antiderivative $\log z$ of $1/z$ changes by $2\pi i$ after once around.

$1/z^2$ has a hole at the origin, yet its sum is $0$. **A hole does not necessarily mean the result is nonzero.**

### 8.2 Residues: The One Coefficient That Survives
If near $a$, $f$ has the form

$$f(z)=\frac{c_{-m}}{(z-a)^m}+\cdots+\frac{c_{-1}}{z-a}+(\text{analytic function})$$

f(z) = c₋ₘ/(z − a)ᵐ + ⋯ + c₋₁/(z − a) + (analytic function)

then by 8.1 only $2\pi i\,c_{-1}$ survives in the integral over a small circle. $c_{-1}$ is called the **residue** at $a$. If there are several trouble spots, add the contributions of each.

$$\oint_C f\,dz=2\pi i\sum_{\text{inside }C}\operatorname{Res}f$$

∮_C f dz = 2πi ∑(inside C) Res f

(when $C$ is a simple closed curve going once counterclockwise, and the trouble spots have the above form and do not lie on $C$)

| Situation | How to compute the residue |
|---|---|
| Simple pole | $\lim_{z\to a}(z-a)f(z)$ |
| $f=p/q$, $q(a)=0$, $q'(a)\ne0$ | $p(a)/q'(a)$ |
| Pole of order $m$ | $\dfrac{1}{(m-1)!}\lim_{z\to a}\dfrac{d^{m-1}}{dz^{m-1}}\big[(z-a)^mf(z)\big]$ |

**Example.** The residue of $\dfrac{e^z}{z^2(z-1)}$ is $e$ at $z=1$, and $\dfrac{d}{dz}\dfrac{e^z}{z-1}\Big|_0=-2$ at $z=0$. The integral along a path enclosing both points is $2\pi i(e-2)$.

---

## 9. Where Are These Theorems Used?

All the tools so far are used to **"know without looking at the whole inside, by looking only at the boundary,"** or the reverse.

| Application | What is measured on the boundary | What you learn | Sections used |
|---|---|---|---|
| Shoelace formula, planimeter | Vertices, distance rolled by a wheel | Area | 3, 5 |
| Engine indicator diagram | Pressure-volume loop | Work per cycle | 1, 5 |
| Finite volume method | Flux across cell boundaries | Change in conserved quantities | 3, 4 |
| Current measurement | Magnetic field around a wire | Current passing inside | 5, 8 |
| Lift | Circulation around a wing | Lifting force | 2, 8 |
| Real integrals | Closed path in the complex plane | Values of hard integrals | 7, 8 |
| Stability test | Number of times a curve winds | Number of unstable roots | 8 |
| Centroid, volume | Vertices and surface | Center, volume | 5 |
| Inside/outside test | Sum of angle changes | Whether a point is inside a shape | 8 |
| Numerical differentiation, z-transform | Values on a circle | Derivatives, terms of a sequence | 7, 8 |
| Dispersion relations | Absorption at all frequencies | Refraction | 7 |
| Temperature and potential | Boundary values | Interior values | 5, 7 |

### 9.1 The Shoelace Formula: Measuring Area from Coordinates Alone
With $P=-y/2,\ Q=x/2$, we have $Q_x-P_y=1$, so Green's theorem gives $A=\tfrac12\oint(x\,dy-y\,dx)$. Integrating along one side of a polygon, the segment from $(x_k,y_k)$ to $(x_{k+1},y_{k+1})$, gives $x_ky_{k+1}-x_{k+1}y_k$. Therefore

$$A=\frac12\sum_{k}\big(x_ky_{k+1}-x_{k+1}y_k\big)$$

A = ½ ∑ₖ (xₖ yₖ₊₁ − xₖ₊₁ yₖ)

The vertex after the last is the first, and the order is counterclockwise. This is an **exact sigma**, with no approximation.

**Example.** For the L-shaped lot $(0,0),(4,0),(4,2),(2,2),(2,4),(0,4)$, the terms are $0,8,4,4,8,0$, so $A=24/2=12$. The same formula is used in land surveying, area calculations in mapping software (planar coordinates), and determining polygon orientation in computer graphics (the sign of the sum).

### 9.2 The Planimeter: A Machine That Gives Area When You Trace the Boundary
A polar planimeter consists of two rods joined at a pivot. The end of one rod is fixed to the desk, and with the end of the other (length $L$) you trace the boundary of a shape. A small wheel on this rod rolls, counting **only motion perpendicular to the rod**.

The area swept when the rod moves slightly is as follows.

$$dA=L\,ds_\perp+\tfrac12L^2\,d\theta$$

dA = L ds⊥ + ½ L² dθ

Here $ds_\perp$ is the distance the pivot end moves perpendicular to the rod, and $d\theta$ is the angle the rod turns. If the wheel is at distance $a$ from the pivot, the rolled distance is $dN=ds_\perp+a\,d\theta$. Going once around, the following hold.

- The rod returns to its place, so $\oint d\theta=0$
- The pivot goes along a circular arc and back, so the area enclosed on the pivot side is $0$

Therefore only the shape remains in the signed sum of swept areas, and

$$A=L\times(\text{net distance rolled by the wheel})$$

A = L × (net distance rolled by the wheel)

(when the fixed point is outside the shape). "Return to where you started and the steps sum to $0$" has become a measuring instrument.

Johann Martin Hermann conceived the idea in 1818, and Jakob Amsler built a practical polar planimeter in 1854. Amsler's workshop sold about 50,000 of them in its first 60 years. [6][7]

### 9.3 The Indicator Diagram: The Work Done by a Steam Engine
Nineteenth-century engineers used planimeters to measure the **indicator diagram** (pressure-volume graph) of steam engines. [7] The work done by the piston is $W=\oint p\,dV$, and by Green's theorem it is the area enclosed by the loop (positive when clockwise, with $V$ on the horizontal axis).

**Example.** If the loop is a rectangle with volume width $0.5\,\mathrm L$ and pressure height $400\,\mathrm{kPa}$, then $W=400\,000\times0.0005=200\,\mathrm J$. Going around the same loop 25 times per second gives a power of $5\,\mathrm{kW}$.

The engine runs because the work is not $0$. The "sum that is not $0$ even after returning" of 1.3 is here **power**.

### 9.4 Computer Simulation: The Finite Volume Method
Applying Green's theorem to the imaginary part of 2.2, the outflow,

$$\oint_C(P\,dy-Q\,dx)=\iint_D(P_x+Q_y)\,dA$$

∮_C (P dy − Q dx) = ∬_D (P_x + Q_y) dA

The finite volume method divides space into cells and keeps the following ledger for each.

$$\text{change of quantity in cell}=-\sum_{\text{edges}}(\text{flux going out})+\text{amount generated in cell}$$

change of quantity in cell = −∑(edges) (flux going out) + amount generated in cell

Two neighboring cells record the flux across their shared edge with **the same value and opposite signs**. The cancellation of Section 3 happens exactly, so even if the approximation is coarse, mass or energy never appears or disappears on its own in the overall ledger (apart from rounding error). This method is widely used in weather forecasting and in flow analysis for aircraft and cars.

### 9.5 Measuring Current Without Breaking the Circuit
When a current $I$ flows through a straight wire, the magnetic field at distance $r$ has magnitude $B=\mu_0I/(2\pi r)$ and points along the circle. Therefore

$$\oint\mathbf B\cdot d\mathbf r=\frac{\mu_0I}{2\pi r}\cdot2\pi r=\mu_0I$$

∮ 𝐁 · d𝐫 = (μ₀I / 2πr) · 2πr = μ₀I

As in Section 8, this is independent of the radius. It is not $0$ because there is current in the central "hole." The **clamp meter** (for AC), which measures current by closing a ring-shaped jaw around a wire, uses this relationship. Ideally the value is the same wherever the wire sits inside the jaw, and outside wires contribute $0$ to the sum once around. The bridge between the integral and differential forms of Maxwell's equations is likewise Stokes' theorem and the divergence theorem, which extend Green's theorem to space.

### 9.6 Why Do Airplanes Fly? The Kutta-Joukowski Theorem
Write the flow around a wing cross-section as $f=P-iQ$, as in 2.2. For a steady flow with no compressibility, viscosity, or vorticity, $f$ is analytic outside the wing.

**1) Force as a complex integral.** Pressure pushes the boundary inward, so $F_x-iF_y=-i\oint p\,d\bar z$. Substituting Bernoulli's theorem $p=p_0-\tfrac12\rho|f|^2$, the integral of the constant $p_0$ is $0$. On the wing surface the flow follows the surface, so $f\,dz$ is real and $\bar f\,d\bar z=f\,dz$. Therefore

$$F_x-iF_y=\frac{i\rho}{2}\oint f^2\,dz\qquad(\text{Blasius formula})$$

F_x − iF_y = (iρ/2) ∮ f² dz    (Blasius formula)

**2) Apply to a cylinder.** A cylinder of radius $a$ in a flow arriving from far away at speed $U$, with circulation $\Gamma$ (counterclockwise positive), has

$$f(z)=U\Big(1-\frac{a^2}{z^2}\Big)-\frac{i\Gamma}{2\pi z}$$

f(z) = U (1 − a²/z²) − iΓ/(2πz)

The coefficient of the $1/z$ term in $f^2$ is $-iU\Gamma/\pi$, and the integrals of the other powers once around are $0$. So $\oint f^2dz=2U\Gamma$, and

$$F_x=0,\qquad F_y=-\rho U\Gamma$$

F_x = 0,    F_y = −ρUΓ

When the wind comes from the left, **clockwise circulation** ($\Gamma<0$) produces an upward lifting force. The magnitude of the force is $\rho U|\Gamma|$ (per unit length).

**3) On to the wing.** The conformal map $z\mapsto z+1/z$ (Joukowski transformation) turns a circle into a wing shape. The amount of circulation on a real wing is fixed by the **Kutta condition**, that the flow leaves the sharp trailing edge smoothly. Kutta produced the key results in 1902 and Joukowski in 1906 [8][9], and Blasius's formula appeared around 1911. [10]

**Limitations.** This model predicts zero drag (d'Alembert's paradox). Explaining real drag and stall requires including viscosity.

### 9.7 Putting Numbers into the Wing Story
On the cylinder surface of 9.6 ($z=ae^{i\theta}$), the speed is $\big|2U\sin\theta-\Gamma/(2\pi a)\big|$.

- **No circulation ($\Gamma=0$):** The pressure coefficient is $1-4\sin^2\theta$. It is symmetric front to back and top to bottom, so the net force is $0$. This is a way to see d'Alembert's paradox with your own eyes.
- **Clockwise circulation ($\Gamma<0$):** The top speeds up and its pressure drops; the bottom slows down and its pressure rises.
- **Example:** With air density $1.225\,\mathrm{kg/m^3}$, $U=50\,\mathrm{m/s}$, and $|\Gamma|=20\,\mathrm{m^2/s}$, we get $\rho U|\Gamma|=1225\,\mathrm N$ per 1 m of wingspan.


### 9.8 Solving Hard Real Integrals
**Preparation: Cauchy's integral formula** (proved for circles in 7.8). For paths of other shapes too, cutting channels that cancel connects them to the circle case, giving

$$f(a)=\frac{1}{2\pi i}\oint_C\frac{f(z)}{z-a}\,dz$$

f(a) = (1/2πi) ∮_C f(z)/(z − a) dz

**The boundary values alone determine the interior values.**

**Example 1.** $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1+x^2}$. Join $[-R,R]$ on the real axis with the upper semicircle. The only trouble spot inside is $z=i$, and $\frac{1}{1+z^2}=\frac{1/(z+i)}{z-i}$, so the integral once around is $2\pi i\cdot\frac{1}{2i}=\pi$. The integral over the semicircle is at most $\pi R/(R^2-1)$ in size, so it vanishes as $R\to\infty$. The answer is $\pi$.

**Example 2.** $\displaystyle\int_0^{2\pi}\frac{d\theta}{5+4\cos\theta}$. Setting $z=e^{i\theta}$,

$$\oint\frac{dz}{i\,(2z+1)(z+2)}$$

∮ dz / [i (2z + 1)(z + 2)]

The only trouble spot inside the circle is $z=-\tfrac12$, so the value is $2\pi/3$.

The same method is a basic tool for computing Fourier transforms and inverse Laplace transforms.

### 9.9 Counting Windings: Number of Roots and Feedback Stability
If $p(z)=(z-a_1)\cdots(z-a_n)$, then $\dfrac{p'}{p}=\sum\dfrac{1}{z-a_j}$. Using Section 8 (when there is no root on $C$),

$$\frac{1}{2\pi i}\oint_C\frac{p'(z)}{p(z)}\,dz=\text{number of roots inside }C\text{ (counted with multiplicity)}$$

(1/2πi) ∮_C p′(z)/p(z) dz = number of roots inside C (counted with multiplicity)

The left side is **the number of times the point $p(z)$ winds around the origin** as $z$ goes once around $C$. This is the **argument principle**.

**Application to feedback circuits.** Like the howling of a microphone and speaker, a device whose output returns to its input can oscillate on its own. If the transfer function of the feedback loop is $L(s)$, the system is unstable when a root of $1+L(s)=0$ lies in the right half-plane. If $L$ itself is stable, we only need to check whether the curve of $L(i\omega)$, drawn along the imaginary axis, winds around the point $-1$.

**Example.** $L(s)=\dfrac{K}{(s+1)^3}\ (K>0)$. At $\omega=\sqrt3$, $(1+i\sqrt3)^3=-8$, so the curve crosses the negative real axis at $-K/8$. Hence it is **stable if $K<8$**; if $K>8$, it winds around $-1$ twice, giving 2 unstable roots.

Nyquist published this test in 1932 for amplifier design, and Strecker of Siemens also found it independently in 1930. Nyquist's original paper used an argument different from the argument principle; today's textbooks explain it with the argument principle. [11][12]

### 9.10 Finding Only How Many Roots There Are: Rouché's Theorem
If $|g|<|f|$ on the boundary, then $f$ and $f+g$ have the same number of roots inside, because the larger one determines the winding number (if a person walking circles a post farther away than the leash is long, the dog circles it the same number of times).

**Example.** For $z^5+3z+1$, on $|z|=1$ the term $3z$ is largest, so there is 1 root inside; on $|z|=2$ the term $z^5$ is largest, so there are 5 roots inside. Hence 4 lie in $1<|z|<2$.

### 9.11 Centroid: From the Boundary Vertices Alone
With $Q=x^2/2,\ P=0$, we get $\iint x\,dA=\oint\tfrac{x^2}{2}dy$. Integrating along each side of a polygon, with $c_k=x_ky_{k+1}-x_{k+1}y_k$,

$$\bar x=\frac{1}{6A}\sum_k(x_k+x_{k+1})\,c_k,\qquad\bar y=\frac{1}{6A}\sum_k(y_k+y_{k+1})\,c_k$$

x̄ = (1/6A) ∑ₖ (xₖ + xₖ₊₁) cₖ,    ȳ = (1/6A) ∑ₖ (yₖ + yₖ₊₁) cₖ

**Example.** For the L-shaped lot of 9.1, $\bar x=\bar y=5/3$. Averaging the lower $4\times2$ rectangle (center $(2,1)$) and the upper $2\times2$ square (center $(1,3)$) with area weights $8:4$ gives the same. Second moments of cross-sections can be computed the same way, which is used in structural design.

### 9.12 Three Dimensions: Measuring Volume from a Triangle Shell Alone
Applying the divergence theorem to $\mathbf F=(x,y,z)/3$, we have $\operatorname{div}\mathbf F=1$, so the volume becomes a sum over the surface. If the surface consists of triangles $(\mathbf a,\mathbf b,\mathbf c)$, all ordered counterclockwise as seen from outside,

$$V=\frac16\sum\mathbf a\cdot(\mathbf b\times\mathbf c)$$

V = ⅙ ∑ 𝐚 · (𝐛 × 𝐜)

This is the 3D version of the shoelace formula. It can be used to find the volume of triangle models in 3D printing and graphics (the shell must have no gaps). The volume formula Gauss wrote in 1813, $V=\int_S z\cos\theta\,dS$, belongs to the same family. [1]

**Example.** For the tetrahedron whose vertices are the origin and the unit points on the three axes, the three faces containing the origin contribute $0$ and the slanted face contributes $1$, so $V=1/6$.

### 9.13 Is a Point Inside a Shape? The Winding Number
Shifting Section 8 to a point $a$,

$$n(C,a)=\frac{1}{2\pi i}\oint_C\frac{dz}{z-a}$$

n(C, a) = (1/2πi) ∮_C dz/(z − a)

is the number of times the path $C$ winds around $a$. For a polygon, **add up all the changes in angle** of the vertices as seen from $a$ and divide by $2\pi$. A result of $0$ means outside, and $\pm1$ means inside (for a simple polygon). The "nonzero" rule, used to decide whether a coordinate on a map lies within a zone or to fill shapes in graphics, uses this number.

### 9.14 More Integrals
**① An oscillating integral.** $\displaystyle\int_{-\infty}^\infty\frac{\cos x}{1+x^2}dx$. Integrate $e^{iz}/(1+z^2)$ along the upper semicircular path. Since $|e^{iz}|=e^{-y}\le1$, the semicircle's contribution vanishes, and at $z=i$ we get $2\pi i\cdot e^{-1}/(2i)$. The answer is $\pi/e$.

**② Two trouble spots.** $\displaystyle\int_{-\infty}^\infty\frac{dx}{1+x^4}$. The upper trouble spots are $e^{i\pi/4},\ e^{3i\pi/4}$. The contribution of each point $z_k$ is $\dfrac{1}{4z_k^3}=-\dfrac{z_k}{4}$, and multiplying their sum by $2\pi i$ gives $\pi/\sqrt2$.

**③ The normal distribution integral via a rectangle.** $e^{-z^2}$ is analytic everywhere, so the sum over the rectangle with vertices $\pm R,\ \pm R+ib$ is $0$. As $R\to\infty$ the two sides vanish, so the integrals over the top and bottom are equal, and

$$\int_{-\infty}^\infty e^{-x^2}\cos(2bx)\,dx=\sqrt\pi\,e^{-b^2}$$

∫[−∞ → ∞] e^(−x²) cos(2bx) dx = √π e^(−b²)

This is the fact that "the Fourier transform of a normal-distribution shape is again a normal-distribution shape." Cauchy's attempt to move real integrals into the imaginary direction was exactly this kind of calculation.

**④ Stepping around a trouble spot.** Integrate $e^{iz}/z$ along a path that steps around the origin with a small upper semicircle. There is no trouble spot inside, so the sum is $0$; the large semicircle vanishes, and the small one gives $-i\pi$. Comparing imaginary parts,

$$\int_0^\infty\frac{\sin x}{x}\,dx=\frac\pi2$$

∫[0 → ∞] (sin x)/x dx = π/2

This integral appears in the ideal low-pass filter (sinc function) of signal processing.

### 9.15 Integrating Instead of Differentiating on a Computer
Differentiating by subtracting small differences magnifies rounding error. Using ① of 7.9, you obtain derivatives by **averaging** $N$ values on a circle. With radius 1 about the origin,

$$f^{(n)}(0)\approx\frac{n!}{N}\sum_{k=0}^{N-1}f(e^{i\theta_k})\,e^{-in\theta_k},\qquad\theta_k=\frac{2\pi k}{N}$$

f⁽ⁿ⁾(0) ≈ (n!/N) ∑ₖ₌₀ᴺ⁻¹ f(e^(iθₖ)) e^(−inθₖ),    θₖ = 2πk/N

**Example.** Computing the 5th derivative of $f=e^z$ (true value 1) gives the following.

| Number of points $N$ | Error (approx.) |
|---:|---:|
| 6 | $3\times10^{-6}$ |
| 8 | $2\times10^{-8}$ |
| 12 | $3\times10^{-13}$ |

For analytic functions on a circle, the trapezoidal sum converges astonishingly fast. We have come back to sigma.

### 9.16 Digital Signal Processing: Inverting the z-Transform
If the z-transform of a sequence $x[n]$ is $X(z)=\sum x[n]z^{-n}$, the inversion formula is

$$x[n]=\frac{1}{2\pi i}\oint_C X(z)\,z^{n-1}\,dz$$

x[n] = (1/2πi) ∮_C X(z) zⁿ⁻¹ dz

($C$ is a path around the origin within the region of convergence). The integral of $z^m$ once around is $2\pi i$ only when $m=-1$ and $0$ otherwise, so only the one desired term is filtered out.

**Example.** If $X(z)=\dfrac{z}{z-a}$ and $|z|>|a|$, then $x[n]=a^n$ for $n\ge0$. If $|a|<1$ the signal dies down (stable), and if $|a|>1$ it grows. The stability condition for digital filters, "trouble spots inside the unit circle," comes from here.

### 9.17 Cause Before Effect: The Kramers-Kronig Relations
The response $\chi(\omega)$ of a stable linear system that does not respond before its input (a causal one) is **analytic in the upper half-plane** under an appropriate sign convention. If $\chi$ goes to $0$ fast enough at high frequencies, integrating $\chi(\omega')/(\omega'-\omega)$ while stepping around, as in ④,

$$\operatorname{Re}\chi(\omega)=\frac1\pi\,\mathrm{P}\!\!\int\frac{\operatorname{Im}\chi(\omega')}{\omega'-\omega}d\omega',\qquad\operatorname{Im}\chi(\omega)=-\frac1\pi\,\mathrm{P}\!\!\int\frac{\operatorname{Re}\chi(\omega')}{\omega'-\omega}d\omega'$$

Re χ(ω) = (1/π) P∫ Im χ(ω′)/(ω′ − ω) dω′,    Im χ(ω) = −(1/π) P∫ Re χ(ω′)/(ω′ − ω) dω′

yields these relations ($\mathrm P$ is the principal value, cut symmetrically on both sides of the trouble spot). In optics, this means that **if you know the absorption at all frequencies, you can compute the refraction**. Kronig and Kramers obtained these relations in the 1920s while studying the dispersion of light.

**A check.** $\chi=1/(1-i\omega)$ has its only trouble spot at $\omega=-i$ (lower side), and $\operatorname{Re}\chi=1/(1+\omega^2),\ \operatorname{Im}\chi=\omega/(1+\omega^2)$ satisfy the relations above.

### 9.18 Fix the Boundary and the Interior Is Fixed
If $f=u+iv$ is analytic, then $u_{xx}+u_{yy}=0$ (a harmonic function). Steady-state temperature and the potential in a charge-free region obey this equation. Putting $z=a+re^{it}$ into the integral formula,

$$u(a)=\frac1{2\pi}\int_0^{2\pi}u(a+re^{it})\,dt$$

u(a) = (1/2π) ∫[0 → 2π] u(a + r eⁱᵗ) dt

**the temperature at the center is the average of the temperature around it.** So there can be no isolated hot spot inside (the maximum principle). The numerical method that finds temperature on a grid by repeating "each point = average of its four neighbors" is the discrete version of this property.

**Why there is only one answer.** Let $w$ be the difference of two solutions with the same boundary values. By Green's identity, seen later (11.6), $\iint|\nabla w|^2dA=\oint w\,\partial w/\partial n\,ds=0$. So $w$ is constant, and since it is $0$ on the boundary, it is $0$ everywhere.

---

## 10. Where Did These Theorems Come From?

The textbook order is "Green's theorem → Cauchy-Riemann → Cauchy's theorem," but the historical order is different. **The Cauchy-Riemann equations appeared first in the study of fluids, and Green's theorem in the plane was written down only later.**

### 10.1 Timeline

| Year | Person | Event | Place in this article |
|---|---|---|---|
| 1740 | Clairaut | If $P\,dx+Q\,dy$ is an exact differential, then $P_y=Q_x$ | 6.3 |
| 1752 | d'Alembert | Equations of Cauchy-Riemann form in a study of fluid resistance | 6.2 |
| 1757 | Euler | Equations of fluid motion | 6.3 |
| 1777 | Euler | Cauchy-Riemann equations in the context of complex functions (published 1797) | 6.2 |
| 1811 | Gauss | Asserts path independence in a letter to Bessel | 7 |
| 1813 | Gauss | A special case of the divergence theorem | 5 |
| 1814 | Cauchy | Submits a paper on passing from real to imaginary (published 1827) | 7 |
| 1825 | Cauchy | Adds a footnote on rectangular path independence to the 1814 paper; publishes a paper on integrals with imaginary limits | 7, 11.5 |
| 1828 | Green | Privately publishes his "Essay" on electricity and magnetism | 5 |
| 1828 | Ostrogradsky | Presents the divergence theorem (published 1831) | 5 |
| 1846 | Cauchy | States Green's formula in the plane without proof | 5 |
| 1851 | Riemann | Proves that formula in his doctoral dissertation | 4.5, 10.6, 11.7 |
| 1861 | Hankel | Proof of Stokes' theorem | 9.5 |
| 1884 | Goursat | A new proof (still assuming a continuous derivative) | 7.2 |
| 1900 | Goursat | Removes the continuity assumption | 7.2 |

### 10.2 Equations That Began with Flowing Water
In 1740 Clairaut showed that if $P\,dx+Q\,dy$ is the differential of some function, then $P_y=Q_x$. He believed the converse also held, but d'Alembert gave a counterexample in 1768.

$$P=\frac{y}{x^2+y^2},\qquad Q=\frac{-x}{x^2+y^2}$$

P = y/(x² + y²),    Q = −x/(x² + y²)

Away from the origin $P_y=Q_x$, yet the integral around the origin is $-2\pi$. **The hole of Section 8** was already causing trouble at this time.

In 1752, while studying fluid flowing past an obstacle, d'Alembert arrived at equations of Cauchy-Riemann form. Euler saw that imposing "no swirl" and "no compression" together on the fluid velocity $(u,v)$ makes $u-iv$ a function of $x+iy$. It is the same combination as $f=P-iQ$ in 2.2. [1]

### 10.3 Gauss's Letter: He Knew, but Did Not Publish
On December 18, 1811, Gauss explained to Bessel that integration between complex numbers is adding along a path in the plane. The variable proceeds to its destination by repeating very small steps $\alpha+\beta i$, adding up $\varphi(x)\,dx$ each time. In today's notation this is $\sum\varphi\,\Delta z$ (the $\sum$ notation is a modern rendering to aid understanding). He wrote that if the function does not become infinite between two paths, the values are the same, and said he would give the proof at a suitable opportunity. That proof was never published. [1] It contains both the idea of Section 2, "multiply by $\Delta z$ and add in order," and the condition of Section 8, "there must be no hole."

### 10.4 Cauchy: Work Spanning More Than 30 Years
- **1814:** In a paper presented to the Academy the day after his 25th birthday, he tried to make rigorous the method of passing from real to imaginary. The formula stating that the integrals along two paths of a rectangle agree is in a footnote later added to this paper (11.5). [1][13]
- **1825:** He defined the integral as the limit of $\sum f(z_k)(z_{k+1}-z_k)$, exactly the $\sum f\,\Delta z$ of this article. He also tried to show that the value does not change when the path is shaken slightly. Part of the argument, however, has been judged unclear even by later researchers. [1]
- **1846:** He wrote down Green's formula in the plane, but the proof he said he would publish later never appeared. [1]

Cauchy took it for granted that the derivative is continuous. This assumption becomes the story of 10.7.

**Why publication was delayed.** The 1814 paper was reviewed by Legendre and Lacroix, and the report written by Legendre recommended publication. But after the Academy was reorganized following the Restoration, the collection meant to carry it ceased to appear, and it was published only in 1827 in a new collection. [14] The 1825 paper was reprinted in Darboux's journal in 1874–1875, and a German translation appeared in 1900. [15]

### 10.5 George Green: The Miller's Book
Green (1793–1841) was born the son of a baker and worked at a windmill. His formal schooling as a child lasted about 18 months. "An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism," written in 1828, could not be submitted to a journal; he had it printed at his own expense, and there was almost no response. He entered Cambridge at 40, graduated in 1837, and died in 1841. [3]

In January 1845, the young William Thomson (later Lord Kelvin) obtained three copies of the book from his teacher. The mathematician Sturm, seeing it in Paris, recognized results he himself had found. Through Thomson's efforts, the "Essay" was republished in Crelle's Journal in 1850–1854. In 1993 a memorial plaque to Green was placed in Westminster Abbey. [3]

**A caution.** What Green's "Essay" contains are integral identities **in space**. The planar formula of Section 5, $\oint(P\,dx+Q\,dy)=\iint(Q_x-P_y)\,dA$, is not written there in that form. It belongs to the same family as the spatial theorems treated by Gauss (1813), Green (1828), and Ostrogradsky (1828), while the planar form appears in Cauchy (1846) and Riemann (1851). [1]

**A further note.** His father built a windmill in Sneinton, a suburb of Nottingham. In 1823 Green joined the local subscription library, where he had access to scholarly journals. A copy of the "Essay" cost 7 shillings and 6 pence, close to a stocking maker's weekly wage at the time. Almost the only serious response came from Bromhead, a local notable who had studied mathematics. Green, advised that because of the difference in their social standing it would be impolite to reply, answered only about 20 months later. This connection led to his going to Cambridge. In 1835–1839 he published eight papers on fluids, waves, and light. [3]

### 10.6 Riemann: Proof by Thin Slicing
In his 1851 doctoral dissertation, Riemann proved Green's formula by cutting the region into thin horizontal strips (the calculation is in 4.5, the original argument in 11.7). [1] He also took the independence of the difference quotient from direction as the definition of a function, establishing the viewpoint of Section 6.

### 10.7 Goursat: How Long It Took to Erase One Assumption
In 1875 Briot and Bouquet gave a proof that did not assume a continuous derivative, but it had a gap (11.9). Goursat's 1884 proof was simpler but still assumed continuity. In 1900, prompted by a request from Osgood, he refined it so that it holds without that assumption. [1]

The difference is large. From "differentiable once" alone, Cauchy's theorem follows, and through the integral formula (7.8) and 7.9 we reach the conclusion that the function is **differentiable any number of times**. So continuity of $f'$ is not an assumption but a **consequence**.

### 10.8 Whose Name Is It?

| Today's name | Where it first appeared |
|---|---|
| Cauchy-Riemann equations | d'Alembert (1752), Euler (1757, 1777) |
| Cauchy's integral theorem | Gauss's letter (1811, no proof) |
| Green's theorem (planar) | Cauchy (1846, no proof), Riemann (1851) |
| Stokes' theorem | Set by Stokes as an exam question; proved by Hankel in 1861 |

A name often does not indicate the first discoverer. A single theorem was achieved by several people who shared the work of **discovery, statement, proof, and refining the assumptions**.

---

## 11. Into the Original Sources: Recomputing Old Arguments

If Section 10 was about "who and when," here we follow "**how they thought**." The notation has been modernized. The original-source material in this section comes via the review paper by Cufí and Reventós [1].

### 11.1 Clairaut: Mixed Differentiation
If $P\,dx+Q\,dy=df$, then $P=f_x,\ Q=f_y$. Hence $P_y=f_{xy}=f_{yx}=Q_x$ (under this continuity condition). Clairaut reached the same conclusion by integrating twice.

Here is why the converse fails, in the language of Section 8. On the plane with the origin removed, the candidate for $f$ is **the angle**, but the angle changes by $2\pi$ after once around and so does not form a single function. D'Alembert's 1768 counterexample $P\,dx+Q\,dy=\dfrac{y\,dx-x\,dy}{x^2+y^2}$ is the change in angle with a minus sign.

### 11.2 D'Alembert: Columns of Fluid
Consider a very small rectangular channel $MNQO$ inside a fluid at rest in equilibrium. Its width is $\alpha$ and its height $C$.

```
  N ●───────────● Q
    │           │
  C │           │
    │           │
  M ●───────────● O
          α
```

In equilibrium, the sum of the forces from $M$ to $Q$ must be the same **whichever column you take**. That is, the sum once around is $0$. Letting the horizontal force be $X$ and the vertical force $Y$,

$$X(\text{bottom})\,\alpha+Y(\text{right})\,C=Y(\text{left})\,C+X(\text{top})\,\alpha$$

X(bottom) α + Y(right) C = Y(left) C + X(top) α

Rearranging gives $[Y(x+\alpha)-Y(x)]\,C=[X(y+C)-X(y)]\,\alpha$, and dividing by $\alpha C$,

$$\frac{\partial Y}{\partial x}=\frac{\partial X}{\partial y}$$

∂Y/∂x = ∂X/∂y

**This is the same as the small-cell calculation of 4.1.** D'Alembert argued with infinitely small quantities instead of derivatives, and the formula above can be refined with the mean value theorem, as explained in [1].

### 11.3 D'Alembert's $-p/z$: Why Are Solids of Revolution Different?
For flow past a solid of revolution, d'Alembert found that the velocity components $q$ (axial) and $p$ (radial) satisfy

$$q_x+p_z+\frac pz=0,\qquad q_z=p_x$$

q_x + p_z + p/z = 0,    q_z = p_x

relations of this form ($z$ is the distance from the axis). The $p/z$ in the first equation arises because **the circumference $2\pi z$ of the ring grows** as you move outward. In fact the first equation is $q_x+\frac1z(zp)_z=0$. In a flow with the same cross-section everywhere, such as past a cylinder whose axis is perpendicular to the flow, this term disappears and the equations take the Cauchy-Riemann form. This is why complex-number methods are especially powerful for **plane flows**.

### 11.4 Euler (1777): The Equations Come from an Antiderivative
Suppose $f=M+iN$ has an antiderivative $F=P+iQ$.

$$dF=(M+iN)(dx+i\,dy)=(M\,dx-N\,dy)+i\,(N\,dx+M\,dy)$$

dF = (M + iN)(dx + i dy) = (M dx − N dy) + i (N dx + M dy)

Hence $dP=M\,dx-N\,dy,\ dQ=N\,dx+M\,dy$. Applying Clairaut's condition to the two equations,

$$M_y=-N_x,\qquad N_y=M_x$$

M_y = −N_x,    N_y = M_x

This calculation runs in the opposite direction to building $F'=f$ in 7.7.

### 11.5 Cauchy (Footnote to the 1814 Paper): Swapping the Order of Integration
Suppose $f=S+iT$ satisfies the Cauchy-Riemann equations $S_x=T_y,\ S_y=-T_x$. Integrate $S_x=T_y$ over the rectangle $[x_0,X]\times[y_0,Y]$ in the two orders.

$$\int_{y_0}^{Y}\big[S(X,y)-S(x_0,y)\big]dy=\int_{x_0}^{X}\big[T(x,Y)-T(x,y_0)\big]dx$$

∫[y₀ → Y] [S(X, y) − S(x₀, y)] dy = ∫[x₀ → X] [T(x, Y) − T(x, y₀)] dx

Similarly for $S_y=-T_x$,

$$\int_{x_0}^{X}\big[S(x,Y)-S(x,y_0)\big]dx=-\int_{y_0}^{Y}\big[T(X,y)-T(x_0,y)\big]dy$$

∫[x₀ → X] [S(x, Y) − S(x, y₀)] dx = −∫[y₀ → Y] [T(X, y) − T(x₀, y)] dy

Multiplying the first equation by $i$ and adding it to the second,

$$\int_{x_0}^{X}\big[f(x+iY)-f(x+iy_0)\big]dx=i\int_{y_0}^{Y}\big[f(X+iy)-f(x_0+iy)\big]dy$$

∫[x₀ → X] [f(x + iY) − f(x + iy₀)] dx = i ∫[y₀ → Y] [f(X + iy) − f(x₀ + iy)] dy

Rewritten, this says that **the integral once around the rectangle is $0$**. The only tools used are swapping the order of integration and the fundamental theorem of calculus, and the skeleton is the same as the proof in Section 5. This formula is in a footnote to the paper presented in 1814, but that footnote was added in the version submitted in 1825. [1]

### 11.6 Green's Identities
Putting $P=-u\,v_y,\ Q=u\,v_x$ into the planar theorem of 5.3 gives

$$\oint_C u\,\frac{\partial v}{\partial n}\,ds=\iint_D\big(\nabla u\cdot\nabla v+u\,\Delta v\big)\,dA$$

∮_C u (∂v/∂n) ds = ∬_D (∇u · ∇v + u Δv) dA

($n$ is the outward direction and $\Delta$ the Laplacian). Subtracting the formula with $u,v$ exchanged,

$$\oint_C\Big(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\Big)ds=\iint_D(u\,\Delta v-v\,\Delta u)\,dA$$

∮_C (u ∂v/∂n − v ∂u/∂n) ds = ∬_D (u Δv − v Δu) dA

What Green's "Essay" contains is the **spatial version** of this formula (he used the inward normal). [1] Taking for $v$ "the field produced by a source placed at a single point," one can build the answer for an arbitrary source by superposition. This is the **Green's function**, used from classical electromagnetism to quantum field theory. [3]

### 11.7 Riemann's Strip Slicing
To compute $\iint X_x\,dA$, Riemann cut the region into horizontal strips of height $\Delta y$. For each strip,

$$\iint X_x\,dA\approx\sum_k\big[X(x_2(y_k),y_k)-X(x_1(y_k),y_k)\big]\Delta y$$

∬ X_x dA ≈ ∑ₖ [X(x₂(yₖ), yₖ) − X(x₁(yₖ), yₖ)] Δy

and converting the $\Delta y$ at both ends into the boundary length element $\Delta s$ and the direction of the normal gives a line integral. [1] Even if the region is concave and one strip splits into several pieces, it suffices to add "end − start" for each piece.

### 11.8 Cauchy's Variation, and the Missing Link
In his 1825 paper Cauchy changed the path to $\gamma+\epsilon W$ and showed, by integration by parts, that the first-order term in $\epsilon$ is $0$. But the explanation of how to get from "the first-order term is $0$" to "the value does not change at all" was not clear. Saying that $I'(\epsilon)=0$ **for every $\epsilon$**, as in 7.6, closes the link. [1] Casorati justified Cauchy's theorem again in 1868 with this variational argument. [1]

### 11.9 The Gap in Briot and Bouquet: The Single Word "Uniformly"
Differentiability means that the error $\varepsilon$ tends to $0$ **at each point**. How close you have to be may differ from point to point. Assuming there is one distance that works for all points at once makes the proof easy, but that has to be shown separately. [1] The Goursat method of 7.2 follows down only the cell where the problem remains and uses **just the differentiability at one point $z_0$**, so it avoids this trap.

---

## 12. One-Page Summary

| Stage | Key point |
|---|---|
| Sum of steps | End − start |
| Vectors | $\sum\mathbf F\cdot\Delta\mathbf r$ |
| Complex numbers | $\sum f\Delta z$ = circulation + $i$ × outflow |
| Cancellation | Interior edges cancel; only the boundary remains |
| Green's theorem | Sum around boundary = sum of swirl inside |
| Cauchy | $0$ if there is neither swirl nor outflow |
| Holes | If the conditions break, it may be nonzero |
| Antiderivative | Sum once around is $0$ ⇔ determined by endpoints alone |
| Cauchy's integral formula | Boundary values determine interior values and all derivatives |
| Winding number | Number of times around the origin = number of roots inside |
| Applications | Know the inside from the boundary, and the boundary from the inside |
| History | Fluids → path independence → Green's formula → refining assumptions |

---

## 13. Exercises

Related sections: No. 1: §5 · No. 2: §7 · No. 3: §2, §7 · No. 4: §5, 9.1 · No. 5: 9.1 · No. 6: §8 · No. 7: 9.9 · No. 8: 7.9 · No. 9: §8 · No. 10: 9.8 · No. 11: 9.10 · No. 12: 9.11 · No. 13: 9.18 · No. 14: §7

1. What do you get going around the unit circle with $\mathbf F=(-y,x)$?
2. Find $\oint z^2\,dz$ on the unit circle.
3. Find $\oint\bar z\,dz$ on the unit circle.
4. Show that the area is $A=\tfrac12\oint(x\,dy-y\,dx)$ and find the area of the ellipse $x=a\cos t,\ y=b\sin t$.

5. Find the area of the triangle with vertices $(0,0),(4,0),(1,3)$ using the shoelace formula.
6. Find $\displaystyle\oint_{|z|=2}\frac{2z}{z^2+1}\,dz$.
7. What happens when $K=8$ in the $L(s)$ of 9.9?

8. Find $\oint_{|z|=1}\dfrac{e^z}{z^3}\,dz$.
9. Find $\oint_{|z|=2}\dfrac{dz}{z(z-1)}$. There are two trouble spots, so why does this value come out?
10. Find $\displaystyle\int_{-\infty}^\infty\frac{dx}{(1+x^2)^2}$.
11. How many roots does $z^4+5z+1$ have in $|z|<1$ and in $1<|z|<2$, respectively?
12. Find the centroid of the triangle $(0,0),(3,0),(0,3)$ using the formula of 9.11.
13. What is the average of $u=x^2-y^2$ over a circle centered at the origin?
14. (Essay) Explain whether, and where, each of the proofs in 7.1, 7.2, and 7.6 uses the continuity of $f'$.

**Solutions**

1. $Q_x-P_y=2$ and the area is $\pi$, so $2\pi$.
2. $z^2$ is analytic everywhere with a continuous derivative, so $0$.
3. $\bar z=e^{-it}$ and $dz=ie^{it}dt$, so $2\pi i$.
4. With $P=-y/2,\ Q=x/2$ we have $Q_x-P_y=1$, so Green's theorem gives the area. For the ellipse, $\tfrac12\int_0^{2\pi}ab(\cos^2t+\sin^2t)\,dt=\pi ab$.
5. The terms are $0,\ 12,\ 0$, so $6$.
6. The numerator is the derivative of $z^2+1$ and both roots $\pm i$ are inside, so $4\pi i$.
7. The curve passes exactly through $-1$. $s=\pm i\sqrt3$ become roots, producing an oscillation whose amplitude neither decays nor grows.

8. From the derivative formula with $n=2$, $\dfrac{2\pi i}{2!}\cdot e^0=\pi i$.
9. $\dfrac1{z(z-1)}=\dfrac1{z-1}-\dfrac1z$, so $2\pi i-2\pi i=0$. Even with holes inside, their contributions can cancel.
10. At $z=i$, the derivative of $(z+i)^{-2}$ is $-2(2i)^{-3}=-i/4$. Multiplying by $2\pi i$ gives $\pi/2$.
11. On $|z|=1$, $5z$ dominates, giving 1; on $|z|=2$, $z^4$ dominates, giving 4. Hence 1 and 3.
12. $(1,1)$.
13. $0$, the same as the value at the center.
14. 7.1 needs continuity of the partial derivatives for Green's theorem. 7.2 does not use it. 7.6 uses it when differentiating under the integral with respect to $\epsilon$ and applying the fundamental theorem.

### 13.1 Try It Yourself (Python)
Only the standard library is used. Try changing the numbers and check.

```python
import cmath, math

def loop(f, center=0, r=1.0, n=2000):
    """Add f(z)Δz in order along a circle."""
    pts = [center + r * cmath.exp(2j * math.pi * k / n) for k in range(n + 1)]
    return sum(f((a + b) / 2) * (b - a) for a, b in zip(pts, pts[1:]))

def shoelace(v):
    return sum(x*w - u*y for (x, y), (u, w) in zip(v, v[1:] + v[:1])) / 2

def winding(v, p):
    """Number of times polygon v winds around point p (p not on the boundary)."""
    z = [complex(*q) - complex(*p) for q in v]
    return round(sum(cmath.phase(b / a) for a, b in zip(z, z[1:] + z[:1])) / (2 * math.pi))

land = [(0,0), (4,0), (4,2), (2,2), (2,4), (0,4)]
print(loop(lambda z: z*z))                # close to 0
print(loop(lambda z: 1/z))                # close to 2πi
print(loop(lambda z: z.conjugate()))      # close to 2πi
print(shoelace(land))                     # 12.0
print(winding(land, (1, 1)), winding(land, (3, 3)))   # 1 0

p  = lambda z: z**5 + 3*z + 1
dp = lambda z: 5*z**4 + 3
for r in (1, 2):                          # number of roots inside: 1, 5
    print((loop(lambda z: dp(z)/p(z), r=r, n=20000) / (2j*math.pi)).real)
```

---

## Appendix A. Building the Basics

### A.1 Multiplying Complex Numbers Rotates and Stretches
In $z=r(\cos\theta+i\sin\theta)=re^{i\theta}$, $r=|z|$ is the length and $\theta$ the angle. Multiplying multiplies the lengths and adds the angles. Multiplying by $i$ is a $90^\circ$ rotation. The conjugate $\bar z=x-iy$ is the reflection across the horizontal axis, and $z\bar z=|z|^2$.

### A.2 Why We Set $f=P-iQ$
Multiplying $\overline{\mathbf F}=P-iQ$ by $\Delta z$, the real part of $\bar{\mathbf F}\,\Delta z$ is the dot product and the imaginary part is the cross product (perpendicular component). If you forget the conjugate and use $(P+iQ)\Delta z$, you get $P\Delta x-Q\Delta y$, which is not the "amount of help."

### A.3 Partial Derivatives
If $Q(x,y)=x^2y$, then $Q_x=2xy$ (treating $y$ as a constant) and $Q_y=x^2$.

### A.4 Steps for Computing a Line Integral
① Express the path in terms of $t$, ② find $x'(t),y'(t)$, ③ substitute into $P,Q$, and ④ integrate in $t$.

**Example.** Find $\int(y\,dx+2x\,dy)$ from $(0,0)$ to $(1,1)$.

| Path | Calculation | Value |
|---|---|---:|
| Line $x=y=t$ | $\int_0^1(t+2t)\,dt$ | $3/2$ |
| Parabola $x=t,\ y=t^2$ | $\int_0^1(t^2+4t^2)\,dt$ | $5/3$ |
| Horizontal, then vertical | $0+\int_0^1 2\,dy$ | $2$ |

Since $Q_x-P_y=1\ne0$, the value differs by path. Going along the line and returning by the reverse of the horizontal-vertical path gives $3/2-2=-1/2$, which is the value of going clockwise around a triangle of area $1/2$.

### A.5 Path Independence and Potentials
On a region with no holes, if the partial derivatives of $P,Q$ are continuous, the following are all equivalent.

1. The sum over every closed path is $0$
2. The integral is determined by the start and end points alone
3. There is a $\phi$ with $P=\phi_x,\ Q=\phi_y$
4. $Q_x=P_y$

**Example.** $(P,Q)=(2xy,\ x^2)$ has $\phi=x^2y$, so the value from $(0,0)$ to $(1,1)$ is $1$ along any path.

## Appendix B. Common Misconceptions

**"If you return to where you started, the integral is always 0."** That is so if you only add steps, but not if the multiplier differs from place to place (1.3).

**"If there is a hole, it is always nonzero."** $1/z^2$ gives $0$ (8.1). A hole only means $0$ is *no longer guaranteed*.

**"$\bar z$ is smooth, so it is analytic."** With $u=x,\ v=-y$ we have $u_x=1,\ v_y=-1$, so Cauchy-Riemann fails. The sum once around is $2i\times$ area.

**"If Cauchy-Riemann holds at one point, the function is analytic."** Analyticity is a property of a whole open region. Also, without additional conditions such as continuity of the partial derivatives, the equations alone do not guarantee differentiability.

**"The orientation in Green's theorem doesn't matter."** Reversing the orientation flips the sign. In a region with holes, the outer boundary goes counterclockwise and the inner boundaries clockwise.

## Appendix C. People and Terms

| Person | Lived | Role in this article |
|---|---|---|
| Clairaut | 1713–1765 | Condition for exact differentials |
| d'Alembert | 1717–1783 | Fluids, Cauchy-Riemann form, counterexample |
| Euler | 1707–1783 | Fluid equations, complex integration |
| Gauss | 1777–1855 | Path independence, volume formula |
| Cauchy | 1789–1857 | Integral theorem |
| Green | 1793–1841 | Integral identities, Green's functions |
| Riemann | 1826–1866 | Proof of Green's formula |
| Goursat | 1858–1936 | Removal of the continuity assumption |

| Term | Meaning |
|---|---|
| Analytic | Complex differentiable at every point of a region |
| Harmonic function | $u_{xx}+u_{yy}=0$ |
| Pole | A point where $|f|$ grows like $(z-a)^{-m}$ |
| Residue | The coefficient of $(z-a)^{-1}$ |
| Circulation / outflow | Amount going along the path / amount going out across it |

---

## 14. References

1. A historical review of the Cauchy-Riemann equations and the Cauchy Theorem: <https://arxiv.org/pdf/2311.16649>
2. MacTutor, Édouard Goursat: <https://mathshistory.st-andrews.ac.uk/Biographies/Goursat.html>
3. Physics Today, The Green of Green Functions: <https://physicstoday.aip.org/features/the-green-of-green-functions>
4. J. Whelan (RIT), lecture notes on circulation and flux in complex integration: <https://ccrgpages.rit.edu/~whelan/courses/2011_3fa_1016_420/notes18.pdf>
5. Pólya Vector Fields (GVSU): <https://faculty.gvsu.edu/fishbacp/complex/polya2.PDF>
6. Planimeter (Wikipedia): <https://en.wikipedia.org/wiki/Planimeter>
7. Science Museum Group, Polar planimeter, Amsler's: <https://collection.sciencemuseumgroup.org.uk/objects/co59825/polar-planimeter-amslers-planimeter>
8. MacTutor, Zhukovsky: <https://mathshistory.st-andrews.ac.uk/Biographies/Zhukovsky>
9. Cambridge University Engineering, Kutta-Joukowsky Theorem: <https://www-mdp.eng.cam.ac.uk/web/library/enginfo/aerothermal_dvd_only/aero/fprops/poten/node41.html>
10. Blasius theorem (Wikipedia): <https://en.wikipedia.org/wiki/Blasius_theorem>
11. Nyquist stability criterion (Wikipedia): <https://en.wikipedia.org/wiki/Nyquist_stability_criterion>
12. H. Nyquist, Regeneration Theory, *Bell System Technical Journal* 11 (1932): <https://doi.org/10.1002/j.1538-7305.1932.tb02344.x>
13. F. Smithies, *Cauchy and the Creation of Complex Function Theory*, Cambridge University Press, 1997.
14. Cambridge Core, F. Smithies, Cauchy's 1814 memoir on definite integrals (chapter summary): <https://www.cambridge.org/core/books/abs/cauchy-and-the-creation-of-complex-function-theory/cauchys-1814-memoir-on-definite-integrals/67C72834CF8E807A17C66D7A91365BF7>
15. Cambridge Core, F. Smithies, The 1825 memoir and associated articles (chapter summary): <https://www.cambridge.org/core/books/cauchy-and-the-creation-of-complex-function-theory/FBE617B0A16336557AC8E02A6E1731F6/listing>
