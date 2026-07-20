console.log("Maximum value of a number variable has :"+ Number.MAX_VALUE); 
console.log("Minimum value of a number variable has :"+ Number.MIN_VALUE);
console.log("Value of Negative Infinity:" + Number.NEGATIVE_INFINITY); 
console.log("Value od Positive Infinity:"+Number.POSITIVE_INFINITY);


// toExponential() - Converts a number to exponential notation.
let num1: number = 2525.30;
let value1=num1.toExponential();
console.log(value1);


let num2: number = 237.134;
console.log(num2.toFixed()) // 237
console.log(num2.toFixed(2)) // 237.13
console.log(num2.toFixed(4)) // 237.1340

// toPrecision(): Specifies the total digits (including both integer and decimal parts).
let num3:Number= new Number(5.7645326);
console.log(num3.toPrecision());// 5.7645326
console.log(num3.toPrecision(1)); // 6
console.log(num3.toPrecision(2)); // 5.8

// toLocaleString() - Converts the number into a locale-specific
let num4: Number = new Number(1234567.89);
console.log(num4.toLocaleString('en-US')); // "1,234,567.89"
console.log(num4.toLocaleString('de-DE')); // "1.234.567,89" (Germany uses dots/commas reversed)
console.log(num4.toLocaleString('en-IN')); // "12,34,567.89" (India uses lakhs/crores formatting)