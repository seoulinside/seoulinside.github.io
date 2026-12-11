# AE.2 Common Logarithms: Raise It to 10^□ and Read It

*AE.2 · Algebra · Exponents and Logarithms · Part 2 (Review and Going Deeper)*

> **Every positive number can be written in the form 10^□.**
> Then multiplication becomes addition of the □'s, division becomes subtraction, and powers become multiplication.
> And after calculating with the □'s, you can always **raise 10 to that power** and read the number back.

The **log** you met in Part 1 is exactly this □. In Part 1, we used log only as a name tag and defined it at the very end. This article is not about memorizing new formulas. It is about building one feeling:

```
When a log value shows up → raise 10 to it → read it as a number
```

**If you have read Part 1**, you can skim Steps 1–3 and start from Step 4. Steps 1–3 are a review, so the explanations are short and the focus is on practice. For the detailed reason behind the rounded-up last digits, see 2-3 in Part 1.

Throughout the article there are **eyes-only practice problems**. After each problem there are two dots (.), and the answer comes below them. Stop at the dots and answer in your head. It is fine if you miss. Just trying makes the next explanation much easier to absorb.

All you need is the `10^x` key on a scientific calculator (or `x^y`). On a smartphone, turn the calculator sideways. Even without one, the article is written so you can follow by eye.

Here is the roadmap.

```
Steps 1–3 : Part 1 review (short). The rules for 10^□, and which power of 10 gives 2–9
Steps 4–5 : Split a number, convert to □, calculate, read back / starting values and error
Steps 6–7 : Big and small numbers, whole-number part and decimal part
Step 8    : Giving □ the name log (numbers row / names row, matched 1:1)
Step 9    : Fixing common misunderstandings
Step 10   : The slide rule and a little history (short)
Step 11   : Final practice: raise log values to 10^ and read them
```

---

## Step 1. Why Do Exponents Add? (Review)

10^2 is 10 multiplied 2 times, and 10^3 is 10 multiplied 3 times.

```
10^2 × 10^3 = (10×10) × (10×10×10) = 10^(2+3) = 10^5
10^5 ÷ 10^2 = 10^(5−2) = 10^3          ← subtract what cancelled out
(10^2)^3    = 10^2 × 10^2 × 10^2 = 10^(2×3) = 10^6
```

```
Multiply → add the exponents
Divide   → subtract the exponents
Power    → multiply the exponents
```

If you divide by 10 each time you step down, 10^0 and negative exponents follow naturally.

```
10^2  = 100
10^1  = 10     (÷10)
10^0  = 1      (÷10)
10^−1 = 0.1    (÷10)
10^−2 = 0.01   (÷10)
```

### Practice 1

① 10^1 × 10^3 ② 10^6 ÷ 10^2 ③ (10^4)^2 ④ 100 × 1000 ⑤ 10^3 × 10^−1 ⑥ 10^−2 × 10^−1

.

.

Answers

```
① 10^(1+3)  = 10^4
② 10^(6−2)  = 10^4
③ 10^(4×2)  = 10^8
④ 10^2 × 10^3 = 10^5
⑤ 10^(3−1)  = 10^2   (= 100)
⑥ 10^(−2−1) = 10^−3  (= 0.001)
```

---

## Step 2. What Power of 10 Gives a Number Between 1 and 10? (Review)

Press these on your calculator.

```
10^0.30103 = 2
10^0.47713 = 3
10^0.60206 = 4
10^0.69898 = 5
10^0.77816 = 6
10^0.84510 = 7
10^0.90309 = 8
10^0.95426 = 9
```

The screen shows a value very close to a whole number, like 3.00006. The true exponent is a decimal that goes on forever, so the 5-decimal value is an approximation. Only 5 has its last digit raised by one, written as 0.69898. (See 2-3 in Part 1 for the details.)

### Going Deeper: What Does a Decimal Exponent Mean?

"Multiply 10 by itself 0.5 times" sounds strange. Instead, look for the number that obeys the rule.

```
10^0.5 × 10^0.5 = 10^1 = 10
```

It is the number that gives 10 when multiplied by itself, so 10^0.5 = √10 ≈ 3.162. In the same way, 10^0.25 is the number that gives 10^0.5 when multiplied by itself, about 1.778.

The exponent of 2, 0.30103 ≈ 3/10, works the same way. Multiply 10^0.3 by itself ten times and you get 10^3 = 1000, and multiply 2 by itself ten times and you get 1024. So 10^0.3 is very close to 2.

### Check by Eye

```
10^0.30103  →  2   (a number just above 1 and well below 10)
10^0.95426  →  9   (a number very close to 10)
```

When the exponent is near 0, the result is near 1. When the exponent is near 1, the result is near 10. We will keep using this feeling until the last practice.

---

## Step 3. The Pattern in the List (Review)

The exponents for 2 through 9 are all built from just three starting points (2, 3, and 7).

```
2 → starting point
3 → starting point
4 → 2 × 2         0.30103 × 2           = 0.60206
5 → 10 ÷ 2        1 − 0.30103           = 0.69897 (last digit raised: 0.69898)
6 → 2 × 3         0.30103 + 0.47713     = 0.77816
7 → starting point
8 → 2 × 2 × 2     0.30103 × 3           = 0.90309
9 → 3 × 3         0.47713 × 2           = 0.95426
```

The rules from Step 1 hold exactly the same way for decimal exponents.

### Warm-Up Practice (predict first, then check on your calculator)

① 10^(0.30103 + 0.47713) ② 10^(1 − 0.30103) ③ 10^(0.30103 × 3) ④ 10^(0.47713 × 2) ⑤ 10^(0.30103 + 0.84510)

.

.

Answers

```
① 6    (2 × 3)
② 5    (10 ÷ 2)
③ 8    (2³)
④ 9    (3²)
⑤ 14   (2 × 7)
```

---

## Step 4. The Four Moves for Handling a Whole Number with 10^□

1. **Split:** break the number into a product of smaller numbers.
2. **Convert:** change each number into 10^□.
3. **Calculate:** add or subtract the □'s.
4. **Read:** raise 10 to the result and read which number it is.

### Following the Examples Slowly

**Example 1. 2 × 4**

```
Split     : 2 × 4
Convert   : 10^0.30103 × 10^0.60206
Calculate : 10^(0.30103 + 0.60206) = 10^0.90309
Read      : 10^0.90309 = 8
```

**Example 2. What is 12 as 10^□?**

```
Split     : 12 = 3 × 4
Convert   : 10^0.47713 × 10^0.60206
Calculate : 10^(0.47713 + 0.60206) = 10^1.07919
Read      : 10^1.07919 = 12
```

**Example 3. What is 35 as 10^□?**

```
Split     : 35 = 5 × 7
Convert   : 10^0.69898 × 10^0.84510
Calculate : 10^(0.69898 + 0.84510) = 10^1.54408
Read      : 10^1.54408 = 35
```

**Example 4. 12 × 35 (now two numbers at once)**

```
12 → 10^1.07919
35 → 10^1.54408

Multiply  : 10^1.07919 × 10^1.54408
Calculate : 10^(1.07919 + 1.54408) = 10^2.62327
Read      : 10^2.62327 = 10^2 × 10^0.62327 ≈ 100 × 4.2 = 420
```

**Example 5. 56 ÷ 8**

```
56 = 7 × 8 → 10^(0.84510 + 0.90309) = 10^1.74819
 8         → 10^0.90309

Divide    : 10^1.74819 ÷ 10^0.90309
Calculate : 10^(1.74819 − 0.90309) = 10^0.84510
Read      : 10^0.84510 = 7
```

### Practice A: Multiplication and Division

① 3 × 3 ② 6 × 6 ③ 3 × 9 ④ 8 ÷ 4 ⑤ 9 ÷ 3

.

.

Answers

```
① 10^(0.47713 + 0.47713) = 10^0.95426 = 9
② 10^(0.77816 + 0.77816) = 10^1.55632 = 36
③ 10^(0.47713 + 0.95426) = 10^1.43139 = 27
④ 10^(0.90309 − 0.60206) = 10^0.30103 = 2
⑤ 10^(0.95426 − 0.47713) = 10^0.47713 = 3
```

### Practice B: Converting to 10^□

⑥ 14 ⑦ 15 ⑧ 24 ⑨ 45 ⑩ 63

.

.

Answers

```
⑥ 2×7 → 10^(0.30103 + 0.84510) = 10^1.14613
⑦ 3×5 → 10^(0.47713 + 0.69898) = 10^1.17611
⑧ 3×8 → 10^(0.47713 + 0.90309) = 10^1.38022
⑨ 5×9 → 10^(0.69898 + 0.95426) = 10^1.65324
⑩ 7×9 → 10^(0.84510 + 0.95426) = 10^1.79936
```

### Once More: Same Number, Different Paths

```
36 = 6 × 6     → 0.77816 + 0.77816 = 1.55632
36 = 4 × 9     → 0.60206 + 0.95426 = 1.55632
36 = 2×2×3×3   → 0.30103×2 + 0.47713×2 = 1.55632
```

However you split it, you get the same □.

### Reading Backward: See the □, Guess the Number

How does 2.62327 become 420?

```
Whole-number part 2     → 10^2 = 100
Decimal part 0.62327    → between 4 (0.60206) and 5 (0.69898)
42 = 6 × 7              → 0.77816 + 0.84510 = 1.62326
So 10^0.62326 = 4.2, and the answer is 100 × 4.2 = 420
```

### Practice C: Reading Backward

① 10^1.20412 ② 10^1.39796 ③ 10^2.07919 ④ 10^1.32223

.

.

Answers

```
① 0.60206 × 2 = 1.20412, so 4 × 4 = 16
② 0.69898 × 2 = 1.39796, so 5 × 5 = 25
③ 2.07919 = 1 + 1.07919, and 1.07919 = 0.47713 + 0.60206 (3 × 4 = 12),
   so 10^1 × 12 = 120
④ 0.47713 + 0.84510 = 1.32223, so 3 × 7 = 21
```

In summary, the answers are 16, 25, 120, and 21.

---

## Step 5. Starting Values Without a Calculator, and Error

The exponents of 2, 3, and 7 can be estimated using nearby numbers. (For the full process, see 3-8 in Part 1.)

```
2^10 = 1024 ≈ 10^3        → 10 × □ ≈ 3        → □ ≈ 0.3
3^4  = 81 ≈ 8 × 10        → 4 × □ ≈ 1.9       → □ ≈ 0.475
7^2  = 49 ≈ 100 ÷ 2       → 2 × □ ≈ 1.7       → □ ≈ 0.85
```

### Going Deeper: What About 11 and 13?

For other primes, borrow a nearby number.

```
11^2 = 121 ≈ 120 = 3 × 4 × 10
2 × □ ≈ 0.47713 + 0.60206 + 1 = 2.07919
□ ≈ 1.040   (calculator: 1.04139)

13^2 = 169 ≈ 168 = 3 × 7 × 8
2 × □ ≈ 0.47713 + 0.84510 + 0.90309 = 2.22532
□ ≈ 1.113   (calculator: 1.11394)
```

### Going Deeper: Where Does the Error Come From?

When you calculate 2^100, even a small error becomes 100 times larger.

```
100 × 0.30103       = 30.103
100 × 0.3010299957  = 30.10299957
```

This is enough for finding the number of digits, but if you want several leading digits, you need a longer exponent.

---

## Step 6. Big and Small Numbers: Whole-Number Part and Decimal Part

Split □ into a **whole-number part + a decimal part that is 0 or more and less than 1**. Then read 10^□ as two pieces too.

```
10^(whole + decimal) = 10^whole × 10^decimal
```

### Big Numbers

```
10^3.30103 = 10^3 × 10^0.30103 = 1000 × 2 = 2000
```

When the decimal part is the same, the shape of the digits is the same, and only the whole-number part changes the size.

```
10^0.30103 = 10^0 × 2 = 2
10^1.30103 = 10^1 × 2 = 20
10^2.30103 = 10^2 × 2 = 200
10^3.30103 = 10^3 × 2 = 2000
10^4.30103 = 10^4 × 2 = 20000
```

### Small Numbers

A number smaller than 1 has a negative □. The key is to **always keep the decimal part at 0 or above**.

```
−1.69897 = −2 + 0.30103

10^−1.69897 = 10^−2 × 10^0.30103 = 0.01 × 2 = 0.02
```

When the decimal part stays 0.30103, the leading digit stays 2 and only the number of zeros changes.

```
10^(−1 + 0.30103) = 10^−1 × 2 = 0.2
10^(−2 + 0.30103) = 10^−2 × 2 = 0.02
10^(−3 + 0.30103) = 10^−3 × 2 = 0.002
```

### The Roles of the Two Pieces (and Their Names)

```
Whole-number part → decides the size (number of digits).   Name: characteristic
Decimal part      → decides the leading digit.             Name: mantissa
```

For numbers 1 or greater, **number of digits = characteristic + 1**.

```
10^0.30103 → characteristic 0 → 1-digit number (2)
10^1.30103 → characteristic 1 → 2-digit number (20)
10^3.30103 → characteristic 3 → 4-digit number (2000)
```

### Reading the Leading Digit from the Decimal Part

If you line up the exponents of 2 through 9 like a ladder, you can tell the leading digit from the decimal part alone.

```
decimal part between 0     and 0.301 → leading digit 1
decimal part between 0.301 and 0.477 → leading digit 2
decimal part between 0.477 and 0.602 → leading digit 3
decimal part between 0.602 and 0.699 → leading digit 4
decimal part between 0.699 and 0.778 → leading digit 5
decimal part between 0.778 and 0.845 → leading digit 6
decimal part between 0.845 and 0.903 → leading digit 7
decimal part between 0.903 and 0.954 → leading digit 8
decimal part between 0.954 and 1     → leading digit 9
```

Example: 10^2.62327 has whole-number part 2 and decimal part 0.62327. It is between 0.602 and 0.699, so the leading digit is 4, and it is a 3-digit number → about 420.

### Practice 2: Reading 10^□

① 10^2.47713 ② 10^4.84510 ③ 10^1.60206 ④ 10^−0.52287 ⑤ 10^−2.15490 ⑥ 10^−1.39794

.

.

Answers

```
① 10^2 × 10^0.47713 = 100 × 3 = 300
② 10^4 × 10^0.84510 = 10000 × 7 = 70000
③ 10^1 × 10^0.60206 = 10 × 4 = 40
④ −0.52287 = −1 + 0.47713 → 10^−1 × 3 = 0.3
⑤ −2.15490 = −3 + 0.84510 → 10^−3 × 7 = 0.007
⑥ −1.39794 = −2 + 0.60206 → 10^−2 × 4 = 0.04
```

### Practice 3: Writing a Number as 10^□

⑦ 600 ⑧ 0.8 ⑨ 0.09 ⑩ 20 × 300

.

.

Answers

```
⑦ 600 = 6 × 10^2          → 10^(2 + 0.77816) = 10^2.77816
⑧ 0.8 = 8 × 10^−1         → 10^(−1 + 0.90309) = 10^−0.09691
⑨ 0.09 = 9 × 10^−2        → 10^(−2 + 0.95426) = 10^−1.04574
⑩ 20 = 10^1.30103, 300 = 10^2.47713
   Multiply: 10^(1.30103 + 2.47713) = 10^3.77816 = 10^3 × 6 = 6000
```

---

## Step 7. Feeling the Power: Very Big Numbers

How many digits does 2 multiplied by itself 100 times have?

```
2^100 = (10^0.30103)^100 = 10^30.103
```

The whole-number part 30 is the characteristic, so it has **31 digits**. The decimal part 0.103 is between 0 and 0.301, so the **leading digit is 1**. (The actual value is 1.2676…×10^30)

Instead of multiplying 2 a hundred times on a calculator, one multiplication (100 × 0.30103) gave us both the number of digits and the leading digit.

### Practice 4

① 2^10 ② 3^20 ③ How many digits does 2^64 have? ④ In 0.5^10, at which decimal place does the first non-zero digit appear? ⑤ 5^20 ⑥ 7^10

.

.

Answers

```
① 10 × 0.30103 = 3.0103 → 10^3.0103 → 4 digits (1024)
② 20 × 0.47713 = 9.5426 → 10^9.5426 → 10 digits, decimal part between 3 and 4, so leading digit 3
③ 64 × 0.30103 = 19.26592 → 10^19.26592 → 20 digits
④ 0.5 = 10^−0.30103, so 0.5^10 = 10^−3.0103
   −3.0103 = −4 + 0.9897 → 10^−4 × 9.77… → the 4th decimal place
⑤ 20 × 0.69898 = 13.9796 → 10^13.9796 → 14 digits
⑥ 10 × 0.84510 = 8.4510 → 10^8.4510 → 9 digits
```

---

## Step 8. Give □ a Name and It Is a Log

### 8-1. Giving It a Name

We give a name to the □ we have been using.

> **When 10^□ = A, □ = log A**

The □ in "raise 10 to the power □ to get A" is called **log A**. It is not a new idea. It is a name tag.

Press the `log` key on your calculator. (The `ln` key is a logarithm with a different base.)

```
log 2 = 0.3010299957…
log 3 = 0.4771212547…
log 7 = 0.8450980400…
```

`10^x` takes □ and gives a number, and `log` takes a number and gives □. They are calculations in opposite directions.

### 8-2. Reading Numbers and Names Side by Side

The two rows below say the same thing. The upper row is written with numbers, and the lower row with names.

```
10^0.30103 = 2
10^log 2   = 2        → 0.30103 = log 2

10^0.47713 = 3
10^log 3   = 3        → 0.47713 = log 3

10^0.60206 = 4
10^log 4   = 4        → 0.60206 = log 4

10^0.69898 = 5
10^log 5   = 5        → 0.69898 = log 5

10^0.77816 = 6
10^log 6   = 6        → 0.77816 = log 6

10^0.84510 = 7
10^log 7   = 7        → 0.84510 = log 7

10^0.90309 = 8
10^log 8   = 8        → 0.90309 = log 8

10^0.95426 = 9
10^log 9   = 9        → 0.95426 = log 9
```

The most important agreement is this.

```
log 2 is another name for 0.30103
log 3 is another name for 0.47713
```

Whenever log appears, think "Ah, that is the □ of 10^□," and read it back as a number.

### 8-3. Multiplication: 6 = 2 × 3

We do exactly the calculation from Step 4, but write each line twice, once with numbers and once with names.

**First row. Write the number as 10^□.**

```
Numbers:  10^0.77816 = 10^0.30103 × 10^0.47713
Names:    10^log 6   = 10^log 2   × 10^log 3
```

0.77816 is log 6, 0.30103 is log 2, and 0.47713 is log 3. The upper and lower rows match one slot at a time.

**Second row. Add the □'s of the multiplied 10^□'s.** (the rule from Step 1)

```
Numbers:  10^0.77816 = 10^(0.30103 + 0.47713)
Names:    10^log 6   = 10^(log 2 + log 3)
```

**Third row. Read the exponents on 10^ as equal.**

```
Numbers:  0.77816 = 0.30103 + 0.47713
Names:    log 6   = log 2   + log 3
```

The bottom line is what people usually memorize as a "property of logarithms." But there is nothing to memorize. It is just the result of adding the □'s in the two rows above and reading them by name.

### 8-4. Division: 5 = 10 ÷ 2

```
Numbers:  10^0.69898 = 10^1      ÷ 10^0.30103
Names:    10^log 5   = 10^log 10 ÷ 10^log 2
```

Since 10 = 10^1, log 10 = 1. Division subtracts the □'s.

```
Numbers:  10^0.69898 = 10^(1 − 0.30103)
Names:    10^log 5   = 10^(log 10 − log 2)
```

Reading the □'s:

```
Numbers:  0.69898 = 1 − 0.30103
Names:    log 5   = 1 − log 2
```

(1 − 0.30103 is exactly 0.69897, and I raised the last digit and wrote 0.69898. They point to the same exponent.)

### 8-5. Powers: 8 = 2³

```
Numbers:  10^0.90309 = (10^0.30103)^3
Names:    10^log 8   = (10^log 2)^3
```

A power multiplies the □.

```
Numbers:  10^0.90309 = 10^(0.30103 × 3)
Names:    10^log 8   = 10^(log 2 × 3)
```

Reading the □'s:

```
Numbers:  0.90309 = 0.30103 × 3
Names:    log 8   = 3 × log 2
```

### 8-6. Shifting the Digits: 200 = 100 × 2

```
Numbers:  10^2.30103 = 10^2       × 10^0.30103
Names:    10^log 200 = 10^log 100 × 10^log 2
```

log 100 = 2. Since we multiplied, we add the □'s.

```
Numbers:  10^2.30103 = 10^(2 + 0.30103)
Names:    10^log 200 = 10^(log 100 + log 2)
```

Reading the □'s:

```
Numbers:  2.30103 = 2 + 0.30103
Names:    log 200 = 2 + log 2
```

### 8-7. The Last Move: Raise 10 to It and Go Back

Everything we did above followed this flow.

```
number → 10^□ → calculate with □'s → 10^□ again → number
```

Written with names, the way back looks like this.

```
10^log 6 = 6
10^log 5 = 5
10^log A = A
```

Whenever a log value shows up, raise 10 to it and you get the original number back. In the other direction, take the □ out of 10^□ and you have the log.

### 8-8. Practice by Eye

Fill in the blank ▢ in your head and check against the answer below.

**Practice 5-1. 9 = 3 × 3**

```
Numbers:  10^0.95426 = 10^0.47713 × 10^▢
Names:    10^log 9   = 10^log 3   × 10^▢
```

.

.

Answer: 0.47713 in the numbers row, log 3 in the names row. Adding gives 0.47713 + 0.47713 = 0.95426, that is, log 9 = 2 log 3.

**Practice 5-2. 36 = 6 × 6**

```
Numbers:  10^1.55632 = 10^0.77816 × 10^▢
Names:    10^log 36  = 10^log 6   × 10^▢
```

.

.

Answer: 0.77816, log 6. 0.77816 + 0.77816 = 1.55632, that is, log 36 = 2 log 6.

**Practice 5-3. 2 = 8 ÷ 4**

```
Numbers:  10^0.30103 = 10^0.90309 ÷ 10^▢
Names:    10^log 2   = 10^log 8   ÷ 10^▢
```

.

.

Answer: 0.60206, log 4. 0.90309 − 0.60206 = 0.30103, that is, log 2 = log 8 − log 4.

**Practice 5-4. 14 = 2 × 7**

```
Numbers:  10^▢ = 10^0.30103 × 10^0.84510 = 10^(0.30103 + 0.84510)
Names:    10^▢ = 10^log 2   × 10^log 7   = 10^(log 2 + log 7)
```

.

.

Answer: 1.14613 in the numbers row, log 14 in the names row. That is, log 14 = log 2 + log 7.

**Practice 5-5. 300 = 3 × 100**

```
Numbers:  10^▢ = 10^0.47713 × 10^2
Names:    10^▢ = 10^log 3   × 10^log 100
```

.

.

Answer: 2.47713 in the numbers row, log 300 in the names row. That is, log 300 = log 3 + 2.

**Practice 5-6. The number of digits of 2^10**

```
Numbers:  10^▢ = (10^0.30103)^10 = 10^(0.30103 × 10)
Names:    10^▢ = (10^log 2)^10   = 10^(10 × log 2)
```

.

.

Answer: 3.0103 in the numbers row, 10 × log 2 in the names row. The characteristic is 3, so it is a 4-digit number (1024).

**Practice 5-7. From start to finish, 12 × 35**

```
Numbers:  12 = 3 × 4  → 10^(0.47713 + 0.60206) = 10^1.07919
Names:    12 = 3 × 4  → 10^(log 3 + log 4)     = 10^log 12

Numbers:  35 = 5 × 7  → 10^(0.69898 + 0.84510) = 10^1.54408
Names:    35 = 5 × 7  → 10^(log 5 + log 7)     = 10^log 35
```

When you multiply the two numbers, you add the □'s.

```
Numbers:  10^1.07919 × 10^1.54408 = 10^(1.07919 + 1.54408) = 10^2.62327
Names:    10^log 12  × 10^log 35  = 10^(log 12 + log 35)   = 10^log 420
```

Finally, read 10^□ and turn it back into a number.

```
10^2.62327 = 10^2 × 10^0.62327 ≈ 100 × 4.2 = 420
```

This single flow is all of logarithms. **Turn the number into 10^□, calculate with the □'s, then raise 10 to the result and read the number.**

---

## Step 9. Checking Common Misunderstandings in Two Rows

Even a wrong formula shows why it is wrong once you raise 10 to it. The order of checking is:

```
1. Calculate the □ on the right side as a number.
2. Raise 10 to that □.
3. See whether it equals the number on the left side.
```

### Misunderstanding 1. "log(2+3) = log 2 + log 3"

```
Right side: log 2 + log 3 = 0.30103 + 0.47713 = 0.77816
            10^0.77816 = 6
Left side:  log(2+3) = log 5 = 0.69898
            10^0.69898 = 5
```

6 and 5 are different. Adding logs corresponds to **multiplying** the numbers (2 × 3 = 6).

### Misunderstanding 2. "log 2 × log 3 = log 6"

```
Right side: log 6 = 0.77816 → 10^0.77816 = 6
Left side:  log 2 × log 3 = 0.30103 × 0.47713 = 0.14363
            10^0.14363 ≈ 1.39
```

1.39 is not 6. To get 6, □ must be 0.77816, and that comes from **adding**.

### Misunderstanding 3. "log 6 ÷ log 2 = log 3"

```
Left side:  log 6 ÷ log 2 = 0.77816 ÷ 0.30103 ≈ 2.585
            10^2.585 ≈ 385
Right side: log 3 = 0.47713 → 10^0.47713 = 3
```

385 is not 3. To get 3, you must **subtract**.

```
log 6 − log 2 = 0.77816 − 0.30103 = 0.47713 = log 3
10^0.47713 = 3
```

### Misunderstanding 4. "You can cancel log"

`log` is not a letter being multiplied. It is a name tag that says "find the □ of 10^□." If you cancel the name tags, the meaning of □ disappears.

### Check Practice 6

① log 180 ② log 2.5 ③ log 5000 ④ log 0.003

.

.

Answers

```
① log 180 = log 2 + log 9 + 1 = 0.30103 + 0.95426 + 1 = 2.25529
   Check: 10^2.25529 = 100 × 1.8 = 180

② log 2.5 = 1 − log 4 = 1 − 0.60206 = 0.39794
   Check: 10^0.39794 = 2.5

③ log 5000 = log 5 + 3 = 0.69898 + 3 = 3.69898
   Check: 10^3.69898 = 1000 × 5 = 5000

④ log 0.003 = log 3 − 3 = 0.47713 − 3 = −2.52287
   Check: 10^−2.52287 = 10^−3 × 10^0.47713 = 0.001 × 3 = 0.003
```

---

## Step 10. Why 10, and Where Does This Go? (Short)

### The Slide Rule: Add Lengths to Multiply

On a ruler, mark the length from 1 to 2 as 0.301, and from 1 to 3 as 0.477. Join the two lengths and you reach 0.778, the mark for 6. The slide rule is a tool that turned □ into length.

### Base and History

Because we use the decimal system, with base 10 the whole-number part directly tells the size (number of digits). That is the characteristic and mantissa from Step 6.

In 1614, Napier published logarithms, and Briggs developed the base-10 version and published a table of logarithms of 1 to 1000 in 1617. People used these tables to turn big multiplications into additions. Tables usually listed only the decimal part (the mantissa), and you found the whole-number part (the characteristic) yourself by counting digits.

The base does not have to be 10. 2^3 = 8 is written log₂ 8 = 3. The logarithm with base e is the natural logarithm (`ln`). Even when the base changes, the rule stays the same: multiplication becomes addition, division becomes subtraction, and powers become multiplication.

---

## Step 11. Final Practice: Raise Log Values to 10^ and Read Them

This is the last step of the article. There is only one way to read.

```
log value = whole-number part + decimal part

10^(whole-number part) → the size (number of digits)
10^(decimal part)      → the leading digit, a number between 1 and 10

Multiply the two pieces and you get the number.
```

### Reading Examples

```
[Example 1] log A = 2.62327

  10^2.62327 = 10^2 × 10^0.62327
             = 100   × 4.2
             = 420

[Example 2] log B = −1.69897

  −1.69897 = −2 + 0.30103
  10^−1.69897 = 10^−2 × 10^0.30103
              = 0.01  × 2
              = 0.02
```

### Practice 7: Reading Big Numbers

① 10^1.30103 ② 10^3.69898 ③ 10^2.84510 ④ 10^4.47713 ⑤ 10^5.90309 ⑥ 10^6.95426

.

.

Answers

```
① 10^1 × 10^0.30103 = 10      × 2 = 20
② 10^3 × 10^0.69898 = 1000    × 5 = 5000
③ 10^2 × 10^0.84510 = 100     × 7 = 700
④ 10^4 × 10^0.47713 = 10000   × 3 = 30000
⑤ 10^5 × 10^0.90309 = 100000  × 8 = 800000
⑥ 10^6 × 10^0.95426 = 1000000 × 9 = 9000000
```

### Practice 8: Reading Small Numbers

⑦ 10^−0.69897 ⑧ 10^−1.52287 ⑨ 10^−2.30103 ⑩ 10^−3.15490

.

.

Answers

```
⑦ −0.69897 = −1 + 0.30103 → 10^−1 × 2 = 0.2
⑧ −1.52287 = −2 + 0.47713 → 10^−2 × 3 = 0.03
⑨ −2.30103 = −3 + 0.69897 → 10^−3 × 5 = 0.005
⑩ −3.15490 = −4 + 0.84510 → 10^−4 × 7 = 0.0007
```

### Practice 9: When the Decimal Part Is Not on the List

When the decimal part does not exactly match the exponent of 2–9, split it and match it, as in Step 4.

⑪ 10^2.07919 ⑫ 10^3.54408

.

.

Answers

```
⑪ The decimal part 0.07919 is not on the list. 1.07919 = log 12 (3 × 4), so
   10^2.07919 = 10^1 × 10^1.07919 = 10 × 12 = 120

⑫ 3.54408 = 2 + 1.54408, and 1.54408 = log 35 (5 × 7), so
   10^3.54408 = 10^2 × 35 = 3500
```

### Practice 10: Calculate, Then Raise and Read

These use all four moves (split, convert, calculate, read).

⑬ 20 × 300 ⑭ 4000 ÷ 8 ⑮ 0.02 × 0.3 ⑯ How many digits does 6^10 have, and what is its leading digit? ⑰ How many digits does 2^30 have, and what is its leading digit?

.

.

Answers

```
⑬ 20  = 10^1.30103
   300 = 10^2.47713
   Multiply: 1.30103 + 2.47713 = 3.77816
   Read    : 10^3 × 10^0.77816 = 1000 × 6 = 6000

⑭ 4000 = 4 × 10^3 → 10^3.60206
   8    = 10^0.90309
   Divide: 3.60206 − 0.90309 = 2.69897
   Read  : 10^2 × 10^0.69897 = 100 × 5 = 500

⑮ 0.02 = 10^(−2 + 0.30103)
   0.3  = 10^(−1 + 0.47713)
   Multiply: (−2 + 0.30103) + (−1 + 0.47713) = −3 + 0.77816
   Read    : 10^−3 × 6 = 0.006

⑯ 10 × 0.77816 = 7.7816 → 10^7.7816
   Whole-number part 7 → 8 digits
   Decimal part 0.7816 is between 0.778 (6) and 0.845 (7) → leading digit 6   (actual: 60466176)

⑰ 30 × 0.30103 = 9.0309 → 10^9.0309
   Whole-number part 9 → 10 digits
   Decimal part 0.0309 is between 0 and 0.301 → leading digit 1               (actual: 1073741824)
```

### Last One: Read It Yourself

Raise 10 to each log value below and read it as a number yourself. The whole-number part is the size, and the decimal part is the leading digit.

```
① 3.77816
② −0.15490
③ 1.95426
④ 7.30103
⑤ −4.52287
```

.

.

Answers

```
① 10^3 × 10^0.77816 = 1000 × 6 = 6000
② −0.15490 = −1 + 0.84510 → 10^−1 × 7 = 0.7
③ 10^1 × 10^0.95426 = 10 × 9 = 90
④ 10^7 × 10^0.30103 = 10000000 × 2 = 20000000
⑤ −4.52287 = −5 + 0.47713 → 10^−5 × 3 = 0.00003
```

---

## One-Line Summary

**Turn the number into 10^□, calculate with the □'s (the logs), then raise 10 to the result and read the number.**
That □ is the log, and its whole-number part tells you the size while its decimal part tells you the leading digit.

---

*In Part 1, we used log only as a name tag. Now, whenever a log value shows up, you can raise 10 to it and read it as a number.*
