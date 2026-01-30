// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function percentOfTotal(amount, total) {
  return (amount / total) * 100;
}

const maleStudents = parseInt(
  prompt('How many male students are in the class? ')
);
const femaleStudents = parseInt(
  prompt('How many female students are in the class? ')
);

const totalStudents = maleStudents + femaleStudents;

const percentageMaleStudents = percentOfTotal(maleStudents, totalStudents);
const percentageFemaleStudents = percentOfTotal(femaleStudents, totalStudents);

console.log(
  `Male students make up ${percentageMaleStudents.toFixed(2)}% of the class.`
);
console.log(
  `Female students make up ${percentageFemaleStudents.toFixed(
    2
  )}% of the class.`
);
