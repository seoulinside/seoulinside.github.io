Random Walks, Starting from a Single Coin - Unpredictable Steps, Predictable Crowds: Reading the Normal Distribution and Entropy  



## Coin Flips and Random Walks: The Basics [R.1]

**Coin Flips, Random Walks, and the √n Law**

Original: https://seoulinside.substack.com/p/coin-flips-and-random-walks-the-basics

A person stands on a line and flips a coin. Heads, and they take one step to the right. Tails, one step to the left. No one knows which way the next step will go. "How many heads came up?" and "Where is the person standing now?" are the same question, because the record of the coin is the record of the footprints. Introducing the coin flip first and then showing at once that it is the same problem as a drunkard's walk follows the same order as Chapter 6 of Volume 1 of the Feynman Lectures on Physics.

If heads and tails are equally likely, this person is, on average, at the starting point. That does not mean they stay near the start. Steps to the right and steps to the left simply cancel in the average. To find out how far they have gone, you have to throw away direction, which is why you square the distance. Each additional step adds terms to the square: one carrying a ± sign, and a 1. Averaged, the ± term vanishes and only the 1 remains. After n steps, the mean squared distance is n, and the typical distance is √n.

So after 100 steps the person is typically about 10 steps away, and after 10,000 steps about 100. They get farther, but relative to the distance walked it shrinks from 10% to 1%. The wobble grows while its share of the total shrinks. Order does not arise because chance disappears.

So where is the person most likely to be standing? There is only one way to reach the far right end: heads every single time. The ways to end up near the starting point are as numerous as the orderings that mix heads and tails. Let many people walk, and they pile up high in the middle and thinly at the edges. As the number of steps grows, that outline approaches the bell shape of the normal distribution. One person's path may be arbitrary, but the overall picture of all the paths is strikingly neat.

This is not limited to coins. Even if the steps differ in length, as long as they are independent, have finite spread, and no handful of large steps dominates the total, the sum again heads toward a bell shape. The coin flip is the lowest doorstep into the central limit theorem.

The original includes a simulator where you can run many paths and watch the bell shape build up.

---

## From Coins to Compasses: The 2D Random Walk — Why the Drunkard Stays Near the Pub, According to Rayleigh [R.2]

**The Rayleigh Distribution: Why Does the Drunkard Stay Near the Pub?**

Original: https://seoulinside.substack.com/p/from-coins-to-compasses-the-2d-random

This time, the person standing outside the pub takes a step not just left or right but in any direction at all. The direction of each step is unrelated to the one before. After a long while, where is this person? Karl Pearson posed this question in *Nature* in 1905, and Lord Rayleigh answered that he had already solved it in 1880. The exchange made the term "random walk" widely known.

Since the steps favor none of north, south, east, or west, there is no reason for their sum to favor any direction either. Some steps cancel one another and some add up. After n steps, the mean squared distance is n. The √n law we saw on the line holds unchanged on the plane. A new step, on average, points neither along nor against the current position, so the squared distance grows by just 1 each time.

Let many people walk and look down from above, and the dots form a round hill centered on the pub. The densest spot is right in front of the pub. But pick a single person and ask "how far from the pub is this person likely to be?", and the most probable distance is not zero. With a step length of 1, it is about √(n/2).

This looks like a contradiction, but the two questions are different. The patch of ground right in front of the pub is the likeliest place to find someone, yet there is almost no ground corresponding to distance zero. Farther out, the circumference at a given distance grows wider and the density per patch of ground thins. The competition between widening and thinning creates a peak somewhere in between. That is the Rayleigh distribution. The most crowded spot and the most common distance are not the same thing.

This picture appears even without a drunkard. A radio wave that arrives along many paths after bouncing off buildings, or laser light scattered from a rough surface, is a sum of arrows whose directions, or rather phases, are all different. If no single arrow clearly dominates and the phases are evenly mixed, the size of the sum follows the same distribution. The same is true when the east-west and north-south errors of a GPS fix are independent normal distributions of equal size. When those conditions break, for instance when a strong direct signal is present, the shape changes too.

At the start, each step tells you nothing but its direction. Add enough of them and the individual directions are forgotten; only how far things have spread remains.

The original includes a simulator where you can watch tens of thousands of drunkards form a round hill.

---

## The Drunken Sailor Walks in 3D | Random Walks [R.3]

**The 3D Random Walk, the Maxwell Distribution, and Light in the Sun**

Original: https://seoulinside.substack.com/p/the-drunken-sailor-walks-in-3d

Instead of a drunk person, imagine a bird. It flies a short hop in any direction in space: north, south, east, west, up, or down. Each hop is arbitrary, but none favors any direction.

Something stays the same here as well. After n steps, the mean squared distance is still n. On a line, on a plane, or in space, the typical distance grows on the scale of √n.

What changes is how many places lie at the same distance. On the plane those places form a circle; in space they form the surface of a sphere. The surface of a sphere grows much faster as you move outward. The densest spot is still the starting point, but the most common distance is away from it. This is why the planar Rayleigh distribution becomes the Maxwell distribution in space.

The difference between dimensions shows up most dramatically in the question "can you get back?" If you walk forever on a lattice, then on a line and on a plane you are certain (probability 1) to return to the starting point someday. In three dimensions, that probability is only about 34%. The chance of happening to be at the starting point falls off so quickly with time that even summing all the remaining chances never reaches certainty. As the aphorism attributed to Kakutani puts it, a drunk man will find his way home, but a drunk bird may get lost forever.

Motion that keeps forgetting its direction also exists inside the Sun. From the center to the surface, light would take 2.3 seconds if it went straight. But light cannot go straight. It collides, is absorbed, and re-emerges, losing its direction each time. It is less a single photon making a long journey than energy running a relay, and the time it takes ranges from tens of thousands of years to well over a hundred thousand, depending on the model. This figure is the diffusion time to escape the radiative zone; even with the same step length, it splits into roughly 30,000 to 170,000 years depending on how you define "time." The distance traveled in a straight line and the length of the path actually walked are entirely different things.

Ink spreading in water, molecules drifting toward a cell, and E. coli swimming and changing direction can all be seen through the same lens. If steps do not influence one another for long and there is no bias, then from far away the details vanish and only the size of the spread remains.

The original includes a 3D interactive page where you can change the set of step directions and watch the Maxwell curve emerge.

---

## A 3D Random Walk Under Gravity: What Happens When You Give the Drunken Sailor Gravity [R.4]

**Random Walks Under Gravity: The Atmosphere and Perrin's Experiment**

Original: https://seoulinside.substack.com/p/a-3d-random-walk-under-gravity-what

This time, we tilt the ground slightly under the drunk person's feet. They still walk in any direction, but a downward step is a little easier than an upward one. That is gravity.

Without a floor, the people would drift downward forever. Put in a floor and things change. Gravity keeps pulling down, while the random steps spread people from the crowded bottom to the sparse top. When the two balance, a pile forms in which the number of people drops by the same fraction for each fixed height you climb.

Air is stacked in just this way. Simplifying to a constant temperature, the air halves about every 5.8 km of ascent. The tiny grains Perrin watched through a microscope halved every 30 micrometers. The scales differ by about 200 million times, yet the shape is the same. The jostling of invisible molecules showed up as the stacked shape of the grains. From this measurement Perrin obtained Avogadro's number, which supported the reality of atoms and led to his 1926 Nobel Prize in Physics.

But what shape results and how long it takes to get there are different questions. Even if you know how muddy water will finally settle, how many minutes it takes depends on how the grains move. Likewise, when simulating on a computer, reading the number of steps directly as time can give wrong answers.

The most interesting part is the question of returning. With a floor and gravity, height is bound near the floor. So you return to the starting point with probability 1. But sideways you can still wander without limit, so although you certainly return, the mean time to return is infinite. Usually the return comes quickly, but the rare, very long excursions keep dragging the average upward without end.

Now suppose that instead of a floor, a single point pulls from all directions. Whether the force is constant in strength or spring-like, the sideways routes of escape are closed off. You now certainly return, and the mean time is finite.

However, attraction alone does not guarantee capture. A force that weakens rapidly with distance, like a planet's gravity, cannot bind a gas forever in open space. Even for "gravity," how strongly it remains at a distance decides the fate.

Then why doesn't Earth's atmosphere disperse? Because Earth's radius is more than 750 times the length scale above (about 8.4 km). When this ratio is large enough, gas stays bound near the body. Note, though, that this is the story of a simple model assuming constant temperature; in the real atmosphere, effects such as fast molecules leaking away also come into play.

The original includes an interactive page where you can vary the strength of gravity and see the shape of the pile.

---

## Further Reading

---

## Entropy Across Physics and Information: A Structured Guide [R.5]

**Entropy: The "Number of Ways" Counted by Boltzmann and Shannon**

Original: https://seoulinside.substack.com/p/entropy-across-physics-and-information

There are only a few arrangements in which every object on a desk is in its place. The arrangements you would call "messy" are countless. Move things around at random and the room drifts toward messiness, not because the room likes disorder but because there are far more paths in that direction.

Entropy is the scale that measures the number of such paths. There is one way for two dice to sum to 2 and six ways to sum to 7. On the surface each is a single number, but the number of ways hidden behind it differs. Boltzmann's S = k ln Ω says that the more inner details there are behind one outward appearance, the larger the entropy.

Shannon met the same quantity through a different question: "How much do I not know about what comes next?" A coin that always lands heads has nothing to tell you, while a fair coin is the hardest to predict. When all cases are equally likely, the two scales differ only by a constant factor.

Gas molecules that start crowded in one corner soon spread through the whole box. Coming back is not forbidden. If you reverse every velocity exactly, the dynamics permits a path back to the past. But such states are absurdly rare, and the tiniest deviation scrambles the path. This is why cooled coffee never spontaneously begins to boil. The second law of thermodynamics wears the face of overwhelming probability.

The drunkard's walk meets entropy here too. The next step of one person cannot be known, but many people form a widely spread bell shape. Once the size of the spread is fixed, the distribution with the largest entropy is exactly that bell shape. The shape that emerges when you pretend to know as little as possible and the shape that emerges when much chance accumulates are the same.

Still, the word "disorder" calls for care. The value changes depending on what you treat as the same state and how finely you divide the box. Entropy is not an impression of messiness; it is the work of counting the things we have decided not to distinguish.

The original goes further, covering quantum entropy, black hole entropy (S = A/4), KL divergence, and Python verification code, and also provides a simulator in which you can try the velocity-reversal experiment yourself.

---

### Sigma and Integral: What a Sum of Vectors Tells You Is "Displacement" [C.6]

**What Remains When You Add Vectors: Displacement, and the Road to the Random Walk's √n**

Original: [https://seoulinside.substack.com/p/sigma-and-integral-what-a-sum-of](https://seoulinside.substack.com/p/sigma-and-integral-what-a-sum-of)

Suppose someone starts in Seoul, passes through Daejeon and Daegu, and arrives in Busan. You can ask them two things: "Where did you move from and to?" and "How far did you drive?" The first answer is a single arrow pointing from Seoul toward Busan (about 325 km); the second is the length actually driven along the road. The first is displacement, the second is distance traveled. Displacement is a vector with direction, determined by the start and end points alone. Distance traveled is a non-negative number with no direction, and it grows the longer the route.

An analogy with two devices on a car dashboard makes it easy. The odometer keeps adding the length the wheels have rolled, so it never decreases even if you turn back. The device that shows straight-line distance from the starting point decreases when you head back, and reads 0 when you arrive home. If you go to the supermarket and back, the odometer reads 4 km while the distance from home is 0. Both are working honestly; they simply ask different questions.

This piece holds on to one sentence from beginning to end: **adding the vectors themselves gives displacement, and adding the magnitudes of the vectors gives distance traveled.** Even though the summation symbol Σ looks the same, whether you add while keeping direction or while discarding it produces entirely different quantities.

#### The sum does not remember the path

Follow six moves in order: (2,1), (1,3), (−3,1), (2,−4), (−1,−2), (4,2). After each move, the running total, the partial sum, is the current position. The position changes as (2,1) → (3,4) → (0,5) → (2,1) → (1,−1) → (5,1). The final displacement is (5,1), with magnitude about 5.10. The distance traveled, the sum of the lengths of all six moves, is about 19.74, nearly four times the magnitude of the displacement.

The table contains one oddity: the fourth position is the same as the first, (2,1). This is because the second, third, and fourth moves sum to (0,0). It is a small loop traveled once around, contributing nothing to displacement. Yet the roughly 10.8 spent walking that loop is fully included in the distance traveled. **A segment that doubles back is erased from the displacement but remains in the distance traveled.**

Why it is erased is explained by a single line of algebra. Each move is the difference of neighboring partial sums (vₖ = Sₖ − Sₖ₋₁). Adding them all up, (S₁−S₀) + (S₂−S₁) + … + (Sₙ−Sₙ₋₁), the intermediate terms cancel one after another, leaving only Sₙ − S₀. This is a telescoping sum. The sum fails to remember the shape of the path because all the intermediate points have been cancelled. Indeed, if you carry out the same six moves in reverse order, every point passed through is different, but the arrival point is still (5,1) and the distance traveled is still 19.74. What changes with order is only the partial sums, that is, the path.

#### How straight did you go?

An inequality always holds between the two quantities.

> |Σvᵢ| ≤ Σ|vᵢ|

It says the magnitude of the sum cannot exceed the sum of the magnitudes. It is the triangle inequality, that one side of a triangle is shorter than the sum of the other two, extended to many vectors. If you walk 3 east and 4 north, the straight-line distance is 5, but you actually walk 7. Equality holds only when all moves point in the same direction, and the more the direction bends or reverses, the wider the gap between the two.

The author turns this gap into a single number and calls it "straightness" (noting that this is not a standard term but a name chosen for this piece).

> Straightness = magnitude of displacement ÷ distance traveled

Going straight gives 1; returning to the starting point gives 0. The six moves above give 5.10 ÷ 19.74, about 0.26, and the right-angle move (3, 4) gives 5 ÷ 7, about 0.71. Looking at just two steps of unit length makes it clearer. If the angle between the two steps is 0°, the displacement is 2; at 90°, about 1.41; at 180°, 0. The distance traveled is always 2 regardless of the angle. The more the directions diverge, the larger the share that cancels, while the distance traveled keeps piling up, unaware of it.

#### What if the directions are random?

Now consider the case where every step has length 1 and the directions are arbitrary. By definition the distance traveled is always n. How large is the displacement? Squaring the magnitude of the sum vector S gives two kinds of terms.

> |S|² = n + 2 Σ vᵢ·vⱼ (the dot product between two different steps)

If directions are independent and random, the dot product between two steps (= cos θ) comes out positive and negative equally often. Averaged, these terms become 0, leaving only n. So the mean square of the displacement is n, and the typical magnitude is √n. Even after walking 100 steps, you get on average only about 10 away from the start, and after 1600 steps about 40. In the simulation shown in the piece, at 1600 steps the root-mean-square was 39.57 and the mean displacement was 35.02. The mean displacement is known to be slightly smaller than √n, about 0.886√n. The straightness is roughly 1/√n, so the more you walk, the less straight you go.

This is the √n law from R.1 explained again in the language of "cancellation." There we said the terms carrying ± vanish in the average; here we say the dot products between different steps vanish in the average. It is the same calculation. The contrast that adding while discarding direction gives n, and adding while keeping direction gives √n, sums up the heart of the random walk in one sentence.

---

### Is Urban Growth Entropy or a Random Walk? [R.6]

**Is Urban Growth Entropy or a Random Walk? Staying Close Is Not Evidence of Attraction**

Original: [https://seoulinside.substack.com/p/is-urban-growth-entropy-or-a-random](https://seoulinside.substack.com/p/is-urban-growth-entropy-or-a-random)

About 60% of the people who leave Seoul go to Gyeonggi Province. Looking at that number alone, one is tempted to say that Seoul has a force pulling toward the center. But diffusion with short steps predicts "move somewhere nearby" just as well. Staying close may not be evidence of a well; it may simply be the default prediction that unbiased diffusion already makes. So before asking "is there a well in Seoul?", this piece asks how much of the observation an unconstrained model explains. What is walking here is not commuters but households moving house.

First there are two baselines. With no constraints at all, entropy maximization gives a uniform distribution spread evenly over the whole region, and it does not remember the starting point. A random walk gives a Gaussian centered on the starting point, with a spread that grows only as √t. They answer the same question, "does it remember the starting point?", in opposite ways. A city-like shape, dense at the center and sparse at the edges, emerges from the random-walk baseline without needing separate explanation. However, on finite land a random walk also becomes uniform given enough time, so this baseline holds only while the elapsed time is shorter than the homogenization time (roughly L²/π²D).

Adding constraints one by one makes the two models diverge. With a wall, the entropy model fills the inside of the wall uniformly, while the random walk piles up density where it touches the wall. The biggest divergence is at a wall with a gap. A wall with a gap, like Seoul's greenbelt or the Han River, means nothing to the entropy model, because it assumes you can go anywhere. For the random walk, the gap becomes a bottleneck, so the far side fills slowly or only by jumps. A well is different. With a well, both models end up with the same Gaussian final shape, so they can be told apart only by the process of arriving and the time it takes. That is where the role of a corridor shows. With local steps alone, reaching a well at distance L takes time proportional to L², so ten times the distance takes a hundred times as long. If a corridor creates a flow, this drops to something proportional to L. The entropy model merely assumes that arrival is possible, while the random walk bills you for the time.

When the well is strong enough to beat diffusion, the situation changes. If the restoring force k is sufficiently larger than the diffusion D, the equilibrium state itself is concentration, and the width of the distribution is σ² = D/k. In this case the periphery does not disappear; it falls below the "critical density at which it can count as a city." That boundary is set not by population size but by the ratio of the well to diffusion, and it widens only logarithmically as population grows. Also, since a random walk moves only between adjacent places, the emptying-out process should take the form of a front spreading from the edge inward. "Does population decline begin in order of distance from the hub?" becomes a testable statement. This is not a claim that this model alone explains regional extinction. To talk about extinction, you also need self-reinforcement below the critical density, where schools and hospitals pull out, as well as births and deaths separately.

As cases, Innovation Cities and Sejong are contrasted with Pangyo. Innovation Cities and Sejong are designed wells, but the deeper well of the Seoul metropolitan area is close by, so they leak through patterns such as not relocating with families or moving to Seoul when children reach school age. Pangyo sits inside the diffusion front and also has a corridor, 13 minutes from Gangnam, so it is a case where the baseline, a designed well, and a corridor all overlap. Hence the policy hypothesis the piece offers is not that "policy matters less in adjacent areas," but that the same policy works better where the baseline's tailwind (adjacency and corridors) is present.

---

## A Mathematical Stroll Starting from (x+y)² | From Pascal's Triangle to the Normal Distribution and Entropy [R.0]

**From Pascal's Triangle to the Normal Distribution and Entropy**

Original: https://seoulinside.substack.com/p/a-mathematical-stroll-starting-from

Expand (x+y)² and you get x² + 2xy + y². In the coefficients 1, 2, 1, what deserves notice is the 2 in the middle. It means there are two orders in which to pick x and y: xy and yx. The coefficients are not a byproduct of calculation but the result of counting cases. This one fact takes us farther than you might expect.

Increase the number of brackets to ten, and the coefficients become 1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1. They add up to 1024, that is, 2¹⁰. Naturally so, since each bracket involves choosing one of two options. Now call x tails and y heads. Divide the coefficients by 1024 and you get the probability of k heads in ten coin flips. Algebra turns into probability, and nothing new was computed.

Why is the middle the highest? There is only one way to get heads all ten times, but there are 252 ways to get five of each mixed together. Special outcomes have narrow paths; ordinary outcomes have wide ones. Looking at the ratios of neighboring coefficients makes it clearer. They climb steeply at first, 10 times and 4.5 times, then gradually flatten, and after passing the middle drop below 1 and descend. Because this ratio changes slowly and regularly, the bars trace a smooth bell shape. As you increase the number of flips, its outline approaches the normal distribution.

There is, however, an easily misunderstood point. That the middle is the most common does not mean "exactly half" happens often. With ten flips it is about 25%, with a hundred about 8%, and with a thousand about 2.5%, shrinking each time. Yet the proportion of heads gathers ever closer around 1/2. The probability of each single slot becomes small, but a great many such slots lie around 1/2. The law of large numbers is a promise about "near half," not "exactly half."

Knowing the width of the bell shape lets us answer real-world questions. This is why a poll of 1000 people has an error of about ±3 percentage points. Each response is treated as one coin flip. The width is inversely proportional to the square root of the sample size, so halving the error requires surveying four times as many people. But this calculation measures only the chance involved when the sample is drawn fairly. Problems such as biased questions or particular groups of people not responding do not disappear no matter how many are surveyed.

Not every case becomes a bell shape, either. When attempts are many and events are rare, as in a situation where 1000 transactions yield an average of 2 errors, the distribution resembles the lopsided Poisson distribution. Even the same binomial distribution shows a different face depending on the conditions.

The same table of coefficients can also be read through something other than probability. Add along the diagonals and you get the Fibonacci numbers; shade only the odd entries and a fractal pattern appears. If you pack the coefficients into the single expression (1+x)ⁿ, properties that were proved separately come back just by plugging values into x or differentiating. A problem about a table becomes a problem about an expression.

Finally, when n becomes very large, the size of the coefficients grows roughly as 2 to the power nH. H is the entropy, the uncertainty of a single coin flip. The work of counting cases becomes the question of how many bits are needed to write down the information. A fair split between heads and tails is the hardest to predict and also has the most cases. The "middle is highest" we saw at the start has returned in another language.

Looking back, what we did is simple: count exhaustively, divide by the whole, and watch the shape as the numbers grow. The small 2 in the middle of 1, 2, 1 already contained the reason order arises out of chance.

The original includes an interactive page where you can hands-on watch the coefficient table turn into a bell shape.

---
