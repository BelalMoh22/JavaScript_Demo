/*
1. Properties in class: it is a way to add properties to a class.
    Types of properties: static and instance.
        Static properties: it is a property that is shared between all instances of a class.
        Instance properties: it is a property that is unique to each instance of a class.

2. Access Modifiers: it is a way to control the accessibility of properties and methods in a class.
        Public: it is a property that is accessible from anywhere in the class.
            syntax: property
        Private: it is a property that is only accessible from inside the class.
            syntax: #property
        Protected: it is a property that is accessible from inside the class and its subclasses.
            syntax: _property

3.setter and getter: it is a way to control the accessibility of properties in a class.
        setter: it is a method that is called when a property is set.
            syntax: set property(value){}
        getter: it is a method that is called when a property is accessed.
            syntax: get property(){}

4.Inheritance: it is a way to create a new class that is a subclass of an existing class.
        syntax: class ChildClass extends ParentClass {
            constructor(){
                super();
            }
        }
        super(): it is a keyword that is used to call the constructor of the parent class.
        }
*/
//============================================================================================
// this : In JavaScript, the value of this keyword depends on the context in which it is used. 
console.log("%c this Keyword :","font-size:20px;");
const Cars = function(){
    this.details = function (){
        console.log(this)
    }
}

const car1 = new Cars();
car1.details(); // Method Call and this refers to the object

const car2 = car1.details;

car2(); // Function Call and this refers to the window object
//============================================================================================
// Properties in class: it is a way to add properties to a class.
console.log("%c Properties in class: ","font-size:20px;"); 
class Customer {
    constructor(name , phoneNo , age) { //-> __proto__
        this.name = name;
        this.phoneNo = phoneNo;
        this.age = age;
    }
    info(){
        console.log(this)
        // console.log(`Person Name: ${this.name} and Your age is ${this.age}`); // here this.name = person.name and this.age = person.age 
    }
}

let customer1 = new Customer("John" , "0123456789" , 25);
console.log(customer1); // Customer { name: "John", phoneNo: "0123456789", age: 25 }
customer1.info(); // Person Name: John and Your age is 25

let customer2 = customer1.info;
customer2();// here it prints undefined because the this keyword refers to the window object and the class use the strict mode as strict mode not refer to the window object
//==============================================================================================================================================================
// Access Modifiers: it is a way to control the accessibility of properties and methods in a class.
console.log("%c Access Modifiers , setter and getter: ","font-size:20px;");
class Car {
    constructor(model , price) { 
        // 1. Declaring private properties
        let _model = model; // -> _ is used to make the property private
        let _price = price;
        // 2.set values for private properties 
        this.setModel = function(model){
            _model = model;
        }
        this.setPrice = function(price){
            _price = price;
        }
        // 3.get values for private properties
        this.getModel = function(){
            return _model;
        }
        this.getPrice = function(){
            return _price;
        }
    }
}

const car3= new Car("BMW" , 200000);
// or set values by setter
// car3.setModel("BMW");
// car3.setPrice(200000);
console.log(car3);
console.log(car3);
console.log(car3.getModel()); 
console.log(car3.getPrice()); 

//==========================================================================================
// Inheritance with Classes: it is a way to create a new class that is a subclass of an existing class.
// here subclass inherit the methods not the properties
console.log("%c Inheritance in Classes: ","font-size:20px;");

class Person { // parent class
    constructor(name , age) {
        this.name = name;
        this.age = age;
    }
    info(){
        return `Person Name: ${this.name} and Your age is ${this.age}`;
    }
}

class Employee extends Person { // derived class
    constructor(name , age , salary) {
        super(name , age);
        this.salary = salary;
    }
    info(){
        return `${super.info()} and Your salary is ${this.salary}`;
    }
}

let employee1 = new Employee("Ahmed" , 25 , 50000);
console.log(employee1);
console.log(employee1.info());
//=========================================================================================
// WeakMap: it is a way to create a new Map object that is weakly referenced.
console.log("%c WeakMap: ","font-size:20px;");
const map = new WeakMap();
const obj = {x : "y"};
map.set(obj , "Value");
console.log(map.get(obj));
//================================================================================================
const _price = new WeakMap();
// private method
const _speed = new WeakMap();

class Carr {
    constructor(price) {
        _price.set(this, price);

        _speed.set(this, function(){
            return `Average Speed is 115 km/h`;
        });
    }
    details() {
        return `Price is ${_price.get(this)} and ${_speed.get(this)()}` ; 
        // here this refers to the object that is calling the method
        // here () is a self invoking function
    } 


}
const car5=new Carr("200000");
console.log(car5);
console.log(car5.details());
//==========================================================================================================
