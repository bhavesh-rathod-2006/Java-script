
// ======================================> Common Mistakes <======================



//  Que. 1
//  Show the wrong and correct way of accessing a property when the key is stored in a variable.

// let student = {
//     name : "Krishna",
//     age : 27
// }

// console.log(student.name)           // Correct Method
// console.log(student["name"])       // Correct Method

// console.log(name);                // Wrong Method
// console.log(student[name]);      // Wrong Method
// console.log(student."name")     // Wrong Method


//  ----------------------------------------------------------------------------


//  Que. 2
//  Create an object that has a property with a space in its key and access it correctly.

// let student = {
//     name : "krishna",
//     "full name" : "krishna Patel",
//     age : 27
// }

// console.log(student["full name"])


//  ----------------------------------------------------------------------------



//  Que. 3
//  Explain why we should not depend on the order of properties in an object. Give a short example.


// const student = {
//     name : "bahvesh",
//     age : 19 ,
//     course : "CSE"
// };
// console.log(student.course);



//  ----------------------------------------------------------------------------



//  Que. 4
//  Write code that incorrectly uses this and then correct it.

// const student = {
//     name : "Bhavesh",
//     greet : function(){
//         return `Hello ${this.name} sir !`
//     }
// }
// console.log(student.greet());     // Hello Bhavesh sir !


//  ----------------------------------------------------------------------------


//  Que. 5
//  Identify and fix three common mistakes in a given incorrect object-related code snippet (you can create the incorrect code yourself).


// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
//                                End
// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
