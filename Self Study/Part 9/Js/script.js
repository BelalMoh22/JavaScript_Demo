/*
1.Date and Time
    - The Date object is used to represent a date and time in JavaScript.
    - The Date object can be used to get the current date and time, or to create a new date object with a specific date and time.
    - The Date object is a built-in object in JavaScript.
    - The Date object is immutable, which means that once a date object is created, it cannot be changed.
        syntax : new Date(year, month, day, hours, minutes, seconds, milliseconds);

A. Functions of Date and Time :
    - new Date() : creates a new date object with the current date and time.
    - Date.now() : returns the number of milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC).
    - Date.parse() : returns the number of milliseconds since the Unix epoch.
    - Date.UTC(year, month, day, hours, minutes, seconds, milliseconds) : returns the number of milliseconds since the Unix epoch.
    -toUTCString() : returns the date and time in UTC format.
    -toLocaleString() : returns the date and time in the local format.
    -toLocaleDateString() : returns the date in the local format.
    -toLocaleTimeString() : returns the time in the local format.
    -toJSON() : returns the date and time in JSON format.
    -getTime() : returns the number of milliseconds since the Unix epoch.
    -getDate() : returns the day of the month.
    -getDay() : returns the day of the week.
    -getMonth() : returns the month.
    -getFullYear() : returns the year.
    -getHours() : returns the hours.
    -getMinutes() : returns the minutes.
    -getSeconds() : returns the seconds.

B.Set Date and Time :
    -setTime(Milliseconds) : sets the date and time.
    -setDate() : sets the day of the month. [ Negative values are allowed ]
    -setMonth(Month[0-11] , Day optional[1-31]) : sets the month. [ Negative values are allowed ]
    -setFullYear( Year , Month optional[0-11] , Day optional[1-31]) : sets the year.
    -setHours( Hour[0-23] , Minutes optional[0-59] , Seconds optional[0-59] , Milliseconds optional[0-999]) : sets the hours.
    -setMinutes( Minutes[0-59] , Seconds optional[0-59] , Milliseconds optional[0-999]) : sets the minutes.
    -setSeconds( Seconds[0-59] , Milliseconds optional[0-999]) : sets the seconds.


C.Tracking Date and Time :
    - performance.now() : returns the number of milliseconds since the start of the page load.
    -performance.mark() : marks a point in the page load.
    -performance.measure() : measures the time between two marks.
//======================================================================================================
2.Generators : it is a function that can be paused and resumed.
            -Returns an iterator object.
            -Can be used to generate a sequence of values.
            -Are Iterable.
    syntax :
        function* generator() {
            yield 1;
            yield 2;
            yield 3;
        }
    
    B.Delegate Generator : it is a generator that can be used to make the execution of a generator function.
        function* delegate() {
            yield* generator();
        }
//==============================================================================================================
3.Modules : it is a way to import and export code from one file to another.
    syntax :
        import {name} from "./file.js";
        export {name} from "./file.js";
//=================================================================================================================
4.JSON : JavaScript Object Notation -> JSON is a format for storing and transporting data between the client (front-end) and the server (back-end).
- JSON is text, written with JavaScript object notation, JSON is a lightweight data-interchange format
- comments in JSON are not allowed
-file extension : .json
- JSON AS API(Application Programming Interface)
    - JSON.stringify(obj) : converts a JavaScript object into a string.
    - JSON.parse(str) : converts a string or JSON object  into a JavaScript object.

-JSON Syntax:
    {
    "key": "value",
    "key": "value",
    "key": "value",
    ...............
    }
-data type can be stored in a JSON object:
-JSON accept the following data types:
    -string
    -number
    -Array
    -object
    -boolean
    -null
and refuse the following data types:
    -function
    -date
    -undefined
=========================================================================================================
5. API : Application Programming Interface
    - A set of methods and properties that allows JavaScript to interact with the outside world.
    - APIs are used to access and manipulate data from other sources, such as databases, web services, and files.
    - APIs are used to create and manage user interfaces, such as forms and buttons.
====================================================================================================================
6.Synchronous and Asynchronous : 
    - Synchronous : A synchronous function is a function that executes in the same order as the code where each line of code is executed one after another.
    - Asynchronous : A asynchronous function is a function that executes in a different order than the code where the code executes in parallel. 
=================================================================================================================================================================
7. Core Stack and Web API : 
    - Core Stack : The core stack is the part of the JavaScript engine that handles the execution of JavaScript code.
    - Web API : The web API is a set of functions and objects that are used to interact with the outside world, such as the browser, the DOM, and the server.
==================================================================================================================================================================
8 . Event Loop and Callback Queue : 
    - The event loop is a part of the JavaScript engine that handles the execution of JavaScript code and check on Core Stack.
    - The callback queue is a queue of functions that are executed when a task is completed.
==========================================================================================================
- Note : JavaScript is a single-threaded language, which means that it can only execute one task at a time.
 */
//==================================================================================================
console.log("%c Date and Time \n ----------------------"," font-size:20px;");
let dateNow = new Date();
console.log(dateNow);

console.log(Date.now()); // Returns the number of milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC)
// 1000 millisecond = 1 second
let seconds = Date.now() / 1000; // Number of seconds since the Unix epoch
console.log(`${seconds} seconds since the Unix epoch`);

let minutes = seconds / 60;
console.log(`${minutes} minutes since the Unix epoch`);

let hours = minutes / 60;
console.log(`${hours} hours since the Unix epoch`);

let days = hours / 24;
console.log(`${days} days since the Unix epoch`);

let years = days / 365;
console.log(`${years} years since the Unix epoch`);
///===========================================================================
//Date and Time Methods :
console.log("%c Date and Time Methods \n ----------------------"," font-size:20px;");

let datenow = new Date();

let birthDate = new Date("Feb 5 , 2004");
let dateDiff = datenow - birthDate;
console.log(dateDiff);
console.log( dateDiff / (1000 * 60 * 60 * 24 * 365));

console.log(datenow)
// getTime() : returns the number of milliseconds since the Unix epoch.
console.log("%c getTime() \n ----------------------"," font-size:16px;");
console.log(datenow.getTime());
// getDate() : returns the day of the month.
console.log("%c getDate() \n ----------------------"," font-size:16px;");
console.log(datenow.getDate());
// getDay() : returns the day of the week.
console.log("%c getDay() \n ----------------------"," font-size:16px;");
console.log(datenow.getDay()); // here 0 = sunday
// getMonth() : returns the month.
console.log("%c getMonth() \n ----------------------"," font-size:16px;");
console.log(datenow.getMonth()); // here 0 = january because the month starts from 0
// getFullYear() : returns the year.
console.log("%c getFullYear() \n ----------------------"," font-size:16px;");
console.log(datenow.getFullYear());
// getHours() : returns the hours.
console.log("%c getHours() \n ----------------------"," font-size:16px;");
console.log(datenow.getHours()); 
// getMinutes() : returns the minutes.
console.log("%c getMinutes() \n ----------------------"," font-size:16px;");
console.log(datenow.getMinutes());
// getSeconds() : returns the seconds.
console.log("%c getSeconds() \n ----------------------"," font-size:16px;");
console.log(datenow.getSeconds());
//=======================================================================================
// Set Date and Time :
console.log("%c Set Date and Time \n ----------------------"," font-size:20px;");

let datenow2 = new Date();
console.log(datenow2);
console.log("--------------------------------------------");

// setTime(Milliseconds) : sets the date and time.
// console.log("%c setTime(Milliseconds) \n ----------------------"," font-size:16px;");
// datenow2.setTime(10000); // here means that 10 seconds will be added to the unix epoch
// console.log(datenow2);

// setDate() : sets the day of the month. [ Negative values are allowed ]
// console.log("%c setDate() \n ----------------------"," font-size:16px;");
// datenow2.setDate(0) ; // here 0 and negative values are allowed means that will return the previous day
// console.log(datenow2); // here means that 10 days will be added to the current date

// setFullYear( Year , Month optional[0-11] , Day optional[1-31]) : sets the year.
// console.log("%c setFullYear( Year , Month optional[0-11] , Day optional[1-31]) \n ----------------------"," font-size:16px;");
// datenow2.setFullYear(2000 ,13 , 27) ;
// console.log(datenow2);

// setMonth(Month[0-11] , Day optional[1-31]) : sets the month. [ Negative values are allowed ]
// console.log("%c setMonth(Month[0-11] , Day optional[1-31]) \n ----------------------"," font-size:16px;");
// datenow2.setMonth(0 , 0) ;
// console.log(datenow2);

// setHours( Hour[0-23] , Minutes optional[0-59] , Seconds optional[0-59] , Milliseconds optional[0-999]) : sets the hours.
// console.log("%c setHours( Hour[0-23] , Minutes optional[0-59] , Seconds optional[0-59] , Milliseconds optional[0-999]) \n ----------------------"," font-size:16px;");
// datenow2.setHours(0 , 0 , 0 , 0) ;
// console.log(datenow2);

// setMinutes( Minutes[0-59] , Seconds optional[0-59] , Milliseconds optional[0-999]) : sets the minutes.
// console.log("%c setMinutes( Minutes[0-59] , Seconds optional[0-59] , Milliseconds optional[0-999]) \n ----------------------"," font-size:16px;");
// datenow2.setMinutes(0 , 0 , 0) ;
// console.log(datenow2);

// setSeconds( Seconds[0-59] , Milliseconds optional[0-999]) : sets the seconds.
// console.log("%c setSeconds( Seconds[0-59] , Milliseconds optional[0-999]) \n ----------------------"," font-size:16px;");
// datenow2.setSeconds(0 , 0) ;
// console.log(datenow2);
//=====================================================================================================================
// Formatting Date and Time :
console.log("%c Formatting Date and Time \n ----------------------"," font-size:20px;");
console.log(Date.parse("Feb 05 2004")); // here return the number of milliseconds since the Unix epoch from the given date string.
let date1 = new Date(0);
console.log(date1);
let date2 = new Date(1075932000000); // here 1075932000000 means 5/2/2004
console.log(date2);
let date3 = new Date("2004-02-10");
console.log(date3);
let date4 = new Date("10/05/2000"); // MM/DD/YYYY
console.log(date4);
let date5 = new Date("10 May 2000"); // DD Month YYYY
console.log(date5);
let date6 = new Date("2021-10-05");// ISO 
console.log(date6);
let date7 = new Date("1982");
console.log(date7);
let date8 = new Date("78");
console.log(date8);
let date9 = new Date(1982 , 9 , 25 , 2 , 10 , 0); // year , month , day , hours , minutes , seconds
console.log(date9);
let date10 = new Date("1982-09-25T02:10:00Z"); // Where Z means UTC and T means time
console.log(date10);
//===================================================================================================
// Tracking Date and Time :
console.log("%c Tracking Date and Time \n ----------------------"," font-size:20px;");
// Start
let start = new Date();

// Operation 
// for(let i = 0 ; i < 100000 ; i++){
//     document.writeln(`<div> ${i} </div>`);
// }

// End
// let end = new Date();

// // Operation Duration
// let duration = end - start;
// console.log(duration);
//==============================================================================================================
// Generators :
console.log("%c Generators \n ----------------------"," font-size:20px;");

function* generateNumbers(){
    yield 1;
    console.log("Hello After Yield 1");
    yield 2;
    yield 3;
    yield 4;
}

let generator =  generateNumbers();
console.log(typeof generator);
console.log(generator);

console.log(generator.next()); // here this function will return an object that is called iterator
console.log(generator.next().value); // where value is the key of the object
// here done is false because we have not reached the end of the generator
console.log(generator.next());
console.log(generator.next());
console.log(generator.next()); // here done is true because we have reached the end of the generator
console.log("---------------------------------------")
for(let i of generateNumbers()){
    console.log(i);
} 
// for of loop : it is a loop that loops through an iterable object
//===================================================================================
// Delegate Generator :
console.log("%c Delegate Generator \n ----------------------"," font-size:20px;");

function* generateNumbers2(){
    yield 1;
    yield 2;
    yield 3;
}

function* generateLetters(){
    yield "A";
    yield "B";
    yield "C";
}

function* delegateGenerator(){
    yield* generateNumbers2();
    yield* generateLetters();
    yield [4,5,6]; // here it will return all the array not just one element
    yield* [7,8,9]; // but here it will return just one element 
}

let generator2 = delegateGenerator();

console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.return()); // here it wll break from the generator and done will be true
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
console.log(generator2.next());
//================================================================
// Return Generator :
console.log("%c Return Generator \n ----------------------"," font-size:20px;");

function* generateNumbers3(){
    yield 1;
    yield 2;
    return "A"; // here it will break from the generator and done will be true
    return 3;
}

let generator3 = generateNumbers3();
console.log(generator3.next());
console.log(generator3.next());
console.log(generator3.next());
console.log(generator3.next());
// Generate Infinite Sequence :
console.log("%c Generate Infinite Sequence \n ----------------------"," font-size:20px;");

function* infiniteSequence(){
    let i = 0;
    while(true){
        yield i++;
    }
}

let generator4 = infiniteSequence();
console.log(generator4.next());
console.log(generator4.next());
console.log(generator4.next());
console.log(generator4.next());
console.log(generator4.next());
// and so on
//========================================================================================================
//Modules :
console.log("%c Modules \n ----------------------"," font-size:20px;");
import SayHello, * as module from "./module.js"; // here default export must be imported alone and named export must be imported with * or { names }

console.log(module.a);
console.log(module.arr);
module.SayMessage();
SayHello(); 
//================================================================================================================
//JSON
console.log("%c JSON \n ----------------------"," font-size:20px;");
const myJSONObject= '{"name": "Osama", "age": 38, "country": "Egypt"}';
console.log("JSON Object : "+myJSONObject);
// JSON.parse() : parse JSON string and convert it to javascript object
const myObject = JSON.parse(myJSONObject);
console.log("JavaScript Object : "+myObject);
console.log(myObject.name);
console.log(myObject.age);
console.log(myObject.country);

myObject.name = "ELzero";
myObject.age = 40;
myObject.country = "Egypt";
// JSON.stringify() : convert javascript object to JSON string
const myJSONObjectTOServer = JSON.stringify(myObject);
console.log("JSON Object : "+myJSONObjectTOServer);
//===============================================================================================================
// // Core Stack and Web API 
// console.log("%c Core Stack and Web API \n ----------------------"," font-size:20px;");

// setTimeout(() => {
//     console.log("Hello After 0 Second");
// }, 0);
// function one(){
//     console.log("One");
// }

// function two(){
//     one();
//     console.log("Two");
// }

// function three(){
//     two();
//     console.log("Three");
// }

three(); // here we are calling the function three which will call the function two which will call the function one so the output will be One Two Three because the stack is LIFO( Last In First Out)
//============================================================================================================================================================================
// Event Loop and Callback Queue
console.log("%c Event Loop and Callback Queue \n ----------------------"," font-size:20px;");
console.log("One");
setTimeout(() => {
    console.log("Three")
}, 0)
setTimeout(() => {
    console.log("Four")
}, 0)
console.log("Two");
//===================================================================End of Part 9===================================================================