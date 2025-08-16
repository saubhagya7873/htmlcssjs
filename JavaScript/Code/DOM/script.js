// console.log(document) //#document
// console.log(document.getElementById('heading'))//<h1 id="heading">10</h1>
// console.log(document.getElementById('heading').textContent)//10
// //document.getElementById('heading').textContent ="saubhagya" //saubhagya

// console.log(document.getElementsByTagName('h1')) //HTMLCollection(2) [h1#heading, h1.h, heading: h1#heading]
// console.log(document.getElementsByTagName('h1')[0].textContent) //10
// console.log(document.getElementsByTagName('h1')[1].textContent) //Hii
// //console.log(document.getElementsByTagName('h1').textContent) //ndefined

// console.log(document.getElementsByClassName('h')) //HTMLCollection(2) [h1.h, p.h]
// console.log(document.getElementsByClassName('h')[0]) //<h1 class="h">Hii</h1>
// console.log(document.getElementsByClassName('h')[0].textContent)  //Hii

// console.log(document.querySelector('.h')) //<h1 class="h">Hii</h1>
// console.log(document.querySelector('.h').textContent) //Hii

// console.log(document.querySelector('h1')) //<h1 id="heading">10</h1>
// console.log(document.querySelector('h1').textContent) //10

// let x = document.getElementById('heading').textContent
// x++;
// document.getElementById('heading').textContent = x; //11
// document.getElementById('heading').textContent = x; //11






let para = document.getElementById('count')
console.log(para.textContent)
let c = para.textContent ; // c=0
function incr()
{
    c++;
    para.textContent = c;
}
function decr()
{
    c--;
    para.textContent = c;
}
function reset()
{
    c=0;
    para.textContent = c;
}


