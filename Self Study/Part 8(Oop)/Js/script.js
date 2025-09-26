/*
1.Object-Oriented Programming (OOP) is a programming paradigm that allows us to create objects that have properties and methods.
-OOP is a way to group related data and behavior together in a way that makes it easier to manage and reuse code.
-Objects are created using object literal notation, constructor function, or Object.create() method.
-Objects can have properties and methods that are defined using object literal notation, constructor function, or Object.create() method.

2.Constructor Function : it is a way to create an object using a constructor function.
-Constructor functions are called using the new keyword.
    syntax: function ConstructorFunctionName(){
        // code to be executed when the constructor function is called 
    }

3.Inheritance : it is a way to create a new class that is a subclass of an existing class.
    syntax: class ChildClass extends ParentClass {
        // code to be executed when the child class is created
    }

4.Encapsulation : it is a way to hide the implementation details of a class from the outside world.

5. Prototype : it is a way to add new properties and methods to an object.

6. Object meta And Descriptor : it is a way to configure and modify the behavior of an object.

*/
//============================================================================================================
// Constructor Function
// console.log("%c Constructor Function \n ------------------"," font-size:20px;");
// function User(id , username , salary){
//     this.id = id;
//     this.username = username;
//     this.salary = salary + 1000;
// }

// let user1 = new User(1 , "Ahmed" , 1000);
// let user2 = new User(2 , "Sayed" , 2000);
// let user3 = new User(3 , "Ali" , 3000);

// // Print the object
// console.log("%c Print the object"," font-size:16px;");
// console.log(user1);
// console.log(user2);
// console.log(user3);

// // Print the properties of the object
// console.log("%c Print the properties of the object"," font-size:16px;");
// console.log(user1.id);
// console.log(user2.username);
// console.log(user3.salary);

//Constructor Function new syntax
console.log("%cConstructor Function new syntax \n ------------------"," font-size:20px;");
class User {
    constructor(id, username, salary) {
        this.id = id;
        this.username = username;
        this.salary = salary + 1000;
    }
}

let user4 = new User(1, "Ahmed", 1000);
console.log(user4);

// instanceof operator : it is a operator that is used to check if an object is an instance of a class.
console.log("%cinstanceof operator"," font-size:16px;");
console.log(user4 instanceof User);
console.log(user4.constructor === User);
//===================================================================================
// Deal with properties and methods
console.log("%c Deal with properties and methods \n ----------------------"," font-size:20px;");
class Person {
    constructor(id, name, age,salary){
        this.id = id;
        this.name = name || "Unknown"; // if name is not defined then it will be "Unknown" (default value)
        this.age = age;
        this.salary = salary < 6000 ? salary + 600 : salary;

        //property
        this.msg = function(){
            console.log(`Hello ${this.name}`);
        }
    }
    // Methods
    info(){
        console.log(`ID: ${this.id} \n Name: ${this.name} \n Age: ${this.age} \n Salary: ${this.salary}`);
    }

    updateName(newName)
    {
        this.name = newName;
    }
}
let person1 = new Person(1, "Belal" , 22 , 5500);
console.log(person1);
person1.msg(); // Property
person1.info(); // Method
person1.updateName("Mohamed");
console.log(person1); 
//==========================================================================================================
// Built-in Constructor 
console.log("%c Built-in Constructor \n ----------------------"," font-size:20px;");
let strOne = "Elzero";
let strTwo = new String("Elzero");
console.log(typeof strOne);
console.log(typeof strTwo);

console.log(strOne instanceof String);
console.log(strTwo instanceof String);
//===============================================================================================================
// Static Properties and Methods
console.log("%c Static Properties and Methods \n ----------------------"," font-size:20px;");
class StaticClass {
    static staticProperty = "Static Property";
    static staticMethod() {
        console.log("Static Method");
    }
    constructor(){}
}
console.log(StaticClass.staticProperty);
StaticClass.staticMethod();
let sc = new StaticClass();
// console.log(sc.staticMethod()); // Here it will be error because it is a static method so we cannot call it by object but by class name
//============================================================================================================================
// Inheritance
console.log("%c Inheritance \n ----------------------"," font-size:20px;");

// Parent Class
class Userr{
    constructor(id , username){
        this.id = id;
        this.username = username;
    }
    parentMethod(){
        return `Hello ${this.username}`
    }
}

//Derived Class
class Admin extends Userr{ 
    constructor(id , username , permissions){
        super(id , username);
        this.permissions = permissions;
    }
}

let user1 = new Userr(1 , "Sayed" , "o@nn.sa");
let admin = new Admin( 1 , "Ahmed" , ["read-only" , "write"]);
console.log(user1);
console.log(admin);
console.log(user1.parentMethod());
console.log(admin.parentMethod());
//=======================================================================================
// Encapsulation : it is a way of hiding the internal details of an object from the outside world.
console.log("%c Encapsulation \n ----------------------"," font-size:20px;");

class Useer{
    // private properties
    #id;
    #username;
    #password;
    constructor(id , username , password){
        this.#id = id;
        this.#username = username;
        this.#password = password;

        // public properties
        this.getId = () => this.#id; // == function(){return this.#id}
        this.setId = id => this.#id = id;
        this.getName = () => this.#username;
        this.setName = name => this.#username = name;
        this.getPassword = () => this.#password;
        this.setPassword = password => this.#password = password;

    }
}

let userOne = new Useer(1 , "Ahmed" , "123456");
console.log(userOne);
// console.log(userOne.#id); // Here it will be error because it is a private property so we cannot access it
console.log(userOne.getId());
//================================================================================================================
// Prototype
console.log("%c Prototype \n ----------------------"," font-size:20px;");
class Personn {
    constructor(id, name, age,salary){
        this.id = id;
        this.name = name || "Unknown"; // if name is not defined then it will be "Unknown" (default value)
        this.age = age;
        this.salary = salary < 6000 ? salary + 600 : salary;

        //property
        this.msg = function(){
            console.log(`Hello ${this.name}`);
        }
    }
    // Methods
    info(){
        console.log(`ID: ${this.id} \n Name: ${this.name} \n Age: ${this.age} \n Salary: ${this.salary}`);
    }
}

Personn.prototype.sayWelcome = function(){
    return `Welcome ${this.name}`;
}

console.log(Personn.prototype);

Object.prototype.love = "I Love You";
//================================================================================================
// Descriptor
console.log("%c Descriptor \n ----------------------"," font-size:20px;");
const myObject = {
    a : 1,
    b: 2,
}

Object.defineProperty(myObject, "c",{
    writable: false,
    enumerable: false, // if it is false then it will not be enumerable so the key will of this property will not be printed
    configurable: false, // if it is false then it will not be configurable so we cannot delete this property or change its descriptor
    value: 3
})

for(let prop in myObject){
    console.log(`${prop} : ${myObject[prop]}`);
}

myObject.c =100; // if the writable is false then it will not change the value

console.log(myObject);

// Define multiple descriptors

Object.defineProperties(myObject , {
    d : {
        configurable: true,
        value: 4
    },
    e : {
        configurable: true,
        value: 5
    }
})

console.log(myObject);
console.log(Object.getOwnPropertyDescriptor(myObject, "c"));
console.log(Object.getOwnPropertyDescriptors(myObject))
//=====================================================End Of Part 8==============================================================================