/*
1.DOM(Document Object Model) == (OOR = Object-Oriented Representation) : it is a programming interface for HTML, XML, and SVG documents. 
-It defines the way in which the web page content is presented to the user. 
-It provides a way to access and manipulate elements in the document.
-It defines the way in which the web page is structured and presented to the user. 
-It provides a way to access and manipulate the document's elements. 
-It defines the way in which the web page is styled and presented to the user. 
-It provides a way to apply styles to the document's elements. 

2. Dom Traversing : it is a process of selecting and manipulating elements in a document. 
    -parentNode : to get the parent element of the current element.
    -firstChild : to get the first child element of the current element.
    -lastChild : to get the last child element of the current element.
    -previousSibling : to get the previous sibling element of the current element.
    -nextSibling : to get the next sibling element of the current element.
    -children : to get all child elements of the current element.
    -querySelector : to select the first element that matches the specified CSS selector.
    -querySelectorAll : to select all elements that match the specified CSS selector.
    -getElementById : to select the element with the specified ID.
    -getElementsByClassName : to select all elements with the specified class.
    -getElementsByTagName : to select all elements with the specified tag name.
*/
//==================================================================================
var x = document.getElementById("title1");  // to get the element with id "title1"
// x.innerText = "Welcome to my website";  // here it will change all text content of the element with id "title1" including hidden content.
// x.textContent = "Enjoy your stay" // here it will change all text content of the element with id "title1" including hidden content.
console.log(x.innerText);  // to get the text content of the element with id "title1"
console.log(x.textContent); // to get the text content of the element with id "title1"
/*
differences between innerText and textContent:
    -innerText: it returns the text content of the element and its child elements, but if it hidden so cannot display
    -textContent: it returns all text content of the element and its child elements and include hidden content.
*/

// to change the style of the element with id "title1"
x.style.color = "red";  // to change the color of the text
x.style.backgroundColor = "blue";  // to change the background color of the element
x.style.fontSize = "40px";  // to change the font size of the text  

var all = document.getElementsByClassName("all");  // to get all elements with class "all"
console.log(all);  // to print all elements with class "all" --> type of all now is Array

all[2].style.color = "red";  // to change the color of the text of the third element with class "all"

all[2].setAttribute("price", "7000 LE");  // to add a new attribute "price" with value "2000" to the third element with class "all"

console.log(all[2].getAttribute("price")); // to get the value of the attribute "price" of the third element with class "all"

// to add style for all elements with class "all"
for(let i=0; i < all.length; i++){
    all[i].style.backgroundColor = "yellow";
}
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// DOM Traversing
var input1= document.querySelector("input[type='text']")
console.log(input1);  // to get the first input element with type "text"

// parentelement : to get the parent element of the current element.
var parent = input1.parentElement;
console.log(parent);  // to get the parent element of the input element with type "text"

//parentNode : to get the parent element of the current element.
var parentt = input1.parentNode;
console.log(parentt);  // to get the parent element of the input element with type "text"

input1.value= "Hello World"; // to set the value of the input element with type "text"

parent.style.width = "200px";  // to change the width of the parent element of the input element with type "text"
parent.style.height = "200px"; // to change the height of the parent element of the input element with type "text"
parent.style.backgroundColor="red";// to change the color of the parent element of the input element with type "text"

var form1 = document.querySelector(".form1");  // to get the first form element with class "form1"

//childNode : to get all child elements of the current element. هنا بيعمل حساب المسافات
var child = form1.childNodes;
console.log(child);  // to print all child elements of the form element with class "form1"


// children : to get all child elements of the current element. مش بيعمل حساب المسافات
var childd = form1.children;
console.log(childd);  // to print all child elements of the form element with class "form1"

// firstChild : to get the first child element of the current element. هنا بيعمل حساب المسافات
var childf = form1.firstChild
console.log(childf);  // to print the first child element of the form element with class "form1"


// lastChild : to get the last child element of the current element. هنا بيعمل حساب المسافات
var childl = form1.lastChild;
console.log(childl);  // to print the last child element of the form element with class "form1"

//firstElementChild : to get the first child element of the current element. مش بيعمل حساب المسافات
var first = form1.firstElementChild;
console.log(first);  // to print the first child element of the form element with class "form1"

// lastElementChild : to get the last child element of the current element. مش بيعمل حساب المسافات
var last = form1.lastElementChild;
console.log(last);  // to print the last child element of the form element with class "form1"

// nextSibling : to get the next sibling element of the current element. هنا بيعمل حساب المسافات
var next = form1.nextSibling;
console.log(next);  // to print the next sibling element of the input element with type "text"

// previousSibling : to get the previous sibling element of the current element. هنا بيعمل حساب المسافات
var prev = form1.previousSibling;
console.log(prev);  // to print the previous sibling element of the input element with type "text"

// nextElementSibling : to get the next sibling element of the current element. مش بيعمل حساب المسافات
var nextt = form1.nextElementSibling;
console.log(nextt);  // to print the next sibling element of the input element with type "text"

// previousElementSibling : to get the previous sibling element of the current element. مش بيعمل حساب المسافات
var prevv = form1.previousElementSibling;
console.log(prevv);  // to print the previous sibling element of the input element with type "text"
///////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Create Element
var div50 = document.createElement("div");  // to create a new div element
// div50.id = "div50";  // to set the id of the div element
//== 
div50.setAttribute("id", "div50");// to set the id of the div element
div50.className = "div50";  // to set the class of the div element

// Create Text Node : to create a new text node
var text1 = document.createTextNode("This is a text node");  // to create a new text node
console.log(text1);  // to print the text node

// Append Child : to append a child element to the parent element
div50.appendChild(text1);  // to append the text node to the div element

console.log(div50);  // to print the div element with text node


// Adding div to webpage
var container = document.querySelector(".container");  // to get the container element with class "container"

var spanClass = document.querySelector(".class");

container.insertBefore(div50, spanClass);  // to insert the div element before the span element with class "class"

console.log(container);
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Object Creation has 3 states :

//1. Literal Notation : it is a way to create an object using a literal notation.
var person1 = {
    name: "John",
    age: 30
};
console.log(person1);  // to print the object
console.log(person1.name);  // to print the value of the property "name" of the object by using dot notation
console.log(person1["age"]);  // to print the value of the property "age" of the object by using bracket notation

//2. Instance Notation : it is a way to create an object using the constructor function.
var person2 = new Object();
person2.name = "Belal";
person2.age = 50;
console.log(person2);  // to print the object

//3. Object.create() : it is a way to create an object using the Object.create() method.
var person3 = Object.create(person2 , {
    name : {value :"Mohamed"}, 
    age : {value : 40}
}); 
// here we are creating a new object "person3" using the "person2" object as a prototype and adding new properties "name" and "age" to it.
console.log(person3);  // to print the object
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
var x; // here it is declaration without initialization and assignment

var x; // here it is redeclaration without initialization and assignment

var x = 10;  // here it is declaration and initialization with assignment

var x = 50;  // here it is redeclaration with assignment
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Default Function
function code(x , y){ // here x and y called parameters
    console.log(x * y);
}

code(2, 3);  // to call the function with arguments 2 and 3
// the 2 and 3 here called arguments and they are passed to the function as parameters.

// Function expression
var code1 = function(x, y){
    console.log(x + y);
}

code1(2, 10);  // to call the function expression with arguments 2 and 3

// Arrow function
var code2 = (x, y) => console.log(x  / y);  // here x and y called parameters

code2(10, 2);  // to call the arrow function with arguments 10 and 2
////////////////////////////////////////////////////////////////////////////////////////////////////////////////