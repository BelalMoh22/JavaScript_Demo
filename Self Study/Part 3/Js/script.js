/*
24. Functions : it is a block of code that can be used to perform a specific task.
    -Syntax :
    function functionName(parameters){
                //code to be executed
            }

        24.1. Function Declaration :
            function functionName(parameters){
                //code to be executed
            }

        24.2. Function Call=Function Invocation :
            functionName(parameters);

        24.3. Function Return :
            function functionName(parameters){
                return value;
            } 
    Note : - return in Function cannot execute any statement after it.

        24.4 : Anonymous Function : it is a function without a name 
            syntax : var functionName = function(parameters){
                //code to be executed
            }

        24.5. Arrow Function :
            var functionName = (parameters) => {
                //code to be executed
            }

        24.6. Function Constructor :
            var functionName = new Function("parameters","code to be executed");
////////////////////////////////////////////////////////////////////////////////////////////////////////////////
25. Scope of Variables : it is the visibility of variables in the code. 
    - Global Scope : the variable is accessible from anywhere in the code.
    - Local Scope : the variable is accessible only within the function or block where it is defined.
    - Block Scope : the variable is accessible only within the block where it is defined.
    - Function Scope : the variable is accessible only within the function where it is defined.
    - Lexical Scope : the variable is accessible only within the function where it is defined and its parent functions.
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
26. Highest Order Function : it is a function that can take another function as an parameters or return a function as a result.
    - Example :
        function higherOrderFunction(callback){
            //code to be executed
            callback();
        }
        higherOrderFunction(function(){
            console.log("Hello from callback function");
        });
-Types of Highest Order Functions :
    A.Map : it is a function that takes an array and a callback function as parameters and returns a new array with the results of calling the callback function on each element of the array.
        Syntax :
            array.map(callback(element, index, array){
                //code to be executed} , thisArg);
            Where :
                Element : the current element being processed in the array.
                Index : the index of the current element being processed in the array.
                Array : the array map was called upon.
                thisArg : optional parameter that can be used to set the value of this inside the callback function.
=========================================================================================================================
    B. Filter : it is a function that takes an array and a callback function as parameters and returns a new array with all elements that pass the test implemented by the provided function.
        Syntax :
            array.filter(callback(element, index, array){
                //code to be executed} , thisArg);
            Where :
                Element : the current element being processed in the array.
                Index : the index of the current element being processed in the array.
                Array : the array filter was called upon.
                thisArg : optional parameter that can be used to set the value of this inside the callback function.
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    C. Reduce : it is a function that takes an array and a callback function as parameters and returns a single value that is the result of applying the callback function to each element of the array.
        Syntax :
            array.reduce(callback(accumulator, currentValue, index, array){
                //code to be executed} , initialValue);
            Where :
                Accumulator : accumulates the callback's return values = Current element now
                CurrentValue : the current element being processed in the array = Next element in the array
                Index : the index of the current element being processed in the array.
                Array : the array reduce was called upon.
                InitialValue : optional parameter that can be used to set the initial value of the accumulator.
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    D.ForEach : it is a function that takes an array and a callback function as parameters and executes the callback function once for each element in the array.
        Syntax :
            array.forEach(callback(element, index, array){
                //code to be executed
                // } , thisArg);
            Where :
                Element : the current element being processed in the array.
                Index : the index of the current element being processed in the array.
                Array : the array forEach was called upon.
                thisArg : optional parameter that can be used to set the value of this inside the callback function.
 */
//=========================================================================================================================
// Functions
console.log("%cFunctions" , "font-size:25px;");
console.log(typeof(console.log))

//void function without parameters declaration
function printHello(){
    console.log("Hello");
}
// Call the function
printHello();

//void function with parameters declaration
function printName(username){
    console.log(`Welcome ${username}`);
}

printName("Ahmed");
//=================================================================================
//function Advanced Example
console.log("%cFunction Advanced Example" , "font-size:25px;");
function sayHI(name, age){
    if(age < 20){
        console.log("This App is not Suitable For You");
    }else {
        console.log(`Hi ${name} your age is ${age}`);
    }
}
sayHI(); // Hi undefined your age is undefined
sayHI("Ahmed"); //Hi Ahmed your age is undefined
sayHI("Belal", 25);

function generateYears(start, end , exlucude){
    for(let i = start; i <= end; i++){
        if(i===exlucude){
            continue;
        }
        console.log(i);
    }
}   
generateYears(2010,2020,2015);
//=================================================================================
// Function Return Statement
console.log("%cFunction Return Statement" , "font-size:25px;");
function sum (num1, num2){
    return num1 + num2;
}

var z = sum(10, 20)
console.log(z);

function generate(start, end , exlucude){
    for(let i = start; i <= end; i++){
        if(i===exlucude){
            return `Interrupting...`; // here return will stop the function and return the values
        }
        console.log(i);
    }
}   
generate(5 , 20 , 16)
//=================================================================================
// Default Function Parameters
console.log("%cDefault Function Parameters" , "font-size:25px;");

// function sayHello(name , age){ 
//     // if(age === undefined){
//     //     age = 0;
//     // } if(name === undefined){
//     //     name = "Unknown";
//     // }
//     // or

//     age = age || 0;
//     name = name || "Unknown";
//     console.log(`Hello ${name} your age is ${age}`);
// }
// or by [ES7]
function sayHello(name = "Unknown", age = 0){ // here we set the default value for the parameters so if the user doesn't pass the value it will use the default value instead of undefined
    console.log(`Hello ${name} your age is ${age}`);
}
sayHello()
//=================================================================================
// Function Rest Parameters
console.log("%cFunction Rest Parameters" , "font-size:25px;");
function sumAll(...numbers){ // here ... is a rest parameter it will take all the parameters and put them in an array
    let result = 0;
    for(let i = 0; i < numbers.length; i++){
        result += numbers[i];
    }
    return `The Summation of all numbers is ${result}`;
}   
console.log(sumAll(10, 20, 30, 40, 50)); 
//=================================================================================
// Function Advanced Example2
function showInfo(username="Unknown", age="Unknown", rate = 0, show = "Yes", ...skills){
    document.write(`<div>`)
    document.write(`<h2>Welcome : ${username}</h2>`);
    document.write(`<h3>User Info</h3>`);
    document.write(`<p>Age : ${age}</p>`);
    document.write(`<p>Hour Rate : $${rate}</p>`);
    document.write(`<ul>`);
    if(show === "Yes"){
        if(skills.length > 0){
            for(let i = 0; i < skills.length; i++){
                document.write(`<li>Skill : ${skills[i]}</li>`);
            }
        }else{
            document.write(`<li>Skills : No Skills</li>`);
        }
    }else{
        document.write(`<li>Skills : Hidden</li>`);
    }
}
showInfo("Ahmed", 25, 100, "Yes", "HTML", "CSS", "JS");
//=================================================================================
// Random Arguments -> Revise
console.log("%cRandom Arguments" , "font-size:25px;");
function showDetails(username , age , status){

    console.log(`Hello ${username} your age is ${age} and your status is ${status}`);
}
//===================================================================================
// Anonymous Function
console.log("%cAnonymous Function" , "font-size:25px;");

console.log(calc(100, 20));// here we can call the function before it's declaration 
function calc(num1, num2){
    return num1 + num2;
}

// sayHi1(); // here we can't call the function before it's declaration because it's a variable and it's not a function
let sayHi1 = function(){
    console.log("Hello");
}
sayHi1();

//Example for Anonymous Function
document.getElementById("id").onclick =function(){
    console.log("Show");
}

// setTimeout(function(){
//     console.log("Good");
// }
//     , 2000); // setTimeout is a function that takes a function as a parameter and the second parameter is the time in milliseconds
//============================================================================================================================================
// Nested Function
console.log("%cNested Function" , "font-size:25px;");

//Example 1 
function sayMessage(fname , lname){
    let message =`Hello`
    function concatmsg(){
        message= `${message} ${fname} ${lname}`
    }
    concatmsg();  

    return message;
}
console.log(sayMessage("Ahmed" , "Mohamed"));

//Example 2
function sayHello(username){
    return function(age){
        console.log(`Hello ${username} your age is ${age}`);
    }
}
sayHello("Ahmed")(25);
//============================================================================================================================================
// Arrow Function
console.log("%cArrow Function" , "font-size:25px;");
//Example 1
let sayHi = username => `Hello ${username}`; // if it one statement we can remove the curly braces and the return keyword
// if we have one parameter we can remove the parentheses

console.log(sayHi("Ahmed"));

// Example 2
let calc2 = (num1, num2) => {
    console.log(`The Summation of ${num1} and ${num2} is ${num1 + num2}`);
    console.log(`The Multiplication of ${num1} and ${num2} is ${num1 * num2}`);
}

calc2(10,20);

// if we don't have any parameters we can remove the parentheses
let sayHello2 = _ => `Hello`;

console.log(sayHello2());
//============================================================================================================================================
// Global and Local Scope
console.log("%cGlobal and Local Scope" , "font-size:25px;");
var a =1 
let b = 2;

function showText(){
    // console.log(`Global Scope Variables From Function : a = ${a} , b = ${b}`);
    var a =10;
    let b = 20; // here will be an error because let and const are block scoped, so they cannot be accessed before their declaration
    console.log(`Local Scope Variables From Function : a = ${a} , b = ${b}`);
}

console.log(`Global Scope Variables : a = ${a} , b = ${b}`);

showText();
//============================================================================================================================================
//Block Scope [if , for , switch]
console.log("%cBlock Scope In var" , "font-size:25px;");

var x = 10;
console.log("Before If Condition: x=" ,x);
if(x > 5){
    var x = 50
    let y = 20; // y is block scoped
    console.log(`Inside If Block : x = ${x} , y = ${y}`);
}
console.log(`Outside and After If Block : x = ${x}`); // y is not accessible here


console.log("%cBlock Scope In Let" , "font-size:25px;");
var x = 10;
console.log("Before If Condition: x=" ,x);
if(x > 5){
    let x =50 // here x is block scoped and it will not affect the global x
    let y = 20; // y is block scoped
    console.log(`Inside If Block : x = ${x} , y = ${y}`);
}
console.log(`Outside and After If Block : x = ${x}`);

// Block Scope In For Loop
// for(var i = 0; i <= 10 ; i++){
//     console.log(i);
// } 
// console.log(i) // i is accessible here because var is function scoped

// for(let i = 0; i <= 10 ; i++){
//     console.log(i);
// } 
// console.log(i) // i is not accessible here because let is block scoped
//============================================================================================================================================
// Lexical Scope
console.log("%cLexical Scope" , "font-size:25px;");
function outerFunction() {
    let Variable = "I am from outer function"; // this Variable is local to outerFunction and accessible to innerFunction

    function innerFunction() {
        let Variable = "I am from inner function"; // this Variable is local to innerFunction
        // console.log(Variable); // Accessing outerVariable from innerFunction
        // console.log(`I am from innerFunction and aa = ${aa}`); // Accessing a from outerFunction not from innerFunction2

        function innerFunction2() {
            let aa = 20 // this a is local to innerFunction2
            console.log(`I am from innerFunction2 and aa = ${aa}`); // Accessing a from innerFunction2
            console.log(Variable); // Accessing outerVariable from innerFunction2
            }
        innerFunction2(); // Calling innerFunction2
    }
    innerFunction(); // Calling innerFunction
}

outerFunction(); // Calling outerFunction to see the output
//============================================================================================================================================
// Function Challenge
console.log("%cFunction Challenge" , "font-size:25px;");
// let names =(...names) => {return names} 
let names = function(...names) {return names}



console.log(names("Ahmed", "Mohamed", "Ali", "Sara")); // ["Ahmed", "Mohamed", "Ali", "Sara"]
//==================================================================================================================
// Map Function 
console.log("%cMap Function" , "font-size:25px;");
// Without Map Function
let numbers = [1, 2, 3, 4, 5, 6];
// let newArray= []
// for(let i = 0; i < numbers.length; i++){
//     newArray.push(numbers[i]+numbers[i]);
// }
// console.log(newArray)


// With Map function

// let MapFn = numbers.map(function(element , index , arr){
//     return element + element;
// }
// ,10)

// let MapFn = numbers.map((element) => element + element);
// console.log(MapFn);

//or
function addition(element) {
    return element + element;    
}

let MapFn2 = numbers.map(addition); // here addition is a function that will be called for each element in the numbers array
console.log(MapFn2);
//==================================================================================================================
// Map Practice
console.log("%cMap Practice" , "font-size:25px;");
// EX.1
let swappingCase = "elZEro"

let sw = swappingCase.split("").map(function(element){
    //Condition ? true : false
    return element = element.toLowerCase() === element ? element.toUpperCase() : element.toLowerCase();
}).join("");

console.log(swappingCase);
console.log(sw); // "ELzeRO"   

// EX.2
let invertedNumbers = [1, -10, -20 , 15 , 100 , -30]
let inn = invertedNumbers.map(function(number){
    return -number;
})
console.log(inn);

let ignoreNumber = "Elz123er4o"

let ignore = ignoreNumber.split("").map(function(element){
    return isNaN(parseInt(element)) ? element : "";
}).join("");

console.log(ignore);
//==================================================================================================================
//Filter
console.log("%cFilter" , "font-size:25px;");
let numberss = [11, 20, 2, 5, 17, 10]

let addMap = numberss.map(function(element){
    return element +element
})

let addFilter = numberss.filter(function(element){
    return element + element
})

console.log(addMap); // [22, 40, 4, 10, 34, 20]
console.log(addFilter); // here the array will be filtered based on the condition, so it will return all elements that are not zero or false, which means it will return all elements in the array because all elements are truthy values.

// EX.1
let friends = ["Ahmed", "Mohamed", "Ali", "Sara", "Hassan" , "Amgad", "Aya"]
let FriendsFilter = friends.filter(function(element){
    return element.startsWith("A"); // here we are filtering the array to get all elements that start with "A" 
})
console.log(FriendsFilter);

// Ex.2
let evenNumbers = numberss.filter(function(number){
    return number %2 == 0;
})

console.log(evenNumbers); 

// Ex.3
let sentence = "I love Foood Code Too Playing Much"

let smallwords = sentence.split(" ").filter(function(element){
    return element.length <= 4 // here we are filtering the array to get all elements that have length less than 4
}).join(" ")

console.log(smallwords)

let mix = "A13BS2ZX"

let nummix= mix.split("").filter(function(element){
    return isNaN(parseInt(element)) ? false : true; // here we are filtering the array to get all elements that are numbers
})


let multnummix = nummix.map(function(element){
    return element * element
}).join("")

console.log(multnummix)
//==================================================================================================================
// Reduce
console.log("%cReduce" , "font-size:25px;");
//EX.1
let numsss = [10 , 20 , 15 , 30]

let summ = numsss.reduce(function(accumlator, currentValue , index){
    console.log(`Accumulator = ${accumlator} , Current Value = ${currentValue}`);
    console.log(`Current Element Index = ${index}`);
    console.log(`Accumlotar + Current value = ${accumlator + currentValue}`)
    return accumlator + currentValue
}, 5)

console.log(summ) // 75

//EX.2
let TheBiggest = ["Bla" , "Propaganda", "Other", "AAA", "Battery", "Test","Propaganda_Two"];

let check = TheBiggest.reduce(function(accumlator, currentValue,){
    console.log(`Accumulator = ${accumlator} , Current Value = ${currentValue}`);
    return accumlator.length > currentValue.length ? accumlator : currentValue;
})

console.log(check)
//EX.3
let removeChars = ["E", "@", "@", "L" , "Z", "@" , "@", "E", "R", "@" , "O"]

let finalString = removeChars.filter(function(char){
    return char.startsWith("@") ? "" : char
}).reduce(function(accumlator , currentValue){
    return accumlator.concat(currentValue)
})

console.log(finalString)
//===========================================================================================================
// ForEach
console.log("%cForEach" , "font-size:25px;");
let allLis = document.querySelectorAll(" ul li");
let allDivs = document.querySelectorAll(".content div");
// console.log(allLis)
allLis.forEach(function(element){
    // console.log(element)
    // console.log(element.innerHTML)
    element.onclick=function(){
        allLis.forEach(function(element){
            element.classList.remove("active") // remove the active class from all elements 
        })
        this.classList.add("active") // add the active class to the clicked element
        // Hide All Divs
        allDivs.forEach(function(element){
            element.style.display = "none"; // hide all divs
        })
    }
})
//=======================================================================================================================
// Highest Order Functions Challenge
console.log("%cHighest Order Functions Challenge" , "font-size:25px;");
let myString = "1,2,3,EE,l,z,e,r,o,_,W,e,b,_,S,c,h,o,o,l,1,2,0,Z";

let solution = myString
.split(",")
  .filter((el) => isNaN(el) && el !== "Z")      // remove numbers and "Z"
  .map((el) => el === "_" ? " " : el[0])         // convert "_" to space, and get first letter of "EE"
  .reduce((acc, el) => acc + el);                // join into a string

console.log(solution); // Elzero Web School
//===========================================================END OF PART 3======================================================================