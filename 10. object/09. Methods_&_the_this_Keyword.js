

// ===========================>  Methods & the this Keyword  <=========================================


//  Que. 1
//  Create an object with a method that prints a simple message

// let student = {
//     name : "Rahul",
//     course : "CSE",
//     collage : "SU",
//     details : function(){
//         return `${this.name} is student of ${this.course} department at ${this.collage} collage`
//     }
// };

// console.log(student.details());     // Rahul is student of CSE department at SU collage


// -----------------------------------------------------------------------------------------------------------


//  Que. 2
//  Create an object with a method that uses this to access the object’s name.


// let student = {
//     name : "Rahul",
//     course : "CSE",
//     collage : "SU",
//     details : function(){
//         return `${this.name} is student of ${this.course} department at ${this.collage} collage`
//     }
// };

// console.log(student.details());     // Rahul is student of CSE department at SU collage


// -----------------------------------------------------------------------------------------------------


//  Que. 3
//  Create a student object with a method getDetails that returns name and marks using this.

// let student = {
//     name : "Rahul",
//     marks : [ 10 , 20 , 30 ],
//     result : function(){
//         return ` ${this.name} obtain ${this.marks} marks `
//     }
// }

// console.log(student.result());           //  Rahul obtain 10,20,30 marks


// -----------------------------------------------------------------------------------------------------



//  Que. 4
//  Write a method that checks whether a student has passed (marks >= 40) using this.

// let student = {
//     name : "Rahul",
//     mark : 76,
//     result : function(){
//         if(this.mark>=40){
//             return ` ${this.name} is pass!`
//         }else{
//             return ` ${this.name} is Failed !`
//         }
//     }
// }

// console.log(student.result())



// -----------------------------------------------------------------------------------------------------


//  Que. 5
//  Create an object with two methods: one returns the full name and the other checks adult status using this.


// let student = {
//     "full name" : "Rahul Kumar",
//     isAdult : true,
//     fullName : function(){
//         return ` Full name of student is ${this["full name"]}`
//     } ,
//     AdultPerson : function(){
//         return ` student is Adult => ${this.isAdult}`
//     }
// }

// console.log(student.fullName());         //  Full name of student is Rahul Kumar
// console.log(student.AdultPerson());      //   student is Adult => true




// -------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------
// ===========================================> ENd <===============================================
// -------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------
