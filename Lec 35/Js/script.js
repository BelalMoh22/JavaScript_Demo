/*
1.BOM(Browser Object Model) : navigator, screen, location, history, etc.
* BOM is a collection of objects in a web page that provide information about the browser and the user agent. 
* It provides access to the browser window, location, history, and other browser features. 
* BOM is an object that is available in the global scope of a web page.  
    // A.Window Object :
        * The window object represents the browser window and contains properties and methods for manipulating the window. 
        * It is the top-level object in the BOM and provides access to the other objects in the BOM. 
        * It is also the default object for the global scope. 
        * It can be accessed using the window property of the global scope. 
        * It provides methods and properties for manipulating the window, such as resizeTo(), resizeBy(), moveTo(), and moveBy(). 

        *Methodes and Properties of Window Object:
            * alert() : Displays an alert box with a message.
            * confirm() : Displays a dialog box with a message and two buttons, OK and Cancel.
            * prompt() : Displays a dialog box that prompts the user to enter some text.
            * innerHeight : Returns the height of the window (viewport). -> it changes with the window size.
            * innerWidth : Returns the width of the window (viewport). -> it changes with the window size.
            * outerHeight : Returns the total height of the window, including toolbars/scrollbars.
            * outerWidth : Returns the total width of the window, including toolbars/scrollbars.
            * scrollX : Returns the horizontal scroll position of the window.
            * scrollY : Returns the vertical scroll position of the window.
            * screenX : Returns the horizontal coordinate of the window relative to the screen.
            * screenY : Returns the vertical coordinate of the window relative to the screen.
            * screenLeft : Returns the horizontal coordinate of the window relative to the screen.
            * screenTop : Returns the vertical coordinate of the window relative to the screen.
            * close() : Closes the current window.
            * focus() : Sets the focus to the current window.
            * blur() : Removes the focus from the current window.
            * print() : Prints the current window.
            * resizeTo() : Resizes the current window to a specified width and height.
            * resizeBy() : Resizes the current window by a specified width and height.
            * moveTo() : Moves the current window to a specified position on the screen.
            * moveBy() : Moves the current window by a specified position on the screen.
            * setTimeout() : Executes a function or evaluates an expression after a specified number of milliseconds.
            * clearTimeout() : Cancels a timeout previously set with setTimeout().
            * setInterval() : Executes a function or evaluates an expression at specified intervals.
            * clearInterval() : Cancels a timeout previously set with setInterval().
            * getSelection() : Returns a Selection object representing the current selection.
            * screen : Returns a Screen object that provides information about the screen.
            * location : Returns a Location object that provides information about the current URL.
            * history : Returns a History object that provides information about the browser history.
            * navigator : Returns a Navigator object that provides information about the browser and the user agent.
            * clientInformation : Returns a ClientInformation object that provides information about the browser's client.
//======================================================================================================================================
    B.Screen Object :
        * The Screen object provides information about the screen, such as the width and height of the screen, the color depth, and the pixel density. 
        * It can be accessed using the screen property of the window object. 

        *Methodes and Properties of Screen Object:
            * height : Returns the total height of the screen. -> here it includes the bars at the top
            * width : Returns the total width of the screen. -> it doesn't changes with the window size.
            * availHeight : Returns the available height of the screen.-> here after subtract the bars at the top and bottom
            * availWidth : Returns the available width of the screen.-> it doesn't changes with the window size.
            * colorDepth : Returns the color depth of the screen.
            * pixelDepth : Returns the pixel depth of the screen.
            * left : Returns the horizontal coordinate of the screen relative to the screen.
            * top : Returns the vertical coordinate of the screen relative to the screen.
            * orientation : Returns the orientation of the screen (landscape or portrait).
            * mozLockOrientation() : Locks the orientation of the screen to a specific orientation.
            * mozUnlockOrientation() : Unlocks the orientation of the screen.
            * mozMatchMedia() : Returns a MediaQueryList object representing a media query.
            * mozRequestAnimationFrame() : Schedules a function to be called before the next repaint.
            * mozCancelAnimationFrame() : Cancels a requestAnimationFrame() call.
            * mozSetMessageHandler() : Sets a message handler for a given message type.
            * mozPostMessage() : Posts a message to another window or worker.
            * mozIndexedDB() : Returns a MozIndexedDB object that provides access to IndexedDB.
//=======================================================================================================
    C.Location Object :
        * The Location object provides information about the current URL, such as the protocol, hostname, port, path, and search parameters. 
        * It can be accessed using the location property of the window object. 

        *Methodes and Properties of Location Object:
            * href : Returns the entire URL.
            * protocol : Returns the protocol of the URL (http, https, ftp, etc.).
            * host : Returns the hostname and port of the URL.
            * hostname : Returns the hostname of the URL.
            * port : Returns the port of the URL.
            * pathname : Returns the path of the URL.
            * search : Returns the search parameters of the URL.
            * hash : Returns the hash value of the URL.
            * assign() : Changes the current URL to the specified URL and it will add the new URL to the history without removing the previous URL.
            * reload() : Reloads the current URL.
            * replace() : Replaces the current URL with the specified URL and it will remove the link that replaced it from the history.
            * toString() : Returns the URL as a string.
//=============================================================================================================================================================================
    D.History Object :
        * The History object provides information about the browser history, such as the number of entries, the current index, and the previous and next entries. 
        * It can be accessed using the history property of the window object. 

        * Methodes and Properties of History Object:
            * length : Returns the number of entries in the history.
            * state : Returns the state object associated with the current entry.
            * back() : Goes to the previous entry in the history.
            * forward() : Goes to the next entry in the history.
            * go() : Goes to the specified entry in the history.
            * pushState() : Adds a new entry to the history with the specified state object.
            * replaceState() : Replaces the current entry in the history with the specified state object.
//===============================================================================================================
    E.Navigator Object :
        * The Navigator object provides information about the browser and the user agent, such as the platform, language, and user agent string. 
        * It can be accessed using the navigator property of the window object. 

        *Methodes and Properties of Navigator Object:
            * appCodeName : Returns the code name of the browser.
            * appName : Returns the name of the browser.
            *  appVersion : Returns the version of the browser.
            * platform : Returns the platform of the browser.
            * userAgent : Returns the user agent string of the browser.
            * language : Returns the language of the browser.
            * languages : Returns an array of languages supported by the browser.
            * onLine : Returns a boolean value indicating whether the browser is online or offline.
            * cookieEnabled : Returns a boolean value indicating whether cookies are enabled in the browser.
*/
//==========================================================================================================
//Window Object Methods and Properties:
console.log("%c innerHeight and innerWidth" , "font-size:20px");
console.log("Inner Height: " , window.innerHeight);
console.log("Inner Width: " , window.innerWidth);
//===========================================================================
// window.open(url, name, features) : Opens a new window or tab with the specified URL.
// console.log("%c window.open() " , "font-size:20px");
// var btn1 = document.getElementById("openFb");
// var btn2 = document.getElementById("openG");
// // window.close() : Closes the current window.
// var btn3 = document.getElementById("closeFb");
// var btn4 = document.getElementById("closeG");
// let x;
// // let openG;

// function openFacebook(){
//     x = window.open("https://www.facebook.com","title1", "width=400 , height=400");
// }

// btn1.onclick = openFacebook;

// function openGoogle(){
//     openG = window.open("https://www.google.com","title2", "");
// }

// btn2.onclick = openGoogle;

// function closeFacebook(){
//     if (x && !x.closed) {
//         x.close();
//     } else {
//         alert("Facebook window is already closed or wasn't opened via button.");
//     }
// }

// btn3.onclick = closeFacebook;

// function closeGoogle(){
//     if (openG && !openG.closed) {
//         openG.close();
//     } else {
//         alert("Google window is already closed or wasn't opened via button.");
//     }
// }

// btn4.onclick = closeGoogle;

//===================================================================================================================
//Screen Object Methods and Properties:
console.log("%c Screen Object Methods and Properties: " , "font-size:20px");
console.log("Screen Height: " , screen.height);
console.log("Screen Width: " , screen.width);
console.log("Screen Available Width: ", screen.availWidth);
console.log("Screen Available Height: ", screen.availHeight);
//=============================================================================================================================
// location Object Methods and Properties:
console.log("%c Location Object Methods and Properties: " , "font-size:20px")
//href
console.log("href: " , location.href);
//protocol
console.log("protocol: " , location.protocol)
//and so on...
//===============================================================================================
// Navigator Object Methods and Properties:
console.log("%c Navigator Object Methods and Properties: " , "font-size:20px");
console.log("App Code Name: " , navigator.appCodeName);
console.log("App Name: " , navigator.appName);
console.log("App Version: " , navigator.appVersion);
console.log("Platform: " , navigator.platform);
console.log("User Agent: " , navigator.userAgent);
console.log("Language: " , navigator.language);
console.log("Languages: " , navigator.languages);
console.log("Online: " , navigator.onLine);
//===========================================================================================