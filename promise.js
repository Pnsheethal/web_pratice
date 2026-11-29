//^ this are task which use the tradational apporach as .then() and .catch() 
//* task 1 Create a Promise and declare a variable result = true.
// let flag =true
// let mypromise = new Promise((resolve, reject) => {
//     if(flag){
//         resolve("login successfully")
//     }else{
//         reject("Login failed")
//     }
// })
// mypromise.then((data)=>{
//     console.log(data);
    
// }).catch((error)=>{
//      console.log(error);
// })


//* task2 Q2. Food ordering
// function ordering() {
//    return new Promise((resolve) => {
//      setTimeout(() => {
//         console.log("Your food is being prepared");
//         resolve()
        
//     }, 2000);
//    })
// }
// ordering().then(()=>{
//     console.log("Food is ready");
    
// })


//* 3  ATM withdrawal
// let balance=5000
// let amount=3000
// function withdraw(){
//    return new Promise((resolve) => {
//      if(amount <= balance){
//         resolve("withdraw successfully")
//     }else{
//         log("insufficient Balance")
//     }
    
//    })

// }

// withdraw().then((data)=>{
//     console.log(data);
    
// }).catch((error)=>{
//     console.log(error);
    
// })



// //* Q4. Food ordering with Promise chaining

// function orderedfood() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Food ordered");
//             resolve()
//         }, 2000);
        
//     })
    
// }

// function preperedfood(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Food prepared");
//             resolve()
            
//         }, 2000);
//     })

// }
// function payment(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Payment completed");
//             resolve()
            
//         }, 2000);
//     })

// }
// function takewaay(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log("Food ready for takeaway");
//             resolve()
//         }, 2000);
//     })

// }
// orderedfood().then(()=>{
//     return preperedfood()
// }).then(()=>{
//     return payment()
// }).then(()=>{
//     return takewaay()
   
    
// }).then(()=>{
//     console.log("Enjoy your meal");
    
// }).catch((error)=>{
//     console.log(error);
    
// })



//* Q5. Online shopping
let flag = true
function login(){
    return new Promise((resolve,reject) => {
        if (flag){
            resolve("Logged Successfully")
        }else{
            reject("Please login first")
        }
    })
}

function addtocart(){
    return new Promise((resolve) => {
        console.log("Product added to cart");
        resolve()
    })
}

function payment(){
    return new Promise((resolve, reject) => {
        console.log("Payment successful");
        resolve()
    })
}

function delivery(){
    return new Promise((resolve) => {
        console.log("Product delivered");
        resolve()
    })
}

login().then(()=>{
    return addtocart()
}).then(()=>{
    return payment()
}).then(()=>{
    return delivery()
}).then(()=>{
    console.log("Order completed");
    
}).catch((error)=>{
    console.log(error);
    
})
