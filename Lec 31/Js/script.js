/*
1.AJAX : Asynchronous Javascript and XML
    - AJAX is not a programming language but it is a set of existing technologies.
    - AJAX helps JavaScript to request data from a server asynchronously without interfering with the existing page.
    - AJAX uses XMLHttpRequest object to request data from a server.
    - AJAX helps to create more user-friendly and faster web applications.
    - AJAX is a technology that allows us to send and receive data from a server asynchronously without reloading the page.

    -XMLHttpRequest is a built-in browser object that allows us to make HTTP requests to a server.
        -methods of XMLHttpRequest object:
            -open(method,url,async) : open a connection to a server
            -send() : send a request to a server
            -setRequestHeader() : set the request header
            -getResponseHeader() : get the response header
            -getAllResponseHeaders() : get all the response headers
            -abort() : abort the request

        -readyState : is a property of XMLHttpRequest object that returns the state of the request
            states of reedyState:
                0 : request not initialized
                1 : server connection established هنا انا جهزته و بعته
                2 : request received هنا وصل السرفر
                3 : processing request هنا السيرفر يعمل على البيانات
                4 : request finished and response is ready

        -status : is a property of XMLHttpRequest object that returns the status of the request
            status codes:
                200 : OK
                403 : Forbidden هنا الموقع ممنوع انك تدخله
                404 : Not Found هنا الموقع حاصل فيه مشكله و ساقط
                500 : Internal Server Error
                401 : Unauthorized
                400 : Bad Request
                503 : Service Unavailable
                504 : Gateway Timeout
                505 : HTTP Version Not Supported
                502 : Bad Gateway
                501 : Not Implemented
                and so on ....

        -onreadystatechange : is a property of XMLHttpRequest object that returns the state of the request 

        -Methods that dealing with data: GET POST DELETE
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
2.Mehtods : is a function that is associated with an object.
    A.String Methods:
        -charAt() : returns the character at the specified index
        -charCodeAt() : returns the unicode of the character at the specified index
        -concat() : joins two or more strings and returns a new string
        -indexOf() : returns the index of the first occurrence of a specified value in a string
        -lastIndexOf() : returns the index of the last occurrence of a specified value in a string
        -match() : searches a string for a match against a regular expression, and returns the matches
        -replace() : searches a string for a specified value, or a regular expression, and returns a new string where the specified values are replaced
        -search() : searches a string for a specified value, or regular expression, and returns the position of the match
        -slice() : extracts a part of a string and returns a new string
        == -substr() : extracts a number of characters from a string, starting at a specified index, and returns the extracted parts in a new string 
        == -substring() : extracts a number of characters from a string, between two specified indices, and returns the extracted parts in a new string
        -split() : splits a string into an array of substrings form the specified separator that i choose it and returns the new array
        -toLowerCase() : converts a string to lowercase letters
        -toUpperCase() : converts a string to uppercase letters
        -trim() : removes whitespace from both ends of a string
        -valueOf() : returns the primitive value of a string object
        -toString() : returns a string representing the specified object
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
*/
// AJAX : Asynchronous Javascript and XML

// function request(){
//     var req = new XMLHttpRequest(); // 1.create a new XMLHttpRequest object
//     console.log(req);               
// }
// request();

// GET Data from server
function getData(){
    var req = new XMLHttpRequest();
    req.onreadystatechange = function(){ // onreadystatechange is a property of XMLHttpRequest object that returns the state of the request
        if(this.readyState == 4 && this.status == 200){
            // this : is a reference to the XMLHttpRequest object
            console.log(JSON.parse(this.responseText)); // responseText is a property of XMLHttpRequest object that returns the response data from the server
            // document.getElementById("content").innerHTML = this.responseText; // print in the page
        }
    }
    req.open("GET","https://jsonplaceholder.typicode.com/posts",false); // open a connection to a server
    // false : is a parameter that tells the browser to send the request synchronously but
    // if it true : the browser will send the request asynchronously
    // synchronous : means that the browser will wait for the response from the server before it can continue
    // asynchronous : means that the browser will not wait for the response from the server before it can continue

    req.send(); // send a request to a server
}
getData();
////////////////////////////////////////////////////////////////////////////////////////////////////////
// A. String Methods:

var str= "Welcome Belal";

if (str.indexOf("Belal") != -1) {
    console.log("Yes, Belal is in the string");
} else {
    console.log("No, Belal is not in the string");
}

console.log(str.charAt(0)); // W
console.log(str.charCodeAt(0)); // 87
console.log(str.concat(" to our website")); // Welcome Belal to our website
console.log(str.indexOf("l")); // 2
console.log(str.lastIndexOf("l")); // 12
console.log(str.match("l")); // l
console.log(str.replace("l", "L")); // WeLcome Belal
console.log(str.search("l")); // 2
console.log(str.slice(0, 5)); // Welco
console.log(str.split(" ")); // [ 'Welcome', 'Belal' ]
console.log(str.substr(0, 5)); // Welco
console.log(str.substring(0, 5)); // Welco
console.log(str.toLowerCase()); // welcome belal
console.log(str.toUpperCase()); // WELCOME BELAL

var str1= "                                                               Belal"
console.log(str1); //                                                                 Belal
console.log(str1.trim()); // Welcome Belal