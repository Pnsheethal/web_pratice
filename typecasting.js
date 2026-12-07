//* typecasting in js process of converting the one data type into another datatype
//? string to number, number to string, string to boolean, number to boolean

//* types of typecasting 1) Implicit TypeCasting and 2) Explicit typecasting

//* Explicit TypeCasting
//^ String to number

// let a = "100"
// let b = Number(a);
// console.log(a);
// console.log(typeof b);


//^ Number to string 
// let a1 = 100
// let b1 =String(a1)
// console.log(b1);
// console.log(typeof b1);

//^ String to boolean
// let a3 = " ";
// let b3 = Boolean(a3)
// console.log(b3);
// console.log(typeof b3);

// console.log(Boolean("hello")); // true
// console.log(Boolean(""));      // false
// console.log(Boolean(1));       // true
// console.log(Boolean(0));       // false
// console.log(Boolean(-1));      // true
// console.log(Boolean(null));    // false

//^ number to boolean
// let a4 = 10
// console.log(Boolean(a4));
// console.log(typeof a4);



//* implicit type casting
//* automatically convert the one data type into another datatype

//^ striing to number
// let a ="10"
// let b =20
// console.log(a+b);


//^ string to number
// let a ="10"
// let b =10
// console.log(a+b);


// console.log("5"+5);
// console.log("5"-5);
// console.log("5"*2);
// console.log("10" /2);
// console.log(5+true);
// console.log(Number("heloo"));
// console.log(Boolean("false"));


//* Edge Cases in typecasting

//^ string to number
// console.log(Number("25.5"));
// console.log(parseInt("253.2")); //* reomove the decimal
// console.log(parseFloat("22.5"));  //* if it have in flote it will give in float but if the value don't have the floating it will not convert it into float 
// console.log(Number("25abc")); //* NAN

//^ Number to boolean
// console.log(Boolean(0)); //* false
// console.log(Boolean(1));  //* true
// console.log(Boolean(-1));  //* true
// console.log(Boolean(NaN));  //* false
// console.log(Boolean(Infinity));  //* true

//^ boolean to string
console.log(Boolean("")); //* false
console.log(Boolean("  ")); //* true
console.log(Boolean("false"));  //*true









