//* Multiply every element in the array by 2.
// let arr = [1, 2, 3, 4, 5];
// let result = arr.map((item,index,orgarr)=>item*2)
// console.log(result);

// Expected output: [2, 4, 6, 8, 10]


//* Convert all numbers into their squares.
// let arr1 = [2, 3, 4, 5];
// let result1 =arr1.map((item,index,orgarr)=>item*item)
// console.log(result1);
// console.log(arr1);
// Expected output: [4, 9, 16, 25]


//* Q3. filter()
//* Find all even numbers.
// let arr = [10, 15, 20, 25, 30, 35];
// let result = arr.filter((item=>item % 2 ==0))
// console.log(result);
// Expected output: [10, 20, 30]



//* Q5. reduce()
//*  Calculate the sum of all elements.
// let arr = [10, 20, 30, 40];
// let result=arr.reduce((acc,curr)=>acc+curr,0)
// console.log(result);

// Expected output: 100


//* Q6. reduce()

//* Find the product of all numbers.
// let arr = [2, 3, 4, 5];
// let result = arr.reduce((acc,curr)=>acc*curr,1)
// console.log(result);
// Expected output: 120


//* Convert all names into uppercase.
// let names = ["sheethal", "rahul", "john", "priya"];
// let result = names.map((item,index,orgarr)=>item.toUpperCase())
// console.log(result)
// ["SHEETHAL", "RAHUL", "JOHN", "PRIYA"]


//*Q8.Find all students who scored more than 70.
// let marks = [45, 80, 65, 90, 55, 75];
// let result = marks.filter((item)=>item>70)
// console.log(result);
// Expected output: [80, 90, 75]


//* Find the largest number in an array.
// let arr = [45, 12, 89, 34, 67];
// let rsult = arr.reduce((acc,curr)=>curr>acc?curr:acc)
// console.log(rsult);
// Expected output: 89

//* Count the number of odd numbers.
// let arr = [1, 2, 3, 4, 5, 6, 7];
// let result = arr.filter((item)=>item%2!=0).reduce((acc,curr)=>acc+1)
// console.log(result);
// Expected output: 4

//* Add 5 marks to every student.
// let marks = [50, 60, 70, 80, 90];
// let result=marks.map((item,index,orgarr)=>item+5)
// console.log(result);

// Expected output: [55, 65, 75, 85, 95]


//* Find all names that have more than 5 characters.
// let names = ["Ram", "Sheethal", "Rahul", "Priyanka", "John"];
// let result = names.filter((item)=>item.length>5)
// console.log(result);
// Expected output: ["Sheethal", "Priyanka"]


//* Find even numbers and multiply them by 10.
// let arr = [1, 2, 3, 4, 5, 6];
// let result=arr.filter((item)=>item%2==0).map((item)=>item*10)
// console.log(result);
// Expected output: [20, 40, 60]


//* Find all numbers greater than 10 and calculate their sum.
let arr = [5, 15, 20, 8, 30, 4];
let result = arr.filter((item)=>item>10).reduce((acc,curr)=>acc+curr,0)
console.log(result);

// Expected output: 65
