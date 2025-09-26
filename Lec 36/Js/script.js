/*
1.Default Parameters : In JavaScript, we can set default values for the parameters of a function. This means that if the user does not provide a value for a parameter, the default value will be used instead.
Syntax:
    function myFunction(parameter1 = defaultValue1, parameter2 = defaultValue2,...) {
        // code to be executed
        }
=========================================================================================================================================================
2. spread operator: In JavaScript, the spread operator allows us to spread an array into individual elements. 
This means that we can pass an array as an argument to a function,and the function will receive each element of the array as a separate argument.
Syntax:
    function myFunction(...arrayName) {
        // code to be executed
        }
===========================================================================================================================================================
3. Destruction: In JavaScript, we can destructure an object or an array into individual variables. 
This means that we can extract specific properties or elements from an object or an array and assign them to separate variables.
Syntax:
    const {property1, property2,...rest} = objectOrArray;
    // or
    const [element1, element2,...rest] = array;
    // or
    const {property1: alias1, property2: alias2,...rest} = objectOrArray;
==========================================================================================================
4.this keyword: In JavaScript, the value of this keyword depends on the context in which it is used. 
In a function, this refers to the object that the function belongs to. 
If a function is called as a method of an object, this refers to that object. 
If a function is called as a standalone function, this refers to the global object. 
    Syntax:
        function myFunction() {
            console.log(this);
        } // the output will be the global object.
//==========================================================================================================
5. call() == apply() : In JavaScript, the call() method is used to call a function with a specific this value and arguments. 
    syntax:
        function myFunction(arg1, arg2) {   
            return arg1 + arg2;
        }
            const obj = {x: 5, y: 10};
            const result = myFunction.call(obj, 2, 3); // calling the function with obj as this value and 2 and 3 as arguments.
            console.log(result); // output: 5 + 3 = 8
        

*/
//==========================================================================
//Default Parameters:
console.log("%c Default Parameters:", "font-size:20px;");

// function multiply(x , y){
//     y = y || 10;// if y is not provided, set it to 10
//     return x*y;
// }
// or
function multiply(x , y = 10){
    return x*y;
}

console.log(multiply(3, 2));
console.log(multiply(3)); //default value of y is 10
//==========================================================================================
// Default parameters can be of any data type, including objects, arrays, and functions.
function printMessage(x ="username"){
    console.log(`Hello ${x}`)
}
printMessage(); //default value of x is "username"
printMessage("John"); //value of x is "John"
//==================================================================================
//Default Parameters with Functions:
let x =0;
function code1(){
    return x+=1;
}

function code2(a = code1()){
    console.log(a)
}
code2();
code2(); // here it will print 2 as the value of x is incremented by 1 in code1() function.
code2(5);
code2(); // here it will print 3 as the value of x is incremented by 1 in code1() function.
//==========================================================================================
function code3(name , greeting , message = greeting + " " + name){
    return [name, greeting, message];
}

console.log(code3("ahmed", "hi")); // ["ahmed", "hi", "hi ahmed"]
console.log(code3("ahmed", "hi", "hello")); // ["ahmed", "hi", "hello"]
console.log(code3())
//==============================================================================================
// Spread Operator: ...
console.log("%c Spread Operator:","font-size:20px;")
const arr1 = [20 , 30 , 40, 50 , 60];
console.log(...arr1);//  the output will be 20 30 40 50 60 because spread operator is used to spread the array into individual elements.

const obj1 = {
    city : "Alexandria",
    age : 25,
    Fname : "Belal"
};

const obj2 = {
    ...obj1, // here spread operator is used to spread the object into individual properties in the new object.
    Lname : "Mohammed"
};
console.log(obj2);
//==============================================================================================================
// Destruction:
console.log(" %c Destruction:"," font-size:20px;" );
const arr2= [10 , 20 , 30];
const [a , b , c] = arr2;
console.log(a); // 10 becuase it is the first element of the array and it is assigned to a variable a.

const [, , d] = arr2;
console.log(d); // 30 becuase it is the third element of the array and it is assigned to a variable d.
console.log("----------------");
const person1 ={
    name : "islam",
    age : 27,
}

// Destruction with Objects:
const {name : e , age : f , city = "Mansoura"} = person1;
console.log(e); // islam
// console.log(age); // here it will give an error because age is not defined in the object.
console.log(f); // 27
console.log("----------------");
let [name1 , name2 , ...rest]= ["ahmed" , "mohammed" , "belal" , "fady" , "islam" , "esraa"];
console.log(name1); // ahmed
console.log(name2); // mohammed
console.log(...rest); // belal fady islam esraa

// let [name3 , ...rest2 , name4]= ["ahmed" , "mohammed" , "belal" , "fady" , "islam" , "esraa"];// here it is error because the spread operator must used in the end of the array.
console.log("----------------");
let [name3 ="islam" , name4 = "mohammed"] = [firstname = "ahmed"]
console.log(name3); // ahmed
console.log(name4); // mohammed
//=================================================================================================
console.log("----------------");
// this : In JavaScript, the value of this keyword depends on the context in which it is used. 
console.log("%c this Keyword :","font-size:20px;");
// 1.window 
console.log(this); // here this refers to the global object( window)

this.xx = 500 // here we are adding a property to the global object. => this refers to window
console.log(this.xx); // 500

// 2 . this inside a function
function myFunction() {
    return this;
}

console.log(myFunction()); // here this refers to the global object(window)

// 3. this inside a method of an object
var personn = {
    fname : "Belal",
    lname : "Mohammed",
    getFullName : function() { // function inside an object is called a method.
        return this.fname + " " + this.lname; // here this refers to the object personn.
    }
}
console.log(personn.getFullName()); // here this refers to the object personn.

// 4. this refers to element in the html page.
//=========================================================================
// call() == apply(): In JavaScript, the call() method is used to call a function with a specific this value and arguments. 
console.log("%c call() and apply() :","font-size:20px;");
console.log("----------------");
var objj= {
    name : "islam"
}

var name = "mohamed"

function codee(){
    return this.name ;
}
console.log(codee()); // here this refers to the global object(window) so it will print "mohamed"

console.log(codee.call(objj)); // here this refers to the object objj so it will print "islam"

console.log(codee.apply(objj)); // here this refers to the object objj so it will print "islam"

console.log(codee.call(null)); // here this refers to the global object(window) so it will print "mohamed"

console.log(codee.call(undefined)); // here this refers to the global object(window) so it will print "mohamed"
//===============================================================================================================