// 1.Data Types: 
    // Primitive Data Types:
    // 1. Number --> typeof(123) --> number
    // 2. String --> typeof("Belal") --> string
    // 3. Boolean --> typeof(true) --> boolean
    // 4. Null --> typeof(null) --> object
    // 5. Undefined --> typeof(undefined) --> undefined
    // 6. Symbol --> typeof(Symbol()) --> symbol
    // 7. BigInt --> typeof(BigInt(123456789012345678901234567890)) --> bigint
    // Note: typeof() is a function that returns the type of the variable
    /////////////////////////////////////////////////////////////////////////////////////
    // Non-Primitive Data Types:
    // 1. Object : Object is a collection of properties.  هنا ميهمنيش الترتيب
        //syntax:
        // var obj = {
        // Key: Value;
        //..........
        // }

        //Access an element :
        // console.log(obj.key);
        //or
        // console.log(obj["key"]);

    /////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    // 2. Array : Array is a collection of elements.  هنا يهمني الترتيب
        //syntax:
        // var arr = [1, 2, 3, 4, 5];

    //Note : I must know 3 things about Array and Objects:
    // 1. How to know the arrangement of Elements 
    // 2. How to Know the length an Array
    // 3. How to modify Elements 
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// 2. Operators:
    // 1. Arithmetic Operators:
    // + , - , * , / , % , ++ , --
    // Note :  ++ and -- are unary operators too

    // 2. Assignment Operators:
    // = , += , -= , *= , /= , %=

    // 3. Comparison Operators:
    // == , ===, !== , != , > , < , >= , <=

    // 4. Logical Operators:
    // && , || , !
    // && --> AND
    // || --> OR
    // ! --> NOT
    
    //5. Bitwise Operators:
    // & , | , ^ , ~ , << , >> , >>>
    // & --> AND
    // | --> OR
    // ^ --> XOR
    // ~ --> NOT
    // << --> Left Shift
    // >> --> Right Shift
    // >>> --> Zero Fill Right Shift

    // 6. Ternary Operators:
    // ? :
    // Syntax:
    // condition ? true : false

//Note : Difference between bitwise operators and logical operators:
    // Bitwise operators work on bits and perform bit by bit operation.
    // Logical operators work on values and return true or false.

// Note : Difference between == and ===:
    // == --> compares only values
    // === --> compares values and types
/////////////////////////////////////////////////////////////////////////////////////////////////////////
// 3. Control Statements:
    // 1. if Statement:
    // Syntax:
    // if (condition) {
    //     // code to be executed if condition is true
    // }

    // 2. if-else Statement:
    // Syntax:
    // if (condition) {
    //     // code to be executed if condition is true
    // } else {
    //     // code
    // }

    // 3. if-else if-else Statement:
    // Syntax:
    // if (condition1) {
    //     // code to be executed if condition1 is true
    // } else if (condition2) {
    //     // code to be executed if condition2 is true
    // } else {
    //     // code to be executed if condition1 and condition2 are false
    // }
////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Example On data types:
var x = 50; // Number
console.log(x);
console.log(typeof(x)); // typeof() is a function that returns the type of the variable

var y = "Belal"; // String
console.log(y);
console.log(typeof(y));

var z = true; // Boolean
console.log(z);
console.log(typeof(z));
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Array
var arr = [1, "Belal" , true , null , undefined , Symbol("Belal") , BigInt(10) ];
console.log(arr);
console.log(typeof(arr)); // Object
console.log("Length:  " +arr.length) // Length of Array
console.log("First Element is: "+arr[0]); // Accessing Elements of Array
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Object
var obj = {
    name: "Belal",
    age: 20,
    address: "Alexandria"
}
console.log(obj);
console.log(typeof(obj)); // Object
console.log("Name: "+obj.name); // Accessing Elements of Object
console.log("Age: "+obj["age"]); // Accessing Elements of Object
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Note: In JavaScript, the typeof operator returns "object" for arrays and null, even though they are not the same type.
// Null 
var x = 70
var x = null // null,0  is a falsy value 
// difference between null and 0 :
// null is a value that represents the absence of any object value. بيفضي المتغير من اي قيمه
// 0 is a value that represents the absence of any number value. مش بيفضيه و لكن بيتخزن فيه رقم صفر 
//////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Undefined
var s;
console.log(s); // undefined
console.log(typeof(s)); // undefined
// Note: undefined is a value that represents the absence of any value where the variable has been declared but has not been assigned a value.
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// 1. Arithmetic Operators:
var num1 = 5;
var num2 = 5;

var add = num1 + num2;
var sub = num1 - num2;
var mul = num1 * num2;
var div = num1 / num2;
var mod = num1 % num2;
console.log("Addition :" +add);
console.log("Subtraction: " + sub);
console.log("Multiplication: " + mul);
console.log("Division: " + div);
console.log("Modulus: " + mod);
console.log("Power: " +num1**num2);

var a = 8;
a++; // post-increment
++a; // pre-increment
console.log("Increment: " +a);
var b = 4;
b--; // post-decrement
--b; // pre-decrement
console.log("Decrement: " +b); 
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//2. Assignment Operators:
var c = 10;
// c += 5; // c= c + 5;
// c -= 5; // c= c - 5;
// c *= 5; // c= c * 5;
// c /= 5; // c= c / 5;
// c %= 5; // c= c % 5;
c **= 5; // c= c ** 5;
console.log("Assignment Operators: " +c);
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// If-else Statement:
// var deg = prompt("Enter your degree: "); // prompt() is a function that returns the value of the variable that the user enters
//     if (deg >= 90) {
//         console.log("Excellent");
//     }
//     else if (deg >= 80) {
//         console.log("Very Good");
//     } else if (deg >= 70){
//         console.log("Good");
//     } else if (deg >= 60){
//         console.log("Pass");
//     } else {
//         console.log("Fail");
//     }
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////