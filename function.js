//function: block of code designed to perform a particular task
// function function_name(){
//     //logic
// }
// //call
// function_name()

// function add(a,b,c){ //parameter
//     console.log(a+b+c)
// }
// add(10,20,30)   //  argument
// add(100,200,300)

// function sub(a,b,c){
//     // console.log(a-b-c)  //logic
//     return a-b-c; //always write logic above return statement
// }
// let result = sub(100,50,20)   //30
// console.log(result)

//wap that will identify the given number is odd or even
//wap to count the total number of even numbers between 1 to 20
// function oddEven(num){
//     if(num%2==0){
//         console.log(`${num} is even number`)
//     }
//     else{
//         console.log(`${num} is odd number `)
//     }
// }
// oddEven(100)

// function countEven(){
//     let count=0
//     for(let i=1;i<=20;i++){
//         if(i%2==0){
//             count++
//         }
//     }
//     console.log(`Total even numbers between 1 and 20: ${count}`)
// }
// countEven()

//types of function
//1.Arrow function
// const sum=(a,b)=>{
//     console.log(a);
//     console.log(b);
//     console.log(a+b)
// }
// sum(10,20)

// const sum=a=>a+100; //to return a value
// console.log(sum(50))

// const sub=(a,b)=>a-b;
// console.log(sub(100,50))

// const add=(a,b,c)=>a+b+c;
// console.log(add(10,20,30))

//hoasting :normal function ie taken at top

// printInfo("Ram")
// function printInfo(name){
//     console.log(`My name is ${name}`)
// }

//ssh secure shell : network protocol that allows secure remote access and communication between two computers. It provides a secure channel over an unsecured network by encrypting the data transmitted between the client and server. SSH is commonly used for remote administration of servers, secure file transfers, and secure tunneling of network services.

//3.function express or anonymous function : function without a name
// const add=function(){
//     console.log("This is an anonymous function")
// }
// add()

//4.immediately invoked function expression (IIFE) : a function that is executed immediately after it is defined
// (function(){
//     console.log("This is an IIFE")
// })()

//5.callback function : a function that is passed as an argument to another function and is executed after some operation is completed
// function a(){
//     console.log("a")
// function b(m,n){
//     console.log("b")
// }
// return b

// }
// let x=a()
// // x()
// x(100,200)

// let first=()=>{
//     console.log("This is first function")
// };
// const outer=()=>{
//     console.log("This is outer function")
//     // first()
// };
// outer()

const outer = (fn, a) => {
  fn(1, 2);
};
outer((x, y) => {
  console.log("Hi i am first", x, y);
}, 100);

//wap that take a function and a number and write a code in such a way that given function will  say the passed number is odd or even
//  const oddeven=(number)=>{
//     number(2);
//  };
//  oddeven((num) => {
//     if (num%2==0){
//         console.log(`${num} is even number`)    
//     }
//     else{
//         console.log(`${num} is odd number`)
//     }
//  });

const oddeven=(callback,number)=>{
    callback(number);
}
findOddEven=(num)=>{
    if(num%2==0){
        console.log("Given number is even");
    }
    else{
        console.log("Given number is odd");
} 
}       


// const add=(a,b=0,c=3)=>{
//     console.log(a+b+c)
// };
// add(1,2)
// add(2)
// add(1,2,3)


//
