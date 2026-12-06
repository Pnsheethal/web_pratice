//* golbal execution phase
// var a =10
// function display(){
//     console.log("Hello");
// }
// display()
// console.log(a);


//* function execution

// function print(){
//     let name ='rani'
//     let data = 20

//     console.log(name);
//     console.log(data);
// }
// print()

//* call-stack
// function first(){
//     console.log("First");
// }
// function second(){
//     console.log("second");
// }
// function third(){
//     console.log("third");
// }
// first()
// second()
// third()


//* hoisting
// display()
// function display(){
//     console.log("hello");
// }


//* TDZ
// console.log(a);
// var a =10

//* global scope
// var a =10
// function print(){
//     console.log(a);
// }
// print()
// console.log(a);


//* function scope
// function print(){
//     var a =10
//     console.log(a);
    
// }
// print()
// console.log(a);

//* block scope
// let flag = true
// if (flag){
//     let data = 100
//     console.log("hello",data);
    
// }else{
//     let data1 =200
//     console.log("bye",data1);
    
// }


//* lexical scope

// let a =10
// function outer(){
//     let b =20
//     function inner(){
//         let c =30
//         console.log(a);
//         console.log(b);
//         console.log(c);
//     }
//     inner()
// }
// outer()

