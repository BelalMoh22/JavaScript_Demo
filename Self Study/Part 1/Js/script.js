// 1. Comments : it is a line of code that is not executed by the browser
//  Types Of Comments :
// 1. Single Line Comment : //
// 2. Multi Line Comment : /* */
/*
2. Output To Screen : 
    A.window.alert() : it is a function that is used to print the output to the browser as an alert but it is not recommended to use it because it is not a good practice to use it.
    B. document.write() : it is a function that is used to print the output to the browser.
    C. console.log() : it is a function that is used to print the output to the console.
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
3.Console Methods : 
    A. console.log() : it is a function that is used to print the output to the console.
    B. console.error() : it is a function that is used to print the output to the console as an error.
    C. console.warn() : it is a function that is used to print the output to the console as a warning.
    D. console.info() : it is a function that is used to print the output to the console as an information.
    E. console.table() : it is a function that is used to print the output to the console as a table.
    F. console.time() : it is a function that is used to print the output to the console as a time.
    G. console.timeEnd() : it is a function that is used to print the output to the console as a time end.
    H. console.assert() : it is a function that is used to print the output to the console as an assertion.
    I. console.clear() : it is a function that is used to clear the console.
    J. console.count() : it is a function that is used to count the number of times a function is called.
    K. console.countReset() : it is a function that is used to reset the count.
    and  many more...

Styling Console :
    A. Directive %c : it is used to style the console.

Note : Console is not related to Js but it is Web API(Application Programming Interface).
////////////////////////////////////////////////////////////////////////// ////////////////
4. ES6 : it is a new version of Js that is used to write the code in a better way.
-ES is an Acronym for ECMAScript.
-ECMAScript is a scripting language specification standardized by Ecma International in ECMA-262 and ISO/IEC 16262.
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
5.Data Types : it is a type of data that is used to store the data.
    A. Primitive Data Types :
        1. String : it is a sequence of characters.
        2. Number : it is a number.
        3. Boolean : it is a true or false value.
        4. Undefined : it is a value that is not defined.
        5. Null : it is a value that is not defined.
        6. Symbol : it is a value that is not defined.
        7. BigInt : it is a value that is not defined.

    B. Non-Primitive Data Types :
        1. Object : it is a collection of properties consists of key and value pairs.
            syntax : {
            key:value , 
            key:value ,
            .......
            }

        2. Array : it is a collection of values.
        3. Function : it is a collection of statements.
        4. Date : it is a collection of date and time.
        5. RegExp : it is a collection of regular expressions.
        6. Map : it is a collection of key-value pairs.
        7. Set : it is a collection of unique values.
        8. WeakMap : it is a collection of key-value pairs.
        and many more...

-- Method typeof(): it is used to check the data type of a variable.
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////
6. Variables : it is a container that stores data.
    Syntax:(Keyword) (variableName) (Assignment Operator (=) ) (value_;
        variableName = value;

- JavaScript is a loosely typed language where we do not need to specify the data type of a variable.
- JavaScript is a dynamically typed language where we can change the data type of a variable.
- JavaScript is a weakly typed language where we can perform operations on different data types.
///////////////////////////////////////////////////////////////////////////////////////////////////////
7. Identifiers : it is a name that is used to identify a variable, function, object, etc.   
    Rules for Identifiers :
        1. Identifiers can be a combination of letters, digits, underscores, and dollar signs.
        2. Identifiers must begin with a letter or an underscore(_) or a dollar sign($).
        3. Identifiers can be of any length.
        4. Identifiers are case sensitive.
        5. Identifiers cannot be the same as any of the JavaScript keywords(Reserved Words).

-Reserved Words : it is a word that is used to perform a specific task in JavaScript.
///////////////////////////////////////////////////////////////////////////////////////////////////////
8. var vs let vs const :
    A. var : it is a keyword that is used to declare a variable.
        Redeclaration is allowed
        Access before declare => undefined
        Variable Scoped Drama => Global Scope

    B. let : it is a keyword that is used to declare a variable.
        Redeclaration is not allowed
        Access before declare => Error
        Variable Scoped Drama => Block Scoped

    C. const : it is a keyword that is used to declare a variable.
        Redeclaration is not allowed
        Access before declare => Error
        Variable Scoped Drama => Block Scoped
/////////////////////////////////////////////////////////////////////////////////
9. Character Escapes : it is a way to represent special characters in a string.
    A. \n : it is used to represent a new line.
    B. \t : it is used to represent a tab.
    C. \b : it is used to represent a backspace.
    D. \r : it is used to represent a carriage return.
    E. \f : it is used to represent a form feed.
    F. \v : it is used to represent a vertical tab.
    G. \': it is used to represent a single quote.
    H. \": it is used to represent a double quote.
    I. \\ : it is used to represent a one backslash.
    J. \x : it is used to represent a hexadecimal character.
    and many more...
///////////////////////////////////////////////////////////////////////////////////////////////////////
10.Concatenation : it is a process of joining two or more strings.
    A. + : it is used to concatenate two or more strings.
    B. , : it is used to concatenate two or more strings.
///////////////////////////////////////////////////////////////////////////////////////////////////////
11.Template Literals : it is a way to represent a string.
    A. ${ } : it is used to represent a string.
    B. ` ` : it is used to represent a string.
///////////////////////////////////////////////////////////////////////////////////////////////////
12.Arithmetic Operators : it is a mathematical operator. 
    A. + : it is used to add two numbers or to concatenate two strings.
    B. - : it is used to subtract two numbers.
    C. * : it is used to multiply two numbers.
    D. / : it is used to divide two numbers.
    E. % : it is used to find the remainder of two numbers.
    F. ++ : it is used to increment a number by 1. [post | pre]
    G. -- : it is used to decrement a number by 1. [post| pre]
    H. ** : it is used to find the power of a number.
    I. () : it is used to group expressions.
///////////////////////////////////////////////////////////////////////////////////////////////////////
13.Unary plus(+) : it is a unary operator that is used to convert a string to a number.
- Unary Negation(-) : it is a unary operator that is used to convert a string to a number and then negate it.
//////////////////////////////////////////////////////////////////////////////////////////////////////////////
14.Type Coercion : it is a process of converting one data type to another.
    A. Implicit Coercion : it is a process of converting one data type to another without the user's knowledge.

    B. Explicit Coercion : it is a process of converting one data type to another with the user's knowledge.
        syntax :
        Number(value); : it is used to convert a string to a number.
        String(value); : it is used to convert a number to a string.
        Boolean(value); : it is used to convert a value to a boolean.
        Array(value); : it is used to convert a value to an array.
        Object(value); : it is used to convert a value to an object.
        and many more
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
15.Assignment Operators : it is a mathematical operator that is used to assign a value to a variable.
    A. = : it is used to assign a value to a variable.
    B. += : it is used to add a value to a variable.
    C. -= : it is used to subtract a value from a variable.
    D. *= : it is used to multiply a value to a variable.
    E. /= : it is used to divide a value from a variable.
    F. %= : it is used to find the remainder of a value from a variable.
    G. **= : it is used to find the power of a value from a variable.
    H. &= : it is used to find the bitwise AND of a value from a variable.
    I. |= : it is used to find the bitwise OR of a value from a variable.
    J. ^= : it is used to find the bitwise XOR of a value from a variable.
    K. <<= : it is used to find the bitwise left shift of a value from a variable.
    L. >>= : it is used to find the bitwise right shift of a value from a variable.
    M. >>>= : it is used to find the bitwise right shift of a value from a variable.
    N. &&= : it is used to find the logical AND of a value from a variable.
    O. ||= : it is used to find the logical OR of a value from a variable.
    P. ??= : it is used to find the nullish coalescing of a value from a variable.
//////////////////////////////////////////////////////////////////////////////////////////////////////////////
16.Number : it is a data type that is used to represent a number.
    A. Number.MAX_VALUE : it is used to represent the maximum value of a number.
    B. Number.MIN_VALUE : it is used to represent the minimum value of a number.
    C. Number.POSITIVE_INFINITY : it is used to represent the positive infinity of a number.
    D. Number.NEGATIVE_INFINITY : it is used to represent the negative infinity of a number.
    E. Number.ISNaN() : it is used to represent the not a number of a number.
    F. Number.isFinite : it is used to check if a number is finite or not.
    G. Number.isInteger : it is used to check if a number is an integer or not.
    H. Number.isSafeInteger : it is used to check if a number is a safe integer or not.
    I. Number.parseFloat : it is used to convert a string to a number.
    J. Number.parseInt : it is used to convert a string to an integer.
    K. Number.toString : it is used to convert a number to a string.
    L. Number.toExponential : it is used to convert a number to an exponential number.
    M. Number.toFixed : it is used to convert a number to a fixed number.
    and many more
//////////////////////////////////////////////////////////////////////////////////////////////////////////
17. Math Object : it is a built-in object that is used to perform mathematical operations.
    A. Math.abs : it is used to find the absolute value of a number.
    B. Math.ceil : it is used to round a number up to the nearest integer.
    C. Math.floor : it is used to round a number down to the nearest integer.
    D. Math.round : it is used to round a number to the nearest integer.
    E. Math.max : it is used to find the maximum value of a number.
    F. Math.min : it is used to find the minimum value of a number.
    G. Math.pow : it is used to find the power of a number.
    H. Math.sqrt : it is used to find the square root of a number.
    I. Math.random : it is used to generate a random number.
    J. Math.sign : it is used to find the sign of a number.
    K. Math.trunc : it is used to find the integer part of a number.[ES6]
    L. Math.cbrt : it is used to find the cube root of a number.
    M. Math.hypot : it is used to find the hypotenuse of a triangle.
    N. Math.clz32 : it is used to find the number of leading zero bits in a 32-bit binary representation of a number.
    O. Math.imul : it is used to find the result of multiplying two 32-bit integers.
    P. Math.fround : it is used to find the nearest single precision floating point representation of a number.
    and many more
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
18. String : it is a data type that is used to represent a string.
    String Methods :
        -charAt() : returns the character at the specified index
        -charCodeAt() : returns the unicode of the character at the specified index
        -concat() : joins two or more strings and returns a new string
        -indexOf() : returns the index of the first occurrence of a specified value in a string
        -lastIndexOf() : returns the index of the last occurrence of a specified value in a string
        -match() : searches a string for a match against a regular expression, and returns the matches
        -replace() : searches a string for a specified value, or a regular expression, and returns a new string where the specified values are replaced
        -search() : searches a string for a specified value, or regular expression, and returns the position of the match
        -slice() : extracts a part of a string and returns a new string
        -substr() : extracts a number of characters from a string, starting at a specified index, and returns the extracted parts in a new string 
        -substring() : extracts a number of characters from a string, between two specified indices, and returns the extracted parts in a new string
        -split() : splits a string into an array of substrings form the specified separator that i choose it and returns the new array
        -toLowerCase() : converts a string to lowercase letters
        -toUpperCase() : converts a string to uppercase letters
        -trim() : removes whitespace from both ends of a string
        -valueOf() : returns the primitive value of a string object
        -toString() : returns a string representing the specified object

- difference between slice and substring and substr :
    - slice : extracts a part of a string and returns a new string
    - substring : extracts a number of characters from a string, between two specified indices, and returns the extracted parts in a new string
    - substr : extracts a number of characters from a string, starting at a specified index, and returns the extracted parts in a new string
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
19.Comparison Operators : it is used to compare two values.
    - == : it is used to compare two values.
    - === : it is used to compare two values and their types.
    - != : it is used to compare two values.
    - !== : it is used to compare two values and their types.
    - > : it is used to compare two values.
    - < : it is used to compare two values.
    - >= : it is used to compare two values.
    - <= : it is used to compare two values.
    - ? : it is used to compare two values and return a value based on the condition.
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
20.Logical Operators : it is used to combine conditional statements.
    - && : it is used to combine conditional statements and must the two conditions is true to return true.
    - || : it is used to combine conditional statements and must one condition only is true to return true.
    - ! : it is used to reverse the result, returns false if the result is true.
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

*/
//=========================================================================================================================

//2. Output to Screen
//A.alert :
// window.alert("Hello World");

// B.document.write :   
document.write("Hello World");
document.write("<h1>Hello <span>World</span></h1>");

// C.console.log :
console.log("Hello World");
///===================================================================================================================
// 3. Console Methods
console.log("%cConsole Methods", "font-size: 30px;");
console.log("Log");
console.error("Error");
console.table(["a", "b", "c"]);
// Styling Console :    
console.log("%cStyling Console","font-size: 30px;");
console.log("%cStyling %cConsole", "color: red; font-size: 20px;","color: blue; font-size: 15px;");
console.log("Hello From %cJS File", "color: red; font-size: 20px;");
//====================================================================================================
// 5. Data Types
console.log("%cData Types", "font-size: 35px;");
// 1. String :
console.log(typeof "Belal Mohamed");

// 2. Number :  
console.log(typeof 5000);
console.log(typeof 5000.99);

// 3. Boolean :
console.log(typeof true);

// 4. Undefined :
console.log(typeof undefined);

// Object :
console.log(typeof [12,15,17]); // Here it is Array but it's Type is Object
console.log(typeof null); // Here it is Null but it's Type is Object

var x ={
            name:"Belal", 
            age:25 , 
            country : "Egypt"
        }

console.log(typeof x); // Here it is Object        
//===============================================================================================
// 6. Variables
console.log("%cVariables", "font-size: 35px;");
var user ="Belal"
console.log(user);

// here hello is id in HTML and Variable in js and they are connected by id="hello"
console.log(hello);
hello.innerHTML = "Hello World";
//===============================================================================================
// var vs let vs const
console.log("%cvar vs let vs const", "font-size: 35px;");
// Redeclaration
// var a = 1 
// var a = 2
// console.log(a);

// let b =1;
// // let b =2;
// console.log(b);

// const c =1 
// // const c =2
// console.log(c);

// Access before declare
// console.log(d);
// var d =1

// console.log(e);
// let e =1

// console.log(f);
// const f =1
//===============================================================================================
// 9. Character Escapes
console.log("%cCharacter Escapes", "font-size: 35px;");
console.log('Hello "World"');
console.log("Hello 'World'");
console.log("Hello \"World\"");
console.log("Hello \'World\'"); 
console.log("Hello \\World\\");
console.log("Hello \n World");
console.log("Hello \t World");
console.log("Hello \b World");
//===============================================================================================
// 10. Concatenation
console.log("%cConcatenation", "font-size: 35px;");
let a = "We Love"
let b = "JS"
console.log(a + " " + b)
console.log(a,b);
//===============================================================================================
// 11. Template Literals
console.log("%cTemplate Literals", "font-size: 35px;");
let c = "We Love"
let d = "JS"
let e= "and"
let f = "Python"
console.log(c + " " + d + "\n"
+ e + " " + f);
console.log(`${c} ${d} 
${e} ${f}`);

let title = "Belal Mohamed";
let description = "This is a description";
let markup = `
    <hr>
    <div class="card">
        <div class="child">
            <h1>${title}</h1>
            <p>${description}</p>
        </div>
    </div>
    <hr>
`;
document.write(markup);
//===============================================================================================
// Challenge 1
var titleHtml  = "ELZero"
var descriptionHtml = "ELZero Web School";
var dateHtml = "25/10"

var divHtml = `
    <div class="card">
        <div class="child">
            <h3>${titleHtml}</h3>
            <p>${descriptionHtml}</p>
            <span> ${dateHtml}</span>
        </div>
    </div>
    <hr>
`
document.write(divHtml);
//===============================================================================================
// 12.Arithmetic Operators
console.log("%cArithmetic Operators", "font-size: 30px;");
console.log('Addition:' ,10 + 5);
console.log("Concatintion : ", "Osama" + 10);
console.log('Subtraction:' ,10 - 5);
console.log('Subtraction:' ,10 - 'Osama');  // NaN : Not a Number
console.log(typeof NaN) // Number
console.log('Multiplication:' ,10 * 5);
console.log('Division:' ,10 / 3);
console.log('Modulus:' ,11 % 5);
//ES6 -> Exponential Operator
console.log('Exponential:' ,2 ** 4);

// post increment
console.log("%cPost increment", "font-size: 25px;");
let s = 10;
console.log(s++);
console.log(s);

// pre increment
console.log("%cPre increment", "font-size: 25px;");
let ss = 10;
console.log(++ss);

// post decrement
console.log("%cPost Decrement", "font-size: 25px;");
let ss1 = 10;
console.log(ss1--);
console.log(ss1);

// pre decrement
let ss2 = 10;
console.log("%cPre Decrement", "font-size: 25px;");
console.log(--ss2);
//==========================================================================
// 13.Unary Operators
console.log("%cUnary Operators", "font-size: 30px;");

// Unary Plus
console.log("%cUnary Plus", "font-size: 20px;");
// String number
var sss=+("1000")
console.log(typeof sss)

// String negative number
var ssss=+("-1000")
console.log(ssss)
console.log(typeof ssss)

// String
var m = +("Osama") 
console.log(m)

// Float
var n = +("100.5")
console.log( typeof n)

// Hexadecimal
var o = +("0xff")
console.log(o)
console.log(typeof o)

// Boolean
var p = +(true)
var t =+(false)
console.log(t)
console.log(p)

// Null
var u = +null
console.log(u)

                    // Unary Negation
console.log("%cUnary Negation", "font-size: 20px;");
// String number
var sss=-("1000")
console.log(sss)
console.log(typeof sss)

// String negative number
var ssss=-("-1000")
console.log(ssss)
console.log(typeof ssss)

// String
var m = -("Osama") 
console.log(m)

// Float
var n = -("100.5")
console.log(n)
console.log( typeof n)

// Hexadecimal
var o = -("0xff")
console.log(o)
console.log(typeof o)

// Boolean
var p = -(true)
var t =-(false)
console.log(t)
console.log(p)

// Null
var u = -null
console.log(u)

//Number(): Convert to Number -> it is a constructor
console.log("%cNumber(): Convert to Number", "font-size: 20px;");
console.log(Number("1000"))
//==========================================================================
// 14. Type Coercion    
console.log("%cType Coercion", "font-size: 30px;");
let aa=10
let bb = "20"
console.log( aa + +(bb)) // here you must convert the string to number explicitly
console.log( aa - bb) // here it will convert the string to number implicitly
console.log(+"")
console.log("" -2)
console.log(false - true)
console.log(true + "10" + 20 ) // here output will be true1020
console.log(true + +"10" + 20 ) // here output will be 31
//==========================================================================
// 15.Assignment Operators
console.log("%cAssignment Operators", "font-size: 30px;");
// =
let c1 = 10;
// += , -= , *= , /= , %= , **=
let c2 = 10;
// c2 += 10;
// c2 -= 10;
// c2 *= 10;
// c2 /= 10;
// c2 %= 10;
c2 **= 2;
console.log(c2);
//============================================================================
// Operator Challenge
console.log("%cOperator Challenge", "font-size: 30px;");
let a1 = 10;
let b1 = "20";
let d1=80;

console.log(++a1 + +b1++ + +d1++ - +a1++);
console.log(++a1 + -b1 + +d1++ - -a1++ + +a1)
console.log(--d1 + +b1 + --a1 * +b1++ - +b1 * a1 + --a1 - +true)
//============================================================================
// Number
console.log("%cNumber", "font-size: 30px;");
// -Double Precision : 
console.log(1000000)
// -Synatactic Sugar : '_'
console.log(1_000_000)
// e
console.log(1e6)
// **
console.log(10 ** 6)
// Decimal
console.log(1000000.000)

// BigInt : it is used to store large numbers
console.log(Number.MAX_SAFE_INTEGER);// the maximum safe integer in JavaScript is 9007199254740991
console.log(Number.MAX_VALUE);// the maximum value a number in JavaScript can have is approximately 1.79E+308
console.log(Number.MIN_SAFE_INTEGER);// the minimum safe integer in JavaScript is -9007199254740991
console.log(Number.MIN_VALUE);// the minimum value a number in JavaScript can have is 5e-324
// Number Methods
console.log("%cNumber Methods", "font-size: 30px;");
// tostring() : it is used to convert a number to a string
console.log("%c isString() Method:", "font-size: 15px;");
console.log(10.5.toString())
console.log((100).toString())
console.log(100..toString())
// toFixed(n) : it is used to convert a number to a string with a specified number of decimal places(n)
console.log("%c toFixed() Method:", "font-size: 15px;");
console.log(100.555555555555555555555555555555555555.toFixed(1))
console.log(100.555555555555555555555555555555555555.toFixed(2))

// parseInt() : it is used to convert a string to an integer
console.log("%c parseInt() Method:", "font-size: 15px;");
console.log(parseInt("100"))
console.log(parseInt("100 osama"))
console.log(parseInt("osama 100 osama"))
console.log(parseInt("100.5"))

// parseFloat() : it is used to convert a string to a floating-point number
console.log("%c parseFloat() Method:", "font-size: 15px;");
console.log(parseFloat("100.5"))

// isInteger() : it is used to check if a value is an integer
console.log("%c isInteger() Method:", "font-size: 15px;");
console.log(Number.isInteger(100))
console.log(Number.isInteger(100.5))
console.log(Number.isInteger("100"))

// isNan() : it is used to check if a value is NaN
console.log("%c isNaN() Method:", "font-size: 15px;");
console.log(Number.isNaN(NaN))
console.log(Number.isNaN("Osama"/20))
console.log(Number.isNaN("100"))
console.log(Number.isNaN(100))
console.log(Number.isInteger(100.5))
//==================================================================================
// Math Object
console.log("%cMath Object", "font-size: 30px;");
// Math.PI : it is used to get the value of pi
console.log("%cMath.PI:", "font-size: 15px;");
console.log(Math.PI)
// Math.round() :
console.log("%cMath.round():", "font-size: 15px;");
console.log(Math.round(10.4))
console.log(Math.round(10.5))
// Math.ceil() : it is used to round a number up to the nearest integer
console.log("%cMath.ceil():", "font-size: 15px;");
console.log(Math.ceil(10.1))
// Math.floor() : it is used to round a number down to the nearest integer
console.log("%cMath.floor():", "font-size: 15px;");
console.log(Math.floor(10.9))
//Math.min(): it is used to get the minimum value of a list of numbers
console.log("%cMath.min():", "font-size: 15px;");
console.log(Math.min(10, 20, 30, 40, 50))
// Math.max(): it is used to get the maximum value of a list of numbers
console.log("%cMath.max():", "font-size: 15px;");
console.log(Math.max(10, 20, 30, 40 , 60))
// Math.pow(): it is used to get the power of a number
console.log("%cMath.pow():", "font-size: 15px;");
console.log(Math.pow(2, 3))
// Math.sqrt(): it is used to get the square root of a number
console.log("%cMath.sqrt():", "font-size: 15px;");
console.log(Math.sqrt(16))
// Math.abs : it is used to get the absolute value of a number
console.log("%cMath.abs():", "font-size: 15px;");
console.log(Math.abs(-10))
// Math.random() : it is used to get a random number between 0 and 1
console.log("%cMath.random():", "font-size: 15px;");
console.log( Math.random())
console.log( Math.random()*50) // 0 to 50
// Math.trunc() : it is used to get the integer part of a number
console.log("%cMath.trunc():", "font-size: 15px;");
console.log(Math.trunc(99.999999))
//==================================================================================
// String Methods
console.log("%cString Methods", "font-size: 30px;");
// length : it is used to get the length of a string
let TheName= "Belal Mohamed ElSayed";
console.log("%c length:", "font-size: 15px;");
console.log(TheName.length)
// charAt() : it is used to get the character at a specified index
console.log("%c charAt() Method:", "font-size: 15px;");
console.log(TheName[1])
console.log(TheName[5])
console.log(TheName.charAt(0))
console.log(TheName.charAt(5))
let TheName2= "                         Belal                                        ";
// trim() : it is used to remove whitespace from both ends of a string
console.log("%c trim() Method:", "font-size : 15px;");
console.log(TheName2)
console.log(TheName2.trim())
// trimStart() : it is used to remove whitespace from the beginning of a string
console.log("%c trimStart() Method:", "font-size : 15px;");
console.log(TheName2)
console.log(TheName2.trimStart())
// trimEnd() : it is used to remove whitespace from the end of a string
console.log("%c trimEnd() Method:", "font-size : 15px;");
console.log(TheName2)
console.log("length:" ,TheName2.length)
console.log(TheName2.trimEnd())
// toUpperCase() : it is used to convert a string to uppercase
console.log("%c toUpperCase() Method:", "font-size : 15px;");
console.log(TheName.toUpperCase())
// toLowerCase() : it is used to convert a string to lowercase
console.log("%c toLowerCase() Method:", "font-size : 15px;");
console.log(TheName.toLowerCase())
//Chain Methods
console.log("%cChain Methods:", "font-size : 15px;");
console.log(TheName2.trim().charAt(0).toUpperCase())
// indexOf(value , start from 0) : it is used to get the index of a specified character
console.log("%c indexOf() Method:", "font-size : 15px;");
console.log(TheName.indexOf("l"));
// lastIndexOf(value , start from length) : it is used to get the index of the last occurrence of a specified character
console.log("%c lastIndexOf() Method:", "font-size : 15px;");
console.log(TheName.lastIndexOf("l"));
// slice(start(inclusive) , end(execlusive)) : it is used to get a part of a string
console.log("%c slice() Method:", "font-size : 15px;");
console.log(TheName.slice(2))
console.log(TheName.slice(0, 2))
console.log(TheName.slice(2, 0)) // here the start is greater than the end so it will return an empty string
// By Negative Index : it is used to get a part of a string from the end of the string
console.log(TheName.slice(-10 , -5))
console.log(TheName.slice(-5 , -2))
// repeat(number of times) : it is used to repeat a string a specified number of times
console.log("%c repeat() Method:", "font-size : 15px;");
console.log(TheName.repeat(3))
// split(separator) : it is used to split a string into an array of substrings
console.log("%c split() Method:", "font-size : 15px;");
console.log(TheName.split(" "))
// substring(start , end) : it is used to get a part of a string
console.log("%c substring() Method:", "font-size : 15px;");
console.log(TheName.substring(0));
console.log(TheName.substring(0, 2));
console.log(TheName.substring(2, 0)); // here it will swap the start and end index because the start index is greater than the end index
console.log(TheName.substring(-10)); // here it will return the whole string because the start index is negative so it will start from 0
console.log(TheName.substring(-10, -5)); // here it will return the whole string because the start index is negative so it will start from 0
console.log(TheName.substring(TheName.length - 5 , TheName.length-3));
//substr(start , length) : it is used to get a part of a string
console.log("%c substr() Method:", "font-size : 15px;");
console.log(TheName.substr(0, 2));
console.log(TheName.substr(17));
console.log(TheName.substr(0));
console.log(TheName.substr(2, 0)); // here it will return an empty string because the length is 0
console.log(TheName.substr(21));
console.log(TheName.substr(-5 , 2)) // here it will return from -5 -> two characters
                                            //ES6
// includes(value) : it is used to check if a string contains a specified character
console.log("%c includes() Method:", "font-size : 15px;");
console.log(TheName.includes("l"));
console.log(TheName.includes("L"));
// startsWith(value) : it is used to check if a string starts with a specified character
console.log("%c startsWith() Method:", "font-size : 15px;");
console.log(TheName.startsWith("B"));
console.log(TheName.startsWith("b"));
// endsWith(value) : it is used to check if a string ends with a specified character
console.log("%c endsWith() Method:", "font-size : 15px;");
console.log(TheName.endsWith("d"));
console.log(TheName.endsWith("D"));
//====================================================================================================
// Comparison Operators
console.log("%cComparison Operators", "font-size: 30px;");
console.log(10 == 10);
console.log(10 == "10");
console.log(10 === "10");
console.log(10 != 10);
console.log(10 != "10");
console.log(10 !== "10");
console.log(15 > 10);
console.log(10 >= 10);
console.log(15 < 10);
console.log(10 <= 10);
console.log("%cInterview Questions", "font-size: 15px;");
console.log("Ahmed"==="Osama");
console.log("Ahmed"==="Ahmed");
console.log(typeof "Ahmed"===typeof "Osama");
//=========================================================
// Logical Operators
console.log("%cLogical Operators", "font-size: 30px;");
console.log("%cLogical And", "font-size: 15px;");
console.log(10 == 10 && 10 > 5);
console.log(10 == 10 && 10 > 5 && 10 > 15);
console.log("%cLogical Or", "font-size: 15px;");
console.log(10 == 10 || 10 > 5);
console.log(10 == 10 || 10 < 5 || 10 > 15);
console.log(10 != 10 || 10 < 5 || 10 > 15);
console.log("%cLogical Not", "font-size: 15px;");
console.log(!(10 == 10));
console.log(!(10 > 10));
//======================================================END OF PART 1=======================================================