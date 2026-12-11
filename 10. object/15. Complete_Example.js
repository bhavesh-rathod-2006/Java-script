
// ======================================> Complete Example <=========================



//  Que. 1
//  Create a student object with a scores array and a method that returns the total of all scores.

// let student = {
//     name: "Rahul" ,
//     marks : [ 96 , 91 , 89 , 84 , 76 ],
//     total : function(){
//         let sum = 0 ;
//         for(let i = 0 ; i < this.marks.length ; i++ ){
//             sum += this.marks[i];
//         }
//             return `The total marks is => ${sum}`

//     }
// }

// console.log(student.total());



// ---------------------------------------------------------------------------------



//  Que. 2
// Modify the getAverage method so that it works for any number of scores.

// let student = {
//     name : "Rahul",
//     age : 23 ,
//     scores : [ 87 , 75 , 91 , 83 , 95 ],
//     getAverage : function(){
//         let sum = 0 ;
//         for(let i = 0 ; i < this.scores.length ; i++ ){
//             sum += this.scores[i]
//         }
//         let avg = sum/this.scores.length;
//         return `The average of scores is => ${avg}`
//     }
// };
// console.log(student.getAverage());


// ---------------------------------------------------------------------------------



//  Que. 3
//  Create an object with a method that returns both total and average of marks.


// let player = {
//     name : "Rahul",
//     age : 32 ,
//     score : [3 , 5 ,2 , 8 ,9 ,1,4],
//     getResult : function(){
//         let sum = 0 ;
//         for(let i = 0 ; i < this.score.length ; i++ ){
//             sum += this.score[i];
//         }
//         let avg = (sum/this.score.length).toFixed(2);
//         return ` The sum of score => ${sum} and average of score => ${avg}`
//     }
// }
// console.log(player.getResult());

//   The sum of score => 32 and average of score => 4.57



// ---------------------------------------------------------------------------------


//  Que.4
//  Write a method that returns the highest score from the scores array using this.

// let student = {
//     name : "Rahul",
//     age : 23,
//     scores : [ 93 , 87 , 63 , 59 , 72 ],
//     getMaxium : function(){
//         let maximum = -Infinity;
//         for( let i = 0 ; i < this.scores.length ; i++ ){
//             if(this.scores[i] > maximum){
//                 maximum = this.scores[i]
//             }
//         }
//         return `The maximum score is => ${maximum} `
//     }
// }
// console.log(student.getMaxium()); // The maximum score is => 93 


// ---------------------------------------------------------------------------------


//  Que. 5
//  Create a student object with name, scores array, and two methods: one for average and one for grade (A/B/C based on average).

// let student = {
//     name : "Rahul",
//     scores : [ 98 , 91 , 73 , 87 , 92 ],
//     getAverage : function(){
//         let sum = 0 ;
//         for(let i = 0 ; i < this.scores.length ; i++ ){
//             sum += this.scores[i]
//         }
//         let avg = sum/this.scores.length
//         return `The sum of scores is => ${avg}`
//     },
//     getGrade : function(){
//         let sum = 0 ;
//         for(let i = 0 ; i < this.scores.length ; i++ ){
//             sum += this.scores[i]
//         }
//         let avg = sum/this.scores.length
//         if(avg >= 90 ){
//             return `${this.name} got A grade `
//         }else if (avg >=80 ){
//             return `${this.name} got B grade `
//         }else if(avg >= 70 ){
//              return `${this.name} got C grade `
//         }else{
//             return `${this.name} got D grade `
//         }
        
//     }
    
// }

// console.log(student.getAverage());
// console.log(student.getGrade())


// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
//                                End
// ----------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------
