
// ============================> Nested Objects <====================================


//  Que. 1
//  Create a student object that contains an address object with city and pincode.

//  Que. 2
//  Access and print the city from a nested address object.


// let student = {
//     name : "Rahul",
//     age : 35 ,
//     address : {
//         city : "Pune",
//         pincode : 12345
//     }
// };


// console.log(student["address"]["city"]);      // pune
// console.log(student.address.city);           // pune



// ----------------------------------------------------------------------


//  Que. 3
//  Create a company object with a nested address and an array of employees.

//  Que. 4
//  Use a for...in loop to print all properties of a nested object.


// let comany = {
//     name : "MicroSoft",
//     address : {
//         city : "pune",
//         pincode : 13626
//     },
//     employees : [
//         "Ramesh" , "Rajesh" , "Raju" , "Ankit"
//     ]
// };

// for(const key in comany.address){
//     console.log(key);
// }


// --------------------------------------------------------------------------------------------------


// Que. 5
//  Create a deeply nested object (object inside object inside object) and access the innermost value.


// let company = {
//     name : "TATA",
//     product : {
//         car : {
//             price : 3200000,
//             color : "Red",

//         }
//     }
// }

// for(const key in company.product.car){
//     console.log(key , ":" , company.product.car[key]);
// }



// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
//                                End
// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
