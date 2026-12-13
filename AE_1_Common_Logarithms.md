# AE.1 Common Logarithms: Press First, Understand Later

*AE.1 · Algebra · Exponents and Logarithms · Part 1*

---

## 0. What You Need

- A calculator (on a smartphone, turn the calculator sideways to get the scientific version)
- The power key on your calculator: `10^x`, or `x^y`, or `^`
- The basic idea of an exponent: 10² = 10 × 10 = 100

Your calculator has two keys that look alike.

- The `log` key: this is the common logarithm used in this article. Its base is 10.
- The `ln` key: this is the natural logarithm. Its base is a different number called e. We do not use it in this article.

If you mix up the two keys, you will get completely different results.

---

## Step 1. Start with Whole-Number Exponents

Press these on your calculator.

- 10^0 = 1
- 10^1 = 10
- 10^2 = 100
- 10^3 = 1000
- 10^4 = 10000

Every time the exponent goes up by 1, the number becomes 10 times larger.

Now a question comes up.

> What power of 10 gives a number between 1 and 10, such as 2, 3, or 5?

The exponent must be somewhere between 0 and 1. We will check the answer on the calculator in the very next step.

---

## Step 2. Press Decimal Exponents on the Calculator

Type the two lists below (5 decimal places and 10 decimal places) into your calculator. Each list has eight lines. I will not explain the reasons yet. First, just check the results.

### 2-1. 5 Decimal Places

- 10^0.30103 = 2
- 10^0.47713 = 3
- 10^0.60206 = 4
- 10^0.69898 = 5
- 10^0.77816 = 6
- 10^0.84510 = 7
- 10^0.90309 = 8
- 10^0.95426 = 9

### 2-2. 10 Decimal Places

- 10^0.3010299957 = 2
- 10^0.4771212548 = 3
- 10^0.6020599914 = 4
- 10^0.6989700044 = 5
- 10^0.7781512505 = 6
- 10^0.8450980401 = 7
- 10^0.9030899871 = 8
- 10^0.9542425096 = 9

When the exponent is a decimal between 0 and 1, the result is a number between 1 and 10.

### 2-3. How to Read the Calculator Screen

The calculator does not show a whole number. It shows a value very close to the whole number. With 5-decimal exponents, you will see this.

- 10^0.30103 → 2.00000002
- 10^0.47713 → 3.00006
- 10^0.69898 → 5.00012
- 10^0.84510 → 7.00003

With 10-decimal exponents, the results get much closer.

- 10^0.3010299957 → 2.00000000017
- 10^0.4771212548 → 3.00000000055

The calculator is not wrong. The true exponent is a decimal that goes on forever, and what we write is a shortened version of it (5 or 10 decimal places), so the result is off by a tiny amount. The more digits you use, the closer you get to the whole number. In this article, just remember that these values are approximations.

**Why the last digit is rounded up.** If you simply round the exponents, some results land below the whole number. For example, if you write the exponent for 3 as 0.47712, the result looks like 2.99999. For someone seeing this for the first time, a value that starts just above the whole number, like 3.00006, is easier to understand. So in this article the last digit is rounded up, to make the results land above the whole number.

**The formulas still hold.** For 4, 6, 8, and 9, adding and multiplying the written values gives exactly the listed values. Only 5 is an exception. 1 − 0.30103 is 0.69897, but that gives 4.99999995, just below 5, so I raised the last digit by one and wrote 0.69898.

From Step 3 on, the calculations use the 5-decimal values to keep things easy to read.

---

## Step 3. Finding the Pattern: Exponents for 2 through 9

We will find the pattern ourselves from the eight lines in Step 2. The order is:

1. Read the questions and try to find the pattern yourself.
2. Check the hints.
3. Reveal the reasons.
4. Look at the same list once more, this time with the reasons.

To make things easier to write, I will make one agreement. The exponent that turns 10 into 2, that is, 0.30103, will be written in short form as **log 2**. In the same way, we write log 3 and log 7. For now, think of it as just a name tag. I will explain what the symbol means in Step 9.

### 3-1. Pause and Look for the Pattern

Look only at the exponents in the eight lines of Step 2.

**Question 1.** Put 0.30103, 0.60206, and 0.90309 side by side. What do you notice?

**Question 2.** How are 0.47713 and 0.95426 related?

**Question 3.** What is 0.30103 + 0.47713? Where is that value in the list?

**Question 4.** What is 1 − 0.30103? Where is that value in the list? (The last digit differs by 1. Recall the explanation in 2-3.)

**Question 5.** Can the exponent 0.84510 for 7 be made from the other exponents?

I recommend writing it down on paper or trying the additions and subtractions on your calculator. It is fine if you do not get the answers. Just trying to find them makes the explanation that follows much easier to absorb.

(The hints and answers are below. Stop here for a moment and think.)

.

.

.

### 3-2. Hints

- 4 and 8 can be made from 2. 2 × 2 = 4 and 2 × 2 × 2 = 8.
- 9 can be made from 3. 3 × 3 = 9.
- 6 can be made from 2 and 3. 2 × 3 = 6.
- 5 can be made from 10 and 2. 10 ÷ 2 = 5.

### 3-3. Answers: Checking the Reason for Each Line

#### 2 → exponent 0.30103

- 10^0.30103 = 2
- Reason: this is a starting point we confirmed on the calculator.

#### 3 → exponent 0.47713

- 10^0.47713 = 3
- Reason: this is a starting point we confirmed on the calculator.

#### 4 → exponent 0.60206

- 10^0.60206 = 4
- Reason: 4 = 2 × 2. Since 2 was multiplied twice, the exponent is added twice.
- Formula: 0.30103 + 0.30103 = 0.30103 × 2 = 0.60206
- It sounds funny, but it is true. log 4 is exactly twice log 2.

#### 5 → exponent 0.69898

- 10^0.69898 = 5
- Reason: 5 = 10 ÷ 2. Division becomes subtraction in the exponent.
- Formula: 1 − 0.30103 = 0.69897
- The exponent of 10 is 1, so we subtract from 1. I raised the last digit by one and wrote 0.69898 so that the result lands above the whole number. (See 2-3)

#### 6 → exponent 0.77816

- 10^0.77816 = 6
- Reason: 6 = 2 × 3. Multiplication becomes addition in the exponent.
- Formula: 0.30103 + 0.47713 = 0.77816

#### 7 → exponent 0.84510

- 10^0.84510 = 7
- Reason: 7 is a prime number and cannot be broken into 2, 3, and 5. So we use the value confirmed on the calculator as a starting point.
- (In 3-8, I will show you how to make this value without a calculator.)

#### 8 → exponent 0.90309

- 10^0.90309 = 8
- Reason: 8 = 2 × 2 × 2. We add the exponent three times.
- Formula: 0.30103 × 3 = 0.90309

#### 9 → exponent 0.95426

- 10^0.95426 = 9
- Reason: 9 = 3 × 3. We add the exponent twice.
- Formula: 0.47713 × 2 = 0.95426

### 3-4. The Same List Once More (This Time with Reasons)

- 10^0.30103 = 2 ← starting point
- 10^0.47713 = 3 ← starting point
- 10^0.60206 = 4 ← 0.30103 × 2 (2 × 2)
- 10^0.69898 = 5 ← 1 − 0.30103, last digit rounded up (10 ÷ 2)
- 10^0.77816 = 6 ← 0.30103 + 0.47713 (2 × 3)
- 10^0.84510 = 7 ← starting point
- 10^0.90309 = 8 ← 0.30103 × 3 (2 × 2 × 2)
- 10^0.95426 = 9 ← 0.47713 × 2 (3 × 3)

Writing both ends as well, it looks like this.

- 10^0 = 1
- 10^1 = 10

### 3-5. Three Rules from This List

- Multiplying becomes **adding** in the exponent. (2 × 3 → 0.30103 + 0.47713)
- Dividing becomes **subtracting** in the exponent. (10 ÷ 2 → 1 − 0.30103)
- Powers become **multiplying** in the exponent. (2³ → 0.30103 × 3)

In one line:

> Switching to exponents makes calculation one step easier.
> Multiplication becomes addition, division becomes subtraction, and powers become multiplication.

Because of this property, this method was invented about 400 years ago. I will come back to this story in Step 8.

### 3-6. Predict Before You Calculate

Before pressing the calculator, predict the answer first. It works better if you predict first and press afterward.

**Problem A.** What is 10^(0.30103 + 0.47713)?

**Problem B.** What is 10^(1 − 0.30103)?

**Problem C.** What is 10^(0.30103 × 3)?

**Problem D.** What is 10^(0.47713 × 2)?

**Problem E.** What is 10^(0.30103 + 0.84510)? (Hint: 2 × 7)

The answers are:

- A → 6
- B → 5 (this value was not rounded up, so if you see 4.99999995, read it as 5)
- C → 8
- D → 9
- E → 14

### 3-7. Bonus: You Can Make Numbers That Are Not on the List

With just 2, 3, 5, and 7, you can make larger numbers too.

- 12 = 3 × 4 → 0.47713 + 0.60206 = 1.07919 → 10^1.07919 = 12
- 14 = 2 × 7 → 0.30103 + 0.84510 = 1.14613 → 10^1.14613 = 14
- 15 = 3 × 5 → 0.47713 + 0.69898 = 1.17611 → 10^1.17611 = 15
- 16 = 2 × 2 × 2 × 2 → 0.30103 × 4 = 1.20412 → 10^1.20412 = 16
- 18 = 2 × 9 → 0.30103 + 0.95426 = 1.25529 → 10^1.25529 = 18
- 21 = 3 × 7 → 0.47713 + 0.84510 = 1.32223 → 10^1.32223 = 21
- 25 = 5 × 5 → 0.69898 × 2 = 1.39796 → 10^1.39796 = 25

With only log 2, log 3, log 5, and log 7, you can make the log of every number whose prime factors are only 2, 3, 5, and 7.

### 3-8. Making the Starting Points Without a Calculator (Where Did They Come From?)

So far, we used values confirmed on the calculator for log 2, log 3, and log 7. But these values can also be estimated without a calculator. Once you know how, you do not need to remember anything separately.

#### log 2 comes from 2^10 = 1024

- 2^10 = 1024. This is very close to 1000.
- Since 1000 = 10^3, we have 2^10 ≈ 10^3.
- Comparing the exponents on both sides gives 10 × log 2 ≈ 3.
- So log 2 ≈ 0.3. (The actual value is 0.30103…)

#### log 7 comes from 7² = 49

- 7² = 49. This is very close to 50.
- Since 50 = 100 ÷ 2, the exponent is 2 − 0.3 = 1.7.
- 7 was multiplied twice to give 1.7, so log 7 ≈ 1.7 ÷ 2 = 0.85. (The actual value is 0.84510…)

#### log 3 comes from 3⁴ = 81

- 3⁴ = 81. This is very close to 80.
- Since 80 = 8 × 10, the exponent is 0.9 + 1 = 1.9.
- 3 was multiplied four times to give 1.9, so log 3 ≈ 1.9 ÷ 4 = 0.475. (The actual value is 0.47712…)

All three estimates are similar to the actual values up to about the second decimal place. The most important thing is the feel for the calculation. If you find a nearby number and compare the exponents, you get the log value.

---

## Step 4. Extending to Big and Small Numbers: Characteristic and Mantissa

Split the exponent into a whole-number part and a decimal part.

### Example 1: 10^2.30103

```
10^2.30103 = 10^2 × 10^0.30103
           = 100 × 2
           = 200
```

### Example 2: 10^3.47713

```
10^3.47713 = 10^3 × 10^0.47713
           = 1000 × 3
           = 3000
```

### Same Decimal Part, Same Digits

- 10^0.30103 = 10^0 × 2 = 2
- 10^1.30103 = 10^1 × 2 = 20
- 10^2.30103 = 10^2 × 2 = 200
- 10^3.30103 = 10^3 × 2 = 2000
- 10^4.30103 = 10^4 × 2 = 20000

### Who Does What

- The whole-number part is called the **characteristic**. It decides the number of digits, that is, the size.
- The decimal part is called the **mantissa**. It decides the shape of the number, that is, the leading digits.

### Applying It to Digit-Count Problems

log 200 = 2.30103, and the whole-number part is 2, so 200 is a 3-digit number.

> Number of digits = characteristic + 1

- log 2 = 0.30103 → characteristic 0 → 1-digit number
- log 20 = 1.30103 → characteristic 1 → 2-digit number
- log 2000 = 3.30103 → characteristic 3 → 4-digit number

---

## Step 5. Negative Exponents: Numbers Smaller Than 1

```
10^-1.69897 = 10^-2 × 10^0.30103
            = 0.01 × 2
            = 0.02
```

The key is to **always keep the decimal part at 0 or above**.

```
-1.69897 = -2 + 0.30103
```

- -0.69897 = -1 + 0.30103 → 0.2
- -1.69897 = -2 + 0.30103 → 0.02
- -2.69897 = -3 + 0.30103 → 0.002
- -3.69897 = -4 + 0.30103 → 0.0002

The decimal part stays 0.30103, so the leading digit stays 2 and only the number of zeros changes.

---

## Step 6. Practice Problems

Use your calculator, but first try to predict the answers using the log list we built (log 2 = 0.30103, log 3 = 0.47713, log 5 = 0.69898, log 7 = 0.84510).

**Problem 1.** What is log 5000?

**Problem 2.** What is log 0.003?

**Problem 3.** What is log 180? (Hint: 180 = 2 × 9 × 10)

**Problem 4.** What is log 2.5? (Hint: 2.5 = 10 ÷ 4)

**Problem 5.** How many digits does 2^10 have?

**Problem 6.** How many digits does 2^100 have? (It is hard to multiply it out on a calculator)

**Problem 7.** How many digits does 3^20 have?

**Problem 8.** In 0.5^10, at which decimal place does the first non-zero digit appear?

The answers are below.

.

.

.

### Answers

- Problem 1. 5000 = 5 × 10^3 → 3 + 0.69898 = **3.69898**
- Problem 2. 0.003 = 3 × 10^-3 → -3 + 0.47713 = **-2.52287**
- Problem 3. 0.30103 + 0.95426 + 1 = **2.25529**
- Problem 4. 1 − 0.60206 = **0.39794**
- Problem 5. 10 × 0.30103 = 3.0103 → characteristic 3 → **4 digits** (actual: 1024)
- Problem 6. 100 × 0.30103 = 30.103 → characteristic 30 → **31 digits**
- Problem 7. 20 × 0.47713 = 9.5426 → characteristic 9 → **10 digits** (actual: 3486784401)
- Problem 8. 10 × (-0.30103) = -3.0103 = -4 + 0.9897 → the characteristic is -4, so the **4th decimal place** (actual: 0.0009765625)

Problem 6 is especially surprising. How many digits you get from multiplying 2 by itself 100 times comes out of a single multiplication (100 × 0.30103), with no calculator needed.

---

## Step 7. Common Misunderstandings, One at a Time

These are the mistakes people make most often when they first learn logarithms. You can check the counterexamples right away using the list we built above.

### Misunderstanding 1. "log(2 + 3) = log 2 + log 3"

- log 2 + log 3 = 0.30103 + 0.47713 = 0.77816 → this is **log 6**.
- log(2 + 3) = log 5 = 0.69898.
- The two values are different. Adding logs corresponds to **multiplying** the numbers.

### Misunderstanding 2. "log 2 × log 3 = log 6"

- log 2 × log 3 = 0.30103 × 0.47713 = 0.14363
- log 6 = 0.77816
- The two values are different. To get log 6, you must **add**, not multiply.

### Misunderstanding 3. "log 6 ÷ log 2 = log 3"

- log 6 ÷ log 2 = 0.77816 ÷ 0.30103 = 2.585
- log 3 = 0.47713
- The two values are different. To get log 3, you must **subtract**, not divide. log 6 − log 2 = 0.77816 − 0.30103 = 0.47713

### Misunderstanding 4. "log is a letter you can multiply or cancel"

In log 6 ÷ log 2, you must not cancel the log and say 6 ÷ 2 = 3. `log` is not a letter attached in front of a number. It is a symbol that asks "10 to what power?"

### How to Avoid Misunderstandings

If you are not sure a formula is right, plug in specific numbers from the list above (2, 3, 5) and check on your calculator. If even one counterexample appears, that formula is wrong.

---

## Step 8. Why 10?

When you learn logarithms, the question "Why is the base 10?" comes up. There are two answers.

### Reason 1. The Decimal System and Digit Counts

The number system we use is base 10. 10, 100, and 1000 have exponents of exactly 1, 2, and 3. So the whole-number part of a log connects directly to the number of digits. This is the characteristic and mantissa from Step 4.

### Reason 2. A Tool for Old-Fashioned Calculation

Common logarithms are a tool that was made about 400 years ago to make calculation easier.

- In 1614, John Napier first published logarithms.
- Henry Briggs visited Napier and proposed using base 10, and that is how today's common logarithms came to be.
- Briggs's 1617 table contained the common logarithms of the integers from 1 to 1000, with 14 digits of precision.
- Log tables were used to turn multiplication into addition. To multiply big numbers, you looked up the log values in the table, added them, and then looked up the number matching that sum.
- Log tables usually listed **only the mantissa**, and you found the characteristic yourself by counting the digits of the original number. The "number of digits = characteristic + 1" rule from Step 4 is how it was actually done.
- The slide rule (a tool you slide to calculate) works on the same principle. You add the distance from 1 to 2 and the distance from 1 to 3, and read 2 × 3 = 6. The slide rule was the everyday tool of engineers until electronic calculators arrived in the 1970s.

The list in Step 2 (the log values for 2 through 9) is the same as the first part of those log tables.

---

## Step 9. Giving It a Name: "This Exponent Is the Common Logarithm"

### 9-1. Pressing in Reverse

Press the `log` key on your calculator.

- log 2 → 0.3010299957
- log 3 → 0.4771212547
- log 5 → 0.6989700043
- log 7 → 0.8450980400

`10^x` takes an exponent and gives a number, and `log` takes a number and gives an exponent. They are calculations in opposite directions.

The `log` key on your calculator shows the honestly rounded value. The 2-2 list in this article raises the last digit, so the last digit can differ by about 1. (For example, 0.4771212547 and 0.4771212548.) This is for the reason explained in 2-3, and they point to the same exponent.

### 9-2. Giving It a Name

Now we give a name to the exponents we just saw. The "log 2" that we wrote in short form in Step 3 is exactly this name.

- Raise 10 to the power 0.30103 and you get 2 → we write this 0.30103 as **log 2**
- Raise 10 to the power 0.47713 and you get 3 → **log 3 ≈ 0.47713**
- Raise 10 to the power 0.69898 and you get 5 → **log 5 ≈ 0.69898**
- Raise 10 to the power 0.84510 and you get 7 → **log 7 ≈ 0.84510**

4, 6, 8, and 9 get the names log 4, log 6, log 8, and log 9 in the same way. All the decimal values written here are approximations.

The definition is one line.

> log A = the "how many" in "10 to the power of how many gives A?"

A logarithm is not a new way of calculating. It is a name for an exponent.

Whole-number exponents read the same way.

- log 1 = 0 (because 10^0 = 1)
- log 10 = 1 (because 10^1 = 10)
- log 100 = 2
- log 1000 = 3
- log 10000 = 4

---

## Step 10. Where to Go Next: Logarithms with Other Bases

If you have understood everything so far, the next step follows naturally.

- You can use a number other than 10 as the base, and the principle is the same.
- For example, with base 2, the answer to "2 to what power gives 8?" is 3. We write this as log₂ 8 = 3.
- When the base is a special number called e, it is the natural logarithm (ln). That is the `ln` key on your calculator.
- Even when the base changes, the rule stays the same: **multiplication becomes addition, division becomes subtraction, and powers become multiplication.**
