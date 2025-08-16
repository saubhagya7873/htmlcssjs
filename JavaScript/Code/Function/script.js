//IIFF
(function ()
{
    let generateId = Math.round (Math.random () * 10)
    console.log("ur ID is :" + generateId)
})
//functioncalling 
() // ur ID is : 1-9 anything come

//function to print Hello World
function display()
{
    console.log("Hello World")
}
display() //Hello World

// function with parameters
function displayName (n)
{
    console.log(`Welcome to ${n}`)
}
displayName("raj"); //Well]come to raj

// multiple parameters
function add (a,b=10,c)
{
    console.log(a+c)
}
add(2,3) //NaN
add("raj", "shekhar") //rajundefined
add(2, 5, 6) //8
add(1) //NaN
add("raj") //rajundefined

// functions can returns the values
function mul (a,b)
{
    return a * b
}
mul(4,5) // nothing print because console is not there
let res = mul (4,5)
console.log(res) //20

// In js, functions are also treated as a variable
function simple () //normal function
{
    console.log("prasad")
}
let z = function () //function expression
{
    console.log("prasad"); 
};
simple() //prasad
console.log(simple, z)  // output:-
                      // ƒ simple () //normal function
                      // {
                      //     console.log("prasad")
                      // }
                      // let z = function () //function expression
                      // {
                      //     console.log("prasad"); 
                      // };
let z1 = () => console.log("prasad") //arrow functions
z() //prasad
z() //prasad

//  function  to add two numbers and print result
// normal function
function add2 (a, b)
{
    console.log(a + b);
}
add2(5, 3);
console.log(add2)//ƒ add2 (a, b)
                 // {
                 //     console.log(a + b);
                 // }


// function expression
let add3 = function (a,b)
{ 
    console.log(a + b); 
}
console.log(add3)
add3(5, 3)
let add4 = (a,b) => console.log(a + b)
console.log(add4)
add4(5,3)

// callback functions
function mad() {
	console.log("i'm mad")
}
function bad() {
	console.log("i'm bad")
}
function fun(a, b) {
	a()
	b()
}
fun(mad, bad) 
// mad and bad are passed as a parameter to another function
// so they are called callback functions
// fun received functions as a parameters, so fun is called
//Higher order function

function incr (a)
{
    return a++;
}
function logic (a, b)
{
    console.log(b)
    let x = a + b(5);
    console.log(x)
}
logic(2,incr)
// function addToCart
// function CartPage(addTocart)
// function checkout(cartPage)


function add (a, b)
{
    console.log(a+b)
}
function sub (a, b)
{
    console.log(a-b)
}
function mul (a, b)
{
    console.log(a*b)
}
function div (a, b)
{
    console.log(a / b);
}
function calculator (a, b, c, d)
{
    a(2, 4); 
}
calculator(add, sub, mul, div);



// closure
function outer ()
{
    var x = 25;   
    function inner ()
    {
        x++;
        console.log(x)
    }
    return inner;
}
let result = outer();
console.log(result) // complete inner function
result();
result();

