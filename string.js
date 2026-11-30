//* work on both positive and neg index
var string = "hello "
console.log(string.at(1));
console.log(string.at(-1));


//* it will not work at negetaive index
console.log(string.charAt(-1));


//* concat()

let str='world'
console.log(string.concat(str));

//* includes()
console.log(string.includes('e')); //* true
console.log(string.includes('t')); //* false


//* indexof():- it will check for the first occurance of the index
console.log(string.indexOf(9)); //* -1
console.log(string.indexOf("h")); //* 0

//* lastindexof() :- search for the last occurance index of a substring or not found -1

console.log(string.lastIndexOf("o"));//* 4
console.log(string.lastIndexOf('i'));//* -1





