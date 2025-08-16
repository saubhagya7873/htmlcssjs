// //1) Mouse Events
// function fun()
// {
//     console.log("Hello World...")
// }

// //2) KeyBoard Events
// document.body.onkeydown = function(e)
// {
//     console.log(e) //KeyboardEvent {isTrusted: true, key: 'd', code: 'KeyD', location: 0, ctrlKey: false, …}
//     console.log(e.key)  // which key you have pressed it show
//     console.log("You pressed a key") //if you pressed any key to print You Pressed a key
// }

// //2) KeyBoard Events
// let a = 20 , b = 30;
// document.body.onkeydown = function(e)
// {
//     console.log(e.key)
//     if(e.key == 'a')
//     {
//         console.log("Addition is " + (a+b))
//     }
//     else
//     {
//         console.log("Press a for Addition")
//     }
// }



// // 3) Form Events
// const inputEle = document.getElementById('na')
// const para = document.getElementById('para')
// const select = document.getElementById('choice')
// function makeInput()
// {
//     para.textContent = inputEle.value;
// }
// function makeInput2()
// {
//     para.textContent = select.value;
// }



// //Event Listener
// document.getElementById('btn').addEventListener('click',function()
// {
//     console.log('Hello World...')
// })



// // Event Propagation 
// //bubling
document.getElementById('c').addEventListener('click',function()
{
    alert("c got clicked")
})
document.getElementById('p').addEventListener('click',function()
{
    alert("p got clicked")
})
document.getElementById('gp').addEventListener('click',function()
{
    alert("gp got clicked")
})

// // capturing
// document.getElementById('c').addEventListener('click',function()
// {
//     alert('c got clicked')
// },true) // true means it will work in capturing phase
// document.getElementById('p').addEventListener('click',function()
// {
//     alert('p got clicked')
// },true) // true means it will work in capturing phase
// document.getElementById('gp').addEventListener('click',function()
// {
//     alert('gp got clicked')
// },true) // true means it will work in capturing phase


















// // Event Delegation

//gewkjfg

// dbhjbfjbew
// // Event Delegation
// document.getElementById('gp').addEventListener('click', function(event) {