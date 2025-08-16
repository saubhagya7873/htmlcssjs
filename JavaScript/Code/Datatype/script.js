// let a=25;b=-3.14;
// console.log(typeof a, typeof b)
// a="prasad"
// console.log(typeof a)
// a = 35;
// console.log(typeof a)
// a = true;
// console.log(typeof a);
// a = 20.1568;
// console.log(typeof a);

// a = 20.1568;
// console.log(a.toFixed(2))  //20.16
// console.log(a.toFixed(3))  //20.157

// console.log(a.toPrecision(3))  //20.2
// console.log(a.toPrecision(2))  //20

// console.log(a)  //20.1568

// console.log(a.toString(16))  //hexadecimal number:14.28240b780347
// console.log(a.toString(2))  //binary number:10100.001010000010010000001011011110000000001101000111

// console.log(Math.sqrt(4)) //2
// console.log(Math.cbrt(27)) //3
// console.log(Math.pow(2,3))  //8
// console.log(Math.pow(2,3),2**3) //8 8
// console.log(Math.max(5, 4, 1, 2, 4, 8, 7, 12)) //12
// console.log(Math.min(1, 4)) //1

// console.log(Math.ceil(1.21))  //2
// console.log(Math.ceil(1.87))  //2

// console.log(Math.floor(2.76))  //2
// console.log(Math.floor(5.16))  //5

// console.log(Math.random()) //random value between 0 to 1
// console.log(Math.round(Math.random() * 100)) //random value between 1 to 99
// console.log(Math.round(Math.random() * 1000000)) //random value between 1 to 999999


// //LUDO 
// let s = Math.ceil(Math.random() * 6);
// console.log(s)

// let a1 = Math.ceil(Math.random() * 6);
// let a2 = Math.ceil(Math.random() * 6);
// let a3 = Math.ceil(Math.random() * 6)
// console.log(a1,a2,a3)



// //Strings

// let str = "prasad"
// let str1 = "prasad"
// console.log(str,str1)

// let msg = `The Gandhi said , "bye bye"`
// console.log(msg)

// let cost = 25;
// let msg2 = `The cost of an apple is ${cost}`;
// console.log(msg2);

// let b1 = 25, b2 = 35;
// console.log(`The sum of ${b1} and ${b2} is ${b1 + b2}`)
// console.log("The sum of "+b1+" and "+b2+" is "+(b1 + b2))


// let sal = 80000, tax = 20;
// console.log(`The salary is ${sal} and tax is ${tax}%,
//         received amount is ${sal - (sal * tax) / 100}`);

//strings
let str = " PRasad ";
console.log(str.toUpperCase()) // PRASAD
console.log(str.length) //8
console.log(str.toLowerCase()) // prasad
console.log(str.trim()) //PRasad  --remove space
console.log(str.startsWith(' PR')) //true
console.log(str.endsWith('ad ')) //true
console.log(str.includes('as')) //true -- search
console.log(str.indexOf('a'), str.lastIndexOf('a'));//3 5
console.log(str.charAt(2)) //R
str = "javascript";
console.log(str.slice(2, 5))//vas
console.log(str.split(''))
console.log(['r', 'a', 'j', 'u'].join(''))//raju
str = "prasad";
console.log(str.split('a').reverse().join(''))//dspr

let x = true;
let z = x + 1;
console.log(z); //2
var a=null;
console.log(a)

let p ;
console.log(p) //undefined
