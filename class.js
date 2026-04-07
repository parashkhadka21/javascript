// class Company{
//     constructor(c_name,price){
//         this.c_name=c_name
//         this.cprice=price;
//     }
// }
// class Car extends Company{
//     constructor(c_name,car_name,price){
//         super(c_name,price);
//         this.car_name=car_name;
//     }
// }
// class Truck extends Company{
//     constructor(c_name,Truck_name,price){
//         super (c_name,price);
//         this.Truck_name=Truck_name;
//     }

// }

// const c1=new Car("abc","mon",4764747)
// const c2=new Car("abc","xay",3456)
// console.log(c1);
// console.log(c2);

class Person{
    constructor(name,age){
        this.name=name
        this.age=age;
    }
}
const u1=new Person("Ram",40)
console.log(u1)


class person{
    constructor(name){
        this.name=name
    }
}
printInfo(){
console.log("Hello,my name is",this.name);
}