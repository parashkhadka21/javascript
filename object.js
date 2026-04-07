//object:it store data using key and value

// let object_name={
//     [key]:value
// }

//1.create 
// let user={
//     name:"Parash",
//     phone:9068658520,
//     isAdmin:true,
// };

// //2.access: using dot and array
// console.log(user)
// console.log(user.name)
// console.log(user.isAdmin)
// console.log(user["phone"])

// //3.update 
// user.isAdmin=false
// console.log(user)

// //4.Delete
// delete user.name
// console.log(user)

// //5.add new key and value 
// user.address="ktm"
// console.log(user)

//note:object donot store duplicate key
// let user={
//     name:"Parash",
//     phone:9068658520,
//     isAdmin:true,
//     name:"ram"
// };
// console.log(user)

//Dynamic key
// let n="name"
// let user={
//     [n]:"ram"
// }
// console.log(user)
// console.log(user.name)
// console.log(user["name"])

// let u1={
//     name:"abc",
// };

// let u2={
//     name:"abc"
// };

// console.log(u1==u2) //false because the object store the location not value 


//nested object
// let user={
//     name:"ram",
//     address:{
//         temp:"ktm",
//         per:"bkt",
//     },
//     mark:{
//         nepali:[50,80,60],
//     }
// };
// console.log(user)
// console.log(user.address.temp)

// //find avg mark
// let sum=0
// console.log(user.mark.nepali.reduce((acc,item)=> acc+item,0)/user.mark.nepali.length,
// );

// //8.Array of object
// let products=[
//     {
//         id:1,
//         title:"iphone 10",
//         price:150000
//     },

//       {
//         id:2,
//         title:"iphone 11",
//         price:270000
//     },

//       {
//         id:3,
//         title:"iphone 12",
//         price:280000
//     },

//       {
//         id:4,
//         title:"iphone 13",
//         price:390000
//     },
// ]
// console.log(products[0].title)
// products.forEach((item)=>{
//     console.log(item.title)
//     console.log(item.price)
//     console.log(item.id)
// })

//1.write a arrow function that will calculate the total price of products
//2.print the list of products whose price is greater than 280000
//3.calc the price of product whose id is odd

// console.log(products.reduce((acc,item)=>acc+item.price,0));
// console.log(products.filter((item)=>item.price>280000));

// const calculatePrice=()=>{
//     return products.reduce((acc,item)=>{
//         return acc+item.price;
//     },0);
// };
// console.log(calculatePrice());

// const priceGreater=()=>{
//     return products.filter((item)=>item.price>280000)
// }

// console.log(priceGreater())

// const totalOddPrice = products
//     .filter(p => p.id % 2 !== 0)             // Step 1: Keep IDs 1 and 3
//     // .reduce((sum, p) => sum + p.price, 0);   // Step 2: Add 150000 + 280000

// console.log(totalOddPrice);

//json:javascript object notation or stringyfy
// light weight and can be used in all lang understand by all 
// let user={
//     name:"Parash",
//     phone:9068658520,
//     isAdmin:true,
// };
// console.log(user)
// //convert object into json
// let uJson=JSON.stringify(user);
// console.log(uJson);
// //convert json into object
// let uObject=JSON.parse(uJson);
// console.log(uObject);


// 4. List all the activities of Fluffyy's catFriends and total weight of catFriends
// Sample object
var cat={
    name: 'Fluffyy',
    activities: ['play', 'eat cat food'],
    catFriends:[{
        name: 'bar',
        activities: ['be grumpy' ,'eat bread omblet'], 
        weight: 8,
        furcolor:' white'
    },
    {
        name: 'foo',
        activities: ['sleep', 'pre-sleepnaps'],     
        weight: 3
    }
]
}
const allActivities = cat.catFriends.flatMap(friend => friend.activities);
console.log(allActivities); 
// Output: ["be grumpy", "eat bread omblet", "sleep", "pre-sleepnaps"]

const totalWeight = cat.catFriends.reduce((sum, friend) => sum + friend.weight, 0);
console.log(totalWeight); 
// Output: 11 (8 + 3)