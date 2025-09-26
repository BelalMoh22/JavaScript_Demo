/*
Class in JavaScript : In JavaScript, classes are a way to create custom data types that can have properties and methods.
    Syntax: class ClassName {
        // class body
    }
*/
//=====================================================================================
// // prototype ex : 
// // function    .prototype 
// // object      .__proto__

// function Car(){

// }

// Car.prototype.price = function (){
//     console.log("price is 200000")
// }

// let car1 = new Car();                //  لطريقه الاولى لعمل نسخه 
// console.log(car1)

// let car2 = new Car.prototype.constructor()  // الطريقه التانيه 
// console.log(car2)
//========================================================================== 
// Inheritance
function Car1(name){
    this.name = name
}
Car1.prototype.model = function(){
    console.log("model 2016")
}

function Car2(name){ // here Car2 inherits from Car1
    // inherit property from Car1
    Car1.call(this, name);
}
// here i want prototype of Car2 to be Car1 and not the window object , so i use the call method to call the constructor function of Car1
// object.create(prototype ) : returns a new object with the specified prototype object and properties or inherit the properties of the prototype object.
Car2.prototype = Object.create(Car1.prototype); // so here the prototype of Car2 is Car1

Car2.prototype.constructor = Car2; // here i add the constructor function to the prototype of Car2 without this line the constructor function of Car2 will be the constructor function of Car1 

// Car2.prototype.model = function(){
//     console.log("model 2020") 
// }

let car3 = new Car2("BMW");
console.log(car3); // here car3 will inherit the model method from Car1

function Car4(name){ // here Car4 inherits from Car2
    Car2.call(this, name);
}

function copyConstructor(child, parent) {
    child.prototype = Object.create(parent.prototype);
    child.prototype.constructor = child;  
}

// here i can make this two lines by one line only
// Car4.prototype = Object.create(Car2.prototype);
// Car4.prototype.constructor = Car4; 

copyConstructor(Car4, Car2);

let car5 = new Car4("Audi");
console.log(car5);
//=============================================================
// Polymorphism : In JavaScript, polymorphism refers to the ability of different objects to respond to the same message in different ways.
// Polymorphism is a fundamental concept in object-oriented programming that allows objects of different classes to be treated as if they are instances of a common base class.

let model2016 = {
    m16 : function(){
        console.log("model 2016")
    }
}

let model2020  = {
    m20 : function(){
        console.log("model 2020");
    }
}

function Customer1(name){
    this.Cname = name;
}
// to assign the two properties of model 2016 and model 2020 to the prototype of Customer1 we use Object.assign
Object.assign(Customer1.prototype, model2016 , model2020); // here i add the properties of model2016 and model2020 to the prototype of Customer1
// Object.assign({} , model2016); // here i add the properties of model2016 to an empty object

const customer2 = Object.assign({}, model2016);

console.log(customer2);

// const customer3 = Object.assign(new Customer1("John"), model2016);

// console.log (customer3);

const customer4 = new Customer1("John");
console.log(customer4);

// function Assign(obj , params){
//     Object.assign(obj,...params);  // here i use the spread operator to add any number of properties to the object
// }
//===========================================================================================
console.log("%c Classes in JavaScript" , "font-size: 20px;");
// Classes in JavaScript : In JavaScript, classes are a way to create custom data types that can have properties and methods.
class Car {
    // Static property : Static properties are properties that are shared by all instances of a class.
    // static count = 0; // static property
    // static countNumberOfCars(){
    // here static deal with the class itself and not the instances of the class

    // }; // static method
    constructor(name ,  model , price){
        this.name = name;
        this.model = model;
        this.price = price;
        // this.carDetails = function(){
        // console.log(`Car Name: ${this.name} , Model: ${this.model} , Price: ${this.price}`)
        // }
    }
    carDetails(){
        console.log(`Car Name: ${this.name} , Model: ${this.model} , Price: ${this.price}`)
    }
}
console.log(typeof Car);  // here the type of Car is function due to the use of class keyword because it is a constructor function
const car11 = new Car("BMW" , "2023" , "200000");
console.log(car11);
car11.carDetails();
//===========================================================================================
// Types of Declartion of Class and function

// function code(){}                    // function declaration

// const code2 = function(){}         // function expression
// const code3 = () => {}             // arrow function

// class code4{}                     // class declaration

// const code5 = class{}             // class expression
//=========================================================================================
