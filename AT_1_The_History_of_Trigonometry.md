# The History of Trigonometry: The People Who Made and Filled the Tables, and How It Became a Function

# TL;DR

## The history of trigonometry
It began with a **table of straight-line lengths in a circle**. Half of those lengths became the **sine**. Methods for filling in the blanks piled up, and in the end the whole thing became a single **function**.

## What was there at the beginning?

At first there were **ratios of lengths**. The ancient Egyptians described the slope of a pyramid as "how far it steps back sideways for each unit it rises." They did not use angles.

The habit of dividing a circle into 360 parts is thought to have passed from Babylonian astronomy to the Greeks. (Details: Chapter 1)

## Which came first: sine, cosine, or tangent?

Before all three came the **chord**: the straight line joining two points on a circle. Think of the string of a drawn bow.

Astronomers needed to know "if the angle seen from the center of the circle is so many degrees, how long is the chord?", so they made tables. Hipparchus's table from the 2nd century BCE has not survived. The one that survives with both its values and its method is Ptolemy's table from the 2nd century CE. (Details: Chapters 2 and 3)

## How did the chord become the sine?

Cut a chord in half at its middle and a **right triangle** appears. For astronomical calculation this half was more convenient.

So in India, the half was what got written in the table. This is the **ancestor of the sine**. The *Aryabhatiya*, written in 499, contains the ingredients of a sine table that divides a right angle into 24 steps.

**Cosine** was used as "the sine of the remaining angle." For example, the cosine of 30° is the sine of 60°. (Details: Chapters 4 and 11)

## Where did the tangent come from?

The tangent came not from the circle but from **a rod and its shadow**. Stand a rod in the ground and the length of its shadow changes with the height of the sun. When the sun is 45° high, the shadow and the rod have the same length.

In the Islamic world, Habash in the 9th century is said to have made a shadow table. After that, the strand that came from the circle and the strand that came from shadows meet in a single system. (Details: Chapters 6 and 7)

## Why did they calculate instead of measuring with a ruler?

"Why not draw a huge circle and measure the chord?" It is a natural thought. But the values in the tables were made mostly by **calculation**.

Ptolemy's table is written very finely. For a circle of radius 1 m, one step in its last place corresponds to **about 1/200 of a millimeter**. Eye and ruler cannot tell that apart.

Indian tables are coarser. For radius 1 m, one step is about 0.3 mm, so precision alone cannot completely rule out measurement.

Drawings were used mainly to show "why this relation holds," while the numbers were calculated. Measurement was used mainly for observing stars and building instruments. Whether anyone measured to check a table, however, is not recorded, so we cannot know. (Details: Chapter 11)

## Where did the first values come from?

From **properties of shapes**. These are facts that must hold without any measuring.

- **60°:** Draw a regular hexagon inside a circle and each side equals the radius. So the chord of 60° is the radius.
- **90°:** A square inside a circle. It makes a right triangle, so by the Pythagorean theorem the chord is about 1.414 times the radius.
- **36° and 72°:** The regular decagon and the regular pentagon. Here the golden ratio appears.

## Why does the golden ratio appear?

The **golden ratio** is the proportion in which a line is split into a longer and a shorter part so that "whole : longer" equals "longer : shorter." It is about 1.618 : 1.

This ratio is hidden inside the regular pentagon and decagon. So the chord of 36° is **about 0.618 times the radius**. And 0.618 is the reciprocal of 1.618 (1 ÷ 1.618).

Thanks to this, the chord of 36° too can be found with square roots, without a ruler. The chord of 72° comes from applying one more Pythagorean-type relation. (Details: Chapter 3)

## How were the remaining blanks filled in?

From known values, by **halving, subtracting, and adding.**

- **Halving:** 60° → 30° → 15° → 7.5°
- **Subtracting:** 72° − 60° = 12°, then halve again: 6° → 3° → 1.5° → 0.75°
- **Adding:** Join small values one after another to fill in up to the large angles.

Angles are easy to add and subtract, but chord lengths cannot simply be added. So they used dedicated formulas. The most famous of them is **Ptolemy's theorem**. (Details: Chapters 2 and 3)

## Why was 1° hard?

To get 1° from 3° you must divide the angle **into three**. Halving cannot do it.

Ptolemy worked out which numbers the value of 1° is larger than and smaller than, and **squeezed it from above and below.** In the 15th century al-Kashi **repeated** a calculation that puts the answer back into an equation. Each repetition makes the value more accurate. (Details: Chapters 3 and 7)

## What about values between the table's steps?

The table has only scattered angles. The easiest method is to estimate between two values **as if along a straight line**.

In 7th-century India they went further: interpolation that accounts for the curve, and a simple formula for approximating the sine without a table. (Details: Chapter 5)

## When did it become a "function"?

From the 14th century on, the **Kerala school** of India expressed the sine as **an endless run of additions and subtractions**. The more terms you compute, the closer you get to the true value.

In the 17th century Newton too obtained such expressions, and in 1748 **Euler** took the radius to be 1 and treated the sine as a function of a number. Now the sine is no longer the "length" in some particular circle but a **function**: put in a number, get out a number. (Details: Chapters 8 and 10)

## Which came first: degrees or radians?

**Degrees (360°) came much earlier.**

The **radian** measures an angle by comparing the length of the arc with the radius. If the arc equals the radius, the angle is 1 radian, about 57.3°. The idea was already in use in the 18th century, but the name "radian" appears in the 1860s and 70s. (Details: Chapter 10)

## How certain is this history?

The broad flow is fairly clear, but not everything is certain. For example, what Hipparchus's table looked like is conjecture. How exactly Aryabhata obtained his values is also not settled. If you repeat the rule written in the book as it stands, the results drift away from the table as you go on.

So we have to read **what the records preserve, today's conjectures, and modern mathematical proofs** separately. (Details: Chapters 2, 4, and 12)

## Six-line summary

1. At first there were ratios of lengths.
2. For astronomy, tables of chords came into being.
3. In India they used half the chord, that is, the sine.
4. From shadows the strand of the tangent grew.
5. They got starting values from the properties of shapes and filled the blanks by calculation.
6. Through endless sums and Euler, it became a function.

---

## 1. Before the Tables: Ratios Existed, but Not a Function of Angle

The seeds of the trigonometric ratios lay in practical work that used **ratios of lengths**, such as pyramids and sundials. But a "table that gives a value when you put in an angle" did not yet exist.

### The Egyptian seked

The Rhind Papyrus (the scribe Ahmes, c. 1650 BCE) treats the slope of a pyramid face as the seked: how many palms it steps back horizontally for each 1 cubit (= 7 palms) of height. Pages 37–38 of [Chace's translation and commentary on the Rhind Papyrus](https://ia903207.us.archive.org/2/items/the-rhind-papyrus/The%20Rhind%20Papyrus_text.pdf) present Borchardt's reading of the seked as the cotangent of the base angle. They also discuss another reading, in which some problems involve the cosine.

### Rhind Problem 56

Find the seked of a pyramid with base 360 cubits and height 250 cubits (pages 96–97 of [Chace's translation](https://ia903207.us.archive.org/2/items/the-rhind-papyrus/The%20Rhind%20Papyrus_text.pdf)).

1. Half the base: 360 ÷ 2 = 180
2. Divide by the height: 180 ÷ 250 = 1/2 + 1/5 + 1/50 (Egyptian unit fractions; the sum is 0.72)
3. Convert to palms: 0.72 × 7 = 5 + 1/25 palms

In today's notation:

$$
\text{seked} = 7\cot\theta,\qquad \cot\theta=\frac{180}{250}=0.72,\qquad \theta\approx 54.25^\circ
$$

↳ seked = 7 cot θ,   cot θ = 180/250 = 0.72,   θ ≈ 54.25°

The angle θ **does not appear** in the Egyptians' calculation. They handled the slope only as a ratio of lengths. The 54.25° is a translation we have added.

### Babylon: 360 and base 60

The practice of dividing a circle (the ecliptic) into 360 parts and subdividing in base 60 is thought to have entered Greece from Babylonian astronomy. Hipparchus is presumed to have played a large part in making the 360-division systematic in Greece.

In 2017 a claim appeared that the clay tablet Plimpton 322 (c. 1800 BCE) is the "world's first trigonometric table." Competing interpretations include a list of Pythagorean triples and a table of exercises for equations. [One critique](https://www.scientificamerican.com/blog/roots-of-unity/dont-fall-for-babylonian-trigonometry-hype/) points out that the tablet contains errors, so it cannot be called a "perfect table," and that its purpose is unknown. This article does not take it as the starting point of trigonometric ratios.

## 2. Hipparchus: A Chord Table Without a Text (2nd Century BCE)

> The previous chapter had ratios of length but no table that takes an angle. The place where such a table first became necessary was astronomy.

The chord (crd θ) is the length of the straight line that a central angle θ cuts off in a circle. Triangle calculations in astronomy needed a table matching "angle ↔ chord."

$$
\operatorname{crd}\theta = 2R\sin\frac{\theta}{2}
$$

↳ crd θ = 2R sin(θ/2)

Hipparchus's table **has not survived**. Later commentaries merely mention his writings on chords. The details of a 7.5° interval and a radius of 3438 were inferred backwards from Indian sine tables by G. J. Toomer in 1973 ([research overview](https://arxiv.org/pdf/2310.09215)). There is a [counterargument](https://philpapers.org/rec/KLIHBC) that a radius of 3600 gives similar results. So the contents of the table are still not settled.

### A recent discovery: what came back to life is a star list

In 2022, [a record judged to be Hipparchus's star coordinates](https://journals.sagepub.com/doi/10.1177/00218286221128289) was reported from a reused parchment (Codex Climaci Rescriptus) from St. Catherine's Monastery on Sinai. In 2026, work continued to read more of the erased text through [X-ray imaging at SLAC](https://www.smithsonianmag.com/smart-news/medieval-monks-wrote-over-a-copy-of-an-ancient-star-catalog-now-a-particle-accelerator-is-revealing-the-long-lost-original-text-180988123/). There were objections to attributing it to Hipparchus, and the researchers [responded](https://journals.sagepub.com/doi/10.1177/00218286251335640). But this is a **star list**, not a chord table. The shape of the chord table must still be argued from indirect evidence.

The radius-3438 hypothesis has both support and objections. [D. Duke](https://people.sc.fsu.edu/~dduke/alm411-3.pdf) reanalyzes the numbers in lunar-eclipse calculations and supports 3438. On the other hand, [a paper on the history of Indian mathematics](https://www.hssa-journal.org/index.php/hssa/article/download/43/93) reports that Toomer himself later (1984) expressed doubts about this claim. No conclusion has been reached.

### Filling 24 steps with just two formulas

Below is a method he **might have used**. Two formulas follow from the fact that an inscribed angle on a diameter is a right angle.

$$
\operatorname{crd}^2(180^\circ-\theta)=(2R)^2-\operatorname{crd}^2\theta
$$

↳ crd²(180° − θ) = (2R)² − crd² θ

$$
\operatorname{crd}^2\frac{\theta}{2}=R\,\bigl(2R-\operatorname{crd}(180^\circ-\theta)\bigr)
$$

↳ crd²(θ/2) = R (2R − crd(180° − θ))

1. Set the circumference to 360 × 60 = 21,600 minutes, and the radius comes out to about 3438.
2. Starting values: crd 60° = 3438 (equilateral triangle), crd 90° = 3438 × √2 ≈ 4862 (right triangle).
3. Halve 60° repeatedly: 60 → 30 → 15 → 7.5.
4. Each time, find the supplement (180° − θ) and halve again. Descend the same way from 90°.

Calculating with each step rounded to an integer gives the following.

**Chord (R = 3438)**
- 7.5°: 450
- 15°: 897
- 22.5°: 1341
- 30°: 1779
- 45°: 2631
- 60°: 3438
- 90°: 4862
- 120°: 5955
- 180°: 6876

Of the 24 values, 22 agree with the rounded modern values. Only 30° and 97.5° are 1 too small. The key point is that the 7.5° table is completed with **half-angles and supplements** alone, without any addition theorem.

### Intermediate worksheet: the order in which the 24 steps get filled

The starting values are crd 60° = 3438, crd 90° = 4862, and crd 180° = 6876. The result of each line is rounded to an integer and used in the next line.

- Step 1 — Arc: 120°; Calculation: supplement: √(6876² − 3438²); Chord: 5955
- Step 2 — Arc: 30°; Calculation: half-angle: √(3438 × (6876 − 5955)); Chord: 1779
- Step 3 — Arc: 45°; Calculation: half-angle: √(3438 × (6876 − 4862)); Chord: 2631
- Step 4 — Arc: 150°; Calculation: supplement: √(6876² − 1779²); Chord: 6642
- Step 5 — Arc: 15°; Calculation: half-angle: √(3438 × (6876 − 6642)); Chord: 897
- Step 6 — Arc: 75°; Calculation: half-angle: √(3438 × (6876 − 1779)); Chord: 4186
- Step 7 — Arc: 135°; Calculation: supplement: √(6876² − 2631²); Chord: 6353
- Step 8 — Arc: 22.5°; Calculation: half-angle: √(3438 × (6876 − 6353)); Chord: 1341
- Step 9 — Arc: 67.5°; Calculation: half-angle: √(3438 × (6876 − 2631)); Chord: 3820
- Step 10 — Arc: 165°; Calculation: supplement: √(6876² − 897²); Chord: 6817
- Step 11 — Arc: 7.5°; Calculation: half-angle: √(3438 × (6876 − 6817)); Chord: 450
- Step 12 — Arc: 82.5°; Calculation: half-angle: √(3438 × (6876 − 897)); Chord: 4534
- Step 13 — Arc: 105°; Calculation: supplement: √(6876² − 4186²); Chord: 5455
- Step 14 — Arc: 37.5°; Calculation: half-angle: √(3438 × (6876 − 5455)); Chord: 2210
- Step 15 — Arc: 52.5°; Calculation: half-angle: √(3438 × (6876 − 4186)); Chord: 3041
- Step 16 — Arc: 172.5°; Calculation: supplement: √(6876² − 450²); Chord: 6861
- Step 17 — Arc: 157.5°; Calculation: supplement: √(6876² − 1341²); Chord: 6744
- Step 18 — Arc: 142.5°; Calculation: supplement: √(6876² − 2210²); Chord: 6511
- Step 19 — Arc: 127.5°; Calculation: supplement: √(6876² − 3041²); Chord: 6167
- Step 20 — Arc: 112.5°; Calculation: supplement: √(6876² − 3820²); Chord: 5717
- Step 21 — Arc: 97.5°; Calculation: supplement: √(6876² − 4534²); Chord: 5169

The true value for 30° is 1779.6, so 1779 is off by nearly half a unit. At 150°, the supplement calculation absorbs this difference of 1, so it comes out right. 97.5° is built from the rounded value at 82.5° and is 1 too small.

Seen with today's eyes, the two formulas are sin²α + cos²α = 1 and the half-angle formula.

$$
\sin^2\frac{\theta}{2}=\frac{1-\cos\theta}{2}
$$

↳ sin²(θ/2) = (1 − cos θ)/2

7.5 = 90/12. The limit on how far one can halve, starting from 30° and 45°, fixes the interval.

### Why the two formulas hold

Set c = crd θ = 2R sin(θ/2).

**Supplement.** crd(180° − θ) = 2R sin(90° − θ/2) = 2R cos(θ/2). Since sin² + cos² = 1,

$$\operatorname{crd}^2\theta+\operatorname{crd}^2(180^\circ-\theta)=4R^2\left(\sin^2\tfrac\theta2+\cos^2\tfrac\theta2\right)=(2R)^2. \qquad\blacksquare$$

↳ crd²θ + crd²(180° − θ) = 4R² (sin²(θ/2) + cos²(θ/2)) = (2R)².  ■

**Half-angle.** Since cos(θ/2) = 1 − 2 sin²(θ/4),

$$\operatorname{crd}^2\tfrac\theta2=4R^2\sin^2\tfrac\theta4=2R^2\left(1-\cos\tfrac\theta2\right)=R\,\bigl(2R-\operatorname{crd}(180^\circ-\theta)\bigr). \qquad\blacksquare$$

↳ crd²(θ/2) = 4R² sin²(θ/4) = 2R² (1 − cos(θ/2)) = R (2R − crd(180° − θ)).  ■

## 3. Ptolemy: The First Table That Left Its Method (2nd Century)

> Hipparchus's table can be met only through conjecture. About 300 years later, a table appears whose values and method both survive.

Book 1 of the *Almagest* left a chord table from 0.5° to 180° in steps of 0.5°, together with **the method of making it**. It is the oldest chord table that survives ([overview of the calculation procedure](https://arxiv.org/pdf/1510.03180)). The radius is 60, and values are written in base 60. `37;4,55` means 37 + 4/60 + 55/3600.

### Step 1: Starting values from regular polygons (Euclid's *Elements*)

The side of the regular decagon (the chord of 36°) is as follows.

$$
\operatorname{crd}36^\circ=\sqrt{60^2+30^2}-30=67;4,55-30=37;4,55
$$

↳ crd 36° = √(60² + 30²) − 30 = 67;4,55 − 30 = 37;4,55

The side of the regular pentagon comes from Book 13 of the *Elements*: "pentagon² = hexagon² + decagon²."

$$
\operatorname{crd}72^\circ=\sqrt{60^2+(37;4,55)^2}=70;32,3
$$

↳ crd 72° = √(60² + (37;4,55)²) = 70;32,3

To this, add crd 60° = 60, crd 90° = 60√2 = 84;51,10, and crd 120° = 60√3 = 103;55,23.

### Step 2: Differences and sums by Ptolemy's theorem

In a quadrilateral inscribed in a circle, "the product of the diagonals = the sum of the products of the opposite sides." Taking one side to be the diameter (120) gives the chord of a difference.

$$
120\,\operatorname{crd}(\alpha-\beta)=\operatorname{crd}\alpha\,\operatorname{crd}(180^\circ-\beta)-\operatorname{crd}\beta\,\operatorname{crd}(180^\circ-\alpha)
$$

↳ 120 · crd(α − β) = crd α · crd(180° − β) − crd β · crd(180° − α)

Putting in α = 72° and β = 60° gives crd 12° = 12;32,36. The chord of a sum is found by the same theorem.

### Why the starting values and Ptolemy's theorem are correct

**Regular decagon and regular pentagon.** Let s = sin 18°. Then sin 36° = cos 54°. Using the double-angle and triple-angle formulas and dividing by cos 18° gives 4s² + 2s − 1 = 0, so s = (√5 − 1)/4. Hence crd 36° = 2R s = R(√5 − 1)/2, and putting in R = 60 gives √(60² + 30²) − 30.

x = crd 36°/R = 2s satisfies x² + x − 1 = 0. And (crd 72°/R)² = 4 sin² 36° = 2 − 2 cos 72° = 2 − x = 1 + x². That is, crd² 72° = R² + crd² 36°. ■

**Ptolemy's theorem.** Let x, y, z, w be, in order, the halves of the four arcs of a quadrilateral inscribed in a circle. Then x + y + z + w = π, and each chord is the diameter times its sine. So the identity to show is

$$\sin(x+y)\,\sin(y+z)=\sin x\,\sin z+\sin y\,\sin w,\qquad \sin w=\sin(x+y+z).$$

↳ sin(x+y) · sin(y+z) = sin x · sin z + sin y · sin w,   sin w = sin(x+y+z).

Converting products to sums, the left side is ½[cos(x − z) − cos(x + 2y + z)]. The right side is ½[cos(x − z) − cos(x + z)] + ½[cos(x + z) − cos(x + 2y + z)], so it equals the left side. ■

**Sum and difference.** Take a quadrilateral with one side as the diameter and apply this theorem, and the difference formula in the main text follows. The sum formula is below, and it is the addition theorem for the cosine.

$$120\,\operatorname{crd}(180^\circ-\alpha-\beta)=\operatorname{crd}(180^\circ-\alpha)\,\operatorname{crd}(180^\circ-\beta)-\operatorname{crd}\alpha\,\operatorname{crd}\beta$$

↳ 120 · crd(180° − α − β) = crd(180° − α) · crd(180° − β) − crd α · crd β

### Step 3: Halving

$$
\operatorname{crd}^2\frac{\alpha}{2}=60\,\bigl(120-\operatorname{crd}(180^\circ-\alpha)\bigr)
$$

↳ crd²(α/2) = 60 (120 − crd(180° − α))

**Chord**
- 12°: 12;32,36
- 6°: 6;16,49
- 3°: 3;8,28
- 1.5°: 1;34,15
- 0.75°: 0;47,8

The last entry is the *Almagest*'s value. The true value is 0;47,7,24. In this step one must subtract from 120 a number like 119;59,…, so several extra digits have to be carried to keep the precision.

### Step 4: The wall at 1°

To get 1° one must trisect 3°, so the tools above cannot produce it. He proved that if β < α then crd α / crd β < α / β, and squeezed the value from both sides.

$$
\operatorname{crd}1^\circ<\tfrac43\operatorname{crd}0.75^\circ=\tfrac43(0;47,8)=1;2,50,40
$$

↳ crd 1° < (4/3) crd 0.75° = (4/3)(0;47,8) = 1;2,50,40

$$
\operatorname{crd}1^\circ>\tfrac23\operatorname{crd}1.5^\circ=\tfrac23(1;34,15)=1;2,50
$$

↳ crd 1° > (2/3) crd 1.5° = (2/3)(1;34,15) = 1;2,50

The conclusion is crd 1° ≈ 1;2,50. Cut at the second sexagesimal place, the upper and lower bounds both become 1;2,50. In the 11th century Ibn al-Haytham [criticized](https://www.raco.cat/index.php/Suhayl/article/download/267218/354776) this argument of being "smaller than the same number and also larger." The true value is 1;2,49,51. The inequality itself is correct; the problem is that **rounded values were used as the bounds**.

### The inequality: if β < α then crd α / crd β < α / β

It suffices to show that f(x) = sin x / x is decreasing on (0, π). We have f′(x) = (x cos x − sin x)/x². Let h(x) = x cos x − sin x. Then h(0) = 0 and h′(x) = −x sin x < 0, so h(x) < 0. Hence f′(x) < 0.

Since β/2 < α/2, f(α/2) < f(β/2), and rearranging gives the desired inequality. ■

Putting in (α, β) = (1°, 0.75°) and (1.5°, 1°) gives

$$\tfrac23\operatorname{crd}1.5^\circ<\operatorname{crd}1^\circ<\tfrac43\operatorname{crd}0.75^\circ.$$

↳ (2/3) crd 1.5° < crd 1° < (4/3) crd 0.75°.

This inequality holds for the **true chords**. If you put rounded values into the bounds, the bounds shake by that rounding error.

### Step 5: Table and interpolation

From the chord of 1°, obtain the chord of 0.5°, and fill the 360 steps with the sum formula. The side column "one-sixtieth" is the increase per 1′.

$$
\text{sixtieths}(\theta)=\frac{\operatorname{crd}(\theta+0.5^\circ)-\operatorname{crd}\theta}{30}
$$

↳ sixtieths(θ) = (crd(θ + 0.5°) − crd θ) / 30

Example: crd 30° = 31;3,30 and the increase per 1′ is about 0;1,0,39, so crd 30°10′ ≈ 31;3,30 + 10 × 0;1,0,39 ≈ 31;13,37.

### Old tools and their modern names

- **Chord of the supplement**: sin² + cos² = 1
- **Ptolemy's theorem (sum and difference)**: the addition and subtraction theorems for the sine
- **Halving the chord**: the half-angle formula
- **crd α / crd β < α / β**: sin x / x is a decreasing function
- **One-sixtieth**: linear interpolation (differences)

Divide crd 1° × 360 by the diameter 120 and you get π ≈ 3;8,30 ≈ 3.14167. It approximates the circumference by 360 small chords.

## 4. Aryabhata: The Chord Becomes the Half-Chord (499)

> The Greek table wrote chords. In India, even what goes into the table changes.

Indian astronomy wrote in its table not the whole chord but its **half** (ardha-jya, jya for short). Since the sides of a right triangle come out directly, there is no need in each calculation to double the angle and halve the chord.

$$
\text{jya}\,\theta=R\sin\theta=\tfrac12\operatorname{crd}2\theta
$$

↳ jya θ = R sin θ = ½ crd 2θ

The verses of Chapter 1 of the *Aryabhatiya* (499) contain 24 **sine differences** at intervals of 3°45′, and Chapter 2 has the rule for making them ([W. E. Clark's English translation (1930)](https://archive.org/stream/in.ernet.dli.2015.61416/2015.61416.The-Aryabhatiya-Of-Aryabhata_djvu.txt), I.10, II.12).

225, 224, 222, 219, 215, 210, 205, 199, 191, 183, 174, 164, 154, 143, 131, 119, 106, 93, 79, 65, 51, 37, 22, 7

Add the differences from the front and you get the sine values: 225, 449, 671, 890, 1105, …, 3431, 3438.

### What happens if you run the recurrence as is

The rule reads as follows (S is the k-th sine, Δ the difference).

$$
\Delta_{k+1}=\Delta_k-\frac{S_k}{225}
$$

↳ Δₖ₊₁ = Δₖ − Sₖ/225

The first four entries, 224, 222, 219, 215, match the table. But **run it to the end and it goes astray.** The results are as follows.

- **15°** — Table value: 890; Recurrence divided by 225 (no rounding): 890.0; Modern value 3438 sin θ: 889.8
- **30°** — Table value: 1719; Recurrence divided by 225 (no rounding): 1717.1; Modern value 3438 sin θ: 1719.0
- **45°** — Table value: 2431; Recurrence divided by 225 (no rounding): 2422.8; Modern value 3438 sin θ: 2431.0
- **60°** — Table value: 2978; Recurrence divided by 225 (no rounding): 2957.1; Modern value 3438 sin θ: 2977.4
- **75°** — Table value: 3321; Recurrence divided by 225 (no rounding): 3282.3; Modern value 3438 sin θ: 3320.9
- **90°** — Table value: 3438; Recurrence divided by 225 (no rounding): 3375.4; Modern value 3438 sin θ: 3438.0

The reason is the divisor. The exact ratio of the second differences is not 1/225 but about **1/233.5**.

So the table was not obtained by running this rule mechanically. [Hayashi (1997)](https://www.academia.edu/84604088/%C4%80ryabhaas_Rule_and_Table_for_Sine_Differences) holds that the interpretation of Nilakantha in the 15th century is correct.

$$
\Delta_k-\Delta_{k+1}=\frac{S_k}{S_1}\,(\Delta_1-\Delta_2)
$$

↳ Δₖ − Δₖ₊₁ = (Sₖ/S₁)(Δ₁ − Δ₂)

He also argues that there was rounding and adjustment of some values, and that the half-chords were most likely obtained by a **constructive procedure** using the half-angle and Pythagoras. This, however, is not a procedure that can be confirmed directly in the sources.

Nilakantha is presented as having explained this second-difference relation with **similar triangles** ([commentary by Singh and Kumar](https://arxiv.org/pdf/2309.13577)). Compare the triangle formed by the chord of a small arc with the triangle formed by the radius and the half-chord, and the difference of sines is proportional to the cosine of the middle angle, while the difference of cosines is proportional to the sine of the middle angle. Apply these two relations in turn and the "difference of differences" becomes proportional to the sine.

### Finding it by half-angles

This "constructive procedure" is a method that draws a figure to set up the relations but computes the values.

1. jya 30° = R/2 = 1719, jya 90° = R = 3438.
2. Complement: cos θ = √(R² − jya²θ).
3. Half-angle: jya(θ/2) = ½√(jya²θ + (R − cos θ)²).
4. 30° → 15° → 7.5° → 3°45′, and fill in the 45° series in the same way.

This fills in all 24 angles. The table's values agree with the rounded modern values in 19 entries and differ by 1 in 5 entries (22.5°, 26.25°, 60°, 63.75°, 67.5°).

### The meaning of the difference rule

The skeleton of the rule is an identity that holds exactly in modern terms.

$$
\sin((k+1)h)-2\sin kh+\sin((k-1)h)=-4\sin^2\frac h2\,\sin kh
$$

↳ sin((k+1)h) − 2 sin kh + sin((k−1)h) = −4 sin²(h/2) sin kh

- The "difference of differences" is proportional to the sine itself. As h → 0, (sin x)″ = −sin x.
- For h = 3°45′, 4 sin²(h/2) ≈ 1/233.5.
- This does not mean that people of the time knew differential equations.

The radius 3438 also has a meaning. Since the arc and the half-chord are measured in the **same unit (minutes)**, for small angles jya θ ≈ θ (225′ ≈ 224.86). This is the same fact as sin x ≈ x in radians.

### Why it holds: second differences and the half-angle procedure

Let h be the interval, S_k = R sin kh, Δ_k = S_k − S_{k−1}, and c = 4 sin²(h/2).

**Key identity.** From the addition theorem, sin((k+1)h) + sin((k−1)h) = 2 sin kh cos h. Subtract 2 sin kh from both sides and use 1 − cos h = 2 sin²(h/2), and you get

$$\sin((k+1)h)-2\sin kh+\sin((k-1)h)=-4\sin^2\tfrac h2\,\sin kh. \qquad\blacksquare$$

↳ sin((k+1)h) − 2 sin kh + sin((k−1)h) = −4 sin²(h/2) sin kh.  ■

**The rule Nilakantha read.** The formula above means Δ_k − Δ_{k+1} = c S_k. For k = 1, Δ_1 − Δ_2 = c S_1. Eliminating c from the two equations gives

$$\Delta_k-\Delta_{k+1}=\frac{S_k}{S_1}\,(\Delta_1-\Delta_2). \qquad\blacksquare$$

↳ Δₖ − Δₖ₊₁ = (Sₖ/S₁)(Δ₁ − Δ₂).  ■

At h = 3°45′, c ≈ 1/233.5, so a recurrence using 1/225 shrinks the difference a little too much each time. This gap accumulates and goes far astray by 90°.

**Half-angle procedure.** The chord of arc θ is 2 jya(θ/2). And this chord is the hypotenuse of a right triangle whose two legs are jya θ and R − R cos θ. Apply the Pythagorean theorem and divide by 2, and you get formula 3 of the half-angle procedure above. ■

## 5. Beyond the Table: Approximation and Interpolation (7th Century)

When values between the 24 steps became necessary, India produced methods to **approximate the sine by a formula** and to **interpolate along a curve**.

### Bhaskara I's rational formula

The *Mahabhaskariya* (7th century) gives a rule for calculating **without** a table of sine differences (Chapter 7. [R. C. Gupta (1967), *Indian Journal of History of Science* 2](https://insa.ndl.gov.in/items/a8a0b03c-0242-40ca-a824-de04e6a3fa36/full); [MacTutor: Bhaskara I](https://mathshistory.st-andrews.ac.uk/Biographies/Bhaskara_I/)). Writing the angle in degrees (x°), it is as follows.

$$
\sin x^\circ\approx\frac{4x(180-x)}{40500-x(180-x)}
$$

↳ sin x° ≈ 4x(180 − x) / (40500 − x(180 − x))

### One way to arrive at the formula

How he obtained it is **not known**. Below is one path that the author has conjectured.

1. P = x(180 − x) is the simplest expression that is 0 at 0° and 180° and largest at 90°.
2. Suppose 1/sin x = a/P + b.
3. Put in two known values: sin 90° = 1 (P = 8100) and sin 30° = 1/2 (P = 4500).
4. This gives a = 10125 and b = −1/4, and tidying up gives the formula above.

Checking numerically, the maximum error is about 0.0016. At 45° it gives 0.7059 (true value 0.7071), and at 60° 0.8649 (true value 0.8660).

### Under this assumption the formula is determined uniquely

Put P = x(180 − x) and assume 1/sin x = a/P + b. Then the conditions at 30° and 90° are a pair of simultaneous linear equations in a and b, whose only solution is a = 10125, b = −1/4. Tidying up gives sin x ≈ 4P/(40500 − P). Since P is symmetric in x and 180 − x, the formula is exact at 150° as well, and its value is 0 at 0° and 180°. That is, this formula agrees with the true value at **five points: 0°, 30°, 90°, 150°, and 180°**. ■

This proof only shows that the formula follows from the assumptions. It does not mean that Bhaskara walked this path.

### Error analysis

Let E(x) = (approximation) − sin x. Since E(180° − x) = E(x), it suffices to look at 0° to 90°. E is 0 at 0°, 30°, and 90°, and its sign is as follows.

- **0° < x < 30°**: positive, maximum about +0.00163 (x ≈ 11.54°)
- **30° < x < 90°**: negative, minimum about −0.00134 (x ≈ 51.35°)
- **45°**: about −0.00122
- **60°**: about −0.00116

**Proof of the upper bound.** The denominator 40500 − P is at least 32400 and the derivative of P is at most 180, so the slope of the approximation is at most 1.6 per radian. The slope of sin is at most 1, so |E′| < 2.6. The maximum computed on a grid with spacing 0.0001° is 0.001632, and the amount it can grow between grid points is less than 0.000003. Hence |E(x)| < 0.00164 for all x. ■

The relative error is largest near 0°, reaching about 1.86%. This is because the approximation's slope at 0° (4·180/40500 per degree) is larger than the true π/180. Even when the absolute error is small, care is needed for small angles.

### Brahmagupta's quadratic interpolation (665)

The *Khandakhadyaka* left a rule for interpolating a coarse table at 15° (900′) intervals by using the two neighboring differences together (IX.8. [R. C. Gupta (1969), *Indian Journal of History of Science* 4](https://insa.ndl.gov.in/items/acc548f2-ef00-4358-8a70-a184d26a2469/full); [K. Ramasubramanian (2019)](https://dx.doi.org/10.1007/978-981-13-1229-8_27)).

### Finding sin 57°

With radius 150 and interval 15°, the values (150 sin θ as integers) are 0, 39, 75, 106, 130, 145, 150.

1. 57° = 45° + 12°. Within the interval, v = 12/15 = 0.8.
2. The difference just passed is D₁ = 106 − 75 = 31, and the next is D₂ = 130 − 106 = 24.
3. Corrected difference = (31+24)/2 − 0.8 × (31−24)/2 = 24.7.
4. Value = 106 + 0.8 × 24.7 = **125.76**.

The true value is 125.80, and linear interpolation gives 125.2. The error fell from 0.6 to 0.04.

$$
f(x_0+vh)\approx f_0+v\,\frac{D_1+D_2}{2}+\frac{v^2}{2}\,(D_2-D_1)
$$

↳ f(x₀ + vh) ≈ f₀ + v · (D₁ + D₂)/2 + (v²/2)(D₂ − D₁)

In today's notation it is the formula above, which has the same form as the Newton–Stirling interpolation formula up to the second-order term. Bhaskara's formula is what we now call a **rational function approximation**.

### The interpolation formula is a quadratic through three points

Set the interval width to 1 and find the quadratic p(v) = f₀ + Av + Bv² whose values at v = −1, 0, 1 are f₀ − D₁, f₀, f₀ + D₂. Since A − B = D₁ and A + B = D₂, we get A = (D₁ + D₂)/2 and B = (D₂ − D₁)/2.

$$p(v)=f_0+v\left[\frac{D_1+D_2}{2}-v\,\frac{D_1-D_2}{2}\right]$$

↳ p(v) = f₀ + v [ (D₁ + D₂)/2 − v · (D₁ − D₂)/2 ]

The bracket is the "corrected difference" in step 3 of the calculation above. A polynomial of degree 2 or less through three points is unique, so the rule coincides with the second-order truncation of Newton–Stirling interpolation. ■

## 6. From Shadows to the Tangent (9th Century)

> So far the strand has started from the circle. Here we leave the circle for a moment and look at the rod and its shadow.

The tangent is a separate strand that came not from the chord of a circle but from the **shadow length of a rod (gnomon)**.

### Habash al-Hasib (9th century)

In the Islamic world, Habash in the 9th century is said to have made a shadow table corresponding to the tangent ([S. Tekeli, *Dictionary of Scientific Biography*, "Ḥabash"](https://encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/habash-al)). Abu al-Wafa (10th century) dealt with all six functions.

### Calculating a shadow from a sine table

Stand up a rod of length 12 (a division commonly used in India and the Islamic world) and suppose the sun's zenith distance is 30°. It comes straight out of similar triangles.

$$
s=12\times\frac{\text{jya}\,30^\circ}{\text{jya}\,60^\circ}=12\times\frac{1719}{2978}\approx 6.93
$$

↳ s = 12 × jya 30° / jya 60° = 12 × 1719/2978 ≈ 6.93

Conversely, measure the shadow and you get the height of the sun. Here **measurement is the input** and **the table is calculation**.

In today's notation it becomes a single formula, as follows.

$$
s = g\tan z,\qquad g=12\ (\text{India, Islam}),\ 1\ (\text{modern})
$$

↳ s = g tan z,   g = 12 (India, Islam), 1 (modern)

The moment the rod length g is set to 1, the shadow length becomes the unitless ratio tan z. The name tangent ("the touching line") was given by Fincke in 1583 ([survey of European tables](https://locomat.loria.fr/roegel/roegel2021early-european-tables.pdf)).

## 7. The Islamic World: Six Functions, and sin 1° (8th–15th Centuries)

> The strand of the circle (the sine) and the strand of the shadow (the tangent) meet in the Islamic world as a single system.

Indian sines and Greek chords were translated into Arabic, and **the sine replaced the chord**. Trigonometry gradually became independent of astronomy ([N. Donaldson, UC Irvine lecture notes, Section 6.3](https://webapps.math.uci.edu/~ndonalds/math184/6indo-islamic.pdf); [S. H. Nasr, *DSB*, "al-Ṭūsī"](https://mathshistory.st-andrews.ac.uk/DSB/Al-Tusi_Nasir.pdf)).

### Key figures

- **Habash** — Period: 9th century; Contribution: shadow (tangent) tables
- **al-Battani** — Period: 853–929; Contribution: calculation centered on sine and tangent; a claim that he made a cosecant table (disputed)
- **Abu al-Wafa** — Period: 10th century; Contribution: a precise sine table at 0.25° intervals, six functions
- **al-Biruni** — Period: early 11th century; Contribution: triangulation, use of radius 1
- **Nasir al-Din al-Tusi** — Period: c. 1260; Contribution: organized trigonometry as an independent field, plane and spherical law of sines
- **al-Kashi** — Period: early 15th century; Contribution: computed sin 1° to the desired precision

### The journey of a name: jya → sinus

The standard account is that the Sanskrit jya (jiva) became jiba in Arabic by sound, and that a Latin translator read jb, written without vowels, as jaib ("bosom," "bay"), which became sinus. Views differ, however, on which translator carried it over.

### Al-Kashi's sin 1°

What Ptolemy had confined with inequalities, al-Kashi solved by **iterative calculation**.

1. sin 3° is found exactly as the difference of sin 18° (regular pentagon) and sin 15°.
2. Rewrite the triple-angle formula sin 3° = 3x − 4x³ (x = sin 1°) as x = (sin 3° + 4x³)/3.
3. Start from x₀ = sin 3°/3 and keep feeding the result back into the right side.

- After 1 iteration — x = sin 1° approximation: 0.0174523978…; error: about 9×10⁻⁹
- After 2 iterations — x = sin 1° approximation: 0.017452406426…; error: about 1×10⁻¹¹
- After 3 iterations — x = sin 1° approximation: 0.01745240643727…; error: about 1×10⁻¹⁴
- After 5 iterations — x = sin 1° approximation: 0.01745240643728351280…; error: about 2×10⁻²⁰

Each pass adds about 3 correct digits (the figures above were recomputed in modern decimal). Al-Kashi worked in radius 60 and fixed the sexagesimal digits **one at a time**, and his result 1;2,49,43,11,14,44,16,26,17 is correct except for the last digit. Recomputing, what follows …,26,17 is …,26,18,28, so the last digit is 1 too small ([biography of al-Kashi](https://mathshistory.st-andrews.ac.uk/DSB/Al-Kashi.pdf)).

### What has been handed down

Al-Kashi's method sets up a cubic equation by applying Ptolemy's theorem to a quadrilateral inscribed in a circle, and solves it by iteration. The *Treatise on the Chord and Sine* that contains it is [said to have been left unfinished by al-Kashi and completed by his colleague Qadi Zada al-Rumi](https://www.iranicaonline.org/articles/%E1%B8%A1ia%E1%B9%AF-al-din-jamsid-mas%CA%BFud-kasani/), and is known mainly through the 1499 commentary of Mirim Chelebi. The exact number of digits in the result is also reported differently depending on the literature, so when citing it, it is best to say which edition and which base it refers to.

$$
x_{n+1}=g(x_n),\quad g(x)=\frac{\sin3^\circ+4x^3}{3},\quad |g'(x)|=4x^2\approx 0.0012
$$

↳ xₙ₊₁ = g(xₙ),   g(x) = (sin 3° + 4x³)/3,   |g′(x)| = 4x² ≈ 0.0012

This is the **fixed-point iteration method**. Since the slope is 0.0012, the error shrinks to about 1/800 each time. It shows that even though trisecting an angle is impossible by construction, it is entirely possible **numerically**.

### The iteration necessarily converges to sin 1°

**Equation.** Comparing the imaginary parts of e^{3it} = (e^{it})³ gives sin 3t = 3 sin t − 4 sin³ t. For t = 1°, x = sin 1° satisfies x = g(x). Since sin 3° = sin 18° cos 15° − cos 18° sin 15°, it can be written with square roots alone.

**Convergence.** On the interval I = [0, 0.1], g is increasing, g(0) > 0, and g(0.1) < 0.1, so g maps I into itself. Also, on I, |g′(x)| = 4x² ≤ 0.04 < 1. So g is a contraction mapping, and by the Banach fixed-point theorem the only fixed point in I is sin 1°, and the iteration converges to it. From the mean value theorem,

$$|x_{n+1}-\sin1^\circ|=|g'(\xi_n)|\,|x_n-\sin1^\circ|\le 0.04\,|x_n-\sin1^\circ|. \qquad\blacksquare$$

↳ |xₙ₊₁ − sin 1°| = |g′(ξₙ)| · |xₙ − sin 1°| ≤ 0.04 · |xₙ − sin 1°|.  ■

The other two roots of the cubic, sin 121° and sin 241°, lie outside the interval, so there is no danger of mixing them up.

## 8. The Kerala School: The Sine Becomes an Infinite Series (14th–16th Centuries)

> If al-Kashi obtained a single value to any precision he wished, in Kerala they expressed the values of every angle in one formula. The difference rule of Chapter 4 appears again.

Madhava of Kerala in South India (c. 1350–c. 1425) and his successors expressed the sine, cosine, and arctangent as **endless sums**. This precedes Newton in Europe (1669) by more than 200 years.

### The surviving records

Madhava's own writings on this subject **have not survived**. Successors such as Nilakantha, Jyesthadeva (*Yuktibhasa*), and Sankara Variyar transmit the verses and proofs, stating that they are Madhava's ([Ranjan Roy, *Series and Products in the Development of Mathematics*](https://assets.cambridge.org/97811087/09453/excerpt/9781108709453_excerpt.pdf); [arXiv:2304.03684](https://arxiv.org/pdf/2304.03684)). That the series existed is clear, but crediting it to Madhava personally rests on later testimony.

The verse for the sine series is transmitted in Sankara Variyar's commentary *Yuktidipika*, Chapter 2, verses 440–441 (K. V. Sarma's edition of the *Tantrasangraha*, 1977). An English prose translation of the verse appears in [Roy's book](https://assets.cambridge.org/97811087/09453/excerpt/9781108709453_excerpt.pdf). The *Yuktibhasa* develops the whole argument in detail [in a discrete manner, without integrals](https://arxiv.org/pdf/2304.03684).

### The verse's calculation procedure

Put into modern language, the rule in Sankara's commentary is as follows.

1. Multiply the arc s by s², and divide by (2² + 2)R². This is the first term.
2. Multiply that term again by s², and divide by (4² + 4)R². This is the second term.
3. After repeating as many times as you like, alternately subtract and add the terms, starting from the arc.

Since (2² + 2) = 2·3 and (4² + 4) = 4·5, the result is as follows.

$$
R\sin\theta = s-\frac{s^3}{3!\,R^2}+\frac{s^5}{5!\,R^4}-\cdots,\qquad s=R\theta
$$

↳ R sin θ = s − s³/(3!·R²) + s⁵/(5!·R⁴) − ⋯,   s = Rθ

At θ = 90°, the values by number of terms are as follows.

- Terms used 1 — sin 90° approximation: 1.5708
- Terms used 2 — sin 90° approximation: 0.9248
- Terms used 3 — sin 90° approximation: 1.00452
- Terms used 4 — sin 90° approximation: 0.99984
- Terms used 5 — sin 90° approximation: 1.0000035

### Why such a series arises

The argument in the *Yuktibhasa* tradition starts from Aryabhata's "second difference is proportional to the sine" ([commentary](https://arxiv.org/pdf/2304.03684)). Make the interval endlessly fine, and in modern symbols it becomes the following.

$$
\sin\theta=\theta-\int_0^{\theta}\!\!\int_0^{\varphi}\sin\xi\,d\xi\,d\varphi
$$

↳ sin θ = θ − ∫₀^θ ∫₀^φ sin ξ dξ dφ

Put the first approximation θ into the sine on the right side and you get θ − θ³/6. Put that in again and you get θ − θ³/6 + θ⁵/120. The original text carries out this process not with an integral sign but with **repeated sums of small pieces**.

This is the Taylor series, and the repeated substitution above has the same structure as today's **Picard iteration**. Convergence, however, was not proved. No firm evidence is known that this result reached Europe.

### The series converges to sin θ

**Integral equation.** sin θ = ∫₀^θ cos φ dφ and cos φ = 1 − ∫₀^φ sin ξ dξ. Put the second into the first and you get the integral formula above.

**Error.** Start from T₀ = 0, iterate T_{n+1}(θ) = θ − ∬T_n, and let e_n = sin θ − T_n. Then e_{n+1} = −∬e_n. For θ ≥ 0, |e₀| ≤ θ, and each double integration raises the degree by 2, so by induction

$$|e_n(\theta)|\le\frac{\theta^{2n+1}}{(2n+1)!}\;\longrightarrow\;0.$$

↳ |eₙ(θ)| ≤ θ²ⁿ⁺¹/(2n+1)!  →  0.

So the series converges to sin θ for all θ (negative θ follows from oddness). ■

### Supplement: the same structure without integrals

Add up the formula Δ_{m+1} = Δ_m − cS_m of Chapter 4 in succession and you get Δ_{m+1} = S_1 − c(S_1 + … + S_m). Adding again gives

$$S_n=nS_1-c\sum_{m=1}^{n-1}\sum_{k=1}^{m}S_k.$$

↳ Sₙ = nS₁ − c · Σ(m=1→n−1) Σ(k=1→m) Sₖ.

As the interval is made finer, nS_1 approaches the length of the arc and the double sum approaches a double integral. This formula is a modern bridge, and it is not a direct transcription of the argument in the *Yuktibhasa*.

### The arctangent series: cutting the tangent line finely

The third series of Madhava's school finds the arc from a tangent value x. For |x| ≤ 1,

$$\arctan x=x-\frac{x^3}{3}+\frac{x^5}{5}-\frac{x^7}{7}+\cdots$$

↳ arctan x = x − x³/3 + x⁵/5 − x⁷/7 + ⋯

The *Yuktibhasa* states this as a rule of repeatedly multiplying the ratio of sine to cosine and dividing by odd numbers ([Sarma et al., *Gaṇita-Yukti-Bhāṣā* (2008), translation and notes](https://link.springer.com/book/9781848820722), Section 6.6), and even gives [a proof](https://arxiv.org/pdf/2602.14484). The core is to divide the length x along the tangent line into n equal pieces and add up all the small arcs corresponding to each piece. Below is its skeleton, rewritten rigorously with modern inequalities (0 ≤ x ≤ 1; negative values follow from oddness).

**Lemma 1 (small arcs).** Let t_k = kx/n and h = x/n. From the addition theorem,

$$\arctan t_k-\arctan t_{k-1}=\arctan u_k,\qquad u_k=\frac{h}{1+t_{k-1}t_k}.$$

↳ arctan tₖ − arctan tₖ₋₁ = arctan uₖ,   uₖ = h / (1 + tₖ₋₁·tₖ).

For 0 ≤ u ≤ h, u − u³/3 ≤ arctan u ≤ u, so the difference between Σ arctan u_k and Σ u_k is at most x³/(3n²). Also, u_k lies between h/(1+t_k²) and h/(1+t_{k−1}²), so as n → ∞, arctan x = lim Σ h/(1+t_k²).

**Lemma 2 (repeated expansion).** For any m,

$$\frac{1}{1+t^2}=\sum_{j=0}^{m-1}(-t^2)^j+\frac{(-t^2)^m}{1+t^2}.$$

↳ 1/(1 + t²) = Σ(j=0→m−1) (−t²)ʲ + (−t²)ᵐ/(1 + t²).

By keeping the remainder instead of using the infinite series right away, the argument holds at x = 1 as well.

**Lemma 3 (sums of powers).** Let S_p(n) = 1^p + … + n^p. Then

$$\lim_{n\to\infty}\frac{S_p(n)}{n^{p+1}}=\frac{1}{p+1}.$$

↳ lim(n→∞) Sₚ(n)/nᵖ⁺¹ = 1/(p+1).

Adding (p+1)k^p ≤ (k+1)^{p+1} − k^{p+1} ≤ (p+1)(k+1)^p from k = 0 to n − 1 gives S_p(n−1) ≤ n^{p+1}/(p+1) ≤ S_p(n), and the difference between the two sums is just n^p.

**Conclusion.** The sum of the terms h·t_k^{2j} in Lemma 2 is x^{2j+1} S_{2j}(n)/n^{2j+1}, which tends to x^{2j+1}/(2j+1). In the limit, the sum of the remainders is at most x^{2m+1}/(2m+1). Therefore

$$\left|\arctan x-\sum_{j=0}^{m-1}\frac{(-1)^jx^{2j+1}}{2j+1}\right|\le\frac{x^{2m+1}}{2m+1}\xrightarrow[m\to\infty]{}0.\qquad\blacksquare$$

↳ | arctan x − Σ(j=0→m−1) (−1)ʲ x²ʲ⁺¹/(2j+1) | ≤ x²ᵐ⁺¹/(2m+1)  →  0 (m→∞).  ■

If |x| > 1, the terms do not go to 0 and the series diverges. In that case, use the complement and change it to arctan x = π/2 − arctan(1/x).

### π and Madhava's correction terms

Put in x = 1 and you get π/4 = 1 − 1/3 + 1/5 − …. It is beautiful but very slow. The Kerala literature transmits [a correction term added at the very end](https://arxiv.org/pdf/2405.11134) after stopping at n terms.

$$\frac\pi4\approx S_n+(-1)^nF(n),\qquad F_1=\frac1{4n},\quad F_2=\frac{n}{4n^2+1},\quad F_3=\frac{n^2+1}{n(4n^2+5)}$$

↳ π/4 ≈ Sₙ + (−1)ⁿ F(n),   F₁ = 1/(4n),   F₂ = n/(4n² + 1),   F₃ = (n² + 1)/(n(4n² + 5))

Here S_n is the sum of the first n terms. The errors in π are as follows.

- Number of terms n 10 — no correction: 1.0e-01; first correction: 2.5e-04; second correction: 2.4e-06; third correction: 5.2e-08
- Number of terms n 20 — no correction: 5.0e-02; first correction: 3.1e-05; second correction: 7.7e-08; third correction: 4.3e-10
- Number of terms n 50 — no correction: 2.0e-02; first correction: 2.0e-06; second correction: 8.0e-10; third correction: 7.2e-13

**Why it works so well.** Let E_n = π/4 − S_n − (−1)^n F(n). Then

$$E_n-E_{n+1}=(-1)^n\left[\frac{1}{2n+1}-F(n)-F(n+1)\right].$$

↳ Eₙ − Eₙ₊₁ = (−1)ⁿ [ 1/(2n+1) − F(n) − F(n+1) ].

A good correction term is one for which F(n) + F(n+1) is a function close to 1/(2n+1). For F₁, the bracket is −1/[4n(n+1)(2n+1)]. This size shrinks as n grows and E_n → 0, so E_n is the sum of an alternating series whose terms decrease, and

$$|E_n|\le\frac{1}{4n(n+1)(2n+1)}.$$

↳ |Eₙ| ≤ 1/(4n(n+1)(2n+1)).

the error that was of order 1/n without correction becomes of order 1/n³. ■

There are several reconstructions of **how** Madhava's school found the correction terms; the above only proves their effect.

**A faster series.** If x = 1/√3, then arctan x = π/6, so

$$\pi=\sqrt{12}\left(1-\frac{1}{3\cdot3}+\frac{1}{5\cdot3^2}-\frac{1}{7\cdot3^3}+\cdots\right).$$

↳ π = √12 · (1 − 1/(3·3) + 1/(5·3²) − 1/(7·3³) + ⋯).

The errors at 5, 10, and 21 terms are about 1.0e-03, 2.1e-06, and 5.8e-12 respectively.

## 9. Europe: Huge Tables, and Then Logarithms (15th–17th Centuries)

> In time order it overlaps with Kerala, but here we follow the strand that runs from the Mediterranean to Europe.

Europe took over the Islamic literature and made tables of higher precision using **large radii and integers**.

### Major tables and writings

- Regiomontanus: sine tables with radii 6,000,000 and 10,000,000 at 1′ intervals (printed 1541). The trigonometry treatise *De triangulis omnimodis* (written c. 1464, published 1533). [Survey of European tables](https://locomat.loria.fr/roegel/roegel2021early-european-tables.pdf)
- Rheticus: connected the functions not to arcs of a circle but to **angles** and right triangles, and made six-function tables. His major work appeared in 1596, after his death.
- Fincke (1583): the names tangent and secant.
- Pitiscus (1595): the word "trigonometry" first appears in a book, in the title *Trigonometria* ([MacTutor](https://mathshistory.st-andrews.ac.uk/HistTopics/Trigonometric_functions/)).
- Bürgi: devised an iterative method ("Kunstweg") for making sine tables using only addition and halving ([explanation of the algorithm](https://arxiv.org/pdf/1510.03180)).

The content of Bürgi's method remained unknown for a long time, but it was reconstructed when his manuscript *Fundamentum Astronomiae* was [identified in 2013 at the University of Wrocław library](https://www.mat.uniroma2.it/celmec/separated_talks/talks_pag94.pdf). Bürgi himself [did not explain why the method is correct](https://arxiv.org/pdf/1510.03180), and A. Thom gave a modern proof using Perron–Frobenius theory. The proof below is a more elementary route, viewing it as the inverse of the second-difference matrix.

### Bürgi's iteration

Divide the right angle into 9 parts (10° intervals) and start from **an arbitrary sequence**.

1. Under 0, write 2, 4, 6, 7, 8, 9, 10, 11, 12.
2. Starting from half of the last value (6), add upward one by one from the bottom: 6, 17, 27, …, 63.
3. Accumulate those new numbers from top to bottom: 0, 63, 124, 181, …, 362.
4. Go back to the start and repeat. Divide each column by its last value and it approaches the sine.

After four rounds, sin 10° ≈ 0.17364825 (true value 0.17364818). Making the table needs not a single square root.

### Turning multiplication into addition (prosthaphaeresis, 1580s)

Once the tables became precise, people in turn used **the tables to multiply** ([Cambridge Department of History and Philosophy of Science, "Tycho Brahe and Mathematical Techniques"](https://www.sites.hps.cam.ac.uk/starry/tychomaths.html)).

$$
\cos a\cos b=\tfrac12\bigl[\cos(a+b)+\cos(a-b)\bigr]
$$

↳ cos a cos b = ½ [ cos(a+b) + cos(a−b) ]

Example: 309 × 78.8. Since cos 72° ≈ 0.309 and cos 38° ≈ 0.788, ½(cos 110° + cos 34°) ≈ 0.2435. Restoring the magnitude gives about 24,350 (true value 24,349.2).

The one that took over this demand of "turning products into sums" was Napier's logarithm (1614). His first logarithm table was a **table of logarithms of sine values**.

### The meaning of the two methods

Bürgi's procedure repeats the **inverse operation** of "second difference = −constant × value." In terms of modern power iteration, it is explained as the slowest-varying eigenvector, that is, the sine curve, being the one that survives. Prosthaphaeresis, seen through Euler's formula, is the shadow of the law of exponents.

### Why Bürgi's iteration goes to the sine

Call the values of a column a_1, …, a_9 and the new column b_1, …, b_9 (b_0 = 0). Written as formulas, the order of construction is b_9 − b_8 = a_9/2, and for j = 1, …, 8,

$$-(b_{j+1}-2b_j+b_{j-1})=a_j.$$

↳ −(bⱼ₊₁ − 2bⱼ + bⱼ₋₁) = aⱼ.

The end condition is the same as setting b_10 = b_8 and using the same formula for j = 9. So one iteration is the act of multiplying by the **inverse of the second-difference matrix A**, b = A⁻¹a.

The eigenvectors of A are v_j = sin jθ_m, with θ_m = (2m − 1)·10° (m = 1, …, 9), and the eigenvalues are λ_m = 4 sin²(θ_m/2). Indeed, A v = λ v follows from the identity, and since sin 10θ_m = sin 8θ_m, the end condition holds as well.

Write the first column as a = Σ c_m v_m, and after n rounds it becomes Σ c_m λ_m^{−n} v_m. In the inner product that gives weight ½ to the last term only, the eigenvectors are orthogonal, so if the first column is all positive, then c_1 > 0. Since λ_1 is the smallest, the column divided by its last value converges to sin(j·10°). The error becomes about λ_1/λ_2 ≈ 0.11 times as large with each round. ■

### Why products can be turned into sums

Add the two formulas cos(a ± b) = cos a cos b ∓ sin a sin b, and the sin terms vanish, leaving 2 cos a cos b. ■

## 10. From Length to Function (1669–1874)

> After making tables precise had developed to its limit, the question moves from "what is the value" to "what is the sine."

Here the sine goes from "a length in a circle of fixed radius" to a **function of a number**.

### Three people's steps

- Newton: series for the sine, cosine, and arc in *De analysi* (written 1669, published 1711) ([facsimile of the 1711 first Latin edition](https://archive.org/details/analysisperquan00jonegoog)).
- Cotes (1722, published posthumously): ix = log(cos x + i sin x). De Moivre (1722): (cos x + i sin x)ⁿ = cos nx + i sin nx ([MacTutor](https://mathshistory.st-andrews.ac.uk/HistTopics/Trigonometric_functions/)).
- Euler: in Chapter 8 of the *Introductio in analysin infinitorum* (1748), took the radius to be 1 and the semicircle to be π ([translation of Chapter 8](https://www.17centurymaths.com/contents/euler/introductiontoanalysisvolone/ch8avol1.pdf)).

### Newton's way: solving backwards

First find the **inverse function** of the sine (the arc z when the sine is x). Solve it by the binomial theorem and integrate term by term.

$$
z=\int_0^x\frac{dt}{\sqrt{1-t^2}}=x+\frac{x^3}{6}+\frac{3x^5}{40}+\cdots
$$

↳ z = ∫₀ˣ dt/√(1 − t²) = x + x³/6 + 3x⁵/40 + ⋯

Then invert x in terms of z, term by term.

1. First approximation: x = z.
2. Put in x = z + p and match the lowest order, which gives p = −z³/6.
3. Once more gives x = z − z³/6 + z⁵/120.

(The above tidies this route up in today's symbols, and differs from the original notation.)

### Euler's "infinitely small angle"

1. Expand de Moivre's formula by the binomial theorem and write out cos nz and sin nz.
2. Take z infinitely small and n infinitely large, while keeping nz = v finite.
3. Then replace cos z by 1 and sin z by z, and treat n(n−1) as ≈ n².
4. What remains is cos v = 1 − v²/2! + … and sin v = v − v³/3! + ….
5. In the same limit, the relation to the exponential function appears.

$$
e^{iv}=\cos v+i\sin v
$$

↳ eⁱᵛ = cos v + i sin v

### Newton's and Euler's results, made rigorous

**Series of the inverse function.** For |t| < 1, the binomial series of (1 − t²)^{−1/2} converges uniformly on closed intervals inside its interval of convergence, so it can be integrated term by term. This is the first formula of Newton's route.

**Euler's formula.** Put w = iv in the series e^w = Σ wⁿ/n!, which converges absolutely for every complex number w. The powers of i repeat 1, i, −1, −i, so by absolute convergence the terms can be grouped, and

$$e^{iv}=\left(1-\frac{v^2}{2!}+\cdots\right)+i\left(v-\frac{v^3}{3!}+\cdots\right)=\cos v+i\sin v. \qquad\blacksquare$$

↳ eⁱᵛ = (1 − v²/2! + ⋯) + i (v − v³/3! + ⋯) = cos v + i sin v.  ■

Euler's phrase "infinitely small z, infinitely large n" is justified today by the limit (1 + iv/n)ⁿ → e^{iv}.

### The radian: the name comes last

The idea of measuring an angle by the length of the arc was already in use in the 18th century, but the word **radian** dates from the 1860s and 70s. In print, a quotation in Thomson and Tait's *Treatise on Natural Philosophy* (1867) and James Thomson's 1873 exam question are cited. Thomas Muir adopted the name in 1874 ([history of the term](https://mathshistory.st-andrews.ac.uk/Miller/mathword/r/)). Who first used the name is hard to determine.

The moment the radius of 3438, 60, or 10⁷ is reduced to 1, the sine becomes a unitless value. Measure angles in radians and (sin x)′ = cos x holds without any constant.

### Why (sin x)′ = cos x in radians

On the unit circle, for 0 < h < π/2, comparing areas gives sin h < h < tan h. So cos h < sin h / h < 1, and as h → 0, sin h / h → 1 (the function is even, so it is the same from both sides). Converting the difference to a product,

$$\frac{\sin(x+h)-\sin x}{h}=\cos\!\left(x+\tfrac h2\right)\frac{\sin(h/2)}{h/2}\;\longrightarrow\;\cos x. \qquad\blacksquare$$

↳ (sin(x+h) − sin x)/h = cos(x + h/2) · sin(h/2)/(h/2)  →  cos x.  ■

Measure angles in degrees and a factor of π/180 attaches to this.

## 11. Two Thousand Years of Calculation Gather into One Formula

Most of the table-making methods in this article are different faces of **a single fact**: when rotations are joined end to end, their angles add.

$$
e^{i(a+b)}=e^{ia}\,e^{ib}
$$

↳ eⁱ⁽ᵃ⁺ᵇ⁾ = eⁱᵃ · eⁱᵇ

- **Ptolemy's theorem** — Era: 2nd century; What comes out of the formula above: the addition theorem, from comparing real and imaginary parts
- **Splitting by half-angles** — Era: 2nd–5th century; What comes out of the formula above: e^{iθ/2} is the square root of e^{iθ}
- **Aryabhata's difference rule** — Era: 499; What comes out of the formula above: e^{ih} + e^{−ih} = 2 cos h
- **Al-Kashi's triple angle** — Era: 15th century; What comes out of the formula above: (e^{iθ})³ = e^{3iθ}
- **The series of Madhava, Newton, and Euler** — Era: 14th–18th century; What comes out of the formula above: the power-series expansion of e^{iθ}
- **Products into sums** — Era: 16th century; What comes out of the formula above: the law of exponents

### The rest comes out of one formula

**Starting point.** A rotation by angle a followed by a rotation by angle b is a rotation by angle a + b. In complex numbers, e^{i(a+b)} = e^{ia}e^{ib}.

- **Addition theorem.** Expand the right side and compare real and imaginary parts, and the formulas for cos(a+b) and sin(a+b) come out. As we saw in the proof in Chapter 3, Ptolemy's theorem is a trigonometric identity of this same kind.
- **Half-angle.** If a = b = θ/2, then cos θ = 1 − 2 sin²(θ/2).
- **Difference rule.** Multiply e^{ih} + e^{−ih} = 2 cos h by e^{ikh} and take the imaginary part.
- **Triple angle.** Take the imaginary part of (cos t + i sin t)³.
- **Products into sums.** Add the formulas for a + b and a − b.
- **Series.** For this one alone, the addition law is not enough. Continuity and the rate of change at t = 0 (the derivative, i) are also needed, and the solution is then the power series of e^{it}.

### The three definitions of the sine and their historical counterparts

- **Geometry: the coordinates on the unit circle** — Core: the height of a moving point; Historical ancestor: the chord and the half-chord
- **Differential equation: y″ = −y, y(0)=0, y′(0)=1** — Core: the change of the change is opposite to the value; Historical ancestor: Aryabhata's second difference
- **Series: x − x³/3! + …** — Core: computable without a picture of a circle; Historical ancestor: Madhava's school, Newton, Euler

They point to the same function, but their **uses** differ. For oscillations and waves the differential equation is natural, for calculators a series or an approximating polynomial, and for surveying the triangle.

### The three definitions are the same function

**Series → differential equation.** Differentiate the series y = x − x³/3! + … twice term by term and you get −y, with y(0) = 0 and y′(0) = 1.

**Circle → differential equation.** (sin x)′ = cos x, and by the same method (cos x)′ = −sin x, so the height of the point also satisfies the same conditions.

**Uniqueness.** Let u be the difference of two solutions. Then u″ = −u and u(0) = u′(0) = 0. The derivative of E = u² + (u′)² is 2u′(u + u″) = 0, so E stays equal to E(0) = 0 at all times. Hence u = 0. ■

### The common structure of the calculation tables

1. **An exact skeleton**: square-root values that come from regular polygons.
2. **Extension**: addition, half-angles, differences.
3. **Filling the gaps**: inequalities, interpolation, iteration, series.

In 1 and 2, construction was a tool for **proving** the relations, and the numbers were **calculated**. Measurement was used mainly for observation and the making of instruments. However, there is no record of whether the tables were measured for verification, so it cannot be ruled out.

### A summary of the order

- Chord (Greek) → sine (Indian)
- Sine and shadow: separate strands
- Cosine: used early as the "sine of the complement" (kotijya); the name cosinus is from Gunter in 1620
- Unification as a function: 18th century

## 12. Closing

Let us return to the first question. The ancients started from a few exact values, filled the table with rules of splitting and adding angles, and covered the places the rules could not reach with inequalities, interpolation, and iteration. Those methods were not stopgaps. In modern eyes, structures such as the addition theorem, second-difference equations, fixed-point iteration, and power iteration were already contained in them.

But having the same structure is different from having known the concept. The proofs in this article only explain why the methods are correct; they do not tell us how people thought at the time. When we do not mix what the sources say, what we have conjectured, and what modern mathematics has shown, the 2,000 years of calculation come into sharper view.

### Further reading

- Glen Van Brummelen, *The Mathematics of the Heavens and the Earth* (2009): a general history of trigonometry.
- Kim Plofker, *Mathematics in India* (2009): a history of Indian mathematics.
- [Hayashi, Aryabhata's Rule and Table for Sine Differences](https://www.academia.edu/84604088/%C4%80ryabhaas_Rule_and_Table_for_Sine_Differences)
- [Roegel, a survey of early European trigonometric tables](https://locomat.loria.fr/roegel/roegel2021early-european-tables.pdf)
- [MacTutor: Trigonometric functions](https://mathshistory.st-andrews.ac.uk/HistTopics/Trigonometric_functions/)
- [Folkerts, Launert, and Thom, Bürgi's method of calculating sines](https://arxiv.org/pdf/1510.03180)
- [Gysembergh, Williams, and Zingg, new evidence for Hipparchus's star catalog](https://journals.sagepub.com/doi/10.1177/00218286221128289)

----

People did not deal with sin θ as a "function" from the start. First there were ratios of lengths, next came tables of the chords of a circle, methods for making the tables finer piled up, and only at the end did it become a single function. This article follows that process and asks one question: **How did people without calculators obtain those numbers, and why are the methods correct?**

It distinguishes what the sources preserve from today's conjectures. The proofs that show why the calculations are correct are all written in modern mathematics and are not transcriptions of the arguments of the time.

## Symbols

- **R**: the radius of the reference circle
- **crd θ**: the chord for central angle θ, 2R sin(θ/2)
- **jya θ**: the Indian half-chord, R sin θ
- **a;b,c**: base-60 notation, a + b/60 + c/3600

## Timeline at a Glance

- **c. 1650 BCE** — Event: the Egyptian slope measure, seked; Surviving source: Rhind Papyrus
- **2nd century BCE** — Event: Hipparchus's chord table; Surviving source: only later mentions (the contents of the table are disputed)
- **2nd century** — Event: Ptolemy's chord table; Surviving source: *Almagest*
- **499** — Event: Aryabhata's sine table; Surviving source: *Aryabhatiya*
- **7th century** — Event: rational approximation and quadratic interpolation; Surviving source: *Mahabhaskariya*, *Khandakhadyaka*
- **9th century** — Event: tangent table (Habash); Surviving source: Islamic astronomical tables
- **Early 15th century** — Event: al-Kashi's computation of sin 1°; Surviving source: al-Kashi's writings
- **14th–16th century** — Event: the series of Madhava's school; Surviving source: disciples' writings (the attribution to Madhava rests on later testimony)
- **1596** — Event: Rheticus's six-function table; Surviving source: published posthumously
- **1748** — Event: Euler's definition of the function; Surviving source: *Introductio in analysin infinitorum*

