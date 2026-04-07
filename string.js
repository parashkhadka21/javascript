//string :collection of character enclosed inside "",'',``
// let fullName="Sipalaya info Tech"
// console.log(fullName)
// console.log(fullName.length)
// console.log(fullName[0])
// for(let i=0;i<fullName.length;i++){
// console.log(i)
// console.log(fullName[i])
// }
// console.log(fullName.toUpperCase())
// console.log(fullName.toLowerCase())
// console.log(fullName.charAt(0))
// console.log(fullName.charAt(5))
// console.log(fullName.indexOf("h"))
// console.log(fullName.startsWith("S"))
// console.log(fullName.startsWith("Sipalaya"))
// console.log(fullName.endsWith("h"))
// console.log(fullName.endsWith("Tech"))
// console.log(fullName.slice(2,5))
// console.log(fullName.replace("a","i")) //replace first
// console.log(fullName.replaceAll("a","i"))

// for(let i=fullName.length;i>=0;i--){
//     // console.log(i)
//     console.log(fullName[i])
// }

// let address="kathmandu"
// console.log(fullName+address)
// console.log(fullName+" "+address)
// let com=fullName.concat(" "+address)
// console.log(com)

//wap that will identify the given word or sentence is pallindrome or not
// let word="radar"
// for(let i=0;i<word.length;i++){
//    nor= console.log(word[i])
// }
// for(let i=word.length;i>=0;i--){
//     back= console.log(word[i])
// }
// if (nor==back){
//     console.log("pallindrome")
// }
// else{
//     console.log("not pallindrome")
// }

// let str='radar'
// let rev=""
// for(let i=str.length;i>=0;i--){
//     rev=rev+str[i];
// }
// // console.log(rev)
// if(str==rev){
//     console.log("pallindrome");
// }
// else{
//     console.log("not pallindrome");
// }

//string to array
// let fullName="sipalaya info tech"
// let arr=fullName.split() // take whole as single index
// let arr1=fullName.split("") //split character 
// let arr2=fullName.split(" ") //split word 
// console.log(arr)
// console.log(arr1)
// console.log(arr2)

// let fullName1="   sipalaya info tech     "
// console.log(fullName1)
// console.log(fullName1.trim())

//1.wap that will convert "hello"=="Hello" *dont use replace
//2.wap that take out only last part of given string
//const token="Berror ey12345678ifguyfghj"
//wap that convert "hello i am ram"=="Hello I Am Ram"

// const word="hello"
// console.log(word[0].toUpperCase()+word.slice(1,5))

let token="Berror ey12345678ifguyfghj"
token=token.split(' ')[1]
console.log(token)

// let str="hello i am ram"
// string=string.split(' ')
// console.log(string)
// console.log(string[0].toUpperCase())
// console.log(string[1].toUpperCase())
// console.log(string[2].toUpperCase())
// console.log(string[3].toUpperCase())
// const convert=()=>{
//     str=str.split(" ")
//     let newStr=str.reduce((acc,item)=>{
//         return acc+ " "+item[0].toUpperCase()+item.slice(1);
//     },"");
//     console.log(newStr)
// };
// convert()

//rest and spread (...)
//1.spread 
// let arr3=[1,2,3]
// let arr4=[4,5,...arr3]
// console.log(arr4)


//  let address={
//     temp:"ktm",
//     per:"bkt",
//  };
//  console.log(address)
//  let user={
//     name:"ram",
//     ...address
//  };
//  console.log(user)


 //2. rest(...) used in function

//  function add(...arr){
//     console.log(arr)
//  }
//  add(10,20,30,40,50)