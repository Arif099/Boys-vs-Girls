
## Introduction

In this coding exercise, we will learn how to calculate the percentage of male and female students in a class using JavaScript and obtain user input for the number of male and female students. We'll create a function to calculate the percentage and then collect user input for the number of male and female students using `prompt`.

## Step by Step Code

1. Create a function named `percentOfTotal` that takes two arguments: `amount` and `total`. The function should return the percentage calculated as `(amount / total) * 100`.

```javascript
function percentOfTotal(amount, total) {
  return (amount / total) * 100;
}
```

2. Use `prompt` to get user input for the number of `maleStudents` and `femaleStudents`:

```javascript
const maleStudents = parseInt(prompt("How many male students are in the class?"));
const femaleStudents = parseInt(prompt("How many female students are in the class?"));
```

3. Calculate the total number of students and store it in a variable named `totalStudents`.

```javascript
const totalStudents = maleStudents + femaleStudents;
```

4. Use the `percentOfTotal` function to calculate the percentage of male and female students and store the results in variables named `percentageMaleStudents` and `percentageFemaleStudents` respectively.

```javascript
const percentageMaleStudents = percentOfTotal(maleStudents, totalStudents);
const percentageFemaleStudents = percentOfTotal(femaleStudents, totalStudents);
```

5. Use `console.log` to print the percentage of male and female students to the console.

```javascript
console.log(`Male students make up ${percentageMaleStudents.toFixed(2)}% of the class.`);
console.log(`Female students make up ${percentageFemaleStudents.toFixed(2)}% of the class.`);
```

## What the Console Should Look Like

After getting user input and executing the code, the console output should show the percentage of male and female students:

```
How many male students are in the class? 30
How many female students are in the class? 20
Male students make up 60.00% of the class.
Female students make up 40.00% of the class. 
```

## Collapsible Summary Answer

<details>
<summary>Here is the final code for the coding exercise:</summary>

```javascript
function percentOfTotal(amount, total) {
  return (amount / total) * 100;
}

const maleStudents = parseInt(prompt("How many male students are in the class?"));
const femaleStudents = parseInt(prompt("How many female students are in the class?"));

const totalStudents = maleStudents + femaleStudents;

const percentageMaleStudents = percentOfTotal(maleStudents, totalStudents);
const percentageFemaleStudents = percentOfTotal(femaleStudents, totalStudents);

console.log(`Male students make up ${percentageMaleStudents.toFixed(2)}% of the class.`);
console.log(`Female students make up ${percentageFemaleStudents.toFixed(2)}% of the class.`);
```
</details>