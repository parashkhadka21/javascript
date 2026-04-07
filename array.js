//string
//array
//object
//array of object
//JSON

//array :collection of heterogeneous data
// to store multiple data in a single variable
// let arr=[1,2,3,4,5,6,7,8,9,10,11,12,13,14];
// // console.log(arr[0])
// // console.log(arr.length)
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i])
// }
// let sum=0;
// for(let i=arr.length-1;i>=0;i--){
//     console.log(arr[i])
//     sum+=arr[i]
// }
// console.log(sum)
//properties of array
// length=index+1
// index=length-1

//print even numbers
// let count=0;
// let arr1=[1,2,3,4,5,6,7,8,9,10,11,12,13,14];
// for(let i=0;i<arr1.length;i++){
//     if(arr1[i]%2==0){
//         console.log(arr1[i])
//          count++
//     }
   
// }
// console.log("Count of even numbers:", count)



//print prime number
// let arr2=[1,2,3,4,5,6,7,8,9,10,11,12,13,14];
// for(let i=0;i<arr2.length;i++){
//     isPrime=true;
//     if(arr2[i]<=1){
//         isPrime=false;      
//         continue; //skip the current iteration and move to the next iteration
//     }   
//     else{   
//         for(let j=2;j<arr2[i];j++){     

//             if(arr2[i]%j==0){       
//                 isPrime=false;
//                 break;      
//             }     }             
//     if(isPrime){        
//         console.log(arr2[i])            
//     }                                   
// }         
// }

//array methods 
// let arr3=[10,20,30,40]
// arr3.push(50,60)    //add value to last index
// console.log(arr3)
// arr3.pop(60)    //remove value to last index
// console.log(arr3)
// arr3.unshift(40)
// console.log(arr3)
// arr3.shift(100)
// console.log(arr3)
// arr3[0]=1000
// console.log(arr3)
// delete arr3[2]
// console.log(arr3)

//create,access,delete,update

// let arr=[1,2,3,4,5,6]
//console.log(arr.slice(start_index,end_index))
// console.log(arr.slice(1,3))
// console.log(arr.slice(1,5))
// console.log(arr.slice(2))

//arr.splice(start_index,count_to_delete,new_item)
// console.log(arr.splice(2,1))
// console.log(arr.splice(2,2))
// console.log(arr)
// arr.splice(2,1,"ram","mohan")
// console.log(arr)

//concat
// let arr1=[1,2,3,4,5]
// let arr2=[6,7,8,9]
// const arr3=arr1.concat(arr2)
// console.log(arr3)

//map,filter,reduce,foreach,find,includes
// let arr=[1,2,3,4,5,6,7,8,9]
//forEach:access array

// arr.forEach((item,index)=>{
//     console.log(item,index);
// });


//count the total even number and also calculate sum of even no using forEach
// let count=0
// let sum=0
// arr.forEach((item,index)=>{
//     if(item%2==0){
//         count++
//         sum+=item
//     }
// });
//  console.log(count,sum)

//filter
// let arr=[1,2,3,4,5,6,7,8,9]
// let filterArray=arr.filter((item)=>{
//     return item%2!==0
// });
// console.log(filterArray)

//find
// let arr=[1,2,3,4,5,1,6,7,8,9]
// let val=arr.find((item)=>{
//     return item==1;
// });
// console.log(val)

//map: it is used when to create a array from an old arr with updated value
// let arr1=[1,2,3,4,5,6,7,8,9,10]
// let updateArray=arr1.map((item)=>{
//     return item*20
// })
// console.log(updateArray)

//reduce
// let arr2=[1,2,3,4,5,6,7,8,9,10,11,12,13,14]
// let totalSum=arr.reduce((acc,item)=>{
//     return acc+item;
// },0);  //use 0 because it pass 0 to acc at first
// console.log(totalSum)

//includes
// let arr=[1,2,3,4,5,6,7,8,9]
// console.log(arr.includes(5))

//filter and reduce clac sum of even
let arr=[1,2,3,4,5,6,7,8,9,10]
let evenSum=arr.filter((item)=>{
    return item%2==0
}).reduce((acc,item)=>
    acc+item,0);
console.log(evenSum)


