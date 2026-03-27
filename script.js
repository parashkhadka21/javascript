// console.log("this is js");
// alert("Hello");
// document.writeln("This is from js!");
// prompt("enter your name");
// fullname=prompt("Enter your name");
// console.log(fullname);
// document.writeln(fullname)

// node script.js
// node --watch script.js



//variables:2 types
//1.primitive(self contained) :7 types
//  i. numbers:0-9
// n1=0.5
// n2=5
// console.log(typeof n1);
// console.log(typeof n2);

//  ii.string 
//'',"",`` used to write in multiple line
// fullname="sipalaya info tech";
// console.log(fullname);
// fname='parash';
// console.log(fname);
// para=`Hello 
// welcome
// home `
// console.log(para);
// x=100;
// fname=`hello${x}`
// console.log(fname)

// iii.boolean 
// isAdmin=true;
// console.log(isAdmin)
// console.log(typeof(isAdmin))

// iv.null =empty made by programmer and is object
// let x=null;
// console.log(x);
// console.log(typeof x)

// v.undefined =empty made by js
// let x;
// console.log(x);
// console.log(typeof x);

// vi.bigint 
// let n= 12345678909876543345678765;
// let n= 12345678909876543345678765n;
// console.log(n);

// vii.symbol 
// let id="ram"
// let id2="ram"
// console.log(id==id2)
// let id=Symbol("ram");
// let id2=Symbol("ram");
// console.log(id==id2);
// and 

// 2.non primitive:
// i.array :colln of heterogeneous datatype
// var arr=[10,20,30,40,"apple","ball"]
// console.log(arr);
// console.log(typeof arr)

// ii.object: cooln of key value pair
// let user={
//     name:"parash",
//     age:50
// }
// console.log(user)
// console.log(typeof user)
//  iii.function: block of code that perform specific task
// function function_name(){
//     // logic
// }

// function add(a,b){
//     console.log(a);
//     console.log(b);
//     console.log(a+b);
// }

// function sub(a,b){
//     console.log(a-b)
// }
// sub(100,50);

// function  mul(a,b){
//     console.log(a*b)
// }
// mul(10,15)


// console.log(typeof add)
// add(50,100);
//  iv.date:object
// const today=new Date()
// console.log(today)
// console.log(today.toLocaleString())
// console.log(typeof today)

//Rules for variable in js it is casesensitive
//1.digit last of character,char,_,&
// let fullName="ram"
// console.log(fullName)
// let fullname1="sita"
// console.log(fullname1)
// let _fullname="hari"
// console.log(_fullname)
// let fullname$="gita"
// console.log(fullname$)


//let:es6,var:allow to redefine same variable logical error ,const:es6:updated in 2015

// let const: block scope
// var global scope redeclaration



//var
// var x=10; // declaration
// x='ram'//update
// // var x=200; //redeclaration allowed 
// // console.log(x);
// var fullName="ram"
// {
//     var fullName="ram" //due to global variable
//     console.log(fullName)
// }
// console.log(fullName)
// //hoasting
// console.log(y);
// var y=10; //allowd hoasting ie take var to top 

//const
// const x=100
// x=500   updation not allowed 
//const x=500 re declaration not allowed 

// {
//     const a=100;
// }
//console.log(a) not allowed due to block scope 

//hoasting not allowed 

//let 

// let x=100
// x=500 //updation allowed 
// let x=100//redeclaration not allowed
// console.log(x)

// hoasting not allowed 
// console.log(a)
// let a=100

