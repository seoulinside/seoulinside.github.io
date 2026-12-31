# Why Are Orbits Elliptical? Kepler, Newton, and the Proof

*From a single push to the inverse-square law*

We start with a satellite on a perfectly circular orbit. We give it one push, follow how people discovered the ellipse, and finish with the proof.

## 1. The circular orbit: always falling, never landing

Imagine firing a cannon horizontally from the top of a very high mountain (Newton’s famous thought experiment). A weak shot lands nearby, and the harder you fire, the farther it goes. But the Earth is round, so the ground also curves away downward. Once the ball is fast enough that the ground drops away as quickly as the ball falls, it keeps falling without ever hitting the ground. That is a circular orbit (ignoring air).

There is exactly one speed that gives a circular orbit.

```
v_c = √(μ / r)

r : distance from the center of the Earth
μ : gravitational constant × mass of the Earth ≈ 398,600 km³/s²
```

At an altitude of 400 km (r = 6,778 km), this is about 7.67 km per second, and one lap takes about 92.6 minutes.

## 2. One push: the circle becomes an ellipse

At some point on the circular orbit, give the satellite a short, hard push in its direction of motion. Its position is unchanged, but its speed goes up. It is now too fast to stay on the circle, so it drifts outward and climbs. It slows as it climbs, is slowest at the highest point on the opposite side, then speeds up on the way down and returns to where it was pushed.

Suppose the speed just after the push is k times the circular speed. Here is what happens (starting from a 400 km circular orbit, with an Earth radius of 6,378 km).

- **k = 1.00:** Δv = 0, eccentricity e = 0. The altitude on the opposite side is 400 km (a circle).
- **k = 1.05:** Δv = 0.38 km/s, e = 0.10. The opposite side reaches about 1,950 km.
- **k = 1.10:** Δv = 0.77 km/s, e = 0.21. The opposite side reaches about 4,000 km.
- **k = 1.20:** Δv = 1.53 km/s, e = 0.44. The opposite side reaches about 11,050 km.
- **k = 1.30:** Δv = 2.30 km/s, e = 0.69. The opposite side reaches about 30,570 km.
- **k = 1.414 (√2):** Δv = 3.18 km/s, e = 1. The satellite never comes back (a parabola).

If you instead push backward to slow it down, the point of the push becomes the highest point and the opposite side gets lower. Cutting the speed by just 2% (about 0.15 km/s) puts the opposite side inside the Earth’s radius, so the satellite hits the ground. In reality, it would enter the atmosphere first.

The **eccentricity e** is a number that measures how far a shape departs from a circle. 0 is a circle, between 0 and 1 is an ellipse, 1 is a parabola, and greater than 1 is a hyperbola.

**Is “the direction of motion” the same as “perpendicular to gravity”?** On a circular orbit, always. On an ellipse, only at the nearest and farthest points. Everywhere else they differ. While climbing, the direction of motion tilts outward from the perpendicular, and while descending, it tilts inward. That angle γ is:

```
tan γ = e sin θ / (1 + e cos θ)
```

Here θ is the angle measured from the nearest point. The largest value of γ is arcsin e, about 26° for an ellipse with e = 0.44. To add the most energy, you should fire along the **direction of motion**, not perpendicular to gravity.

**What if you push outward?** The same 0.77 km/s gives completely different results depending on direction. Pushing forward (e ≈ 0.21) raises the opposite side to about 4,000 km. Pushing straight away from the Earth (e = 0.10) raises one side to about 1,150 km, but the other side drops to about 6,160 km from the center. That is less than the Earth’s radius, so the satellite hits the ground. You pushed it outward, and it ended up falling (section 4.8).

**Direction matters for escape too.** To break free from the circular orbit, a forward burn of about 0.414 v\_c (about 3.18 km/s at 400 km) is enough. Burning only outward takes the whole of v\_c (about 7.67 km/s), roughly 2.4 times as much.

*\[Insert image here: One push turns a circle into an ellipse\]*

How to read the diagram:

- The burn point is the nearest and fastest point.
- The farthest point is the slowest.
- The Earth sits at one focus, and the other focus is empty.
- The dotted line is the original circular orbit. The solid line is the ellipse after raising the speed to 1.2 times (e = 0.44).

The Earth is not at the center of the ellipse but at one of its foci. To try pushing the satellite yourself, open [the one-push orbit](https://claude.ai/artifact/QDvTtYe6GA6wRyK4r94rer).

## 3. How did people figure out the ellipse?

### When circles were taken for granted

Since antiquity, heavenly bodies were thought to move in circles. When this did not match observations, astronomers stacked small circles on top of the big ones or shifted the center. Even Copernicus, who in 1543 put the Sun at the center instead of the Earth, did not give up circles.

The ellipse itself was already known as a shape. Around 200 BC, Apollonius made a systematic study of the curves you get by slicing a cone with a plane (ellipse, parabola, hyperbola). No one then knew these would turn out to be paths in the sky.

### Tycho and Kepler: a gap of 8 arcminutes

Tycho Brahe left the most precise observations of his time, all made without a telescope. Johannes Kepler inherited the data and wrestled with Mars. A model built from an off-center circle seemed to fit well, then missed at other observation points by 8 arcminutes (about a quarter of the diameter of the full Moon). Tycho’s errors were only around 1–2 arcminutes, so Kepler doubted the circle, not the observations.

After testing egg-shaped curves and others, he arrived at the ellipse, and in 1609 he published two laws in *Astronomia Nova* (New Astronomy).

1. A planet moves on an ellipse with the Sun at one focus.
2. The line joining the Sun and the planet sweeps out equal areas in equal times.

Interestingly, he found the area law first and used it in the calculations that led him to the ellipse. In 1619, in *Harmonices Mundi* (The Harmony of the World), he announced a third law: the square of the orbital period is proportional to the cube of the semi-major axis.

**A modern rereading.** To calculate “where is it, and when,” Kepler cut the area into small pieces and added them up, an idea that corresponds to today’s integration. The result is “Kepler’s equation,” derived in section 4.10. Kepler imagined something like a magnetic force from the Sun dragging the planets around, but that mechanical explanation was wrong. The laws were right, and the reason was left to a later generation.

**Why was it so hard to find?** The eccentricity of Mars is about 0.093. The semi-minor axis is then √(1 − e²) ≈ 0.9956 times the semi-major axis, only 0.44% shorter. The shape is nearly a circle, yet the Sun sits off center by 9.3% of the semi-major axis (about 0.14 AU, a little over 20 million km). That is why an off-center circle fit quite well, and why the last 8 arcminutes were decisive. In chapter 59 of *Astronomia Nova*, Kepler showed geometrically that a sector area of the ellipse is proportional to the corresponding sector area of the circle. It is the same idea as the “squashed circle” in section 4.10.

### Hooke, Wren and Halley: a coffeehouse wager

In 1679, Robert Hooke wrote to Newton, proposing that planetary motion be viewed as the sum of a tendency to move in a straight line and a pull toward the center. In January 1684, Hooke, Christopher Wren and Edmond Halley discussed what orbit would result from a force inversely proportional to the square of the distance. Wren offered a prize for a proof. Hooke said he had one, but never produced it.

### Newton: “An ellipse”

That August, Halley visited Newton in Cambridge and asked him. Newton answered at once that it was an ellipse, and said he had already calculated it. In November he sent a short paper, *De Motu* (On the Motion of Bodies in Orbit), which grew into the *Principia* of 1687.

Newton’s tools were mainly geometry. In modern terms, two of his results go like this.

- **Proposition 1 (the area law).** Think of the force as tapping the body toward the center at short intervals. Comparing triangle areas shows that the rate of sweeping area does not change. Shrinking the interval to zero gives a continuous force (section 4.2).
- **Proposition 11 (ellipse and inverse square).** If a body moves on an ellipse under a force directed to a focus, that force must be inversely proportional to the square of the distance (section 4.4).

There is a catch. Proposition 11 says “if the orbit is an ellipse, the force is inverse square,” while Halley’s question ran the other way: “if the force is inverse square, what is the orbit?” The first edition of the *Principia* dealt with this converse only very briefly, and Johann Bernoulli criticized it as incomplete.

### After Newton

- **Jakob Hermann and Johann Bernoulli (1710).** Using Leibniz-style calculus, they derived the orbit directly from an inverse-square force. A conserved quantity tied to eccentricity first appears here.
- **Laplace (late 18th century).** He rederived that conserved quantity analytically. Today it is called the Laplace–Runge–Lenz vector.
- **Hamilton (1840s).** He showed that the tip of the velocity arrow traces a circle (section 4.6).
- **Feynman (1964).** He gave a lecture explaining the ellipse through geometry, with almost no calculus. It later became known as the “Lost Lecture.”

## So why an ellipse? An explanation without equations

The secret lies in the “velocity arrow.” Let’s see how much the velocity changes while the satellite goes 10 degrees around the Earth.

At twice the distance, gravity is four times weaker. But because of the area law, going through 10 degrees out there takes four times as long. A weaker force acting for longer, and the two cancel exactly. **Near or far, the velocity changes by the same amount for every 10 degrees traveled.**

The change always points toward the Earth, so its direction turns by 10 degrees each time. Join arrows of equal length, turning each by 10 degrees, and you get a 36-sided polygon. The finer you divide the angle, the closer it gets to a circle. In other words, **the tip of the velocity arrow traces a circle.**

If the center of this circle coincides with zero velocity, the speed is always the same: a circular orbit. If the center is slightly off, the satellite is fast on one side and slow on the other, and that orbit is an ellipse. If the offset equals the radius of the circle, you get a parabola, and if it is larger, a hyperbola. The last step, from the “circle of velocity” to the “ellipse of position,” is proved in section 4.6.

If gravity weakened in some way other than with the square of the distance, the two effects would not cancel. The velocity tip would not trace a circle, and orbits would not generally be ellipses like this. The ellipse is the fingerprint of the inverse-square law.

## 4. Math and proofs

Assumptions: the central body is much heavier than the satellite and stays fixed, and gravity is the only force. Think of quantities with a direction (vectors), such as r, v and h, as arrows. One dot (ṙ) means differentiating once with respect to time, and two dots (r̈) means twice.

The starting point is Newton’s law of motion and law of gravitation.

```
r̈ (vector) = −(μ / r²) r̂     r̂ : arrow of length 1 from the center toward the satellite
```

### 4.1 Circular orbit speed

Moving at speed v around a circle of radius r, the direction turns by an angle Δθ = vΔt / r in a short time Δt. The velocity arrow keeps length v and turns by the same angle, so its change is:

```
|Δv| ≈ v Δθ = v² Δt / r
acceleration = |Δv| / Δt = v² / r   (toward the center)
```

Gravity supplies this acceleration, so v²/r = μ/r², and therefore **v\_c = √(μ/r)**. ∎

### 4.2 The area law

**Newton-style geometric proof.** Consider equal time intervals Δt. With no force, the satellite travels equal distances in a straight line, A→B and then B→c. Seen from the center S, triangles SAB and SBc have equal bases (AB = Bc) and the same height, so their areas are equal. Now give it one tap toward S at B. The actual arrival point C is c shifted parallel to SB. Triangles SBC and SBc share the base SB, and C and c lie on a line parallel to SB, so their areas are equal. Hence SAB = SBC. Repeat this and let Δt go to 0. ∎

**Vector proof.** Let h = r × v.

```
dh/dt = v × v + r × r̈ = 0 + r × (−μ r / r³) = 0
```

So h does not change. The motion therefore stays in a single plane perpendicular to h, and in polar coordinates

```
h = r² θ̇ = constant,      dA/dt = ½ r² θ̇ = h/2
```

This holds for any force directed toward the center. (From here on we take h ≠ 0, excluding a straight fall.) ∎

### 4.3 Acceleration in polar coordinates

Define two rotating unit arrows.

```
r̂ = (cos θ, sin θ),   θ̂ = (−sin θ, cos θ)
d r̂/dt = θ̇ θ̂,         d θ̂/dt = −θ̇ r̂
```

Differentiate the position r r̂ twice.

```
velocity     = ṙ r̂ + r θ̇ θ̂
acceleration = (r̈ − r θ̇²) r̂ + (r θ̈ + 2 ṙ θ̇) θ̂
```

The radial equation is r̈ − r θ̇² = −μ/r². The sideways equation is (1/r) d(r²θ̇)/dt = 0, the same as in 4.2.

### 4.4 Newton’s two directions

**(a) If it is an ellipse, the force is inverse square (a modern version of Proposition 11).** An ellipse with a focus at the origin is r = p / (1 + e cos θ). Setting u = 1/r, the equations in 4.5 below give the size of the central acceleration as

```
f = h² u² (u″ + u),    u = (1 + e cos θ)/p
u″ + u = 1/p
f = (h²/p) · 1/r²
```

Since h and p are constants, the force is inversely proportional to the square of the distance. ∎

**Newton’s original method.** Call QR the distance the orbit has fallen away from the tangent, and QT the perpendicular dropped to the line to the focus. Since QR ≈ ½ f Δt² and h Δt ≈ SP·QT,

```
f = 2h² · QR / (SP² · QT²)   (Δt → 0)
```

**Proof of the limit of QT²/QR.** Put the focus S at the origin, with the x-axis along SP. A point Q on the ellipse at angle δ from P is (X, Y) = r\_Q(cos δ, sin δ), and QT = Y. R is where the line through Q parallel to SP meets the tangent at P.

Let u = 1/r = (1 + e cos θ)/p, with value u₀ at P and derivative with respect to angle u₀′. The tangent line is then u₀x + u₀′y = 1. Therefore

```
QR = x_R − X = r₀ (1 − u₀X − u₀′Y)          (r₀ = SP = 1/u₀)
```

Since Q is on the ellipse, 1/r\_Q = (1 + e cos(θ + δ))/p. Expanding with the angle addition formula and multiplying by r\_Q gives u₀X + u₀′Y = 1 − (r\_Q − X)/p. Hence

```
QR = r₀ (r_Q − X)/p = r₀ r_Q (1 − cos δ)/p
QT² = r_Q² sin² δ
QT²/QR = p (r_Q/r₀)(1 + cos δ)  →  2p = L      (δ → 0)
```

The limit is the latus rectum L, wherever P is. Putting this into the formula above gives f = h²/(p·SP²). This is a modern solution using coordinates. Newton’s own argument uses the geometric properties of the ellipse. ∎

### 4.5 Inverse square gives a conic section (the key proof)

Setting u = 1/r gives θ̇ = h u². Replace time derivatives with angle derivatives (′).

```
ṙ = d(1/u)/dt = −(u′/u²) θ̇ = −h u′
r̈ = −h u″ θ̇ = −h² u² u″
r θ̇² = h² u³
```

Substituting into the radial equation,

```
−h² u² u″ − h² u³ = −μ u²
u″ + u = μ / h²
```

Let w = u − μ/h², so that w″ + w = 0. We check that the only solutions are A cos θ + B sin θ. For any solution w, set A = w(0) and B = w′(0), and form z = w − A cos θ − B sin θ. Then z″ + z = 0 and z(0) = z′(0) = 0. Since (z′² + z²)′ = 2z′(z″ + z) = 0, z′² + z² is always 0, so z = 0. Rotating the reference angle to eliminate B gives

```
r = p / (1 + e cos θ),     p = h²/μ,   e ≥ 0
```

This is a conic section with a focus at the central body. ∎

**Is it really an ellipse (0 ≤ e < 1)?** With x = r cos θ and y = r sin θ, we have r = p − e x. Square and rearrange.

```
x² + y² = (p − e x)²
(1 − e²) x² + 2pe x + y² = p²
(x + ae)²/a² + y²/b² = 1
a = p/(1 − e²),   b² = a p = a²(1 − e²)
```

The center is at (−ae, 0), and the origin is a focus at distance ae from the center. ∎

### 4.6 A second proof: the circle traced by the velocity

Since d r̂/dt = θ̇ θ̂ = (h/r²) θ̂,

```
dv/dθ = (dv/dt) / θ̇ = [−(μ/r²) r̂] / (h/r²) = −(μ/h) r̂
```

Integrating r̂ = (cos θ, sin θ), with constants c₁ and c₂,

```
v = (μ/h) (−sin θ + c₁,  cos θ + c₂)
```

The tip of the velocity traces a circle of radius μ/h (Hamilton’s hodograph). Rotating the axes so that c₁ = 0 and c₂ = e, and looking at the θ̂ component,

```
h / r = v_θ = (μ/h)(1 + e cos θ)
r = (h²/μ) / (1 + e cos θ)
```

The same result comes out with no differential equation. e is how far the center of the velocity circle is from the origin, relative to its radius. ∎

### 4.7 Energy and escape velocity

The energy per unit mass, ε = v²/2 − μ/r, is conserved, because its derivative is v·r̈ + μ ṙ/r² = −μ ṙ/r² + μ ṙ/r² = 0. Insert the velocity from 4.6.

```
v² = (μ/h)² (1 + 2e cos θ + e²)
μ/r = (μ/h)² (1 + e cos θ)
ε = (μ²/2h²)(e² − 1)
```

So **ε < 0 is an ellipse (including a circle), ε = 0 is a parabola, and ε > 0 is a hyperbola.** At ε = 0, v\_esc = √(2μ/r) = √2 v\_c. For an ellipse, ε = −μ/(2a), which gives v² = μ(2/r − 1/a) (the vis-viva equation). ∎

### When does the ellipse break?

The eccentricity of an ellipse satisfies 0 ≤ e < 1, and it **has no maximum.** However close to 1 it gets, it is still an ellipse. What decides whether the body stays bound is not how elongated the orbit is but the sign of the energy. The moment ε reaches 0, the curve opens into a parabola. Around a real planet, though, the orbit cannot be maintained if its nearest point runs into the surface or the atmosphere.

**All parabolas are similar.** For e = 1, r = p / (1 + cos θ). Multiplying p by λ multiplies r by λ in every direction, so it is only an enlargement or a reduction (excluding straight-line fall or ascent). ∎

### 4.8 A single burn

**Burn along the direction of motion.** With radius r₀ and v = k v\_c, we have h = r₀ k v\_c and p = k² r₀. Since r₀ = p/(1 + e cos 0) at θ = 0,

```
e = |k² − 1|
k > 1 :  opposite-side distance r₀ k² / (2 − k²)   (farthest point, k < √2)
k < 1 :  opposite-side distance r₀ k² / (2 − k²)   (nearest point)
```

**Angled burn.** If after the burn the sideways speed is (1 + α)v\_c and the outward speed is β v\_c, then p = r₀(1 + α)² and

```
e cos θ₀ = (1 + α)² − 1
e sin θ₀ = β (1 + α)
```

Here θ₀ is the angle of the burn point measured from the nearest point. If α = 0 (a purely outward burn), then e = |β| and θ₀ = ±90°. ∎

Squaring and adding the two equations gives a one-line form. With forward speed k v\_c (k = 1 + α) and outward speed w v\_c (w = β),

```
e² = (k² − 1)² + k² w²
```

If w = 0, then e = |k² − 1|, and if k = 1, then e = |w|.

### 4.9 Kepler’s third law

Dividing the area of the ellipse, πab, by the area rate h/2 gives T = 2πab/h. Substituting h² = μp = μb²/a,

```
T² = 4π² a² b² / h² = 4π² a³ / μ
```

The period does not depend on eccentricity, only on the semi-major axis. ∎

### 4.10 Kepler’s equation: where is it now?

An ellipse is a circle of radius a squashed vertically by a factor of b/a. Using the auxiliary angle E measured from the center, x = a(cos E − e) and y = b sin E (with the origin at the focus). On the circle before squashing, the area swept from the focus is a sector minus a triangle: ½a²E − ½a·ae sin E. Multiplying by b/a gives ½ab(E − e sin E). By the area law this equals πab·t/T, so

```
M = E − e sin E,     M = 2πt/T  (t is the time since passing the nearest point)
```

There is no closed formula for E, so it is solved by iteration. ∎

### 4.11 The Oberth effect

Adding Δv along the direction of motion at speed v gives

```
Δε = (v + Δv)²/2 − v²/2 = v Δv + Δv²/2
```

If the direction is off by an angle φ, then Δε = v Δv cos φ + Δv²/2, which is largest at φ = 0. For example, with Δv = 1 km/s, you gain 10.5 MJ/kg at v = 10 km/s but 3.5 MJ/kg at v = 3 km/s. For the same fuel, burning where you are fastest (the nearest point) adds the most energy. If the goal is to change the shape or direction of the orbit rather than its energy, however, the best point may be different. ∎

**In numbers.** On the ellipse with k = 1.2, the speed is 1.2 v\_c at the nearest point and about 0.467 v\_c at the farthest. For the same Δv = 0.1 v\_c, the energy gains are 0.125 and about 0.052 in units of v\_c², so the near point is about 2.4 times better.

**The energy is not free.** If you burn while moving fast, you leave the spent propellant deep in the gravity well, carrying less energy. That leaves a larger share of the total energy with the spacecraft.

### 4.12 Application: two pushes to a bigger circle (the Hohmann transfer)

One push gives an ellipse. Push once more at the top on the opposite side and you get a circle again. Going from a circle of radius r₁ to one of radius r₂, the semi-major axis of the transfer ellipse is a = (r₁ + r₂)/2, and the vis-viva equation fixes the two burns.

```
Δv₁ = √(μ(2/r₁ − 1/a)) − √(μ/r₁)
Δv₂ = √(μ/r₂) − √(μ(2/r₂ − 1/a))
transfer time = π √(a³/μ)      (half the period of the ellipse)
```

Going from a 400 km circular orbit (r₁ = 6,778 km) out to the geostationary distance (r₂ = 42,164 km) takes Δv₁ ≈ 2.40 km/s and Δv₂ ≈ 1.46 km/s, about 3.85 km/s in total, and about 5.3 hours. These values assume instantaneous burns within a single plane.

## 5. Summary and limitations

A circle is the ellipse you get when speed and direction are exactly right. Miss by even a little and you get an ellipse, and that ellipse persists with no further force.

Real orbits are not perfect ellipses. The gravity of other bodies, the Earth’s flattening, the atmosphere and relativistic effects (the precession of Mercury’s perihelion) all change the ellipse little by little. For reference, Bertrand’s theorem (1873) states that the only central forces for which all bound orbits close are the inverse-square force and a force proportional to distance (not proved here).

## Further reading

- [Kepler’s Differential Equations](https://arxiv.org/pdf/1105.3964): how Kepler reached his laws
- [Kepler’s analysis of the orbit of Mars](https://arxiv.org/vc/physics/papers/0107/0107009v1.pdf): a commentary on the arguments in *Astronomia Nova*
- [Lambert’s problem in orbital dynamics](https://arxiv.org/pdf/2506.10556): includes a historical overview of Kepler’s laws
- [Kepler’s second law explained (IAC research material)](https://research.iac.es/proyecto/johanneskepler/secondlaw.htm)
- [Tycho, Kepler and the 8 arcminutes (Ohio State lecture)](https://www.astronomy.ohio-state.edu/pogge.1/Ast161/Au06/Unit3/watershed.html)
- [Kepler’s Area Law in the Principia](https://arxiv.org/pdf/math/0112048): Newton’s proof of the area law
- [Visiting Newton’s Atelier before the Principia, 1679–1684](https://arxiv.org/pdf/1805.06871)
- [The force law for elliptical orbits derived from Proposition 6](https://arxiv.org/pdf/1805.08872)
- [Robert Hooke and Newton’s graphical method](https://arxiv.org/pdf/2106.07082)
- [The Reception of Newton’s Principia](https://arxiv.org/pdf/1503.06861)
- [Halley’s question and Newton’s answer (MathPages)](https://www.mathpages.com/home/kmath658/kmath658.htm)
- [Comparing Feynman’s and Newton’s geometric proofs](https://ar5iv.arxiv.org/html/0707.4605)
- [An approach via Hamilton’s hodograph](https://arxiv.org/pdf/1605.01204)
- [The history of the Laplace–Runge–Lenz vector](https://arxiv.org/pdf/math-ph/0403028)
- [English translation of Bertrand’s 1873 paper](https://arxiv.org/pdf/0704.2396v1.pdf)

# 궤도는 왜 타원일까? 케플러, 뉴턴, 그리고 증명

*한 번의 분사에서 역제곱 법칙까지*

완벽한 원을 도는 위성에서 출발합니다. 그 위성을 한 번 밀어 보고, 사람들이 타원을 어떻게 발견했는지 따라간 뒤, 마지막에 증명합니다.

## 1. 원궤도: 계속 떨어지는데 닿지 않는다

높은 산꼭대기에서 대포를 수평으로 쏜다고 상상해 봅니다(뉴턴이 쓴 유명한 비유입니다). 약하게 쏘면 가까이 떨어지고, 세게 쏠수록 멀리 떨어집니다. 그런데 지구는 둥글기 때문에 땅도 아래로 휘어집니다. 포탄이 떨어지는 만큼 땅이 휘어 내려가는 속도에 이르면, 포탄은 계속 떨어지면서도 땅에 닿지 않습니다. 이것이 원궤도입니다(공기는 없다고 봅니다).

원궤도에 필요한 속도는 하나로 정해집니다.

```
v_c = √(μ / r)

r : 지구 중심에서의 거리
μ : 중력상수 × 지구 질량 = 약 398,600 km³/s²
```

지상 400 km(r = 6,778 km)에서는 초속 약 7.67 km이고, 한 바퀴에 약 92.6분이 걸립니다.

## 2. 한 번 밀면: 원이 타원이 된다

원궤도의 한 지점에서 진행 방향으로 짧고 세게 밉니다. 위치는 그대로인데 속도만 커집니다. 원을 돌기에는 너무 빠르므로 위성은 바깥으로 벗어나며 올라갑니다. 올라가면서 느려지고, 반대편 가장 높은 점에서 가장 느려진 뒤, 다시 내려오며 빨라져 민 자리로 돌아옵니다.

민 직후의 속도가 원궤도 속도의 k배라고 하면 결과는 아래와 같습니다(400 km 원궤도 기준, 지구 반지름 6,378 km).

- **k = 1.00:** 분사량 Δv = 0, 이심률 e = 0, 반대편 고도 400 km (원)
- **k = 1.05:** 분사량 Δv = 0.38 km/s, 이심률 e = 0.10, 반대편 고도 약 1,950 km
- **k = 1.10:** 분사량 Δv = 0.77 km/s, 이심률 e = 0.21, 반대편 고도 약 4,000 km
- **k = 1.20:** 분사량 Δv = 1.53 km/s, 이심률 e = 0.44, 반대편 고도 약 11,050 km
- **k = 1.30:** 분사량 Δv = 2.30 km/s, 이심률 e = 0.69, 반대편 고도 약 30,570 km
- **k = 1.414 (√2):** 분사량 Δv = 3.18 km/s, 이심률 e = 1, 돌아오지 않음 (포물선)

반대로 뒤로 밀어 감속하면 민 자리가 가장 높은 점이 되고, 반대편이 낮아집니다. 속도를 2%만 줄여도(약 0.15 km/s) 반대편은 지구 반지름보다 안쪽이 되어 위성은 땅에 부딪힙니다. 실제로는 그 전에 대기에 들어갑니다.

**이심률 e**는 원에서 얼마나 벗어났는지를 나타내는 수입니다. 0이면 원, 0과 1 사이면 타원, 1이면 포물선, 1보다 크면 쌍곡선입니다.

**‘진행 방향’과 ‘중력에 수직인 방향’은 같을까.** 원궤도에서는 늘 같습니다. 타원에서는 가장 가까운 점과 가장 먼 점에서만 같고, 그 밖에서는 어긋납니다. 올라가는 동안에는 진행 방향이 수직 방향보다 바깥으로, 내려오는 동안에는 안쪽으로 기웁니다. 그 각 γ는 다음과 같습니다.

```
tan γ = e sin θ / (1 + e cos θ)
```

θ는 가장 가까운 점에서 잰 각입니다. γ의 최댓값은 arcsin e이며, e = 0.44인 타원에서는 약 26°입니다. 에너지를 가장 많이 늘리려면 중력에 수직인 방향이 아니라 **진행 방향**으로 분사해야 합니다.

**바깥으로 밀면 어떻게 될까.** 같은 0.77 km/s라도 방향에 따라 결과가 전혀 다릅니다. 앞으로 밀면(e ≈ 0.21) 반대편이 약 4,000 km까지 올라갑니다. 지구 반대쪽, 곧 바깥 방향으로 밀면(e = 0.10) 한쪽은 약 1,150 km까지 올라가지만 다른 쪽은 중심에서 약 6,160 km까지 내려갑니다. 지구 반지름보다 작으므로 위성은 땅에 부딪힙니다. 바깥으로 밀었는데 결국 떨어지는 셈입니다(4.8절).

**탈출할 때도 방향이 중요합니다.** 원궤도에서 벗어나려면 앞으로는 약 0.414 v\_c(400 km에서 약 3.18 km/s)를 분사하면 됩니다. 바깥으로만 분사하면 v\_c 전체(약 7.67 km/s)가 필요해 약 2.4배가 듭니다.

*\[그림 삽입: 한 번 밀면 원이 타원이 된다 (원궤도와 분사 뒤의 타원)\]*

그림 읽는 법:

- 분사한 곳은 가장 가깝고 빠릅니다.
- 가장 먼 점은 가장 느립니다.
- 지구는 한쪽 초점에 있고, 다른 초점은 비어 있습니다.
- 점선은 원래 원궤도, 실선은 속도를 1.2배로 늘린 뒤의 타원(e = 0.44)입니다.

지구는 타원의 가운데가 아니라 한쪽 초점에 있습니다. 직접 밀어 보려면 [한 번 밀어 보는 궤도](https://claude.ai/artifact/QDvTtYe6GA6wRyK4r94rer)를 열어 보세요.

## 3. 사람들은 타원을 어떻게 알아냈나

### 원이 당연하던 시대

고대부터 천체는 원운동을 한다고 여겼습니다. 관측과 맞지 않으면 원 위에 작은 원을 얹거나 중심을 옮겼습니다. 1543년 지구 대신 태양을 중심에 놓은 코페르니쿠스도 원은 버리지 않았습니다.

타원이라는 도형 자체는 이미 알려져 있었습니다. 기원전 200년 무렵 아폴로니오스는 원뿔을 평면으로 자른 곡선들(타원, 포물선, 쌍곡선)을 체계적으로 연구했습니다. 그때는 이것이 하늘의 길이 될 줄 몰랐습니다.

### 튀코와 케플러: 8분의 차이

튀코 브라헤는 망원경 없이 당대 가장 정밀한 관측 기록을 남겼습니다. 그 자료를 받은 요하네스 케플러는 화성에 매달렸습니다. 중심을 옮긴 원으로 만든 모형은 잘 맞는 듯하다가 다른 관측점에서 각도 8분(보름달 지름의 약 4분의 1)만큼 어긋났습니다. 튀코의 오차는 1\~2분 수준이었기에, 케플러는 관측이 아니라 원을 의심했습니다.

그는 달걀꼴 곡선 등을 시험한 끝에 타원에 이르렀고, 1609년 『신천문학(Astronomia Nova)』에 두 법칙을 실었습니다.

1. 행성은 태양을 한 초점으로 하는 타원을 돈다.
2. 태양과 행성을 잇는 선은 같은 시간에 같은 넓이를 쓸고 지나간다.

흥미롭게도 넓이 법칙을 먼저 찾아 타원을 찾는 계산에 사용했습니다. 1619년에는 『세계의 조화』에서 세 번째 법칙(공전주기의 제곱은 긴반지름의 세제곱에 비례)을 발표했습니다.

**현대적으로 다시 읽기.** 케플러는 ‘언제 어디에 있는가’를 계산하려고 넓이를 잘게 나누어 더했습니다. 오늘날의 적분에 해당하는 생각입니다. 그 결과가 ‘케플러 방정식’이며 4.10절에서 유도합니다. 케플러는 태양이 행성을 끌고 도는 자기력 같은 것을 상상했지만, 그 역학적 설명은 옳지 않았습니다. 법칙은 맞았고 이유는 다음 세대의 몫이었습니다.

**왜 그렇게 찾기 어려웠을까.** 화성의 이심률은 약 0.093입니다. 이때 짧은 반지름은 긴 반지름보다 √(1 − e²) ≈ 0.9956배, 곧 0.44%만 짧습니다. 모양은 거의 원인데, 태양은 중심에서 긴 반지름의 9.3%(약 0.14 AU, 2천만 km 남짓)나 떨어져 있습니다. 그래서 중심을 옮긴 원이 꽤 잘 맞았고, 마지막 8분의 차이가 결정적이었습니다. 케플러는 『신천문학』 59장에서 타원의 부채꼴 넓이가 원의 부채꼴 넓이에 비례한다는 것을 기하로 보였는데, 4.10절의 ‘누른 원’과 같은 생각입니다.

### 훅, 렌, 핼리: 커피하우스의 내기

로버트 훅은 1679년 뉴턴에게 편지를 보내, 행성의 운동을 ‘직선으로 가려는 운동’과 ‘중심으로 끌리는 운동’의 합으로 보자고 제안했습니다. 1684년 1월에는 훅, 크리스토퍼 렌, 에드먼드 핼리가 거리의 제곱에 반비례하는 힘이 어떤 궤도를 만드는지 논의했습니다. 렌은 증명에 상을 걸었고, 훅은 증명이 있다고 했지만 내놓지 않았습니다.

### 뉴턴: ‘타원입니다’

그해 8월 핼리가 케임브리지로 뉴턴을 찾아가 물었습니다. 뉴턴은 바로 타원이라고 답했고, 이미 계산해 보았다고 했습니다. 11월에 짧은 논문 『물체의 궤도 운동에 관하여(De Motu)』를 보냈고, 이것이 1687년 『프린키피아』로 자랐습니다.

뉴턴의 도구는 주로 기하학이었습니다. 두 가지를 현대적으로 풀면 이렇습니다.

- **명제 1 (넓이 법칙).** 힘이 짧은 간격으로 중심을 향해 톡톡 친다고 생각합니다. 삼각형 넓이를 비교하면 넓이 속도가 변하지 않습니다. 간격을 0으로 줄이면 연속적인 힘이 됩니다(4.2절).
- **명제 11 (타원과 역제곱).** 초점을 향한 힘으로 타원을 돈다면 그 힘은 거리의 제곱에 반비례해야 합니다(4.4절).

주의할 점이 있습니다. 명제 11은 ‘타원이면 역제곱’이고, 핼리의 질문은 ‘역제곱이면 무슨 궤도인가’로 방향이 반대입니다. 『프린키피아』 초판은 이 역방향을 아주 짧게만 처리했고, 요한 베르누이는 불완전하다고 비판했습니다.

### 뉴턴 이후

- **야콥 헤르만과 요한 베르누이 (1710).** 라이프니츠식 미적분으로 역제곱 힘에서 궤도를 직접 구했습니다. 여기서 이심률과 연결된 보존량이 처음 나타납니다.
- **라플라스 (18세기 말).** 그 보존량을 해석적으로 다시 유도했습니다. 오늘날 ‘라플라스-룽게-렌츠 벡터’라고 부릅니다.
- **해밀턴 (1840년대).** 속도 화살표의 끝이 원을 그린다는 것을 보였습니다(4.6절).
- **파인만 (1964).** 미적분을 거의 쓰지 않고 기하학으로 타원을 설명하는 강의를 했습니다. 훗날 ‘잃어버린 강의’로 알려졌습니다.

## 그래서 왜 타원일까: 수식 없는 설명

비밀은 ‘속도 화살표’에 있습니다. 위성이 지구를 중심으로 10도를 도는 동안 속도가 얼마나 바뀌는지 따져 봅니다.

거리가 2배인 곳에서는 중력이 4분의 1로 약해집니다. 그런데 넓이 법칙 때문에 그곳에서 10도를 도는 데는 시간이 4배 걸립니다. 약한 힘이 오래 작용하므로 둘은 정확히 상쇄됩니다. **가까이 있든 멀리 있든, 10도를 돌 때마다 속도는 똑같은 크기만큼 바뀝니다.**

바뀌는 방향은 늘 지구 쪽이므로 10도씩 돌아갑니다. 길이가 같은 화살표를 10도씩 꺾어 가며 이어 붙이면 36각형이 되고, 각을 잘게 나눌수록 원이 됩니다. 곧 **속도 화살표의 끝은 원을 그립니다.**

이 원의 중심이 속도의 영점과 일치하면 속력이 늘 같은 원궤도입니다. 중심이 조금 어긋나면 한쪽에서는 빠르고 반대쪽에서는 느려지는데, 이때의 궤도가 타원입니다. 어긋난 정도가 원의 반지름과 같아지면 포물선, 더 크면 쌍곡선입니다. ‘속도의 원’에서 ‘위치의 타원’으로 넘어가는 마지막 단계는 4.6절에서 증명합니다.

만약 중력이 거리의 제곱이 아닌 다른 방식으로 약해진다면 두 효과가 상쇄되지 않습니다. 그러면 속도의 끝은 원을 그리지 않고, 궤도는 일반적으로 이런 타원이 되지 않습니다. 타원은 역제곱 법칙이 남긴 흔적입니다.

## 4. 수학과 증명

가정: 중심 천체가 위성보다 훨씬 무겁고 고정되어 있으며, 힘은 중력뿐입니다. r, v, h처럼 방향이 있는 양(벡터)은 화살표로 생각하시면 됩니다. 점 하나(ṙ)는 시간으로 한 번 미분, 점 둘(r̈)은 두 번 미분입니다.

출발점은 뉴턴의 운동법칙과 중력법칙입니다.

```
r̈(벡터) = −(μ / r²) r̂        r̂ : 중심에서 위성을 향하는 길이 1의 화살표
```

### 4.1 원궤도 속도

속력 v로 반지름 r인 원을 돌면, 짧은 시간 Δt 동안 방향이 각 Δθ = vΔt / r 만큼 돕니다. 속도 화살표도 길이 v인 채로 같은 각만큼 돌므로 그 변화량은 다음과 같습니다.

```
|Δv| ≈ v Δθ = v² Δt / r
가속도 = |Δv| / Δt = v² / r   (중심 방향)
```

이 가속도를 중력이 공급하므로 v²/r = μ/r², 따라서 **v\_c = √(μ/r)** 입니다. ∎

### 4.2 넓이 법칙

**뉴턴식 기하 증명.** 같은 시간 간격 Δt마다 생각합니다. 힘이 없으면 위성은 A→B, B→c로 같은 거리를 직선으로 갑니다. 중심 S에서 보면 삼각형 SAB와 SBc는 밑변(AB = Bc)과 높이가 같아 넓이가 같습니다. 그런데 B에서 S 방향으로 한 번 쳐 주면 실제 도착점 C는 c에서 SB와 평행하게 옮겨진 곳입니다. 삼각형 SBC와 SBc는 밑변 SB를 공유하고, C와 c가 SB에 평행한 선 위에 있으므로 넓이가 같습니다. 따라서 SAB = SBC입니다. 이를 반복하고 Δt를 0으로 보냅니다. ∎

**벡터 증명.** h = r × v 라고 둡니다.

```
dh/dt = v × v + r × r̈ = 0 + r × (−μ r / r³) = 0
```

h는 변하지 않습니다. 그러므로 운동은 h에 수직인 한 평면에서 일어나고, 극좌표로

```
h = r² θ̇ = 일정,      dA/dt = ½ r² θ̇ = h/2
```

입니다. 중심을 향하는 힘이면 어떤 힘이든 성립합니다. (이하 h ≠ 0, 곧 곧장 떨어지는 경우는 제외합니다.) ∎

### 4.3 극좌표의 가속도

회전하는 두 단위 화살표를 정합니다.

```
r̂ = (cos θ, sin θ),   θ̂ = (−sin θ, cos θ)
d r̂/dt = θ̇ θ̂,         d θ̂/dt = −θ̇ r̂
```

위치 r r̂를 두 번 미분합니다.

```
속도   = ṙ r̂ + r θ̇ θ̂
가속도 = (r̈ − r θ̇²) r̂ + (r θ̈ + 2 ṙ θ̇) θ̂
```

지름 방향 식은 r̈ − r θ̇² = −μ/r² 이고, 옆 방향 식은 (1/r) d(r²θ̇)/dt = 0 으로 4.2와 같습니다.

### 4.4 뉴턴의 두 방향

**(가) 타원이면 역제곱 (명제 11의 현대판).** 초점을 원점으로 한 타원은 r = p / (1 + e cos θ) 입니다. u = 1/r 로 두면 아래 4.5의 식에서 중심 가속도의 크기는

```
f = h² u² (u″ + u),    u = (1 + e cos θ)/p
u″ + u = 1/p
f = (h²/p) · 1/r²
```

h와 p가 상수이므로 힘은 거리의 제곱에 반비례합니다. ∎

**뉴턴의 원래 방식.** 접선에서 궤도까지 떨어진 거리를 QR, 초점까지의 선에 내린 수선을 QT라 합니다. QR ≈ ½ f Δt², h Δt ≈ SP·QT 이므로

```
f = 2h² · QR / (SP² · QT²)   (Δt → 0)
```

**QT²/QR의 극한 증명.** 초점 S를 원점, SP 방향을 x축으로 잡습니다. P에서 각 δ만큼 떨어진 타원 위의 점 Q는 (X, Y) = r\_Q(cos δ, sin δ) 이고, QT = Y 입니다. R은 Q를 지나 SP에 평행한 직선이 P의 접선과 만나는 점입니다.

u = 1/r = (1 + e cos θ)/p 라 하고, P에서의 값을 u₀, 각에 대한 도함수를 u₀′ 라 하면 접선의 식은 u₀x + u₀′y = 1 입니다. 따라서

```
QR = x_R − X = r₀ (1 − u₀X − u₀′Y)          (r₀ = SP = 1/u₀)
```

Q는 타원 위에 있으므로 1/r\_Q = (1 + e cos(θ + δ))/p 입니다. 덧셈정리로 풀고 r\_Q를 곱하면 u₀X + u₀′Y = 1 − (r\_Q − X)/p 가 됩니다. 그러므로

```
QR = r₀ (r_Q − X)/p = r₀ r_Q (1 − cos δ)/p
QT² = r_Q² sin² δ
QT²/QR = p (r_Q/r₀)(1 + cos δ)  →  2p = L      (δ → 0)
```

극한은 점 P의 위치와 무관하게 통경 L입니다. 이것을 위의 식에 넣으면 f = h²/(p·SP²) 입니다. 좌표를 써서 현대적으로 풀었으며, 뉴턴 자신의 논증은 타원의 기하 성질을 이용합니다. ∎

### 4.5 역제곱이면 원뿔곡선 (핵심 증명)

u = 1/r 로 두면 θ̇ = h u² 입니다. 시간 미분을 각도 미분(′)으로 바꿉니다.

```
ṙ = d(1/u)/dt = −(u′/u²) θ̇ = −h u′
r̈ = −h u″ θ̇ = −h² u² u″
r θ̇² = h² u³
```

지름 방향 식에 넣으면

```
−h² u² u″ − h² u³ = −μ u²
u″ + u = μ / h²
```

w = u − μ/h² 라 두면 w″ + w = 0 입니다. 해가 A cos θ + B sin θ 뿐임을 확인합니다. w가 임의의 해일 때 A = w(0), B = w′(0)로 두고 z = w − A cos θ − B sin θ 를 만들면 z″ + z = 0, z(0) = z′(0) = 0 입니다. (z′² + z²)′ = 2z′(z″ + z) = 0 이므로 z′² + z² 은 늘 0, 곧 z = 0 입니다. 각도의 기준을 돌려 B를 없애면

```
r = p / (1 + e cos θ),     p = h²/μ,   e ≥ 0
```

이것은 초점이 중심 천체에 있는 원뿔곡선입니다. ∎

**정말 타원인가 (0 ≤ e < 1).** x = r cos θ, y = r sin θ 라 하면 r = p − e x 입니다. 제곱해서 정리합니다.

```
x² + y² = (p − e x)²
(1 − e²) x² + 2pe x + y² = p²
(x + ae)²/a² + y²/b² = 1
a = p/(1 − e²),   b² = a p = a²(1 − e²)
```

중심은 (−ae, 0)이고 원점은 중심에서 ae 떨어진 초점입니다. ∎

### 4.6 두 번째 증명: 속도가 그리는 원

d r̂/dt = θ̇ θ̂ = (h/r²) θ̂ 이므로

```
dv/dθ = (dv/dt) / θ̇ = [−(μ/r²) r̂] / (h/r²) = −(μ/h) r̂
```

r̂ = (cos θ, sin θ) 를 적분하면, c₁·c₂를 상수로 하여

```
v = (μ/h) (−sin θ + c₁,  cos θ + c₂)
```

속도의 끝점은 반지름 μ/h 인 원을 그립니다(해밀턴의 속도도). 축을 돌려 c₁ = 0, c₂ = e 로 두고 θ̂ 방향 성분을 보면

```
h / r = v_θ = (μ/h)(1 + e cos θ)
r = (h²/μ) / (1 + e cos θ)
```

같은 결과가 미분방정식 없이 나옵니다. e는 속도 원의 중심이 원점에서 벗어난 정도(반지름 대비)입니다. ∎

### 4.7 에너지와 탈출속도

단위 질량당 에너지 ε = v²/2 − μ/r 은 보존됩니다. 미분하면 v·r̈ + μ ṙ/r² = −μ ṙ/r² + μ ṙ/r² = 0 이기 때문입니다. 4.6의 속도를 넣습니다.

```
v² = (μ/h)² (1 + 2e cos θ + e²)
μ/r = (μ/h)² (1 + e cos θ)
ε = (μ²/2h²)(e² − 1)
```

따라서 **ε < 0 이면 타원(원 포함), ε = 0 이면 포물선, ε > 0 이면 쌍곡선**입니다. ε = 0 에서 v\_esc = √(2μ/r) = √2 v\_c 입니다. 타원이면 ε = −μ/(2a) 이고, 여기서 v² = μ(2/r − 1/a) (비스-비바 식)가 나옵니다. ∎

### 타원은 언제 깨지는가

타원의 이심률은 0 ≤ e < 1 이고 **최댓값이 없습니다.** 1에 얼마든지 가까워져도 여전히 타원입니다. 얼마나 길쭉한가가 아니라 에너지의 부호가 묶임을 결정합니다. ε가 0에 도달하는 순간 곡선은 열려 포물선이 됩니다. 다만 실제 행성 주위에서는 가장 가까운 점이 지표나 대기에 걸리면 궤도가 유지되지 않습니다.

**모든 포물선은 닮은꼴입니다.** e = 1이면 r = p / (1 + cos θ) 입니다. p를 λ배 하면 모든 방향의 r이 λ배가 되므로 확대하거나 축소한 것일 뿐입니다(직선으로 떨어지거나 솟는 경우는 제외). ∎

### 4.8 한 번의 분사

**진행 방향 분사.** 반지름 r₀, v = k v\_c 이면 h = r₀ k v\_c, p = k² r₀ 입니다. θ = 0에서 r₀ = p/(1 + e cos 0)이므로

```
e = |k² − 1|
k > 1 :  반대편 거리 r₀ k² / (2 − k²)   (가장 먼 점, k < √2)
k < 1 :  반대편 거리 r₀ k² / (2 − k²)   (가장 가까운 점)
```

**비스듬한 분사.** 분사 후 옆 속도를 (1 + α)v\_c, 바깥 속도를 β v\_c 라 하면 p = r₀(1 + α)² 이고

```
e cos θ₀ = (1 + α)² − 1
e sin θ₀ = β (1 + α)
```

θ₀는 분사 지점이 가장 가까운 점에서 돌아간 각입니다. α = 0 (순수하게 바깥으로 분사)이면 e = |β|, θ₀ = ±90° 입니다. ∎

두 식을 제곱해 더하면 한 줄로 정리됩니다. 앞 방향 속도를 k v\_c (k = 1 + α), 바깥 속도를 w v\_c (w = β)라 하면 다음과 같습니다.

```
e² = (k² − 1)² + k² w²
```

w = 0이면 e = |k² − 1|, k = 1이면 e = |w| 입니다.

### 4.9 케플러 제3법칙

타원 넓이 πab를 넓이 속도 h/2로 나누면 T = 2πab/h 입니다. h² = μp = μb²/a 를 넣으면

```
T² = 4π² a² b² / h² = 4π² a³ / μ
```

주기는 이심률과 무관하고 긴반지름만으로 정해집니다. ∎

### 4.10 케플러 방정식: 지금 어디에 있는가

타원은 반지름 a인 원을 세로로 b/a배 누른 모양입니다. 중심에서 잰 보조각 E를 쓰면 x = a(cos E − e), y = b sin E (원점은 초점)입니다. 누르기 전 원에서 초점이 쓸어 간 넓이는 부채꼴에서 삼각형을 뺀 ½a²E − ½a·ae sin E 입니다. b/a를 곱하면 ½ab(E − e sin E). 넓이 법칙에 따라 이것은 πab·t/T와 같으므로

```
M = E − e sin E,     M = 2πt/T  (t는 가장 가까운 점을 지난 뒤의 시간)
```

E를 식 하나로 풀어낼 수 없어 반복 계산을 합니다. ∎

### 4.11 오베르트 효과

속력 v에서 진행 방향으로 Δv를 주면

```
Δε = (v + Δv)²/2 − v²/2 = v Δv + Δv²/2
```

방향이 각 φ만큼 어긋나면 Δε = v Δv cos φ + Δv²/2 이므로 φ = 0일 때 최대입니다. 예를 들어 Δv = 1 km/s라면 v = 10 km/s에서는 10.5 MJ/kg, v = 3 km/s에서는 3.5 MJ/kg을 얻습니다. 같은 연료라면 가장 빠른 곳(가장 가까운 점)에서 분사하는 것이 에너지를 가장 많이 늘립니다. 다만 목표가 에너지가 아니라 궤도 모양이나 방향 바꾸기라면 최적 지점은 달라질 수 있습니다. ∎

**수치로 보기.** k = 1.2인 타원에서 가장 가까운 점의 속력은 1.2 v\_c, 가장 먼 점의 속력은 약 0.467 v\_c입니다. 같은 Δv = 0.1 v\_c를 주면 에너지 증가량은 v\_c² 단위로 각각 0.125와 약 0.052이므로, 가까운 점이 약 2.4배 유리합니다.

**에너지가 공짜로 생기는 것은 아닙니다.** 빠를 때 분사하면 태워 버린 추진제를 중력 우물 깊은 곳에, 더 적은 에너지를 지닌 채 남기고 갑니다. 그만큼 총에너지의 더 큰 몫이 우주선에 남습니다.

### 4.12 응용: 두 번 밀어 더 큰 원으로 (호만 전이)

한 번 밀면 타원이 됩니다. 반대편 꼭대기에서 한 번 더 밀면 다시 원이 됩니다. 반지름 r₁의 원에서 r₂의 원으로 갈 때, 중간 타원의 긴 반지름은 a = (r₁ + r₂)/2 이고 비스-비바 식으로 두 분사량이 정해집니다.

```
Δv₁ = √(μ(2/r₁ − 1/a)) − √(μ/r₁)
Δv₂ = √(μ/r₂) − √(μ(2/r₂ − 1/a))
이동 시간 = π √(a³/μ)      (타원 주기의 절반)
```

400 km 원궤도(r₁ = 6,778 km)에서 정지궤도 거리(r₂ = 42,164 km)로 가면 Δv₁ ≈ 2.40 km/s, Δv₂ ≈ 1.46 km/s, 합계 약 3.85 km/s이며 약 5.3시간 걸립니다. 같은 평면 안에서 순간 분사한다고 가정한 값입니다.

## 5. 정리와 한계

원은 특별한 속도와 방향이 딱 맞을 때의 타원입니다. 조금만 어긋나도 타원이 되고, 그 타원은 추가 힘 없이 유지됩니다.

실제 궤도는 완벽한 타원이 아닙니다. 다른 천체의 중력, 지구의 납작함, 대기, 상대성이론 효과(수성의 근일점 이동)가 타원을 조금씩 바꿉니다. 참고로, 묶인 궤도가 모두 닫히는 중심력은 역제곱 힘과 거리에 비례하는 힘뿐이라는 것이 베르트랑 정리(1873)입니다(여기서는 증명하지 않습니다).

## 더 읽을거리

- [Kepler’s Differential Equations](https://arxiv.org/pdf/1105.3964): 케플러가 법칙에 이른 방식
- [케플러의 화성 궤도 분석](https://arxiv.org/vc/physics/papers/0107/0107009v1.pdf): 『신천문학』의 논증 해설
- [Lambert’s problem in orbital dynamics](https://arxiv.org/pdf/2506.10556): 케플러 법칙의 역사 개관 포함
- [케플러 제2법칙 해설 (IAC 연구 자료)](https://research.iac.es/proyecto/johanneskepler/secondlaw.htm)
- [튀코와 케플러, 8분의 차이 (Ohio State 강의)](https://www.astronomy.ohio-state.edu/pogge.1/Ast161/Au06/Unit3/watershed.html)
- [Kepler’s Area Law in the Principia](https://arxiv.org/pdf/math/0112048): 뉴턴의 넓이 법칙 증명
- [Visiting Newton’s Atelier before the Principia, 1679–1684](https://arxiv.org/pdf/1805.06871)
- [Proposition 6에서 유도하는 타원 궤도의 힘 법칙](https://arxiv.org/pdf/1805.08872)
- [Robert Hooke and Newton’s graphical method](https://arxiv.org/pdf/2106.07082)
- [The Reception of Newton’s Principia](https://arxiv.org/pdf/1503.06861)
- [핼리의 질문과 뉴턴의 답 (MathPages)](https://www.mathpages.com/home/kmath658/kmath658.htm)
- [파인만·뉴턴의 기하 증명 비교](https://ar5iv.arxiv.org/html/0707.4605)
- [해밀턴 속도도 접근](https://arxiv.org/pdf/1605.01204)
- [라플라스-룽게-렌츠 벡터의 역사](https://arxiv.org/pdf/math-ph/0403028)
- [베르트랑의 1873년 논문 영어 번역](https://arxiv.org/pdf/0704.2396v1.pdf)
