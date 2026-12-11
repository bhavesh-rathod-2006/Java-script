
// ====================================>  Checking Properties & Getting Keys / Values  <==============================


//  Que. 1
//  Check whether a property named "age" exists in an object using the in operator.

// const student = {
//     name : "Bhavesh",
//     age: 19,
//     course : "CSE"
// };

// console.log( "age" in student);    // true


// ------------------------------------------------------------


//  Que. 2
//  Use Object.keys() to print all keys of an object.

// const student = {
//     name : "Bhavesh",
//     age: 19,
//     course : "CSE"
// };

// console.log(Object.keys(student));     // [ 'name', 'age', 'course' ]


// ------------------------------------------------------------


// Que. 3
//  Use Object.values() and Object.entries() on the same object and print both results.

// const student = {
//     name : "Bhavesh",
//     age: 19,
//     course : "CSE"
// };

// console.log(Object.values(student));   // [ 'Bhavesh', 19, 'CSE' ]
// console.log(Object.entries(student));  // [ [ 'name', 'Bhavesh' ], [ 'age', 19 ], [ 'course', 'CSE' ] ]



// ------------------------------------------------------------


//  Que. 4
//  Write code that prints the value of a property only if it exists, otherwise prints “Not found”.

// const student = {
//     name : "Bhavesh",
//     age: 19,
//     course : "CSE"
// };


// let property = "name";

// if(property in student){
//     console.log(student[property]);
// }else{
//     console.log("Not Found!")
// };



// ------------------------------------------------------------



//  Que. 5
//  Create an object and write a program that prints the number of properties it has using Object.keys().


// const student = {
//     name : "Bhavesh",
//     age: 19,
//     course : "CSE",
//     university : "SU"
// };

// let count = 0 ;

// let newArr = Object.keys(student);

// for(let i = 0 ; i < newArr.length ; i++ ){
//     count += 1;
// };
// console.log("Numbers of properties are =>" ,count)

//  Numbers of properties are => 4




// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
//                                End
// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
