

//  ==============================> Array of Object <=======================================


//  Que. 1
//  Create an array of three student objects and print the name of the first student.

//  Que. 2
//  Loop through an array of student objects and print name and marks of each.

// let students = [ 
//     {name : "Neha" , marks : 88 },
//     {name : "Rahul" , marks : 99 },
//     {name : "Maya" , marks : 90 },
//  ];

// // console.log(students[0].name);         // Neha

// for( let i = 0 ; i < students.length ; i++ ){
//     console.log(students[i].name , ":" , students[i].marks);
// };


// ----------------------------------------------------------------------------------------------


//  Que. 3
//  Create an array of product objects and print the names of all products.

// const product = [ 
//     {name : "TATA Car" , price : 600000 },
//     {name : "SamSung TV" , price : 54000 },
//     {name : "LG Freedge" , price : 28000 },
//     {name : "Readme Mobile" , price : 32000 },
// ];

// for(let i = 0 ; i < product.length ; i++ ){
//     console.log(product[i].name);
// };



// ----------------------------------------------------------------------------------------------



//  Que. 4
//  From an array of student objects, find and print the student with the highest marks.

// const students = [
//     {name : "Rahul" , mark : 91},
//     {name : "Ramesh" , mark : 89},
//     {name : "Suresh" , mark : 81},
//     {name : "Dinesh" , mark : 97},
//     {name : "Rupesh" , mark : 76},
//     {name : "Ashish" , mark : 95}
// ];
// let marks = 0;
// let nameofStudent = "";
// for( let i = 0 ; i < students.length ; i++ ){
//     if(students[i].mark > marks){
//         marks = students[i].mark
//         nameofStudent = students[i].name
//     }
// };
// console.log(`${nameofStudent} has highest marks => ${marks}`);



// ----------------------------------------------------------------------------------------------



//  Que. 5
//  Create an array of five student objects and calculate the average marks of all students.

const students = [
    {name : "Rahul" , mark : 91},
    {name : "Ramesh" , mark : 89},
    {name : "Suresh" , mark : 81},
    {name : "Dinesh" , mark : 97},
    {name : "Rupesh" , mark : 76},
    {name : "Ashish" , mark : 95}
];
let marks = 0 ;
for(let i = 0 ; i < students.length ; i++ ){
    marks += students[i].mark
}
const avg = (marks/students.length).toFixed(2)

console.log("Average marks of students is => " + avg )


// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
//                                End
// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
