import { app, subtract, pi } from './calculate.js';

const result1 = app(5, 10);
console.log(`The sum of 5 and 10 is: ${result1}`);

const result2 = subtract(5, 10);
console.log(`The difference between 5 and 10 is: ${result2}`);

console.log(pi);
