
// =====================================> What is an Object <=======================================


//  Que. 1
//  Create an object named book with three properties: title, author, and pages.

//  let book = {title: "Reach Dad & Poor Dad" , author : "Tata" , pages : 198};



// --------------------------------------------------------------------------------------------------



// Que. 2
// Create an object that stores a string, a number, and a boolean value.

// let dataType = { name : "bhavesh", 
//                  age : 18,
//                  isStudent: true
// }



// --------------------------------------------------------------------------------------------------


//  Que. 3
//  Create an object named person that contains a string, a number, a boolean, an array, and a nested object.

// let person ={
//     name : "Bhavesh",
//     age : 19,
//     isSTudent : true,
//     subject : ["python" , "Figma" , "Js"],
//     faculty : {
//         python : "Sourabh sir",
//         Figam : "Prabhat Sir",
//         Js : "Nikhil sir"
//     }
// }




// --------------------------------------------------------------------------------------------------


// Que. 4
//  Create an object that includes all six types of values: string, number, boolean, array, nested object, and a method.

// let person ={
//     name : "Bhavesh",
//     age : 19,
//     isSTudent : true,
//     subject : ["python" , "Figma" , "Js"],
//     faculty : {
//         python : "Sourabh sir",
//         Figam : "Prabhat Sir",
//         Js : "Nikhil sir"
//     },
//     greet : function(){
//         return "Hello , EveryOne"
//     }

// }



// --------------------------------------------------------------------------------------------------


//  Que. 5
//  Write an object named student that has a method returning a greeting message using the student’s name.

let student = {
    studentName : "Bhavesh",
    
    greeting : function(){
        let a = this.studentName
        return(`Hello ${a}`)
    }
}
console.log(student.greeting());



// --------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------
// =========================================> End  <=================================================
// --------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------