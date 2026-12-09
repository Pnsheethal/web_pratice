//^ array methods

//* push Adds one or more elements at the end of an array.
// let arr =[10,20,30,40,50]
// arr.push(45)
// console.log(arr);


//*pop Removes the last element from an array.
// arr.pop()
// console.log(arr);

//*shift Removes the first element from an array.
// arr.shift()
// console.log(arr);

//* unshift add elemnt at the begin of an array
// arr.unshift(100)
// console.log(arr);

//^ 2. Extracting, deleting and replacing elements
 //* slice(): extract a portion of an array without modifying the original array
 //*array.slice(start,end)

//  let result = arr.slice(2,3)
//  console.log(result);  //* starting value will be removed 
//  console.log(arr);
 
//* 6. splice()
//* Used to add, remove or replace elements in an array.
//* array.splice(start, deleteCount, item1, item2);

// arr.splice(1,2)  //* it remove 2 elements from index 1 and 2
// console.log(arr);  //* [ 10, 40, 50 ]


//&  slice()                                   	splice()
//^ Extracts elements	                  Adds/removes/replaces elements
//^ Does not modify original array	      Modifies original array
//^ Returns extracted elements	           Returns removed elements
//^ Two main arguments	                   Three or more possible arguments


//* 7 concat()

// let a =[10,20,30]
// let b =[40,55,55]
// let result = a.concat(b)
// console.log(result);

//* 8 reverse() ; it will modify the original array
// let res =arr.reverse()
// console.log(res);
// console.log(arr);


//* 9. toReversed(): return a reversed copy without modifyiiiing the original array
// let result = arr.toReversed()
// console.log(result);
// console.log(arr);

//* 10 join(): convert array elemnt into string using a separator
// let array =['html','css','js']
// let res =array.join(" * ")
// console.log(res);

//^ Searching methods

//* 11 indexof() : return the first index of the specified elements
let arr =[10,20,30,40,50,20]
console.log(arr.indexOf(100));  //* -1

//* 12 lastindexof()
console.log(arr.lastIndexOf(100));  //* -1

//* 13 includes() :check whether an element exists in an array
console.log(arr.includes(200));  //* false
console.log(arr.includes(20));  //* true


//* find(),findIndex(),findlast(),findlastIndex()

//* every(),some(),entries(),keys(),values(),

//* sort(),tosorted(),fill(),copywithin()

//* flat():convert nested array into single-level array

let array1 =[10,[20,30],[40,50]]
let result =arr.flat()
console.log(result);  //* [ 10, 20, 30, 40, 50, 20 ]

//* tosting 
let a =[10,20,30]
let result1 =a.toString()
console.log(result1);  //* 10,20,30
console.log(typeof result1);  //* string

//* tospliced():return modified copy of the array eithout changing the original
let b =[10,20,30,40]
let new_arr = b.toSpliced(1,2,100)
console.log(new_arr); //* [10,100,40]
console.log(b); //* [10,20,30,40]

//* 
