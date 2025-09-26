/* 
1. JSON : JavaScript Object Notation -> JSON is a format for storing and transporting data. 
-JSON is text, written with JavaScript object notation, JSON is a lightweight data-interchange format.
- JSON AS API(Application Programming Interface)
-JSON acts as object in javascript
    Syntax for JSON is a key-value pair:
    {
    "key": "value",
    "key": "value",
    "key": "value",
    ...............
    }
- JSON accept the following data types:
    - string
    -number
    -Array
    -object
    -boolean
    -null
and refuse the following data types:
    -function
    -date
    -undefined

-functions of JSON: 
    -JSON.parse() : parse JSON string and convert it to javascript object
    -JSON.stringify() : convert javascript object to JSON string 
*/ 
// Array of objects
let students = [
    {
        name: "Belal",
        age: "28",
        city: "Alex"
    },
    {
        name: "Ahmed",
        age: "23",
        city: "Cairo"
    },
    {
        name: "Mohamed",
        age: "32",
        city: "Giza"
    }
]
// update any value in array of objects by key of object and index of array
students[0].name="Yussif";

// print value of key in array of objects by key of object and index of array
console.log(students[0].name);

// print all values by key in array of objects
for(let i=0; i < students.length; i++){
    console.log(students[i].name);
}

// print all values in array of objects
for(let i=0; i < students.length; i++){
    console.log(students[i]);
}

// Converting JSON to JavaScript Object
// document.getElementById("content").innerHTML= students; // هنا مش هيعرض لانه لازم احول الاول 

var x = JSON.stringify(students) // هنا هيعرض لانه هيحوله للنص
document.getElementById("content").innerHTML= x;

// Converting JavaScript Object to JSON
var y = JSON.parse(x)
console.log(y);
