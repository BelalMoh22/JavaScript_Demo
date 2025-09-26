/*
21. Control Flow : it is the order in which the computer executes statements in a script.
    - Control Flow Consists of :
        - if Statement,if else Statement, if else if Statement, switch Statement, for Statement, 
        while Statement, do while Statement, for in Statement,for of Statement, break Statement,continue Statement
        and many more...

1.Conditional Statement : It is used to execute a block of code if a specified condition is true.
    A. if Statement : it is used to execute a block of code if a specified condition is true.
    syntax : if(condition){
            // code to be executed if condition is true
        }

    B. if else Statement : it is used to execute a block of code if a specified condition is true and another block of code if the condition is false.
        syntax : if(condition){
            // code to be executed if condition is true
        }else{
            // code to be executed if condition is false
            }

    C. if else if Statement : it is used to execute a block of code if a specified condition is true and another block of code if the condition is false.
        syntax : if(condition){
            // code to be executed if condition is true
            }else if(condition){
            // code to be executed if condition is false
            }else{
            // code to be executed if condition is false
            }

-Note : Nullish Coalescing Operator : it is used to assign a value to a variable if the variable is null or undefined.
        syntax : let variable = value ?? defaultValue;

    D. switch Statement : it is used to execute a block of code depending on different cases.
        syntax : switch(expression){
            case value1:
            // code to be executed if expression is equal to value1
            break;
            case value2:
            // code to be executed if expression is equal to value2
            break;
            default:
            // code to be executed if expression is not equal to any of the values
            }
//===========================================================================================================================
2. Loops : it is used to execute a block of code repeatedly.
    A. for Loop : it is used to execute a block of code repeatedly.
        syntax : for(initialization; condition; increment/decrement){
            // code to be executed
            }
    -Note : we can use break and continue statements in for loop.
    
    B. while Loop : it is used to execute a block of code repeatedly.
        syntax : while(condition){
                // code to be executed
                }
        -Note : we can use break and continue statements in while loop.

    C. do while Loop : it is used to execute a block of code repeatedly.
        syntax : do{
                    // code to be executed
                    }while(condition);
            -Note : we can use break and continue statements
- difference between while and do while loop :
    - do while loop : it is executed before checking the condition.(pre-test loop)
    -  while loop : it is executed after checking the condition.(post-test loop)

-Note : break and continue statements :
    - break statement : it is used to terminate the loop.
    - continue statement : it is used to skip the current iteration of the loop.
    - labells : it is used to identify a block of code.
    syntax : labelName:
    {
                // code to be executed
                }
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
22. Arrays : it is a special variable which can hold more than one value.
- Arrays are used to store multiple values in a single variable.
- We can access the elements of an array using their index number.
- Arrays are zero-indexed, which means the first element of an array is at index 0.
- Arrays are mutable, which means we can change the elements of an array.
- Arrays are ordered, which means we can access the elements of an array in a specific order.
- Arrays are dynamic, which means we can add or remove elements from an array.
- Arrays are iterable, which means we can use a for loop to iterate over the elements of an array.
- Arrays are objects, which means we can use the dot notation or bracket notation to access the elements of an array.
- Arrays are reference types, which means we can assign an array to another variable and change the elements of the original array and the new array will also change.
- Arrays are not primitive types, which means we can use the typeof operator to check the type of an array and it will return object.
    Syntax : let arrayName = [value1, value2, value3, ...];
    or : let arrayName = new Array(value1, value2, value3, ...);
    or : let arrayName = new Array(size);
    or : let arrayName = new Array(size, value1, value2, value3, ...);

- Array Methods :
    - Array.isArray() : it is used to check if the variable is an array or not.
    - Array.from() : it is used to create an array from an array-like or iterable object.
    - Array.of() : it is used to create an array from a variable number of arguments.
    - Array.prototype.concat() : it is used to merge two or more arrays.
    - Array.prototype.copyWithin() : it is used to copy the part of an array to another location in the same array.
    - Array.prototype.entries() : it is used to return an iterator object that contains the key/value pairs for each index in the array.
    - Array.prototype.every() : it is used to check if all the elements of an array pass a test.
    - Array.prototype.fill() : it is used to fill the elements of an array with a static value.
    - Array.prototype.filter() : it is used to create a new array with all elements that pass a test.

    - length : it returns the length of the array.
    - push : it adds an element to the end of the array.
    - pop : it removes the last element from the array.
    - unshift : it adds an element to the beginning of the array.
    - shift : it removes the first element from the array.
    - indexOf : it returns the index of the first occurrence of the element in the array.
    - lastIndexOf : it returns the index of the last occurrence of the element in the array.
    - includes : it returns true if the element is present in the array.
    - join : it returns a string with all the elements of the array separated by the specified separator.
    - concat : it returns a new array with the elements of the two arrays.
    - slice : it returns a new array with the elements of the array from the start index to the end index.
    - splice : it adds/removes elements from the array.
    - sort : it sorts the array in ascending order.
    - reverse : it reverses the array.
    - forEach : it executes a function for each element of the array.
    - map : it returns a new array with the results of calling a function for each element of the array.
    - filter : it returns a new array with the elements that pass the test implemented by the provided function.
    - reduce : it executes a reducer function for each element of the array, resulting in a single output value.
    - every : it returns true if the function returns true for every element in the array.
    - some : it returns true if the function returns true for at least one element in the array.
    - find : it returns the value of the first element in the array that satisfies the provided testing function.
    - findIndex : it returns the index of the first element in the array that satisfies the provided testing function.
    - fill : it fills the array with a static value from a start index to an end index.
    - copyWithin : it copies the array elements within the array, to and from specified positions.
    - flat : it creates a new array with all sub-array elements concatenated into it recursively up to the specified depth.
    - flatMap: it creates a new array with the results of calling a provided function on every element in the calling array.
    - reduceRight : it executes a reducer function for each element of the array, resulting in a single output value.
    - toLocaleString : it returns a string representing the elements of the array.
    - toString : it returns a string representing the elements of the array.
    - valueOf : it returns the primitive value of the array.
    - entries : it returns an iterator object that contains the key/value pairs for each index in the array.
    - keys : it returns an iterator object that contains the keys for each index in the array.
    - values : it returns an iterator object that contains the values for each index in the array.
    and so on..
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
23.Objects : it is a collection of key/value pairs.
- Objects are used to store data in key/value pairs.
- Objects are mutable, which means we can change the properties of an object.
- Objects are dynamic, which means we can add or remove properties from an object.
- Objects are iterable, which means we can use a for...in loop to iterate over the properties of an object.
- Objects are reference types, which means we can assign an object to another variable and change the properties of the original object and the new object will also change.
- Objects are not primitive types, which means we can use the typeof operator to check the type of an object and it will return object.
-   Objects Can hold any data type as a value, including functions, arrays, and other objects.
- Objects can be created using object literal notation, constructor function, or Object.create() method.
    Syntax :
        let objectName = {
            key1: value1,
            key2: value2,
            ......
            keyN: valueN
        };
        or : let objectName = new Object();
        or : let objectName = Object.create(null);
        or : let objectName = Object.assign({}, {key1: value1, key2: value2, ...., keyN: valueN});

- Bracket Notation vs Dot Notation :
    - Dot Notation : it is used to access the properties of an object using the dot operator.
        Syntax : objectName.key
    - Bracket Notation : it is used to access the properties of an object using the bracket operator.
        Syntax : objectName["key"]
- Object Methods : it is a function that is a property of an object.

- This Keyword : it is used to refer to the current object. 
    syntax : this.propertyName or this.methodName()
*/
//=========================================================================================================================
// if Statement :
// EX:
console.log("%c If Statement", "font-size:25px;");
let age = 18;
if(age >= 18 && age <=25){
    console.log("You may be eligible to vote");
} else if(age > 25 && age <= 35){
    console.log("You are not eligible to vote");
} else{ 
    console.log("You are eligible to vote");
}
//==============================================================================
// Conditional Ternary Operator :
console.log("%c Conditional Ternary Operator", "font-size:20px;");
let TheName = "Belal"
let Gender = "Male";
let result = (Gender == "Male") ? "Mr." : "Mrs.";
console.log(`Hello ${result}${TheName}`);
//==
if(Gender == "Male"){
    console.log("You are a Male");
}else{
    console.log("You are a Female");
}

// Conditional Nested Ternary Operator :
console.log("%c Conditional Nested Ternary Operator", "font-size:20px;");
let agee = 18;
let result1 = (age >= 18 && age <= 25) ? "18 to 25" : (age > 25 && age <= 35) ? "25 to 35" : "Invalid Age";
console.log(result1);
//================================================================================================================
// Nullish Coalescing Operator : it is used to assign a value to a variable if the variable is null or undefined.
console.log("%c Nullish Coalescing Operator", "font-size:20px;");
let price = 0;
console.log(`The price is ${price || 200}`); // here the price is 0 so the result will be 200 because 0 is a falsy value.
// so if the result is falsy value or null or undefined then the result will be the value of the second operand.

let price2 = null ?? 100; // here the price is null so the result will be 200 because null is a falsy value.
let price3 = 0 ?? 100; // here the price is 0 so the result will be 0
console.log(`The price is ${price2}`);
console.log(`The price is ${price3}`);
//================================================================================================================
// switch Statement : it is used to execute a block of code depending on different cases.
console.log("%c switch Statement", "font-size:20px;");
let day = "Saturday";
switch(day){
    case "Saturday":
        console.log("Today is Saturday");
        break;
    case "Sunday":
        console.log("Today is Sunday");
        break;
    case "Monday":
        console.log("Today is Monday");
        break;
    case "Tuesday":
        console.log("Today is Tuesday");
        break;
    case "Wednesday":
        console.log("Today is Wednesday");
        break;
    case "Thursday":
        console.log("Today is Thursday");
        break;
    case "Friday":
        console.log("Today is Friday");
        break;
    default: 
    console.log("Invalid Day");
    break;
}
//================================================================================================
// Array 
console.log("%c Array", "font-size:25px;");
let MyFriends = ["Ahmed", "Mohamed", "Ali", "Hassan", "Mohamed"];
console.log(MyFriends) // print the array
console.log(`Hello ${MyFriends[0]}`) // print the first element of the array
console.log(MyFriends[0][2]) // print the first element of the array and the third character of the first element

//Nested Array
console.log("%c Nested Array", "font-size:25px;");
let NestedArray = [["Ahmed", "Mohamed", "Ali"] , 12 , 20 , true]
console.log(NestedArray)
console.log(`Hello ${NestedArray[0][2]}`) // print the third element of the first element of the array
console.log(NestedArray[0][2][2]) //  print the third element of the array that is the first element of nested array and the third character of the first element 
console.log(MyFriends)

// Change the value of an element in the array
MyFriends[1]= "Belal"
console.log(MyFriends)
console.log(typeof MyFriends) // object
// is Array() : it is used to check if the variable is an array or not.
console.log(Array.isArray(MyFriends)) // true
//================================================================================================
// Array Methods :
console.log("%c Array Methods", "font-size:25px;");
// length : it is used to get the length of the array.
console.log("%c length Method", "font-size:15px;");
console.log(MyFriends.length) // 5
// MyFriends[6]="Hassan" // here this will add the element to the array and the index 5 will be empty
// console.log(MyFriends.length) 

// unshift() : it is used to add an element to the beginning of the array.
console.log("%c unshift() Method", "font-size:15px;");
MyFriends.unshift("Hend" ,"Aya")
console.log(MyFriends)

// shift() : it is used to remove the first element of the array.
console.log("%c shift() Method", "font-size:15px;");
let first = MyFriends.shift() // remove the first element of the array = "Hend"
MyFriends.shift() // remove the first element of the array = "Aya"
console.log(MyFriends)
console.log(first)

// push() : it is used to add an element to the end of the array.
console.log("%c push() Method", "font-size:15px;");
MyFriends.push(20 , 10)
console.log(MyFriends)

// pop() : it is used to remove the last element of the array.
console.log("%c pop() Method", "font-size:15px;");
let last =MyFriends.pop() // remove the last element of the array = 10
MyFriends.pop() // remove the last element of the array = 20
console.log(MyFriends) 
console.log(last)

// Search in Array :
console.log("%c Search in Array", "font-size:20px;");
// indexOf(SearchElement , from Index) : it is used to search for an element in the array.
console.log("%c indexOf() Method", "font-size:15px;");
console.log(MyFriends.indexOf("Ahmed")) // if the element is not found it will return -1

// lastIndexOf(SearchElement , from Index) : it is used to search for an element in the array from the end.
console.log("%c lastIndexOf() Method", "font-size:15px;");
MyFriends.push("Ahmed")
console.log(MyFriends)
console.log(MyFriends.lastIndexOf("Ahmed")) // if the element is not found it will return -1
console.log(MyFriends.lastIndexOf("Ahmed" , -2)) // here it will return 0 because Ahmed is in index 5 =-1 and -2 is the second element from the end so it will skip Ahmed that in the end
                                        //ES7
// includes(SearchElement , from Index) : it is used to search for an element in the array that return true or false.
console.log("%c includes() Method", "font-size:15px;");
console.log(MyFriends.includes("Ahmed")) // if the element is not found it will return false

// Sorting Array :
console.log("%c Sorting Array", "font-size:20px;");
// sort() : it is used to sort the array.
console.log("%c sort() Method", "font-size:15px;");
// console.log(MyFriends.sort()) // it will sort the array alphabetically
// reverse() : it is used to reverse the array.
console.log("%c reverse() Method", "font-size:15px;");
// console.log(MyFriends.reverse()) // it will reverse the array 

// slice(Start , End) : it is used to slice the array. 
console.log("%c slice() Method", "font-size:15px;");
console.log(MyFriends.slice(1)) 
console.log(MyFriends.slice(1,3)) // it will slice the array from index 1 to index 3(not included)
console.log(MyFriends.slice(-3))
console.log(MyFriends.slice(1,-2)) 
console.log(MyFriends.slice(-4,-2)) 
// slice() : returns a new array with the selected elements.

// splice(Start , DeleteCount , Item1 , Item2 , Item3 , ...) : it is used to add or remove elements from the array.
console.log("%c splice() Method", "font-size:15px;");
// console.log(MyFriends.splice(0, 0 , "Aya" , "Hend")) // it will add the elements to the array from index 0 and delete 0 elements
// console.log(MyFriends)
console.log(MyFriends.splice(1, 2 , "Aya" , "Hend")) // it will add the elements to the array from index 1 and delete 2 elements(index 1 and 2)
console.log(MyFriends)

// concat() : it is used to merge two or more arrays.
console.log("%c concat() Method", "font-size:15px;");
let arr1 = [1,2,3]
let arr2 = [4,5,6]
let arr3 = [7,8,9]

let arr4 = arr1.concat(arr2 , arr3 , [10,11,12,13])
console.log(arr4)
// concat() : returns a new array with the selected elements.

// join(separtor) : it is used to join the elements of the array into a string.
console.log("%c join() Method", "font-size:15px;");
console.log(MyFriends.join()) // it will join the elements of the array into a string with a comma between each element (default)
console.log(MyFriends.join(" | ")) // it will join the elements of the array into a string with a space between each element
//=================================================================================================================================================
// For loop : 
console.log("%c Loops", "font-size:25px;");

console.log("%c For loop", "font-size:20px;");

let MYYFRIENDS = ["Ahmed" , "Mohamed" , "Ali" , "Hassan" , "Hossam" , "Hend" , "Aya" , 2, 3]
let onlyNames=[]

for(let i = 0 ; i < MYYFRIENDS.length ; i++){
    if(typeof MYYFRIENDS[i] === "string"){
        onlyNames.push(MYYFRIENDS[i])
    }
}
console.log(onlyNames)

// Nested For Loop :
console.log("%c Nested For Loop", "font-size:20px;");
let nums = [1,2,3,4,5,6,7,8,9,10]
let even = [2 , 4 ,6 , 8 , 10]
let odd = [1 , 3 , 5 , 7 , 9]

mainloop : for (let i= 0 ; i < nums.length  ; i++ ){

    evenloop:
    for(let j = 0 ; j < even.length ; j++ ){
        if(even[j]==6){
            break;
        }

        if(nums[i] === even[j]){
            console.log(`${nums[i]} is even`)
        }

    }
    oddloop:
    for(let k = 0 ; k < odd.length ; k++ ){
        if(odd[k]==5){
            continue;
        }
        if(nums[i] === odd[k]){
            console.log(`${nums[i]} is odd`)
        }
        if(odd[k]==7){
            break oddloop;
        }
    }
}
//=================================================================================================================================================
// Advanced For Loop :
console.log("%c Advanced For Loop", "font-size:20px;");
let products =["Keyboard" , "Mouse", "Pen" , "Pad" , "Monitor" ,"iPhone"]

let i = 0 
for(;;){
    console.log(products[i])
    i++
    if(i === products.length){
        break;
    }
}  
//=================================================================================================================================================
//Add products to Page
let productss =["Keyboard" , "Mouse", "Pen" , "Pad" , "Monitor" ,"iPhone"]
let colors = ["red" , "green" , "blue"]
let showCount=5
document.write(`<h1>Show ${showCount} Products</h1>`)

for(let i = 0; i < showCount; i++){
    document.write(`<div>`)
    document.write(`<h3>[${i+1}] ${productss[i]}</h3>`)
    for(let j = 0; j < colors.length; j++){
        document.write(`<p style="color:${colors[j]}">${colors[j]}</p>`)
    }
    document.write(`<p>${colors.join(" | ")} </p>`)
    document.write(`</div>`)
}
//=======================================================================================================
// While Loop :
console.log("%c While Loop(post-test loop)", "font-size:20px;");
let ii = 0;
while(ii < 10){
    console.log(ii);
    ii++;
}
//=======================================================================================================
// Do While Loop :
console.log("%c Do While Loop(pre-test loop)", "font-size:20px;");
// let iii = 0;
// do{
//     console.log(iii);
//     iii++;
// }while(iii < 10);

let h = 0;
do{
    console.log(h);
    h++;
}while(false);
//========================================================================================
// Objects : 
console.log("%c Objects", "font-size:25px;");
let user = {
    //Properties
    name: "Ahmed",
    age: 25,
    availability: false,
    // Array
    hobbies: ["Reading", "Traveling", "Coding"],
    // Nested Object
    "address of": {
        ksa :"Makkah",
        egypt : {
            one : "Alex",
            two : "Cairo"
        }
    },
    //Method
    greet: function() {
        return `Hello, my name is ${this.name}`;
    },
    // Method 
    checkAV: function() {
        if(this.availability==true){ // to access for availability inside the object we need to use this or nameOfObject
            return "Available";
        } else {
            return "Not Available";
        }
    }
}
console.log(user); // Print the object
//=============================================================================================================
// Dot notation vs Bracket notation :
console.log("%c Dot notation vs Bracket notation", "font-size:20px;");
// Dot notation to access properties and methods
console.log(user.name); // Access a property
console.log(user.hobbies.join(" | ")); // Access an array property and join the elements with a separator
console.log(user.hobbies[2]) //  Access an array element within the object
console.log(user.greet()); // Call the method
console.log(user.checkAV())
// console.log(user.addressOf); // --error

// Access a nested property using bracket notation
console.log(user["address of"])
console.log(user["address of"].ksa);
console.log(user["address of"].egypt.two)

console.log(user["name"]); // Access a property using bracket notation
console.log(user["age"]); // Access a property using bracket notation 
console.log(user.hobbies[1]); // Access an array element within the object
console.log(user["hobbies"][2]); // Access an array element within the object using bracket notation 
console.log(user["address of"]["egypt"]["one"]); // Access a nested property using bracket notation
//===============================================================================================================
// Create Object With New Keyword
console.log("%cObject With New Keyword" , "font-size:20px;")
// let userr ={}
//or
let userr = new Object()
console.log(userr)
// We can Add key and it's value by dot and bracket notation
userr.age = 38 
userr["country"]="Egypt"
userr.sayHello = function(){
    return "Hello"
}
    console.log(userr)
//=====================================================================================================
// This Keyword : it is used to refer to the current object.
console.log("%c This Keyword", "font-size:20px;");
console.log(this)
console.log(this === window) // true in browser environment, false in Node.js
// In the global scope, 'this' refers to the global object (window in browsers)
// In a function, 'this' refers to the object that called the function
var MyVar=100
console.log(this.MyVar) // 100 in browser environment, undefined in Node.js

document.querySelector(".cl").onclick = function() {
    console.log(this); // 'this' refers to the button element that was clicked
}

let person = {
    name: "Ahmed",
    age: 25,
    greet: function() {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
        // here this.name = person.name and this.age = person.age 
    }
};
console.log(person.greet()); // Call the method, it will return "Hello, my name is Ahmed and I am 25 years old."
//===================================================================================================================
// Create Object With Object.create() Method
console.log("%c Object.create() Method", "font-size:20px;");
let person2 = Object.create({}); // Create an empty object
person2.name = "Mohamed";
person2.age = 50;
person2.greet = function() {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
};

console.log(person2);

// Create an copy object that copy to person2
let CopyObj = Object.create(person2);
console.log(CopyObj); // It will return an empty object
console.log(CopyObj.name); // It will return the name of person2 because CopyObj is an empty object   
console.log(CopyObj.age) // It will return age of person2 because CopyObj is an empty object

CopyObj.age = 30; // Add a new property to CopyObj
console.log(CopyObj.age); // It will return 30
console.log(CopyObj.greet());
//========================================================================================================
// Object.assign() Method : it is used to copy the values of all enumerable own properties from one or more source objects to a target object.
console.log("%c Object.assign() Method", "font-size:20px;");
let obj1 = {
    prop1: 1,
    meth1 : function() {
        return this.prop1;
    }
}

let obj2 = {
    prop2: 2,
    meth2 : function() {
        return this.prop2;
    }
}

let targetObj = {
    prop1 : 100,
    prop3 : 3
}

let FinalObj = Object.assign(targetObj, obj1, obj2); // Copy the properties of obj1 and obj2 to targetObj
console.log(FinalObj); // It will return { prop1: 1, prop3: 3, prop2: 2 }
console.log(FinalObj.meth1()); // It will return 1
console.log(FinalObj.meth2()); // It will return 2
//here it will not return the prop1 value of targetObj because it is overwritten by obj1 but will return prop1 of Obj1

let newObj = Object.assign({}, obj1, {prop5: 5 , prop6 : 6}); // Create a new object with the properties of obj1

console.log(newObj); // It will return { prop1: 1, prop5: 5, prop6: 6 }
//======================================================END OF PART 2=========================================================