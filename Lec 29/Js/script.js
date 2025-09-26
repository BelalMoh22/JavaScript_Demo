//1. Events : it is an action that happens in the browser
// Types of events:
// 1. Mouse events : click, dbclick, mouseenter, mouseleave,  mouse move
    // A. click : when the user clicks on an element

    // B. dbclick : when the user double clicks on an element
    
    // C. mouseenter : when the user enters an element اول ما تدخل بالماوس علي العنصر كأنه هوفر

    // D. mouseleave : when the user leaves an element اول ما تخرج من العنصر 

    // E. mousemove : when the user moves the mouse over an element طول مانا بتحرك علي العنصر
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// 2. Keyboard events : key down, key up, key press 
    // A. key press : when the user presses a key on the keyboard
    // B. key down : when the user presses a key on the keyboard هنا مش بيستني اني ارفع ايدي من علي الزرار
    // C. key up : when the user releases a key on the keyboard هنا لازم يستني اني ارفع ايدي من علي الزرار
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// 2.Loops : it is a way to repeat a block of code
// Types of loops:
// 1. for loop : it is a loop that repeats a block of code a specified number of times
    // Syntax:
        // for(initial expression ; condition ; update expression){
                //     // code to be executed
        // }

// 2. while loop : it is a loop that repeats a block of code while a specified condition is true
    // Syntax:
        // while(condition){
            //     // code to be executed
        // }

// 3. do while loop : it is a loop that repeats a block of code while a specified condition is true
    // Syntax:
        // do{
            //     // code to be executed
        // }while(condition);

// - Note : difference between while and do while loop is that do while loop will execute the code at least once even if the condition is false
// while loop is a pre-test loop because it checks the condition before executing the code .but, do while loop is a post-test loop because it executes the code first then checks the condition
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// to get an elmemnts from html to js there is many ways :
// 1. getElementById : it is a method that returns the element that has the id that you specified
// 2. getElementsByClassName : it is a method that returns an array of elements that have the class that you specified
// 3. getElementsByTagName : it is a method that returns an array of elements that have the tag that you specified
// 4. querySelector : it is a method that returns the first element that matches the specified CSS selector
// 5. querySelectorAll : it is a method that returns all the elements that match the specified CSS selector
// 6. getElementsByName : it is a method that returns an array of elements that have the name that you specified
// 7. getElementsByTagNameNS : it is a method that returns an array of elements that have the tag name and namespace that you specified
// 8. getElementsByClassNameNS : it is a method that returns an array of elements that have the class name and namespace that you specified
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

                                                //1. Mouse events
// A.click
// document.getElementById("btn").onclick = function(){
//     document.getElementById("content").innerHTML = "Hello World";
// };
//////////////////////////////////////////////////////////////////////////
// B. dbclick
// document.getElementById("btn").ondblclick = function(){
//     document.getElementById("content").innerHTML = "Hello World";
// };
//////////////////////////////////////////////////////////////////////////
// C. mouseenter
// document.getElementById("btn").onmouseenter = function(){
//     document.getElementById("content").innerHTML = "Hello World";
// };
//////////////////////////////////////////////////////////////////////////
// D. mouseleave
// document.getElementById("btn").onmouseleave = function(){
//     document.getElementById("content").innerHTML = "Hello World";
// };
//////////////////////////////////////////////////////////////////////////
// E. mousemove
// var x=0
// document.getElementById("btn").onmousemove = function(){
//     document.getElementById("content").innerHTML = x++;
// };
//////////////////////////////////////////////////////////////////////////

                                                // 2. Keyboard events
// A. keypress
// document.getElementById("input").onkeypress = function(){
//     console.log("Belal Mohamed");
// };

// B. keydown
// document.getElementById("input").onkeydown = function(){
//     console.log("Belal Mohamed");
// };

// C. keyup : best one because it need to press the key and release it to execute the function
// document.getElementById("input").onkeyup = function(){
//     console.log("Belal Mohamed");
// };
//////////////////////////////////////////////////////////////////////////////////////////////////////
                                                        // For Loop
// for(var i = 0; i <= 10; i++){
//     console.log(i);
// }
//////////////////////////////////////////////////////////////////////////////////////////////////////
                                                    // While Loop
// var x = 0;

// while(x <= 10){
//     console.log(x);
//     x++;
// } 
//////////////////////////////////////////////////////////////////////////////////////////////////////
                                                    // Do While Loop
// var x = 0;

// do{
//     console.log(x);
//     x++;
// }while(x <= 10);
//////////////////////////////////////////////////////////////////////////////////////////////////////
// bad for --> infinite loop
// for(var x=5 ; x >= 5 ; x++){
//     console.log(x);
// }
//////////////////////////////////////////////////////////////////////////////////////////////////////
// Practice 

// 1.Declaring variables

var allProducts = document.querySelectorAll(".products li");

var div = document.querySelector("#content-one");

var button = document.querySelector("#price");

var totalPrice = 0;

// 2. 
allProducts.forEach(function(product){ // forEach is a method that takes a function as an argument and executes it for each element in the array.
    product.onclick = function(){
        div.innerHTML += product.textContent + ", " // textContent is a property that returns the text content(المحتوي النصي للعنصر ده)of the element

        if(div.innerHTML != ""){
            button.style.display = "block"; // element.style.property : this is a property that returns the style of the element that you specified
            button.style.background = "red";
            button.style.color = "white";
            button.style.padding = "20px";
            button.style.borderRadius = "5px";
            button.style.width="300px";
        }

        // totalPrice += parseInt(product.getAttribute("price")); 
        // getAttribute() is a method that returns the value of the attribute in HTML that you specified
        // parseInt() is a function that converts a string to a number
        // or
        totalPrice += +(product.getAttribute("price")); // + is a unary operator that converts a string to a number

    }
})

//3. 
    button.onclick = function(){
        console.log("Total Price: " +totalPrice);
    }
/////////////////////////////////////////////////////////////////////////
