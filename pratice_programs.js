const cart = [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 500, quantity: 2 },
    { id: 3, name: "Keyboard", price: 1500, quantity: 1 }
];

// 1. Calculate the total cart value.
let calculatevalue = cart.reduce((sum,product)=>{
    return sum+(product.price*product.quantity)
},0)
console.log(calculatevalue);



// 2. Find products whose price is greater than 1000.
let product_price=cart.filter((item)=>item.price>1000)
console.log(product_price);


// 3. Create a new array containing only product names.
let new_name =cart.map((product)=>product.name)
console.log(new_name);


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
