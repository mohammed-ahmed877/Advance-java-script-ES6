// // Object destructuring 
// let user ={
//     name:"mohammed ahmed",
//     email : "ahmeddehware@gmail.com",
//     age : 18
// }
// let {name , email , age }=user
// console.log(name , email , age);
// console.log(name);
// console.log(email);
// console.log(age)



// Variable Scoping

// var scope = 0;
// function test() {
//     var y =1;
//     console.log(scope , y);
    
    
// }
// console.log(scope)
// test();

//  block scope

// if(true){
//     var y = 1
//     var x = 0;
// }

// console.log(y);
// console.log(x);


// Optional chaining

const user = [
  {
    profile: {
      address: {
        city: "London",
      },
      name: {
        fullname: "abdullah",
      },
    },
  },
];

console.log(user[0].profile.name?.fullname);



(function (num1 , num2) {
    console.log (num1*num2)
    
}
)(10,20)


//   {
//     profile: {
//       address: {
//         city: "London",
//       },
//     },
//   },




