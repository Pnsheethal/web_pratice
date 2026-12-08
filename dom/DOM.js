//* DOM manuplicatiion

//* Selecting HTML elements

//~ getelementbyid()
// let heading =document.getElementById('head')
// console.log(heading);

//~ getelementsbyclassnmae()
// let heading = document.getElementsByClassName('head')
// console.log(heading);    //*HTMLCollection [h1.head]

//~ getelementsbytagname()
// let heading = document.getElementsByTagName('h1')
// console.log(heading);  //*HTMLCollection(3) [h1, h1, h1]

//~ queryselector()
// let heading =document.querySelector('h1')
// console.log(heading);

//~ queryselectorall()
// let heading =document.querySelectorAll('h1')
// console.log(heading);  //* NodeList(3) [h1, h1, h1]

//* Modifying HTML content

//~ innerHTML 
let section = document.getElementsByTagName('section')[0]
// console.log(section);  //* HTMLCollection [section]
// console.log(section.innerHTML);
section.innerHTML="<h2>Hello from Javascripte</h2>  "




