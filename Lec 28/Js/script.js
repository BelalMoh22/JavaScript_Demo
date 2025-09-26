// 1.Operators
    // 1. Logical Operators:
    // 1. Logical AND (&&) 
    // 2. Logical OR (||) 
    // 3. Logical NOT (!)
//////////////////////////////////////////////////////////////////////////////////////////////////////////
// 2. Conditional Statments:
    // 1. Switch Statement:
    // syntax:
    // switch(expression) {
    //     case value1:
    //         // code to be executed
    //         break;
    //     case value2:
    //         // code to be executed
    //         break;
    //     default:
    //         // code to be executed if no case
    //         break;
    // }
////////////////////////////////////////////////////////////////////////////////////////////
// 3. Functions:
    // calling a function:
    // functionName(arguments);

    // 1. Function Declaration:
     // function functionName(parameters) {
        //     // code to be executed
        // }
    // 2. Function Expression:
        // var functionName = function(parameters) {
        //     // code to be executed
        // };
    // 3. Arrow Function:
    // var functionName = (parameters) => {
        //     // code to be executed
        // };
    // 4. Function SIF :
    // (function() {
    //     // code to be executed
    // })();
/////////////////////////////////////////////////////////////////////////////////////////////////////
//4. alert : it is a function that displays a message in a dialog box.
    // alert("Hello World!");
////////////////////////////////////////////////////////////////////////////////////////////////////
// 5. window.onload = function() {
    //     // code to be executed
    // };
// -this is a function that is called when the page is loaded.  اول ما الصفحه تحمل يعمل حاجه معينه
///////////////////////////////////////////////////////////////////////////////////////////////////////////
// 6. Events : it is an action that happens in the browser.
    // 1. onclick: it is an event that is triggered when the user clicks on an element.
    // 2.addEventListener: it is a method that is used to add an event listener to an element.
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
var x = 50; 
var y = 60;
var z = 70;

// AND Operator
if (x == 50 && !(y==100)) {
    console.log("Done");
} else {
    console.log("Not Done");
}

// OR Operator
if (x == 50 || y == 100) {
    console.log("yes");
} else {
    console.log("No");
}

var a = 8
var b =12
var c = 15

if( ( !(a == 8) && !( !(b==14) && !(c==20))) || !(c==25)){
    console.log("true")
}else{
    console.log("false")
}
//////////////////////////////////////////////////////////////////////////////////
// Switch Case
// var deg = prompt("Enter your Degree");
// switch (deg) {
//     case "A+":
//         console.log("Excellent");
//         break;
//     case "A":
//         console.log("Very Good");
//         break;
//     case "B":
//         console.log("Good");
//         break;
//     case "C":
//         console.log("Fair");
//         break;
//     case "D":
//         console.log("Pass");
//         break;
//     default: 
//     console.log("Fail");
//         break;
// }
//////////////////////////////////////////////////////////////////////
// Functions
// function add(a,b){ // parameters
//     console.log(a + b)
// }

// function sub(a,b){
//     console.log(a - b)
// }

// function mul(a,b){
//     console.log(a * b)
// }

// function hello(){
//     console.log("Hello World")
// }

// add(10,20) // arguments
// sub(10,20)
// mul(10,20)
// hello() 
////////////////////////////////////////////////////////////////////////////////
// SIF = IIFE = Encapsulation 
// IIFE=Immediately Invoked Function Expression
// SIF=Self Invoking Function

// (function code1() {
//     console.log("Belal");
// })();
////////////////////////////////////////////////////////////////////////////////////////
// alert 

// alert("Hello World");
// window.onload = function() {
//     alert("Hello World");
// };
///////////////////////////////////////////////////////////////////////////////////////
//  addEventListener
var btn = document.getElementById("btn");
var div= document.getElementById("content");

function send(){
    div.innerHTML = "Hello World";
}

btn.addEventListener("click", send);