/*
27. DOM (Document Object Model) : 
    - The DOM is a programming interface for web documents.
    - It represents the structure of a document as a tree of objects.
    - Each object corresponds to a part of the document, such as elements, attributes, and text.
    - The DOM allows programming languages to manipulate the structure, style, and content of web pages dynamically.
    - It provides methods to access and modify elements, attributes, and text within the document.
    - The DOM is language-agnostic, meaning it can be manipulated using various programming languages, with JavaScript being the most common.
    - The DOM is essential for creating interactive and dynamic web applications. 

    1.DOM Selection Methods:
        - `document.getElementById(id)`: Returns the element with the specified ID.
        - `document.getElementsByTagName(tagName)`: Returns a collection of all elements with the specified tag name.
        - `document.getElementsByClassName(className)`: Returns a collection of all elements with the specified class name.
        - `document.querySelector(selector)`: Returns the first element that matches the specified CSS selector.
        - `document.querySelectorAll(selector)`: Returns a collection of all elements that match the specified CSS selector
        - `element.parentNode`: Returns the parent element of an element.
        - `element.children`: Returns a collection of an element's child elements.
        - `closest(selector)`: Selects the closest ancestor of an element that matches a CSS selector.
        - `title` : Returns the title of the webpage
        -`body` : Returns the body of the webpage
        - `forms`: Returns a collection of all forms in the document.
        -`links` : Returns a collection of all links in the document.
        -`images`: Returns a collection of all images in the document.
        - `scripts`: Returns a collection of all script elements in the document.
        - `head`: Returns the head element of the document.
        - `documentElement`: Returns the root element of the document (usually the `<html>` element).
        - `document`: Represents the entire document and provides access to its properties and methods.
        - `activeElement`: Returns the currently focused element in the document.
        - `defaultView`: Returns the window object associated with the document.
        - `styleSheets`: Returns a collection of all stylesheets in the document.
        - `documentURI`: Returns the URI of the document.
        - `documentElement`: Returns the root element of the document (usually the `<html>` element).
        - `getElementsByName(name)`: Selects elements by their name attribute.
//====================================================================================================
    2. DOM Manipulation Methods:   
        - `createTextNode(text)`: Creates a new text node with the specified text.
        - `createComment(data)`: Creates a new comment node with the specified data.
        - `createElement(tagName)`: Creates a new element with the specified tag name.
        - `appendChild(child)`: Appends a child element to a parent element.
        - `removeChild(child)`: Removes a child element from a parent element.
        - `replaceChild(newChild, oldChild)`: Replaces an old child element with a new child element.
        - `classList.add(className)`: Adds a class to an element's class list.
        - `classList.remove(className)`: Removes a class from an element's class list.
        - `classList.toggle(className)`: Toggles a class in an element's class list.
        -`innerHTML`: Gets or sets the HTML content of an element.
        - `textContent`: Gets or sets the text content of an element.
        - `outerHTML`: Gets or sets the HTML content of an element including its children.
        - `insertAdjacentHTML(position, text)`: Inserts HTML at a specified position relative to an element.

        A. DOM Check Attributes:
            - `hasAttribute(name)`: Checks if an element has a specified attribute.
            - `hasChildNodes()`: Checks if an element has any child nodes.
            - `hasAttributes()`: Checks if an element has any attributes.
            - `replaceWith(newNode)`: Replaces an element with a new node.
            - `cloneNode(deep)`: Creates a copy of an element, optionally including its children.
            - `removeAttribute(name)`: Removes a specified attribute from an element.
            - `getAttributeNames()`: Returns a list of all attribute names of an element.
            - `getAttribute(name)`: Gets the value of an attribute on an element.
            - `setAttribute(name, value)`: Sets the value of an attribute on an element.
            - `getBoundingClientRect()`: Returns the size and position of an element relative to the viewport.
            - `offsetWidth`: Returns the width of an element, including padding and border.
        
        B. DOM Create Elements :
            - `createElement(tagName)`: Creates a new element with the specified tag name.
            - `createTextNode(text)`: Creates a new text node with the specified text.
            - `createComment(data)`: Creates a new comment node with the specified data.
            - `createDocumentFragment()`: Creates a new document fragment.
            - createAttribute(name, value)`: Sets the value of an attribute on an element.
            - appendChild(child) : Appends a child element to a parent element.

        C. DOM [Deal with Children]
            - `appendChild(child)`: Appends a child element to a parent element.
            - `removeChild(child)`: Removes a child element from a parent element.
            - `replaceChild(newChild, oldChild)`: Replaces an old child element with a new child element.
            - `insertBefore(newChild, referenceChild)`: Inserts a new child element before a reference child element.
            - `cloneNode(deep)`: Creates a copy of an element, optionally including its children.
            -children : Returns a live HTMLCollection of an element's child elements.
            - firstElementChild : Returns the first child element of an element.
            - lastElementChild : Returns the last child element of an element.
            - childNodes : Returns a live NodeList of an element's child nodes.
            - firstChild : Returns the first child node of an element.
            - lastChild : Returns the last child node of an element.
            - nextSibling : Returns the next sibling node of an element.
            - previousSibling : Returns the previous sibling node of an element.
            - parentNode : Returns the parent node of an element.
            - parentElement : Returns the parent element of an element.
            - nextElementSibling : Returns the next sibling element of an element.
            - previousElementSibling : Returns the previous sibling element of an element.
            - childElementCount : Returns the number of child elements an element has.
//====================================================================================================
    3. DOM Events:
        - `addEventListener(type, listener, options)`: Attaches an event listener to an element.
        - `removeEventListener(type, listener, options)`: Removes an event listener from an element.
        - `dispatchEvent(event)`: Dispatches an event to an element.
        - `on<event> = function() {}`: Sets an event handler for a specific event.
        - `event.target`: Returns the element that triggered the event.
        - `event.type`: Returns the type of event.
        - `event.preventDefault()`: Prevents the default behavior of an event.
        - `event.stopPropagation()`: Stops the propagation of an event.
        - `event.stopImmediatePropagation()`: Stops the propagation of an event to other event listeners.
        - `event.currentTarget`: Returns the current element that is handling the event.
        - `event.relatedTarget`: Returns the element related to the current event.
        - `event.clientX`: Returns the x-coordinate of the mouse pointer in the document.
        - `event.clientY`: Returns the y-coordinate of the mouse pointer in the document.
        - `event.pageX`: Returns the x-coordinate of the mouse pointer in the viewport.
        - `event.pageY`: Returns the y-coordinate of the mouse pointer in the viewport.
        - `event.which`: Returns the button that was clicked (if any).
        - `event.keyCode`: Returns the key code of the key that was pressed.
        - `event.altKey`: Returns true if the alt key was pressed.
        - `event.ctrlKey`: Returns true if the control key was pressed.
        - `event.shiftKey`: Returns true if the shift key was pressed.
        - `event.metaKey`: Returns true if the meta key was pressed.
        - `event.button`: Returns the button that was clicked (if any).
        - `event.buttons`: Returns which mouse buttons were pressed.
        - `event.which`: Returns the button that was clicked (if any).
        - `event.touches`: Returns a list of touch objects representing all current touch points.
        - `event.changedTouches`: Returns a list of touch objects representing all current touch points that changed.
        - `event.targetTouches`: Returns a list of touch objects representing all current touch points that are on the target element.
        - `event.layerX`: Returns the x-coordinate of the mouse pointer relative to the current layer.
        - `event.layerY`: Returns the y-coordinate of the mouse pointer relative to the current layer.
        - `event.offsetX`: Returns the x-coordinate of the mouse pointer relative to the target element.
        - `event.offsetY`: Returns the y-coordinate of the mouse pointer relative to the target element.
        - `event.movementX`: Returns the horizontal movement of the mouse pointer.
        - `event.movementY`: Returns the vertical movement of the mouse pointer.
        - `event.getModifierState(key)`: Returns true if the specified modifier key is active.
        - `event.detail`: Returns a value that indicates how many times the mouse button was clicked.
        - `event.dataTransfer`: Returns a DataTransfer object that contains data about the drag-and-drop operation.
        - `event.dataTransfer.getData(format)`: Returns the data associated with the specified data format.
        - `event.dataTransfer.setData(format, data)`: Sets the data associated with the specified data format.
        - `event.dataTransfer.setDragImage(image, x, y)`: Sets the image to be used for the drag operation.
        - `event.dataTransfer.dropEffect`: Returns the drop effect that the user is requesting.
        - `event.dataTransfer.effectAllowed`: Returns the drop effects that are allowed for the drag operation.
    
        A. Mouse Events:
            - `click`: Fires when the user clicks on an element.
            - `dblclick`: Fires when the user double-clicks on an element.
            - `mousedown`: Fires when the user presses a mouse button on an element.
            - `mouseup`: Fires when the user releases a mouse button on an element.
            - `mousemove`: Fires when the user moves the mouse over an element.
            - `mouseover`: Fires when the user moves the mouse over an element.
            - `mouseout`: Fires when the user moves the mouse out of an element.
            - `mouseenter`: Fires when the user moves the mouse over an element.
            - `mouseleave`: Fires when the user moves the mouse out of an element.
            - `contextmenu`: Fires when the user right-clicks on an element.
            - `wheel`: Fires when the user rotates the mouse wheel over an element.
            - `mousewheel`: Fires when the user rotates the mouse wheel over an element.
        
        B. Form Events:
            - `submit`: Fires when the user submits a form.
            - `reset`: Fires when the user resets a form.
            - `focus`: Fires when an element receives focus on the input field
            - `blur`: Fires when an element loses focus on the input field.
            - `input`: Fires when the user types something in an input field.
            - `change`: Fires when the user changes the value of an input field.
            - `select`: Fires when the user selects an option in a select element.
            - `keydown`: Fires when the user presses a key down.
            - `keyup`: Fires when the user releases a key.
            - `keypress`: Fires when the user presses a key.
            - `input`: Fires when the user types something in an input field.
            - `invalid`: Fires when the user submits an invalid form.
            - `formchange`: Fires when the user changes a form element.
            - `forminput`: Fires when the user changes a form element.
            - `formreset`: Fires when the user resets a form.
            - `formsubmit`: Fires when the user submits a form.
            - `forminvalid`: Fires when the user submits an invalid form.
            - `formvalid`: Fires when the user submits a valid form.
            - `formnovalidate`: Fires when the user submits a form without validation.
            - `formhelp`: Fires when the user requests help on a form.
            - `formenctypechange`: Fires when the user changes the enctype of a form.
            - `formtargetchange`: Fires when the user changes the target of a form.
        
        C. DOM Event simulation: it is used to simulate the occurrence of an event in the browser.
            - `event.initEvent(type, bubbles, cancelable)`: Initializes a new event.
            - `new MouseEvent(type, options)`: Creates a new mouse event.
            - `new KeyboardEvent(type, options)`: Creates a new keyboard event.
            - `new TouchEvent(type, options)`: Creates a new touch event.
            - onscroll: Fires when the user scrolls the element.
            - onresize: Fires when the user resizes the element.
            - onload: Fires when the element has finished loading.
//=============================================================================================================
    4. DOM Class List:
        - `classList.add(className)`: Adds a class to an element's class list.
        - `classList.remove(className)`: Removes a class from an element's class list.
        - `classList.toggle(className)`: Toggles a class in an element's class list.
        - `classList.contains(className)`: Checks if an element has a specified class.
        - `classList.item(index)`: Returns the class at the specified index in an element's class list.
        - `classList.length`: Returns the number of classes in an element's class list.
        - `classList.value`: Returns the value of an element's class list as a string.
        - `classList.replace(oldClass, newClass)`: Replaces one class with another.
//=======================================================================================================
    5. DOM Style:
        - `style.getPropertyValue(propertyName)`: Gets the value of a CSS property.
        - `style.setProperty(propertyName, value, priority(important))`: Sets the value of a CSS property.
        - `style.removeProperty(propertyName)`: Removes a CSS property from an element.
        - `style.cssText`: Gets or sets the entire CSS text of an element.
        - `style.length`: Returns the number of properties in the style object.
        - `style[propertyName]`: Gets or sets the value of a CSS property.
        - `style.getPropertyPriority(propertyName)`: Gets the priority of a CSS property.
        - `style.item(index)`: Returns the property at the specified index in the style object.
        - `style.getPropertyPriority(propertyName)`: Gets the priority of a CSS property.
        - `style.item(index)`: Returns the property at the specified index in the style object.
//============================================================================================================
    6.DOM [Deal With Elements]:
        -before [Element || String]
        -after [Element || String] 
        - `append [Element || String] 
        - `remove [Element || String]  
        - prepend [Element || String]
//============================================================================================================
    7. DOM [Traversing]: it is used to traverse the DOM tree.
        - `parentNode`: Returns the parent element of an element.
        - `children`: Returns a collection of an element's child elements.
        - `firstElementChild`: Returns the first child element of an element.
        - `lastElementChild`: Returns the last child element of an element.
        - `childElementCount`: Returns the number of child elements an element has.
        - `nextElementSibling`: Returns the next sibling element of an element.
        - `previousElementSibling`: Returns the previous sibling element of an element.
        - `nextSibling`: Returns the next sibling node of an element.
        - `previousSibling`: Returns the previous sibling node of an element.
        - `parentNode`: Returns the parent node of an element.
        - `firstChild`: Returns the first child node of an element.
        - `lastChild`: Returns the last child node of an element.
        - `parentElement`: Returns the parent element of an element.
//================================================================================================
    8.DOM Cloning :
        - `cloneNode(deep)`: Creates a copy of an element, optionally including its children.
        - `cloneNode(true)`: Creates a deep copy of an element, including all its child elements and their children.
        - `cloneNode(false)`: Creates a shallow copy of an element, excluding its child elements.
//=====================================================================================================================
    9.DOM Event Listener : it is used to add or remove an event listener to an element.
        - `addEventListener(type, listener, options)`: Attaches an event listener to an element.
        - `removeEventListener(type, listener, options)`: Removes an event listener from an element.
        - `dispatchEvent(event)`: Dispatches an event to an element.
        - `on<event> = function() {}`: Sets an event handler for a specific event.
        - `event.target`: Returns the element that triggered the event.
        - `event.type`: Returns the type of event.
        - `event.preventDefault()`: Prevents the default behavior of an event.
        - `event.stopPropagation()`: Stops the propagation of an event.
        - `event.stopImmediatePropagation()`: Stops the propagation of an event to other event listeners.
        - `event.currentTarget`: Returns the current element that is handling the event.
        - `event.relatedTarget`: Returns the element related to the current event.
        - `event.clientX`: Returns the x-coordinate of the mouse pointer in the document.
        - `event.clientY`: Returns the y-coordinate of the mouse pointer in the document.
        - `event.pageX`: Returns the x-coordinate of the mouse pointer in the viewport.
        - `event.pageY`: Returns the y-coordinate of the mouse pointer in the viewport.

*/
//=========================================================================================================================
console.log("%cDOM Selection Methods" ,"font-size:20px;" );
console.log("%cA. getElementById" ,"font-size:18px;" );
let myIdElement = document.getElementById("my-div");
console.log("myIdElement: ", myIdElement);

console.log("%cB. getElementByTagName" ,"font-size:18px;" );
let myTagElements = document.getElementsByTagName("p");
console.log("myTagElements: ", myTagElements);
console.log("myTagElements[0]: ", myTagElements[0]);

console.log("%cC. getElementsByClassName" ,"font-size:18px;" ); 
let myClassElements = document.getElementsByClassName("my-span");
console.log("myClassElements: ", myClassElements[0]);

console.log("%cD. querySelector" ,"font-size:18px;" );
let myQuerySelectorElement1 = document.querySelector(".my-span");
let myQuerySelectorElement2= document.querySelector("[type='text']");
console.log("myQuerySelectorElement1: ", myQuerySelectorElement1); // Selects the first element with class "my-span"
console.log("myQuerySelectorElement2: ", myQuerySelectorElement2); // Selects the first input with this attribute
let myQuerySelectorElements = document.querySelectorAll(".my-span");
console.log("myQuerySelectorElements: ", myQuerySelectorElements); // Selects all elements with class "my-span"

console.log("%cE.title" ,"font-size:18px;" );
console.log(document.title); // Accessing the document title
console.log("%cF.body" ,"font-size:18px;" );
console.log(document.body); // Accessing the body of the document
console.log("%cG.Forms" ,"font-size:18px;" );
console.log("myForm: ", document.forms); // Accessing all forms in the document
console.log(document.forms[0].one.value); // Accessing the value of class one that is first form in the document
console.log("%cH.Links" ,"font-size:18px;" );
console.log("myLinks: ", document.links); // Accessing all links in the document
console.log(document.links[0].href); // Accessing the href of the first link in the document
console.log("%cI.Images" ,"font-size:18px;" );
console.log("myImages: ", document.images); // Accessing all images in the document
// document.images[0].src = "https://via.placeholder.com/150"; // Changing the source of the first image in the document
document.images[0].alt = "Placeholder Image"; // Changing the alt text of the first image in the document
document.images[0].style.width = "150px"; // Changing the width of the first image in the document
document.images[0].className = "image"; // Changing the class of the first image in the document
//=========================================================================================================================
//Dom Manipulation
console.log("%cDOM Manipulation Methods" ,"font-size:20px;" );
console.log("%cA. innerHTML" ,"font-size:18px;" );
// innerHTML : is used to get or set the HTML content of an element.
// textContent : is used to get or set the text content of an element.
// outerHTML : is used to get or set the HTML content of an element including its children.
let myElement = document.querySelector(".js")
console.log("myElement.innerHTML: ", myElement.innerHTML); // Accessing the inner HTML of the element with class "js"

console.log("%cB. textContent" ,"font-size:18px;" );
console.log("myElement.textContent: ", myElement.textContent); // Accessing the text content that printed on webpage of the element with class "js"

console.log("%cC. outerHTML" ,"font-size:18px;" );
console.log("myElement.outerHTML: ", myElement.outerHTML); // Accessing the outer HTML of the element with class "js"

myElement.innerHTML ="Text from <span>Main.js</span> File" // here the <span> tag will be rendered as HTML, it will be treated as HTML element
console.log("myElement.innerHTML after change: ", myElement.innerHTML); // Accessing the inner HTML of the element with class "js" after change

myElement.textContent ="Text from <span>Main.js</span> File" // here the <span> tag will not be rendered as HTML, it will be treated as plain text 
console.log("myElement.textContent after change: ", myElement.textContent); // Accessing the text content of the element with class "js" after change

myElement.outerHTML = "<div class='js'>JavaScript <span>Div</span> &lt;span&gt;</div>" // here the <span> tag will be rendered as HTML, it will be treated as HTML element
console.log("myElement.outerHTML after change: ", myElement.outerHTML); // Accessing the outer HTML of the element with class "js" after change

//getAttribute and setAttribute
console.log("%cD. getAttribute and setAttribute" ,"font-size:18px;" );

let myLink = document.querySelector(".link");
console.log("myLink.getAttribute('class'): ", myLink.getAttribute('class')); // Accessing the class attribute of the link
console.log("myLink.getAttribute('href'): ", myLink.getAttribute('href')); // Accessing the href attribute of the link

// setAttribute Syntax : element.setAttribute(attributeName, value);
myLink.setAttribute('href', 'https://www.google.com'); // Setting the href attribute of the link
myLink.setAttribute('title', 'Twitter'); // Setting the title attribute of the link
//======================================================================================================================
// Check Attributes
console.log("%cDOM Check Attributes" ,"font-size:20px;" );
// attributes 
console.log("%cA. Attributes" ,"font-size:18px;" );

console.log(document.querySelector(".para").attributes) // here we can see all attributes of the paragraph element
//hasAttribute(attributeName) : checks if an element has a specified attribute.
console.log("%c hasAttribute()","font-size:18px;")

let myp=document.querySelector(".para");
if(myp.hasAttribute("data-src")){
    if(myp.hasAttribute("data-src")===""){
         myp.removeAttribute("data-src"); // here we are removing the data-src attribute from the paragraph element if it is empty
    }else {
        myp.setAttribute("data-src", "NewValue")
    }
}else {
    console.log("Not Found")
}

// hasAttributes() : checks if an element has any attributes.
console.log("%c hasAttributes()" , "font-size:18px;")

if(myp.hasAttributes()){
    console.log("Element has attributes");
}else {
    console.log("Element does not have attributes");
}
//=====================================================================================================================
// Create Elements
console.log("%cDOM Create Elements" ,"font-size:20px;" );
console.log("%c.A createElement" ,"font-size:18px;" );
let newElement = document.createElement("div");
let hr = document.createElement("hr")
newElement.className= "product"; // here we are creating a new div element and setting its class name to product
console.log(newElement)

//Create Attribute
console.log("%cB. createAttribute" ,"font-size:18px;" );
let myAttr = document.createAttribute("data-custom")
newElement.setAttributeNode(myAttr); // here we are adding a custom attribute to the new element
newElement.setAttribute("data-test" , "Testing"); // here we are adding a test attribute to the new element
console.log(newElement)

// CreateComment
console.log("%cC. createComment" ,"font-size:18px;" );
let comment = document.createComment("This is a comment");
console.log(comment);

//Append Comment
newElement.appendChild(comment); // here we are appending the comment to the new element , 
// here it will shown before the text if we want it before div or after text , we can append it before it 


//CreateTextNode
console.log("%cD. createTextNode" ,"font-size:18px;" );
let textNode = document.createTextNode("This is a new div element");
console.log(textNode)


//AppendChild
console.log("%cE.AppendChild" ,"font-size:18px;" );
newElement.appendChild(textNode); // here we are appending the text node to the new element
console.log(newElement)

//Append newElement to Body
document.body.appendChild(newElement); // here we are appending the new element to the body of the document
document.body.appendChild(hr);
//==================================================================================================================
// DOM Practice
// for(let i = 1 ; i <=100 ; i++){
//     let myElementt = document.createElement("div");
//     let myHeading = document.createElement("h2");
//     let myParagraph = document.createElement("p");

//     let myHeadingText = document.createTextNode(`Product Title ${i}`)
//     let myParagraphText = document.createTextNode(`Product Description ${i}`)

//     // Add ClassName
//     myElementt.className = "Product"

//     //Add HeadingText
//     myHeading.appendChild(myHeadingText);

//     //Add ParagraphText
//     myParagraph.appendChild(myParagraphText);

//     // Add Heading
//     myElementt.appendChild(myHeading)

//     // Add Paragraph 
//     myElementt.appendChild(myParagraph)
    
//     document.body.appendChild(myElementt);
// }
//======================================================================================================    
// Deal With Children
console.log("%cDOM [Deal with Children]" ,"font-size:20px;" );
let myElementtt = document.querySelector(".children");
console.log(myElementtt)
// children : Returns a live HTMLCollection of an element's child elements.
console.log("myElement.children:" ,"font-size:16px;" );
console.log(myElementtt.children)
console.log(myElementtt.children[0])
// childNodes : Returns a live NodeList of an element's child nodes.
console.log("myElement.childNodes:" ,"font-size:16px;" );
console.log(myElementtt.childNodes) //here it will show all in this element including text nodes(including spaces) and comment nodes
console.log(myElementtt.childNodes[0]) 
// firstChild 
console.log("myElement.firstChild:" ,"font-size:16px;" );
console.log(myElementtt.firstChild) // here it will show the first element if it is text or comment or tag element
// lastChild 
console.log("myElement.lastChild:" ,"font-size:16px;" );
console.log(myElementtt.lastChild) // here it will show the first element if it is text or comment or tag element
// firstElementChild : Returns the first child element of an element.
console.log("myElement.firstElementChild:" ,"font-size:16px;" );
console.log(myElementtt.firstElementChild) // here it will show the first element if it  tag element only
// lastElementChild : Returns the last child element of an element.
console.log("myElement.lastElementChild:" ,"font-size:16px;" );
console.log(myElementtt.lastElementChild) // here it will show the first element if it  tag element only
// childElementCount : Returns the number of child elements an element has.
console.log("myElement.childElementCount:" ,"font-size:16px;" );
console.log(myElementtt.childElementCount) // here it will show the number of child elements in this element
//===============================================================================================================
// // DOM Events
// console.log("%cDOM Events" ,"font-size:20px;" );
// let myBtn = document.querySelector("#my-btn");

// //onclick
// console.log("%c onclick" ,"font-size:16px;" );
// myBtn.onclick = function(){
//     console.log("Button Clicked");
// }

// // oncontextmenu
// console.log(" %c oncontextmenu", "font-size:16px;");
// myBtn.oncontextmenu = function(){
//     console.log("Right Clicked");
// }

// //onmouseenter
// console.log("%conmouseenter", "font-size:16px;");
// myBtn.onmouseenter = function(){
//     console.log("Mouse Entered");
// }

// //onmouseleave
// console.log("%conmouseleave", "font-size:16px;");
// myBtn.onmouseleave = function(){
//     console.log("Mouse Leave");
// }

// //onscroll
// console.log("%conscroll", "font-size:16px;");
// window.onscroll = function(){
//     console.log("Scrolled");
// }

// //onresize
// console.log("%conresize", "font-size:16px;");
// window.onresize = function(){
//     console.log("Resized");
// }
//====================================================================================================
//Validating Form Data and Prevent Default
console.log("%cDOM Validating Form Data and Prevent Default" ,"font-size:20px;" );
let myForm = document.querySelector("#my-form");
let mylink=document.querySelector(".my-link");
let userInput = document.querySelector("[name='username']");
let ageInput = document.querySelector("[name='age']");
// console.log(userInput)
// console.log(ageInput)

mylink.onclick = function(event){
    // console.log(event) // here it will show the event object
    event.preventDefault(); // here we are preventing the default behavior of the link (so it will not redirect to the href)
}
myForm.onsubmit = function(event){
    let userValid = false;
    let ageValid =false;

    if (userInput.value.length <= 10 && userInput.value!== ""){
        userValid = true; 
    } else {
        alert("Please enter a valid username (10 characters)");
    }

    if (ageInput.value.length === 0 && ageInput.value ===""){
        alert("Please enter your age");
    }else {
        ageValid = true;
    }
    if(userValid===false && ageValid===false){
        event.preventDefault(); // here we are preventing the default behavior of the form (so it will not submit)
    }
}
//==================================================================================================================
// Event Simulation
let one =document.querySelector(".one")
let two = document.querySelector(".two");
window.onload = function(){
    two.focus(); // here we are focusing on the element with class "two" when we load the page
}

one.onblur = function(){
    let mylink2=document.querySelector(".my-link-2");
    mylink2.click(); // here we are clicking on the link with class "my-link-2" when the element with class "one" loses focus
}
//===============================================================================================================
//DOM Class List
console.log("%cDOM Class List" ,"font-size:20px;" );
let Elementt = document.querySelector("#my-div-2");
console.log(Elementt.classList); // here it will show all the class names of the element 
console.log(typeof Elementt.classList) // here it will show the type of classList object
// contains() : checks if a class is present in an element's class list.
console.log("%c contains()","font-size:16px;");
console.log(Elementt.classList.contains("belal")) 
console.log(Elementt.classList.contains("one"))
// length : returns the number of classes in an element's class list.
console.log("%c length","font-size:16px;");
console.log(Elementt.classList.length) 
// item : returns the specified class from an element's class list.
console.log("%c item","font-size:16px;");
console.log(Elementt.classList.item(1)) 

// // add() : adds one or more classes to an element's class list.
// Elementt.onclick = function(){
//     Elementt.classList.add("add-one", "add-two")
// }

// // remove() : removes one or more classes from an element's class list.
// Elementt.onmouseout = function(){
//     Elementt.classList.remove("add-one", "add-two")
// }

// // toggle() : toggles(add if not present, remove if present) one or more classes of an element's class list.
// Elementt.onclick = function(){
//     Elementt.classList.toggle("toggle-one")
// }

// // // replace() : replaces one class with another in an element's class list.
// Elementt.onclick = function(){
//     Elementt.classList.replace("show", "toggle-three")
// }
//==================================================================================================
// DOM Style
console.log("%cDOM Style","font-size:20px;");
// style : returns the inline styles of an element as a CSSStyleDeclaration object.
console.log("%c style","font-size:16px;");
let myDiv = document.getElementById("my-div-3");
myDiv.style.color="blue"; // here we are setting the color of the element to blue
myDiv.style.fontWeight = "bold" // here when the property consists of Two Words it should be written in camelCase
console.log(myDiv.style); // here it will show all the inline styles of the element 

// cssText : sets or returns the entire set of styles for an element in a string format.
console.log("%c cssText","font-size:16px;");
myDiv.style.cssText = "background-color:red; color:green; border:3px solid black; padding:10px;" // here we are setting the inline styles of the element 
console.log(myDiv.style.cssText); // here it will show all the inline styles of the element in string format

//removeProperty() : removes a CSS property from an element's style.
myDiv.style.removeProperty("border"); // here we are removing the border property from the element's inline style

//setProperty() : sets or returns the value of a CSS property for an element.
myDiv.style.setProperty("border-radius", "50px", "important"); // here we are setting the border-radius of the element to 5px

// Enter the stylesheet
document.styleSheets[0].cssRules[0].style.removeProperty("line-height")
document.styleSheets[0].cssRules[0].style.setProperty("text-align" , "center")
//==============================================================================================================
// DOM [Deal With Elements]
console.log("%cDOM [Deal With Elements]", "font-size:20px;");
let elementt= document.getElementById("my-div-4");
let createdP=document.createElement("p");
let createdP2=document.createElement("p");
// before : add an element before the div 
elementt.before("Hello From Js");
// after : add an element after the div 
elementt.after(createdP2);
// append() : add element inside the div in the end of it
createdP.textContent="This is a new paragraph"
elementt.append(createdP);
// prepend() : add element inside the div in the start of it
elementt.prepend("Hello From Js");
// remove() : remove the element from the DOM tree
createdP2.textContent="Removed"
createdP2.remove();
//========================================================================================================
// DOM Traversing 
console.log("%cDOM Traversing","font-size:20px;");
let spanTwo=document.querySelector(".two-span")
// nextsibling :   Returns the next sibling element of an element.
console.log("%c nextsibling","font-size:16px;");
console.log(spanTwo.nextSibling)
//nextElementSibling : Returns the next element sibling of an element.
console.log("%c nextElementSibling","font-size:16px;");
console.log(spanTwo.nextElementSibling)
//previousSibling : Returns the previous sibling element of an element.
console.log(" %c previousSibling"," font-size:16px;");
console.log(spanTwo.previousSibling)
//previousElementSibling : Returns the previous element sibling of an element.
console.log(" %c previousElementSibling"," font-size:16px;");
console.log(spanTwo.previousElementSibling)
//parentElement : Returns the parent element of an element.
console.log(" %c parentElement"," font-size:16px;");
console.log(spanTwo.parentElement)
//parentNode : Returns the parent node of an element.
console.log(" %cparentNode","font-size:16px;");
console.log(spanTwo.parentNode)
//=======================================================================================
//DOM Cloning 
console.log("%cDOM Cloning","font-size:20px;");
let myP =document.querySelector(".my-p6").cloneNode(true); // default is false
console.log(myP)
// cloneNode() : creates a copy of an element and returns it.
let div = document.querySelector("#my-div-6")

myP.id = "my-p-clone" // here it deal with the  cloning Element of Paragraph
myP.style.color = "red"
div.appendChild(myP);
//=================================================================================================
//DOM EventListener
function onee(){
    console.log("Paragraph Clicked 1");
}
function twoo(){
    console.log("Paragraph Clicked 2");
}
console.log("%cDOM EventListener","font-size:20px;");
// myP.addEventListener("click", function(){
//     console.log("Paragraph Clicked");
// })
//or
myP.addEventListener("click", onee);

myP.addEventListener("click", twoo);

// Error
// myP.addEventListener("click",osama); // here it will show an error because osama is not defined

myP.addEventListener("click",function(){
    let newP= myP.cloneNode(true);
    newP.className="clone"; 
    document.body.appendChild(newP);
})
// let cloned =document.querySelector(".clone");

// cloned.onclick = function(){
//     console.log("I am Cloned");
// } // here it will show error because the element is not defined untill it is appended to the DOM tree

document.addEventListener("click", function(e){
    if(e.target.className ==="clone"){ // target : it will show the element that is clicked
            console.log("I am Cloned");
        }
    })
//===========================================================END OF DOM=================================================================================