/*
1.Types of Errors in JavaScript:   
    -A. Logical Error: This error occurs when the code is not working as expected. It is usually caused by a logical error in the code.
    -B. Syntax Error / parsing error : This error occurs when the code is not written in a correct syntax. It is usually caused by a missing or incorrect character or sequence of characters.
    -C. Runtime Error: This error occurs when the code is running and an unexpected error occurs. It is usually caused by a runtime error in the code.
    -D. Reference Error: This error occurs when a variable or function is used before it is defined. It is usually caused by a typo in the variable or function name.

    -E. Type Error: This error occurs when a value is used in an operation or function that expects a different type of value. It is usually caused by a type mismatch.
    -F. Range Error: This error occurs when a number is too large or too small to be represented in a certain data type. It is usually caused by an attempt to perform an arithmetic operation on a number that is outside the range of valid values.
    -G. URI Error: This error occurs when a URI (Uniform Resource Identifier) is not valid. It is usually caused by an invalid character or sequence of characters in the URI.
    -H. DOM Error: This error occurs when a DOM (Document Object Model) operation fails. It is usually caused by an invalid or missing element or attribute.
    and Many more...
//======================================================================================================================================================================
2. Try-Catch-Finally:
    -The try block contains the code that might throw an exception.
    -The catch block contains the code that handles the exception.
    -The finally block contains the code that will be executed regardless of whether an exception is thrown or not.
    -The try-catch block is used to catch and handle exceptions that might occur in the try block.
        Syntax:
            try {
                // code that might throw an exception
                } catch (exception) {
                 // code that handles the exception
                } finally {
                // code that will be executed regardless of whether an exception is thrown or not
                }
//=============================================================================================================
3. Strict Mode: it is a new feature in ECMAScript 5 that enables strict mode for a particular script or function. 
-It is a way to opt in to a restricted variant of JavaScript that eliminates some silent errors and makes it easier to write "secure" code.
-Strict mode changes the behavior of certain JavaScript elements. For example, strict mode prohibits the use of global variables without declaring them.
-Strict mode is not compatible with older browsers, so it should be used with caution.
    Syntax:
        "use strict";
        // code that will be executed in strict mode
        //...

    When the Strict Mode is enabled, the following rules apply:
    -Variables must be declared with either "var", "let", or "const".
    -Functions must be declared with "function" keyword.
    -The "this" keyword is not allowed in strict mode.
    -The Duplicate parameter names in function definitions are not allowed.
    -The "eval" and "arguments" keywords are not allowed.
    -The "with" keyword is not allowed.
*/
//================================================================================================================
// Strict Mode 
console.log("%c Strict Mode " ,"font-size:20px;");

// "use strict";
var x= 400 // here we must declare the variable x before using it using "var" or "let" or "const" keyword
console.log(x); // ReferenceError: x is not defined
//=============================================================================================================
// delete keyword : it is used to delete a property from an object or a variable from the global scope.
// It cannot be used to delete a variable from a function scope.
// It can be used to delete a property from an object or a variable from the global scope.
console.log("%c Delete Keyword " ,"font-size:20px;");
y =800 
console.log(y);
delete y;
// console.log(y); // ReferenceError: y is not defined
//=================================================================================================================
// Duplicated Parameters:
// It is a common mistake to use the same parameter name in a function definition multiple times.
// This can lead to unexpected behavior and errors.
// To avoid this, it is recommended to use unique parameter names in function definitions.
console.log("%c Duplicated Parameters " ,"font-size:20px;");
function add(x, y, x) {
    return x + y;
}
console.log(add(2, 3, 4)); // 7  The above function definition has a duplicated parameter name "x". This can lead to unexpected behavior and errors.
//==============================================================================================================================================================
// this inside a function related to the window object
// this inside a method of an object refers to the object itself.
console.log("------------------------------")
const car1 = {
    name :"BMW",
    models : [2021, 2022, 2023],

    code1(){
        console.log(this.name)
    },

    code2(){
        this.models.forEach(function(models){
            console.log(this)
        })
    }
}

car1.code2(); // here "this" inside the forEach function refers to the window object.
console.log("--------------------------")
const car2 = {
    name :"BMW",
    models : [2021, 2022, 2023],

    code1(){
        console.log(this.models)
    },     

    code2(){
        this.models.forEach(function(models){
            console.log(this)
        } , this)
    }
}

car2.code2(); // here "this" inside the forEach function refers to the car2 object.3 due to the second parameter of the forEach function.
console.log("-------------------------------------")
const car3 = {
    name :"BMW",
    models : [2021, 2022, 2023],

    code1(){
        console.log(this.models)
    },

    code2(){
        var x = this;
        x.models.forEach(function(models){
            console.log(x)
        })
    }
}

car3.code2(); // here "this" inside the forEach function refers to the window object due to the use of "var x = this" inside the function.
