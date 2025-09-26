/*
28.BOM(Browser Object Model): it is a set of APIs in JavaScript that allows web developers to manipulate the browser.
-It provides access to the browser's window, navigation, location, and other related properties and methods.
-It provides methods for creating and manipulating the document object model (DOM).
    Types of BOM objects:
        -window: represents the browser window.
        -location: represents the current URL of the document.
        -history: provides methods for manipulating the browser history.
        -navigator: provides information about the browser and the user agent.
        -screen: provides information about the screen size and color depth.
        -document: represents the HTML document.
        -XMLHttpRequest: provides an API for creating HTTP requests.
        -Web Storage API: provides a way to store data locally in the user's browser.
        -Web SQL Database API: provides a way to store data in a relational database inside the user's browser.
        -Web Crypto API: provides a way to encrypt and decrypt data using cryptographic algorithms.
        -Web Workers API: provides a way to run scripts in background threads.
        and many More...

        1.window object:
            -The window object represents the browser window and contains properties and methods for manipulating it.
            -It has several properties such as :
                -window.document: returns the document object, which represents the HTML document.
                -window.innerHeight: returns the height of the window's content area.
                -window.innerWidth: returns the width of the window's content area.
                -window.outerHeight: returns the total height of the window, including toolbars/scrollbars.
                -window.outerWidth: returns the total width of the window, including toolbars/scrollbars.]
                -window.screenX: returns the horizontal coordinate of the window relative to the screen.
                -window.screenY: returns the vertical coordinate of the window relative to the screen.
                -window.scrollX: returns the horizontal scroll position of the window.
                -window.PageXOffset: returns the horizontal scroll position of the document.
                -window.scrollY: returns the vertical scroll position of the window.
                -window.pageYOffset: returns the vertical scroll position of the document.
                -window.scrollBy(x, y ||options): scrolls the window by the specified number of pixels.
                -window.scrollTo(x, y ||options): scrolls the window to the specified position.
                -window.resizeBy(x, y ||options): resizes the window by the specified number of pixels.
                -window.resizeTo(x, y ||options): resizes the window to the specified dimensions.
                -window.stop : stops the window from loading.
                - window.print : prints the current document.
                - window.focus : sets the focus on the window.
                -window.location: returns the current URL of the document.
                -window.history: returns the history object, which provides methods for manipulating the browser history.

                -window.open(url, name, features) : opens a new browser window with the specified URL, name, and features.
                -window.close(): closes the current browser window.

        2.location object:
            -The location object represents the current URL of the document and contains properties and methods for manipulating it.
            -It has several properties such as :
                -location.href: returns the current URL of the document Get / Set[URL || Hash || File || Mail]
                -location.protocol: returns the protocol of the current URL (http, https, ftp, etc.).
                -location.host: returns the host name and port number of the current URL.
                -location.hostname: returns the host name of the current URL.
                -location.port: returns the port number of the current URL.
                -location.pathname: returns the path name of the current URL.
                -location.search: returns the query string of the current URL.
                -location.hash: returns the hash value of the current URL.
                -location.assign(url): loads the specified URL in the current window.
                -location.replace(url): replaces the current URL with the specified URL.
                -location.reload(): reloads the current URL.
                -location.toString(): returns the current URL as a string.
                -location.protocol: returns the protocol of the current URL (http, https, ftp, etc.).

        3.history object:
            -The history object provides methods for manipulating the browser history.
            -It has several methods such as :
                -history.back(): loads the previous URL in the history.
                -history.forward(): loads the next URL in the history.
                -history.go(offset): loads the URL at the specified offset from the current URL in the history.
                -history.pushState(state, title, url): adds a new entry to the browser history with the specified state object, title, and URL.
                -history.replaceState(state, title, url): updates the current entry in the browser history with the specified state object, title, and URL.

        4.LocalStorage object:
            -The localStorage object provides a way to store data locally in the user's browser.
            -It has several methods such as :
                -localStorage.setItem(key, value): sets the value of the specified key in the localStorage.
                -localStorage.getItem(key): returns the value of the specified key in the localStorage.
                -localStorage.removeItem(key): removes the specified key from the localStorage.
                -localStorage.clear(): removes all the data from the localStorage.
                -localStorage.key(index): returns the key at the specified index in the localStorage.
        
        5.SessionStorage object: 
            -The sessionStorage object provides a way to store data for a single session in the user's browser.
            -It has several methods such as :
                -sessionStorage.setItem(key, value): sets the value of the specified key in the sessionStorage.
                -sessionStorage.getItem(key): returns the value of the specified key in the sessionStorage.
                -sessionStorage.removeItem(key): removes the specified key from the sessionStorage.
                -sessionStorage.clear(): removes all the data from the sessionStorage.
                -sessionStorage.key(index): returns the key at the specified index in the sessionStorage.
*/
//=======================================================================================================================
console.log("%cWindow Object Properties and Methods" , "font-size: 20px");
// alert(): displays a message in a dialog box.
// console.log("%c window.alert()" , "font-size: 18px");
// window.alert("Hello World!");

// confirm(): displays a dialog box with a message and two buttons, OK and Cancel.
console.log("%c window.confirm()" , "font-size: 18px");
// var result = window.confirm("Are you sure?");
// console.log(result); // returns true if OK is clicked, false if Cancel is clicked.
// if (result==true) {
//     console.log("Delete it!");
// }else{
//     console.log("Cancel it!");
// }

// prompt(): displays a dialog box that prompts the user to enter some text.
// console.log("%c window.prompt()" , "font-size: 18px");
// var name = window.prompt("What is your name?");
// console.log(name); // returns the entered text, or null if the user cancels the prompt.
//===========================================================================================================================================
// setTimeout(Function , Time in Milliseconds , Additional Parameters): executes a function or evaluates an expression after a specified number of milliseconds only onceeeee.
// clearTimeout(TimeoutID): clears a timeout previously set with setTimeout().
console.log("%c SetTimeout() and ClearTimeout() Methods" , "font-size: 18px");

// setTimeout(function(){
//     console.log("Hello World!");
// }, 3000); // executes the function after 3 seconds.

function sayMessage() {
    console.log("I am a message!");
}

// setTimeout(sayMessage, 2000); // executes the sayMessage function after 2 seconds.

// set timeout with additional parameters
function sayMessageWithParam(user) {
    console.log("Hello " + user + "!");
}

// setTimeout(sayMessageWithParam, 4000, "John"); // executes the sayMessageWithParam function after 4 second, passing "John" as an additional parameter.

// clearTimeout(timeoutID): clears a timeout previously set with setTimeout().
// var timeoutID = setTimeout(function(){
//     console.log("Hello World!");
// }, 5000);

let btn = document.querySelector(".stop")

// btn.onclick = function(){
//     clearTimeout(timeoutID); // clears the timeout when the button is clicked.
// }

// setInterval(Function , Time in Milliseconds , Additional Parameters): repeatedly executes a function or evaluates an expression at specified intervals.
// clearInterval(IntervalID): clears a interval previously set with setInterval().
console.log("%c SetInterval() and ClearInterval() Methods" , "font-size: 18px");

// setInterval(function() {
//     console.log("Message");
// },1000) // executes the function every 1 second.

// setInterval(sayMessage , 2000); // executes the sayMessage function every 2 seconds.

// set timeout with additional parameters
// setInterval(sayMessageWithParam , 4000, "John");

// let div = document.querySelector(".five");

// function countDown(){
//     div.innerHTML -= 1;
//         if(div.innerHTML == 0){
//             clearInterval(counter)
//         }
// }

// let counter = setInterval(countDown, 2000);
//===========================================================================================================================================
// location object:
console.log("%c Location Object" , "font-size: 18 px");
console.log(location);

//href: returns the current URL of the document and Get / Set[URL || Hash || File || Mail]
console.log("%c location.href" , " font-size: 16px");
console.log(location.href);

// location.href = "https://www.google.com"; // sets the current URL of the document to "https://www.google.com".
// console.log(location.href);

// hash: returns the hash value of the current URL.
console.log("%c location.hash" , " font-size: 16px");
// location.hash = "/#sec02";

// host : returns the host name and port number of the current URL.
console.log("%c location.host" , " font-size: 16px");
console.log(location.host);

// hostname: returns the host name of the current URL.
console.log("%c location.hostname" , " font-size: 16px");
console.log(location.hostname);

// protocol: returns the protocol of the current URL (http, https, ftp, etc.).
console.log("%c location.protocol" , " font-size: 16px");
console.log(location.protocol);

// port: returns the port number of the current URL.
console.log("%c location.port" , " font-size: 16px");
console.log(location.port);

// reload(): reloads the current URL.
console.log("%c location.reload()" , " font-size: 16px");
// location.reload();

// replace(url): replaces the current URL with the specified URL.
console.log("%c location.replace(url)" , " font-size: 16px");
//  location.replace("https://www.google.com"); // here it will replace the current URL with "https://www.google.com" and remove that will replaced from the history.

// assign(url): loads the specified URL in the current window.
console.log("%c location.assign(url)" , " font-size: 16px");
// location.assign("https://www.google.com"); // here it will replace the current URL with "https://www.google.com" but it will not remove that will replaced from the history.
//==============================================================================================================================================================================
// window Open and Close Methods:
console.log("%c Window Open and Close Methods" , "font-size: 18px");
// window.open(url, name, features): opens a new browser window with the specified URL, name, and features.
console.log("%c window.open(url, name, features)" , "font-size: 16px");

// var newWindow = window.open("https://www.google.com", "newWindow", "width:400, height=400 , left=200 , top =100"); // here it will open a new browser window with the URL "https://www.google.com" and name "newWindow" in a blank page


// newWindow.close(): closes the new browser window.
// console.log("%c newWindow.close()" , "font-size: 16px");
// setInterval(function(){
//     newWindow.close();
// }, 2000); // here it will close the new browser window after 2 seconds.
//=============================================================================================================
// history object:
console.log("%c History Object" , "font-size: 18px");
console.log(history);
//history.length: returns the number of entries in the browser history.
console.log("%c history.length" , "font-size: 16px");
console.log(history.length);
// back(): loads the previous URL in the history.
console.log("%c history.back()" , "font-size: 16px");
// history.back();
// forward(): loads the next URL in the history.
console.log("%c history.forward()" , "font-size: 16px");
// history.forward();
// go(offset): loads the URL at the specified offset from the current URL in the history.
console.log("%c history.go(offset)" , "font-size: 16px");
// history.go(-1); // here it will go back to the previous URL from the current URL in the history if I enter positive number so it will GO forward
//===============================================================================================================================================================
//window.stop
console.log("%c window.stop" , "font-size: 18px");
// window.stop(); // it will stop the loading of the current page.

// window.print: prints the current document.
console.log("%c window.print" , "font-size: 18px");
// window.print(); // it will print the current document.

// window.focus: sets the focus on the window.
// let myNewWindow = window.open("https://www.google.com", "", "width:500, height=500"); // here it will open a new browser window with the URL "https://www.google.com" and name "newWindow" in a blank page
console.log("%c myNewWindow.focus()" , "font-size: 16px");
// myNewWindow.focus(); // here it will set the focus on the new browser window.

// scrollTo : scrolls the window to the specified position.
console.log("%c window.scrollTo(x, y)" , "font-size: 18px");
// window.scrollTo(1000, 2000); // here it will scroll the window to the position x=1000 and y=2000.
// NOte ScrollTo == Scroll 
//or
// window.scrollTo({
//     left : 2000,
//     top : 1000,
//     behavior : "smooth" // here it will scroll smoothly.
// })

// scrollBy : scrolls the window by the specified number of pixels.
console.log("%c window.scrollBy(x, y)" , "font-size: 18px");
// window.scrollBy(100, 200); // here it will scroll the window by 100 pixels in x-axis and 200 pixels in y-axis.
// window.scrollBy(1000, 2000);// here it will scroll the window by 1000 pixels plus the current position in x-axis and 2000 pixels in y-axis plus the current position in y-axis.
//================================================================================================================================================================================================
// ScrollToTop Practice
console.log("%c ScrollToTop Practice" , "font-size: 18px");

console.log(window.pageYOffset === window.scrollY) // true

let up =document.querySelector(".up");

window.onscroll = function(){
    if(window.pageYOffset >= 600){
        up.style.display = "block";
    }else {
        up.style.display = "none";
    }
}

up.onclick = function(){
    window.scrollTo({
        top : 0,
        behavior : "smooth"
    })
}
//=============================================================================================================
// LocalStorage : type of LocalStorage is object
// console.log("%c LocalStorage" , "font-size: 18px");
// //setitem(key, value): sets the value of the specified key in the localStorage.
// window.localStorage.setItem("color", "#F00"); // sets the value of the key "color" to "#F00" in the localStorage.
// console.log(window.localStorage); // returns the value of the specified key in the localStorage.


// //adding without setItem
// window.localStorage.fontWeight = "bold";
// //or
// window.localStorage['fontSize']= "20px";

// //key(index): returns the key at the specified index in the localStorage.  
// console.log("%c window.localStorage.key(index)" , " font-size: 16px");
// console.log(window.localStorage.key(0)); // returns the first key in the localStorage.

// //getItem(key): returns the value of the specified key in the localStorage.
// console.log("%c window.localStorage.getItem(key)" , " font-size: 16px");
// console.log(window.localStorage.getItem("color")); // returns the value of the key "color" in the localStorage.
// console.log(window.localStorage.color);
// console.log(window.localStorage["color"]);

// //removeItem(key): removes the specified key from the localStorage.
// console.log("%c window.localStorage.removeItem(key)" , " font-size: 16px");
// window.localStorage.removeItem("color"); // removes the key "color" from the localStorage.

// // Set color in page :
// document.body.style.backgroundColor = window.localStorage.getItem("color");

//clear()
console.log("%c window.localStorage.clear()" , " font-size: 16px");
// window.localStorage.clear(); // removes all the items from the localStorage.
//===================================================================================================================
// LocalStorage Practice
let lis = document.querySelectorAll("ul li");
var bigDiv = document.querySelector(".div2");

if(window.localStorage.getItem("color")){
    // Add Color to div
    bigDiv.style.backgroundColor = window.localStorage.getItem("color");
    // Remove Active from all li
        lis.forEach(function(li){
            li.classList.remove("active");
        });

        // Add Active to current li
        document.querySelector(`[data-color="${window.localStorage.getItem("color")}"]`).classList.add("active");
}

lis.forEach(function(li){
    li.addEventListener("click", function(e){
        // Remove Active from all li
        lis.forEach(function(li){
            li.classList.remove("active");
        });

        // Add Active to current li
        e.currentTarget.classList.add("active");

        // Set color in localStorage
        window.localStorage.setItem("color", e.currentTarget.dataset.color);

        // Set color in page
        bigDiv.style.backgroundColor = e.currentTarget.dataset.color;
    })
})
//======================================================================================================================
// SessionStorage : type of SessionStorage is object
console.log("%c SessionStorage" , "font-size: 18px");
// //setitem(key, value): sets the value of the specified key in the sessionStorage.
window.sessionStorage.setItem("color", "#F00"); // sets the value of the key "color" to "#F00" in the sessionStorage.
//=============================================================================================================================
