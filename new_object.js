let user ={
    name:'Sheethal',
    age:20,
    "Is loggged":true,
    "@height":180,
    reading:function(){
        console.log("Reading the book");
        
    },

    favcolors:['red','purple','black'],
    "1address":{
        city:'Davangere',
        state:"karnataka"
    }
}
// console.log(user);


//* by using the (.)
// console.log(user.name);


//* by using the  []
// console.log(user.favcolors[1]);

// let key ="@height"
// console.log(user[key]);
// console.log(user.key);  //* undefined

//* by symbols
// console.log(user["@height"]);  //* 180
// console.log(user.@height);   //* error

//* by numbers
// console.log(user["1address"]);  //* { city: 'Davangere', state: 'karnataka' }
// console.log(user.1address); //* error



//* by space
// console.log(user["Is loggged"]);  //* true
// console.log(user.Is loggged);  //* error 

//* object.freeze
// Object.freeze(user)
// user.name="shobha"
// console.log(user);


//* object.seal()
Object.seal(user)
user.age=35
user.name="maya"

console.log(user);



