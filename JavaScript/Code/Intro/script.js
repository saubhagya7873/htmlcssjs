var a = 25;
var a = 28;
//redeclare is possible in var
a = 44; //reassigning is possible in var

let x = 32;
//let x = 34; //redeclare is not is not possible in let
x = 30; //reassigning is possible in let

const y = 21;
//const y = 23; //redeclare is not is not possible in const
//y = 27;//reassigning is not possible in lconst

console.log(a);
console.log("JavaScript");
console.log(x);

// var is function scoped variable
// let and const are block scoped variables
function fun ()
{
    if (true)
    {
        var a = 55; let b = 36; const c = 34;
        console.log(b,c)
    }
    console.log(a); // 55, var is function scoped
    // console.log(b,c); // ReferenceError: b and c is not defined, let and const is block scoped
}
fun()