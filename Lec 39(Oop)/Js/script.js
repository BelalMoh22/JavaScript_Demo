/*
1. JavaScript OOP : it is a programming paradigm that allows us to create objects that have properties and methods. 
-In JavaScript, we can create objects using the constructor function.
- Procedural programming: It is a programming paradigm where we write functions and call them to perform a specific task.
- Object-oriented programming: It is a programming paradigm where we create objects that have properties and methods.

2. for in loop : it is used to iterate over the properties of an object. It returns the keys of the object.
    syntax: for (let key in object) {
        // code to be executed for each key in the object
        }
3. Object.keys() : it is used to get the keys of an object. It returns an array of keys.

4. new keyword : it is used to create an instance of an object. It returns an object.
- new makes an object and calls the constructor function with the new object as the this keyword and returns the new object. 
- The constructor function is a function that is called when a new object is created.
- The constructor function sets the initial values of the properties of the object.

- Oop has 4 Concepts :
    - Encapsulation : It is a mechanism of hiding the internal details of an object from the outside world. It is achieved by using the concept of properties and methods.
    - Inheritance : It is a mechanism of creating a new class by deriving properties and methods from an existing class.
    - Polymorphism : It is a mechanism of using an object of a derived class in place of an object of a base class.
    - Abstraction : It is a mechanism of hiding the complex details of an object and showing only the necessary information to the user.

*/
//====================================================================================================================
//Procedural programming
// let carName = "BMW";
// let model = "X5";

// function printCarDetails() {
//   console.log("Car Name: " + carName);
//   console.log("Model: " + model);
// }
// printCarDetails();
//==========================================================================
//Object-oriented programming

//Creating a Car object
let Car1 = {
    // Properties of the Car object
    name : "Mustang",
    model : "2023",

    // Methods (Actions) of the Car object
    carDetails : function() {
        console.log(`Car Name: ${this.name} \nModel: ${this.model}`)
    }
}

//Calling the carDetails method of the Car object
Car1.carDetails();
//=================================================================================================
let car = {}

car.name = "BMW";
// car["model"]="2023";
//or
let model = "model"

car[model] = "2023";

// delete car[model];

console.log(car);

// to get the keys of the object
console.log("%c Object.keys()", "font-size: 20px;")
let keyObject = Object.keys(car);
console.log(keyObject);
// or
console.log("%c For in loop", "font-size: 20px;")
for (let key in car){ 
    console.log(key);   
    console.log(car[key]);
}
//=============================================================================
// Object Creation has 3 states :
console.log("%c Object Creation", " font-size: 20px;")
//1. Literal Notation : it is a way to create an object using a literal notation.
console.log("%c  1. Literal Notation", " font-size: 17px;")
var person1 = {
    name: "John",
    age: 30
};
console.log(person1);  // to print the object
console.log(person1.name);  // to print the value of the property "name" of the object by using dot notation
console.log(person1["age"]);  // to print the value of the property "age" of the object by using bracket notation

//2. Factory Function : it is a way to create an object using a factory function.
console.log("%c  2. Factory Function", " font-size: 17px;")
function createPerson(name, age) {
    return {
        name: name,
        age: age,
        greet: function() {
            console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
        }
    }
}
var person2 = createPerson("Jane", 25);
console.log(person2);  // to print the object
person2.greet();  // to call the greet method of the object

var person3 = createPerson("esraa", 30);
console.log(person3);  // to print the object
person3.greet();  // to call the greet method of the object

// 3. Constructor Function : it is a way to create an object using a constructor function.
console.log("%c  3. Constructor Function", " font-size: 17px;")
function Person(name, age) { // here we define a constructor function with two parameters "name" and "age" so we need to the first letter of the constructor function should be capitalized.
    this.name = name;
    this.age = age;
    this.greet = function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

const p1= new Person("John", 30);
console.log(p1);  // to print the object    
p1.greet();  // to call the greet method of the object
//=========================================================================================
// Encapsulation : انك تحط كل حاجه في مكان واحد
console.log("%c Encapsulation", " font-size: 20px;")
// Encapsulation => reduce Complexity and increase Reusability

// Example of encapsulation in JavaScript : the Constructor Function 

// Abstraction : Reduce complexity and show only necessary information to the user.

// Inheritance : Create a new class by deriving properties and methods from an existing class. => to elimante redundancy and to reuse code.

// Polymorphism : Use an object of a derived class in place of an object of a base class. => to achieve code reusability and flexibility.
//==================================================================================================================================================