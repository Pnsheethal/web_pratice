// //* Login authentication
// let flag= true
// let mypromise = new Promise((resolve, reject) => {
//     if(flag){
//         resolve("Login successful")
//     }else{
//         reject("Invalid username or password")
//     }
// })

// async function loginUser() {
//     try{
//         let result = await mypromise
//         console.log(result);
        
//     }catch(error){
//         console.log(error);
        
//     }
    
// }

// loginUser()

//* Q2. Check exam results
// let marks = 75
// let mypromise = new Promise((resolve, reject) => {
//     if(marks>=35){
//         resolve("your aare passed")
//     }else{
//         reject("you are failed")
//     }
// })

// async function handling() {
//     try {
//         let result= await mypromise
//         console.log(result);
        
        
//     } catch (error) {
//         console.log(error);
        
//     }
    
// }
// handling()


//* Q3. ATM withdrawal
// let balance=5000
// let amount=7000
// let mypromise = new Promise((resolve, reject) => {
//     if(amount>=balance){
//         resolve("Withdrawal successful")
//     }else{
//         reject("Insufficient balance")
//     }
// })

// async function withdraw(){
//     try{
//         let result = await mypromise
//         console.log(result);
        
//     }catch(error){
//         console.log(error);
        
//     }
// }

// withdraw()




//* Q4. Food ordering system
function orderedfood(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Food ordered");
            resolve()
        }, 2000);
    })
}

function preperedfood(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Food prepared");
            resolve()
        }, 2000);
    })
}

function payment() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Payment completed");
            resolve()
        }, 2000);
    })
    
}

function takeaway(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Food reay for takeaway");
            resolve()
        }, 2000);
    })
}

async function handling() {
    await orderedfood()
    await preperedfood()
    await payment()
    await takeaway()
    try {
        let result= await takeaway
        console.log(result);
        
        console.log("Enjoy yor meal");

    }catch(error){
        console.log(error);
        
    }
}

handling()