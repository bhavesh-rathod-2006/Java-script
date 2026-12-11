

//  =========================>  Section 7: Deleting Properties   <==================================



// Que. 1
//  Delete one property from a student object and print the object.

// let student = {
//     name : "Bhavesh",
//     age : 18,
//     course : "CSE"
// };

// console.log(delete student.age)           // true
// console.log(student);    // { name: 'Bhavesh', course: 'CSE' }


// -------------------------------------------------------------------------------------------------------------


//  Que. 2
//  Try deleting a property that does not exist and observe the result.

// let student = {
//     name : "Bhavesh",
//     age : 18,
//     course : "CSE"
// };

// console.log(delete student.university);     // true
// console.log(student);                      // { name: 'Bhavesh', age: 18, course: 'CSE' }


// -------------------------------------------------------------------------------------------------------------



//  Que. 3
//  Create an object with four properties, delete two of them, and print the final object.

// let person = {
//     name : "Rahul",
//     age : 78 ,
//     isStudent : false,
//     city : "kalol" 
// };

// delete person.isStudent
// delete person.age
// console.log(person);          // { name: 'Rahul', city: 'kalol' }


// -------------------------------------------------------------------------------------------------------------


//  Que. 4
//  Write code that deletes a property only if it exists in the object.

// let employee = {
//     name : "Rahul",
//     age : 33,
//     department : "IT"
// };

// delete employee.salary
// console.log(employee);               // { name: 'Rahul', age: 33, department: 'IT' }


// -------------------------------------------------------------------------------------------------------------



//  Que. 5
//  Create an object, delete a property, and then try to access the deleted property. Explain what happens.


// let student = {
//     name : "Rahul",
//     age : 22,
//     year : "4th year",
//     course : "CSE",
//     university : "SU"
// };

// delete student.year
// console.log(student);
// console.log(student.year);      // Undefined




// -------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------
// ===========================================> ENd <===============================================
// -------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------
