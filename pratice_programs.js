// const cart = [
//     { id: 1, name: "Laptop", price: 50000, quantity: 1 },
//     { id: 2, name: "Mouse", price: 500, quantity: 2 },
//     { id: 3, name: "Keyboard", price: 1500, quantity: 1 }
// ];

// 1. Calculate the total cart value.
// let calculatevalue = cart.reduce((sum,product)=>{
//     return sum+(product.price*product.quantity)
// },0)
// console.log(calculatevalue);



// 2. Find products whose price is greater than 1000.
// let product_price=cart.filter((item)=>item.price>1000)
// console.log(product_price);


// 3. Create a new array containing only product names.
// let new_name =cart.map((product)=>product.name)
// console.log(new_name);


// 4. Find the product with ID 2.
// let id_product = cart.filter((product)=>product.id===2)
// console.log(id_product);

// 5. Increase the quantity of product ID 1 without directly modifying the original array.
// let update_cart = cart.map((product)=>{
//     if ( product.id==1){
//         return {...product,quantity:product.quantity+1}
//     }
//     return product
// })
// console.log(update_cart);



// const students = [
//     { name: "Aadi", marks: 85 },
//     { name: "Rahul", marks: 75 },
//     { name: "Sneha", marks: 92 },
//     { name: "Priya", marks: 78 },
//     { name: "Kiran", marks: 65 }
// ];

// 1. Filter students who passed (marks >= 35).
// let passed = students.filter((pass)=>pass.marks>=35)
// console.log(passed);


// 2. Find the student who scored the highest marks.
// let higheststudent=students.reduce((highest,student)=>{
//     return student.marks>highest.marks?student:highest
// })
// console.log(higheststudent);

// 3. Calculate the average marks.
// let avgmarks = students.reduce((sum,student)=>{
//     return sum+student.marks
// },0)/students.length
// console.log(avgmarks);


// 4. Create a new array containing only student names.
// let arrnames = students.map(student=>student.name)
// console.log(arrnames);

// 5. Sort students based on marks in descending order without modifying the original array.
// let sortarr = [...students].sort((a,b)=>b.marks-a.marks)
// console.log(students);

// console.log(sortarr);
