// function greet(){
//     console.log("Hello from function");

    
// }
// greet()

//* function without -using return keyword
// function marks(m,sc,so,en){
//     console.log(m+sc+en+so);
// }
// marks(10,10,10,10)


//* Q1. Function without parameters and without return value
// function welcome(){
//     console.log("welcome js");
    
// }
// welcome()
// welcome()
// welcome()


//* Q2. Function with parameters and without return value
// function studentDetails(name,age){
//     console.log(name,age);
    
// }
// studentDetails("sheethal",23)

//* Q3. Function without parameters and with return value
// function getage(){
//     return 100
// }
// let result=getage()
// console.log(result);

//*  Q4. Function with parameters and with return value
// function add(a,b){
//     return a+b
// }
// let res=add(10,20)
// console.log(res);


// function sqaure(num){
//     return num*num
// }
// let res=sqaure(2)
// console.log(res);


// function even_odd(num){
//     if(num%2==0){
//         return ('Even')
//     }else{
//         return ("odd")
//     }

// }
// let res=even_odd(23)
// console.log(res);

//
//^ arrow function

// let add=(a,b)=>(a+b)  //* without using the return keyword in single line with multiple paramaeters
// console.log(add(10,20));

// let square =num=>{ //* using single paramete and uisng return keyword
//     return num*num
// }
// console.log(square(2));

// let sub=(c,d)=>(c-d)
// console.log(sub(10-5)); //* NAN

// let mul=(e,s)=>e*s
// console.log(mul(2,5));  

//^ callback function
// function greet(name){
//     console.log("Hello " +name);
    
// }
// function hh(callback){
//     callback("sheethal"); 
// }
// hh(greet)


// let greet=g=>g
// console.log("welcome");

//* 2. Create an arrow function that accepts two numbers and returns their subtraction.
// let num=(a,b)=>{
//     return a-b
// }
// console.log(num(10,5));


//* 3. Create an arrow function that accepts a number and returns whether it is even or odd.
// let num=num=>{
//    if(num%2==0){
//     return "even"
//    }else{
//     return 'odd'
//    }
// }
// console.log(num(55));

//* 2. Create an arrow function to calculate the cube of a number.
// let num=num=>{
//     return num*num*num
// }
// console.log(num(2));


// function display(name){
//     console.log(name);
// }

// function user(callback){
//     callback("sheethal")
// }
// user(display)

//*Create a function addition(a, b, callback). Pass an arrow function as a callback to print the sum.
// function addition(a,b,callback){
//     let result=a+b
//     callback(result)
// }
// addition(10,20,(answer)=>{
//     console.log(answer);
    
// })

//* 7. Use setTimeout() to print "Learning JavaScript" after 3 seconds.
// setTimeout(()=>{
//     console.log(("hello from javascript"));
    
// },3000)