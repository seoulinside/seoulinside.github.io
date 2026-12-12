# AE.3 Inverse Functions: A Graph Read Backwards, an Undo Button

*AE.3 · Algebra · Exponents and Logarithms · Part 3*

---

> "When 10^x = 2, what is x?"

Try answering it in your head!

---

## Step 1. Going forward: pick x and look at 10^x

Raise x from 0.0 to 1.0 in steps of 0.1 and press 10^x on a calculator. (Values are written to three decimal places.)

```
10^0.0 = 1.000
10^0.1 = 1.259
10^0.2 = 1.585
10^0.3 = 1.995
10^0.4 = 2.512
10^0.5 = 3.162
10^0.6 = 3.981
10^0.7 = 5.012
10^0.8 = 6.310
10^0.9 = 7.943
10^1.0 = 10.000
```

The numbers alone don't give much of a feel. Let's turn them into bars. One `#` equals 0.2.

```
x = 0.0 |##### 1.000
x = 0.1 |###### 1.259
x = 0.2 |######## 1.585
x = 0.3 |########## 1.995
x = 0.4 |############# 2.512
x = 0.5 |################ 3.162
x = 0.6 |#################### 3.981
x = 0.7 |######################### 5.012
x = 0.8 |################################ 6.310
x = 0.9 |######################################## 7.943
x = 1.0 |################################################## 10.000
```

x rises by the same 0.1 each time, but the bars grow by larger and larger amounts. Going from 0.0 to 0.1, the value goes from 1.000 to 1.259, a gain of only 0.259. Going from 0.9 to 1.0, it goes from 7.943 to 10.000, a gain of 2.057.

Now let's plot the points and connect them. The horizontal axis is x and the vertical axis is 10^x. `o` marks a point from the list above, and `.` is the line connecting them.

```
  10 +                                                 .o
     |                                                ..
   9 +                                               ..
     |                                              ..
   8 +                                            .o.
     |                                           ..
   7 +                                         ...
     |                                        o.
   6 +                                      ...
     |                                    ...
   5 +                                  .o.
     |                               ....
   4 +                             .o.
     |                          ....
   3 +                      ...o.
     |                  ..o..
   2 +            ...o...
     |     o....o..
   1 +o.....
     +---------------------------------------------------
      0         0.2       0.4       0.6       0.8       1
```

It is a curve that starts out leisurely at the lower left and shoots up more steeply as it moves right. Remember this curve. It keeps coming back below.

### 1-1. Is the space between the points really on this line?

Just now we plotted 11 points and **simply connected them.** But at x values between the points, such as 0.25 or 0.65, does 10^x really lie on that line? Let's check with a calculator, using x values that weren't in the list above.

```
10^0.05 = 1.122
10^0.15 = 1.413
10^0.25 = 1.778
10^0.35 = 2.239
10^0.45 = 2.818
10^0.55 = 3.548
10^0.65 = 4.467
10^0.75 = 5.623
10^0.85 = 7.079
10^0.95 = 8.913
```

10^0.25 = 1.778 lies between its neighbors 10^0.2 = 1.585 and 10^0.3 = 1.995, and every other value also falls at a height between its two neighboring points. We have checked only ten places, not every place, but it gives a sense that the line connecting the points is not a baseless drawing. Here is why that sense is right.

In AE.2 we said that "multiplying 10 by itself 0.5 times" sounds awkward, but it can be read as the number that gives 10 when multiplied by itself twice.

```
10^0.5 × 10^0.5 = 10^1 = 10        10^0.5 = 3.162…   (3.162 × 3.162 ≈ 10)
```

The same rule extends to numbers like 0.25 and 0.65, so for any x, a value of 10^x is determined. And as x increases, 10^x keeps increasing. These two facts (it runs without breaks, and it keeps growing) are what let us say below that "if you fix a height, exactly one x comes out." Putting the reason into the language of mathematics is postponed to the next article (AE.4).

If you now understand that the curve is not "a join of points" but "10^x for every x," that is enough.

---

## Step 2. Asking backwards: fix the height and find x

This time we reverse the direction. Instead of fixing x and asking for the height, **we fix the height and ask for x.**

> For the height to be 2, what must x be?

On the graph, draw a horizontal line (`-`) at height 2, go down from where it meets the curve (`X`), and read the horizontal scale.

```
  10 +                                                 .o
     |                                                ..
   9 +                                               ..
     |                                              ..
   8 +                                            .o.
     |                                           ..
   7 +                                         ...
     |                                        o.
   6 +                                      ...
     |                                    ...
   5 +                                  .o.
     |                               ....
   4 +                             .o.
     |                          ....
   3 +                      ...o.
     |                  ..o..
   2 +------------...X...--------------------------------
     |     o....o..
   1 +o.....
     +---------------------------------------------------
      0         0.2       0.4       0.6       0.8       1
```

The scale mark right below `X` is near 0.3. The Step 1 list agrees: 10^0.3 = 1.995 almost reaches 2, and 10^0.4 = 2.512 has gone past 2, so x is between 0.3 and 0.4.

Let's narrow it down with the calculator.

```
10^0.30       = 1.9953         a bit short
10^0.31       = 2.0417         overshoots
10^0.301      = 1.99986        just slightly short
10^0.30103    = 2.00000002     nearly exact
```

Let's do this not only for height 2 but for every height from 1 to 10. (These are values we already pressed in AE.1. The reason the last digits are rounded up is in section 2-3 of AE.1. All are approximations.)

```
10^x = 1  when x  →  0
10^x = 2  when x  ≈  0.30103
10^x = 3  when x  ≈  0.47713
10^x = 4  when x  ≈  0.60206
10^x = 5  when x  ≈  0.69898
10^x = 6  when x  ≈  0.77816
10^x = 7  when x  ≈  0.84510
10^x = 8  when x  ≈  0.90309
10^x = 9  when x  ≈  0.95426
10^x = 10 when x  →  1
```

The Step 1 curve and this list are points on the same curve. In Step 1 we **fixed the horizontal and read the vertical**; in Step 2 we merely **fixed the vertical and read the horizontal.** It is the same curve read from a different direction.

---

## Step 3. A new graph: swap horizontal and vertical

Let's plot the points from the Step 2 list as (height, x). The horizontal axis is the height (1 to 10), and the vertical axis is x.

```
   1 +                                          ...o
     |                                     ...o..
     |                                 ..o..
     |                            ..o..
 0.8 +                         o...
     |                      ....
     |                   .o..
     |                ....
 0.6 +              .o.
     |            ...
     |          o..
     |        ...
 0.4 +       ..
     |      ..
     |    .o.
     |   ..
 0.2 +  ..
     |  .
     | ..
     |..
   0 +o
     +----------------------------------------------
      1    2    3    4    5    6    7    8    9    10
```

The shape is flipped relative to Step 1. The Step 1 curve got steeper and steeper; this curve shoots up at first and then gradually flattens out.

Let's look at it as bars too. One `#` equals 0.02.

```
height  1 | 0
height  2 |############### 0.30103
height  3 |######################## 0.47713
height  4 |############################## 0.60206
height  5 |################################### 0.69898
height  6 |####################################### 0.77816
height  7 |########################################## 0.84510
height  8 |############################################# 0.90309
height  9 |################################################ 0.95426
height 10 |################################################## 1
```

By the time we reach 2, we have already covered 30% of the way from 1 to 10. By contrast, the last step from 9 to 10 is only about 0.046.

There is one more thing worth noticing.

```
number:   1   →   2   →   4   →   8
x:        0      0.30103  0.60206  0.90309
```

Each time the number doubles, x increases by **exactly the same 0.30103.** This is the moment multiplication turns into addition. In Step 8 we will build a ruler out of this directly, and in Step 7 we will get the reason in one line.

---

## Step 4. Both graphs on one page: a mirror

Let's overlay the Step 1 curve and the Step 3 curve on one set of axes. To see both together, we widen the range from −2 to 2.

- `o`: the Step 1 curve (x, 10^x)
- `*`: the Step 3 curve. Points with the horizontal and vertical swapped
- `.`: the straight line y = x (the diagonal)
- `A` = (0, 1), `B` = (1, 0), `C` = (0.301, 2), `D` = (2, 0.301)

```
                            |   C                      ..
                            |   o                    ...
                            |  oo                  ...
                            | oo                 ...
                            | o                ...
                            |oo              ...
                            oo             ...
                            A            ...
                           oo          ...
                         ooo|        ...
                        oo  |      ...
                      ooo   |    ...
                   oooo     |  ...                 *****D
            oooooooo        |...             *******
ooooooooooooo---------------+-----------**B**------------
                         ...|        ****
                       ...  |     ****
                     ...    |   ***
                   ...      |  **
                 ...        | **
               ...          | *
             ...            |**
           ...              |*
         ...                |*
       ...                  **
     ...                    *
   ...                      *
 ...                        *
..                          *
```

Imagine folding the paper along the diagonal (`.`). The `o` curve and the `*` curve land on top of each other. `A` and `B` are partners of each other, and so are `C` and `D`. The two curves are **mirror images across y = x.**

We can confirm with our eyes that it is a mirror in one more way.

- The `o` curve hugs the horizontal axis from above as it goes left. (However far it goes, it never reaches 0.)
- The `*` curve hugs the vertical axis from the right as it goes down. (However far down it goes, it never touches or crosses the vertical axis.)

**Why it really is a mirror.** Take a pair of partner points (a, b) and (b, a) (with a ≠ b).

```
midpoint = ((a + b)/2, (a + b)/2)           lies on y = x
slope of the segment joining the two points = (b − a)/(a − b) = −1
```

The midpoint is on y = x, and the segment is perpendicular to that line (slopes −1 and 1). This is exactly what symmetry about y = x means. Swapping horizontal and vertical is always a mirror across the diagonal.

### 4-1. If it's a mirror, why don't they meet?

Look at the picture above again. The two curves are mirror images, yet **they never meet.** The `o` curve is always above the diagonal and the `*` curve is always below. Shouldn't an image in a mirror meet its original at the surface of the mirror (the diagonal)?

It doesn't have to. If partner points (a, b) and (b, a) are different points, neither is on the diagonal; one lies on each side of it. For a curve to touch the diagonal, a point on the curve would have to be **its own partner**, that is, a point (a, a). 10^x has no such point.

```
x = 0.1    10^x = 1.259   >   x = 0.1   >   log x = −1
x = 0.5    10^x = 3.162   >   x = 0.5   >   log x = −0.30103
x = 1      10^x = 10      >   x = 1     >   log x = 0
x = 2      10^x = 100     >   x = 2     >   log x = 0.30103
x = 10     10^x = 10^10   >   x = 10    >   log x = 1
```

10^x is greater than x everywhere, and x is greater than log x. Even where they come closest, the vertical gap between the curve and the diagonal is about 0.8.

**Bonus: with a smaller base, they do meet.** If we use a small base a instead of base 10, the curve can touch the diagonal. The boundary base is e^(1/e) ≈ 1.4447.

```
base a > 1.4447    a^x never meets the diagonal       (base 10 and base 2 are here)
base a = 1.4447    touches it at exactly one point, just grazing
base a < 1.4447    meets it at two points             (e.g. the solutions of 1.4^x = x are about 1.89 and 4.41)
```

Check with a calculator that 1.4^1.89 ≈ 1.89 and 1.4^4.41 ≈ 4.41. The closer the base is to 1, the gentler the curve, so it comes to meet the diagonal.

### Practice 1

① The graph of 10^x passes through (−2, 0.01). What is its partner on the Step 3 curve?
② The Step 3 curve passes through (1000, 3). What is its partner on the 10^x curve?
③ The graph of 10^x passes through (0.30103, 2). What is its partner?
④ Why can't the Step 3 curve appear to the left of the vertical axis?
⑤ Confirm with numbers at x = 3 that the 10^x curve and the diagonal do not meet.

.

.

Answers

```
① (0.01, −2)
② (3, 1000)
③ (2, 0.30103)     C and D in the figure above
④ A point on the Step 3 curve comes from a point (b, a) on the 10^x curve.
   Since 10^x is always positive, the horizontal coordinate of the partner point is always positive.
⑤ 10^3 = 1000 > 3 > log 3 = 0.47713
```

If you can see the mirror, you already have the picture that most textbooks want to leave you with.

---

## Step 5. Giving it a name: the inverse function

### 5-1. A function is a machine

Let's draw what we did in Step 1 as a diagram.

```
x  ──►  [ 10^□ ]  ──►  y        (Step 1: put in x, read off the height)
x  ◄──  [  log  ]  ◄──  y        (Step 2: put in the height, read off x)
```

A machine that takes in a number and, following a rule, puts out another number is a **function.** Put x into the 10^□ machine and y comes out. And there is an **opposite machine** that takes this machine's output y and gives back **x.** That is the log machine.

### 5-2. Checking with a calculator

Let's try it on a calculator. Pick any number, press `log`, and then press `10^x`.

```
start              2
press log          0.3010299957
press 10^x         2.00000000017     (a tiny bit above 2. See 2-3 of AE.1)
```

This time, start with a number that isn't in the list and go in the opposite order.

```
start              2.5
press 10^x         316.2277660
press log          2.5
```

The two keys undo each other. This is exactly what we did in Steps 1 through 4. `10^x` sends x to a height, and `log`, which asks backwards, sends that height back to x. The name we gave to the □ in "find □ when 10^□ = 2" in Step 2 was log 2.

### 5-3. The name

> If a function **f** sends x to y, its **inverse function** sends y back to x.

The inverse function of f is written **f⁻¹**. If f(x) = 10^x, then f⁻¹(x) = log x. The two curves in Step 4 were mirror images of each other because one curve is the inverse function of the other.

The relationship is **mutual.** The inverse function of log is 10^x again. This is because reflecting in a mirror twice brings you back to the original.

```
inverse of 10^x  =  log x
inverse of log x =  10^x
```

**A note on notation.** The −1 in f⁻¹ does not mean "one over." Check with f(x) = 10^x and you'll see it's different.

```
f⁻¹(100)  = log 100 = 2     (the □ with 10^□ = 100)
1/f(2)    = 1/100   = 0.01  (the reciprocal, a completely different number)
```

If you only wanted the concept, this is enough. Everything below looks more sharply at the same idea.

---

## Step 6. What happens when places are swapped: input and output

Let's widen the range beyond 0 to 1 and make a list for 10^x, then put below it the list with horizontal and vertical swapped.

```
10^x:   x      −2     −1     0     1     2      0.30103
        10^x   0.01   0.1    1     10    100    2

log:    x      0.01   0.1    1     10    100    2
        log x  −2     −1     0     1     2      0.30103
```

The lower list is the upper list with input and output swapped. Two things follow right away.

**The roles of input and output swap.** 10^x accepts every real number and puts out every positive number (and only positive numbers). Therefore log accepts only positive numbers and puts out every real number. This is why log 0 and log(−3) do not exist. Since 10^x can produce neither 0 nor a negative number, there is nowhere to send them back. It is the same story as in Step 4, where the `o` curve did not go below the horizontal axis and the `*` curve did not go to the left of the vertical axis.

**Two identities.**

```
log(10^x) = x        for every real number x
10^(log A) = A       for every A > 0
```

The second is the "10^(log A) = A" we met in 8-7 of AE.2. The condition A > 0 is not decoration; it is the very swap of input and output we just saw.

### Equals-sign reading check

The equals signs in the formulas above each do a different job. The terminology comes from [R.3, The Equals Sign Has Five Readings](https://seoulinside.substack.com/p/the-equals-sign-has-five-readings).

```
10^□ = 2             Question          Which □ makes both sides equal?
□ = log 2            Name              log 2 is the name of that □
10^(log 2) = 2       Check (identity)  Both sides are the same value
10^0.30103 = 2.00…   Check (computed)  There is a tiny rounding error (to be strict, write ≈)
```

The whole story of logarithms is made of one question, one name, and a check that the name is right.

### Practice 2

① log(10^4.2)  ② 10^(log 77)  ③ log 0.001  ④ log(10^(−3.5))  ⑤ 10^(log 0.25)  ⑥ Why log(−3) does not exist

.

.

Answers

```
① 4.2                      (do 10^□ and then log, and you return to □)
② 77                       (do log and then 10^□, and you return to the original number)
③ −3                       (0.001 = 10^−3)
④ −3.5
⑤ 0.25
⑥ 10^x cannot produce a negative number, so there is no x to send back.
```

If you can read the two tables and the two identities, that is enough.

---

## Step 7. Getting the laws from a one-line definition

Until now, "inverse function" has been a feeling. Now we set up a definition we can use for reasoning.

> **f⁻¹(y) = x means exactly the same thing as f(x) = y.**

The two identities come straight out of this one line. Put f(x) into the y slot of f⁻¹(y) = x and you get f⁻¹(f(x)) = x; put f⁻¹(y) into the x slot of f(x) = y and you get f(f⁻¹(y)) = y. The two identities of Step 6 are now proved for **every** function that has an inverse.

**First reward: the log law is the exponent law seen through the undo button.** Let x = 10^a and y = 10^b. Then a = log x and b = log y.

```
xy = 10^a · 10^b = 10^(a + b)        (exponent law)
log(xy) = log(10^(a + b)) = a + b    (log undoes 10^□)
log(xy) = log x + log y
```

Nothing was memorized. The rule "multiplication becomes addition" that we wrote down in AE.2 flows out here in three lines. The "+0.30103 each time the number doubles" we saw in Step 3 is exactly log(2x) = log 2 + log x.

**Second reward: solving equations.** To pull an unknown out of an exponent, apply the undo.

```
10^x = 50          → x = log 50 = log 5 + 1 = 1.69898
4 · 10^x = 0.2     → 10^x = 0.05 → x = log 0.05 = log 5 − 2 = −1.30102
2^x = 10           → log(2^x) = log 10 → x · log 2 = 1
                   → x = 1 / 0.30103 ≈ 3.3219
```

The log 50 = log 5 + 1 in the first line comes from applying the law we just obtained to 50 = 5 × 10, and the log 0.05 = log 5 − 2 in the second line is because 0.05 = 5 × 10^−2. The last line uses log(2^x) = x · log 2, which we met in 8-5 of AE.2. This solution also means that you must multiply 2 by itself about 3.32 times to reach 10, which previews logarithms in other bases.

### Practice 3

Solve: ① 10^x = 0.3  ② 5 · 10^x = 4000  ③ 3^x = 10 (use log 3 = 0.47713)

.

.

Answers

```
① x = log 0.3 = log 3 − 1 = 0.47713 − 1 = −0.52287
② 10^x = 800 → x = log 800 = log 8 + 2 = 2.90309
③ x · log 3 = 1 → x = 1/0.47713 ≈ 2.0959
```

If you can prove identities from the definition and solve equations, you have reached the stage where the inverse function becomes a usable tool.

---

## Step 8. Straightening the curve: the log scale and the slide rule

*(You can now build with your own hands the "slide rule" we met in AE.1.)*

### 8-1. An ordinary ruler and a log ruler

Let's lay 1 to 10 out on two kinds of rulers. First, the **ordinary ruler.** The gaps between the numbers are all equal.

```
|----|----|----|----|----|----|----|----|----|
1    2    3    4    5    6    7    8    9    10
```

This time we place the numbers at positions given by their **log values.** We use the length of the Step 3 bars directly as the position of each mark. (This ruler uses 40 spaces for 1 to 10.)

```
|-----------|------|----|---|--|--|-|-|-|
1           2      3    4   5  6  7 8 9 10
```

On the log ruler, 1 to 2 takes 12 spaces, while 9 to 10 takes only 2. The larger the number, the tighter the marks. This is why the Step 3 curve flattens out.

### 8-2. Adding lengths gives multiplication

Overlay two log rulers and **slide the upper one to the right.** Align the 1 of the upper ruler with the 2 of the lower ruler. The distance we slid the upper ruler is log 2. Every mark on the upper ruler moves right by that amount.

```
                    1           2      3    4   5  6  7 8 9 10
                    |-----------|------|----|---|--|--|-|-|-|
        |-----------|------|----|---|--|--|-|-|-|
        1           2      3    4   5  6  7 8 9 10
```

Now read directly below the 3 on the upper ruler. It is **6** on the lower ruler. 2 × 3 = 6. Below the 4 on the upper ruler is 8, and below the 5 is 10. We have read a multiplication table off a ruler.

```
distance we slid the upper ruler      log 2          = 0.30103   (about 12 spaces)
length up to 3 on the upper ruler     log 3          = 0.47713   (about 19 spaces)
combined length                       log 2 + log 3  = 0.77816   (about 31 spaces)
number at 31 spaces on the lower ruler → 6            (log 6 = 0.77816)
```

We joined two lengths end to end and got a multiplication. We have seen with our eyes the log(xy) = log x + log y proved in Step 7.

### 8-3. Put a log scale on the vertical axis and the curve becomes a line

Let's redraw the graph from Step 1. The horizontal axis stays x. This time we **make the vertical scale a log ruler.** The vertical marks 1, 2, 3, …, 10 are not evenly spaced but placed at the log-ruler gaps from 8-1.

```
  10 +                                                 .o
   9 +                                               ..
   8 +                                            .o.
   7 +                                          ..
   6 +                                       .o.
     |                                     ..
   5 +                                  .o.
     |                                ..
   4 +                             .o.
     |                           ..
   3 +                        .o.
     |                      ..
     |                   .o.
     |                 ..
   2 +              .o.
     |            ..
     |         .o.
     |       ..
     |    .o.
     |  ..
   1 +o.
     +---------------------------------------------------
      0         0.2       0.4       0.6       0.8       1
```

When we do this, the bent 10^x curve becomes a **straight line.** The reason is simple. Since the vertical scale is a log ruler, reading the position of height 10^x is reading log(10^x), and by the first identity of Step 6 that is x. At horizontal position x the vertical position is x, so it's a line.

We have straightened a curve. The tool that straightens it is log, the undo button of 10^x.

This scale is also used in real life. A graph of a quantity growing at a constant rate (for example, a quantity that grows tenfold every ten years) shoots toward the ceiling on an ordinary scale, but with the vertical axis changed to a log scale it becomes a line and is easy to compare. Graph paper whose vertical axis looks like this is called *log graph paper.*

### Practice 4

Use the picture in 8-2, with the 1 of the upper ruler aligned to the 2 of the lower ruler.

① What is directly below the 4 on the upper ruler?
② What is directly below the 2 on the upper ruler?
③ In the same position, what number on the upper ruler sits directly above the 8 on the lower ruler? What calculation is this?
④ If you align the 1 of the upper ruler with the 3 of the lower ruler, what is below the 3 of the upper ruler?

.

.

Answers

```
① 8    (2 × 4)
② 4    (2 × 2)
③ 4    (8 ÷ 2). We subtract the slid length from the lower ruler, so division is subtraction of lengths.
④ 9    (3 × 3)    log 3 + log 3 = 0.95426 → log 9
```

If you got the picture "multiplication is addition of lengths," you have taken home the greatest treasure of this article.

---

## Step 9. A world whose scales are logarithms

Around us there are many numbers read on a log scale. All have the same shape. **Write the actual quantity in the form 10^□ and use □ as the scale.** The undo button is itself the scale.

**pH.** If the concentration of hydrogen ions dissolved in water is [H⁺] (mol/L), pH is defined as follows.

```
pH = −log [H⁺]            ← the undo (log)
[H⁺] = 10^(−pH)           ← the undo of the undo (10^□)
```

At pH 3, [H⁺] = 10^−3; at pH 5, [H⁺] = 10^−5. When the pH differs by 2, the concentration differs by 10^2 = 100 times. Each time the pH number goes up by 1, the hydrogen ion concentration becomes one tenth.

**Decibels (dB).** Let the sound intensity be I and the reference intensity be I₀. Then:

```
L = 10 · log (I / I₀)            (dB)
I / I₀ = 10^(L / 10)
```

When the intensity becomes 10 times, log 10 = 1, so L increases by 10. When the intensity doubles, 10 × log 2 = 10 × 0.30103 = 3.01, so it increases by about 3 dB. The 0.30103 we saw in Step 3 shows up again here as "3 dB when the sound is doubled."

**Earthquake magnitude.** Magnitude is set based on the log of the earthquake's amplitude. When the magnitude goes up by 1, the amplitude becomes 10 times. (In terms of energy, it is about 10^1.5 ≈ 31.6 times.) Magnitude 6 and magnitude 8 differ by 2 in number, but by 10^2 = 100 times in amplitude.

All three share a rule: each time the number on the scale changes by a fixed amount, the actual quantity changes by a fixed multiple. For pH, going up by 1 makes the concentration one tenth; for magnitude, going up by 1 makes the amplitude 10 times; for dB, going up by 10 makes the intensity 10 times. This is the essence of log, which undoes 10^□. It is a scale that lets us read quantities that vary over an enormous range as small numbers.

### Practice 5

① Of a pH 2 solution and a pH 5 solution, which has the higher hydrogen ion concentration? By what factor?
② If the sound intensity becomes 4 times, by about how many dB does it increase? (log 4 = 0.60206)
③ How many times the amplitude of a magnitude 5 earthquake is that of a magnitude 7 earthquake?
④ What is the pH of water with [H⁺] = 10^−7?

.

.

Answers

```
① The pH 2 one. 10^−2 ÷ 10^−5 = 10^3 = 1000 times
② 10 × log 4 = 10 × 0.60206 ≈ 6.0 dB     (doubling twice is 3 dB + 3 dB)
③ 10^(7−5) = 10^2 = 100 times
④ pH = −log 10^−7 = 7
```

If you understand that log is "a tool that shrinks a large range into a small scale," that is enough.

---

## In closing: back to the first question

> "When 10^x = 2, what is x?"

This question now has a name. x = log 2 ≈ 0.30103. In Step 2 we read it off the graph, in Step 5 we gave that □ the name log 2, in Step 7 we used that name to solve equations, and in Step 8 we used that length to build a ruler. When mathematicians meet a question for which there is no undo button yet, they give a name to that □. That is how log was born.

**In the next article (AE.4).** An undo button is not always available. With x², there is no way to decide whether 4 should go back to 2 or to −2. We will look at when something can be undone, what the slope of the undo button is, and how to make an undo button that has no name.

---

## One-page map

```
Forward    fix x and read the height            x ──► 10^x            (Step 1)
Backward   fix the height and read x            height ──► log(height) (Steps 2–3)
Graph      the two curves mirror across y = x   A(0,1) ↔ B(1,0)       (Step 4)
Name       functions that undo each other       f and f⁻¹             (Step 5)
Identities log(10^x) = x                        every real x
           10^(log A) = A                       A > 0                  (Step 6)
Law        log(xy) = log x + log y              multiplication → addition (Step 7)
Slide rule multiplication is adding lengths     log scale              (Step 8)
Uses       pH, dB, earthquake magnitude         numbers that undo 10^□ (Step 9)
```

---

## One-line summary

**An inverse function is the undo button that reads "f(x) = y" backwards, and log is that button for 10^x, which turns multiplication into addition of lengths.**

---

## Previous and related articles

- AE.1 Common Logarithms: Press First, Understand Later (English edition): https://seoulinside.substack.com/p/ae1-common-logarithms-press-first
- AE.2 Common Logarithms: Raise It to 10^□ and Read It (English edition): https://seoulinside.substack.com/p/ae2-common-logarithms-raise-it-to
- R.3 The Equals Sign Has Five Readings (English edition): https://seoulinside.substack.com/p/the-equals-sign-has-five-readings
