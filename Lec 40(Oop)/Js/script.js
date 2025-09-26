/*
1. Inheritance : In JavaScript, we can create a new class by inheriting from an existing class. This is called inheritance.
    Types of Inheritance:
        -Classical Inheritance == Single Inheritance: A class can inherit from only one parent class.
        - Multi-level Inheritance: A class can inherit from multiple parent classes.
        - Hierarchical Inheritance: A class can inherit from a parent class which itself inherits from another parent class.
        - Multiple Inheritance: A class can inherit from multiple interfaces.
- Note : parent in Oop is called prototype in JavaScript.

2. Prototype in JavaScript: In JavaScript, every object has a prototype property. 
This property is an object that contains the properties and methods of the object.
When we access a property or a method of an object, JavaScript first looks for it in the object itself. 
If it is not found, it looks for it in the prototype object. If it is not found in the prototype object, it looks for it in the prototype object of the prototype object and so on. This is called prototype chain.
    -Types of Prototype Methods:
        -constructor() : This method is called when a new object is created using the constructor function.
        -toString() : This method is called when the toString() method is called on an object.
        -valueOf() : This method is called when the valueOf() method is called on an object.
        -hasOwnProperty() : This method is called when the hasOwnProperty() method is called on an object.
        -isPrototypeOf() : This method is called when the isPrototypeOf() method is called on an object.
        -propertyIsEnumerable() : This method is called when the propertyIsEnumerable() method is called on an object.

    -Object Methods:
        -getOwnPropertyDescriptor() : This method is called when the getOwnPropertyDescriptor() method is called on an object.
        -getOwnPropertyNames() : This method is called when the getOwnPropertyNames() method is called on an object.
        -getOwnPropertySymbols() : This method is called when the getOwnPropertySymbols() method is called on an object.
        -getPrototypeOf() : This method is called when the getPrototypeOf() method is called on an object.
        -keys() : This method is called when the keys() method is called on an object.
        -seal() : This method is called when the seal() method is called on an object.
        -setPrototypeOf() : This method is called when the setPrototypeOf() method is called on an object.
        -values() : This method is called when the values() method is called on an object.
        -create() : This method is called when the create() method is called on an object.
        -defineProperties() : This method is called when the defineProperties() method is called on an object.
        -defineProperty() : This method is called when the defineProperty() method is called on an object.
        -freeze() : This method is called when the freeze() method is called on an object.
        -isExtensible() : This method is called when the isExtensible() method is called on an object.
        -isFrozen() : This method is called when the isFrozen() method is called on an object.
        -isSealed() : This method is called when the isSealed() method is called on an object.
        -preventExtensions() : This method is called when the preventExtensions() method is called on an object.
        -hasOwnProperty() : This method is called when the hasOwnProperty() method is called on an object.
        -propertyIsEnumerable() : This method is called when the propertyIsEnumerable() method is called on an object.
        -toLocaleString() : This method is called when the toLocaleString() method is called on an object.
        -toString() : This method is called when the toString() method is called on an object.

- Note : In JavaScript, we can add properties to an object dynamically using the Object.defineProperty() method.

3. Difference between prototype and __proto__ in JavaScript:
    - __proto__ : This is a built-in property of all objects in JavaScript. It is used to access the prototype of an object.(internal property)
    - prototype : This is a property of the constructor function. It is used to set the prototype of an object.(function) 
//=====================================================================================================================================
4.Abstraction : it is a way of hiding the implementation details of an object from the user.

*/
//==========================================================================================
// Classical Inheritance
console.log("%c Classical Inheritance " , "font-size: 20px;");

function Person(name) { //-> prototype 
    this.name = name,
    this.info = function() {
        console.log(`Person Name: ${this.name}`)
    }
}

function Customer(name , phoneNo , age) { //-> __proto__
    Person.call(this , name); // calling the parent constructor with the child object -> here we call the person constructor with the name parameter
    this.phoneNo = phoneNo || "Not Provided";
    this.age = age || "Not Provided";
}

let Customer1 = new Customer("John" , "0123456789" , 25);
console.log(Customer1); // Customer { name: "John", phoneNo: "0123456789", age: 25 }
Customer1.info(); // Person Name: John
console.log(Customer1.phoneNo); // 0123456789
console.log(Customer1.age); // 25 

// In this Example , The Person constructor not the parent for Customer constructor but it just siblings , 
// so the prototype of Person is the parent of Customer and person and the prototype of Customer is the prototype of Person.
//========================================================================================================================================================
// prototype                 __proto__
console.log("%c Prototype" , "font-size: 20px;");

// to get the prototype of an object -> Object.getPrototypeOf(obj) : returns the prototype of the object.
let obj = {name: "John"};
console.log(Object.getPrototypeOf(obj)); // Object {}
// to get the prototype of variable -> obj.__proto__ : returns the prototype of the variable.
var x =100;
console.log(x.__proto__); // Number {[[PrimitiveValue]]: 0}
console.log()
//============================================================================================================
//Prototypical Inheritance : In JavaScript, we can create a new object by inheriting from an existing object. This is called prototypical inheritance.
console.log("%c Prototypical Inheritance " , "font-size: 20px;");
let person1 = {
    name: "John",
    info: function() {
        console.log(`Person Name: ${this.name}`)
    }
}

console.log(person1); // here parent of this object is Root Object.

console.log(person1.toString()); // [object Object] here toString() method is not defined in person1 object.

//=====================================================================================================================
// Descriptors : In JavaScript, we can add properties to an object dynamically. This is called Descriptors.
console.log("%c Descriptors " , "font-size: 20px;");
let total = {
    status: "EX"
}

let parent = Object.getPrototypeOf(total);

let property = Object.getOwnPropertyDescriptor(parent, "toString"); // here the toString property we need to add quotation due to it is a string.
console.log(property);

Object.defineProperty(total, "status", {
    configurable: false,
    writable: false,
    enumerable: false,
    // enum:  is a method that returns an array of the enumerable properties(keys) of an object.
}); // here we update the descriptor of the status property.

total.status = "very good"; // here we can't update the value of the status property.
console.log(total.status); // EX

delete total.status; // here we can't delete the status property because we make configurable false.
console.log(total.status);

console.log(Object.keys(total));  // here we can't get the keys of the object because we make enumerable false.
//===============================================================================================================

function Personn(name, age) {
    this.name = name;
    this.age = age;
}   

Personn.prototype.greet = function() { // here we add the greet method to the prototype of the Personn constructor function.
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
}

let C1 = new Personn("Ahmed", 25); // here we create an object from the Personn constructor function and it inherits the greet method from the prototype of the Personn constructor function.
console.log(C1); // Person { name: "Ahmed", age: 25 }

console.log(Personn.prototype === C1.__proto__); // true
console.log(Personn.prototype === C1.prototype); // false -> here it is false due to the prototype of Personn constructor function is the parent of C1 object.
//=========================================================================================================
// Abstraction 
console.log("%c Abstraction " , "font-size: 20px;");

function Peerson(name) { //-> prototype 
    this.name = name;
    // this.age = function(){
    //     console.log(`Your age is ......`);
    // }
    let age = function(){
        console.log(`Your age is ......`);
    };
    this.info = function(){
        console.log(`Person Name: ${this.name} and Your age is ......`);
        age(); // here we abstract the age function from the info function. 
    };
}

let P1 = new Peerson("Ahmed");
console.log(P1); // Person { name: "Ahmed", age: 25 }
P1.info();
//=================================================================================================