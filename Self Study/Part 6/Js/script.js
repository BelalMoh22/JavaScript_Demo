/*
1.Destructuring : is a way to extract values from arrays or objects or Maps and assign them to variables.

2. Set data type : it is a data type that is used to store a set of any unique values.
    syntax : let setName = new Set(iterable); // iterable is optional and means that you can pass an iterable object to the constructor.
    -here we cannot access the elements of the set by index.

    -Properties :
        1. size : it is a read-only property that returns the number of elements in the set.
        2. add(value) : it is a method that adds a value to the set.
        3. delete(value) : it is a method that removes a value from the set.
        4. has(value) : it is a method that returns a boolean value that indicates whether the set contains the value.
        5. clear() : it is a method that removes all elements from the set.

3. Weakset data type : it is a data type that is used to store a set of unique objects.
    syntax : let weakSet = new WeakSet(iterable); // iterable is optional and means that you can pass an iterable object to the constructor.
    -here we cannot access the elements of the set by index.
    -Properties of Weakset :
        add(value) : it is a method that adds a value to the set.
        delete(value) : it is a method that removes a value from the set.

4. Map data type : it is a data type that is used to store key-value pairs.
    syntax : let map = new Map(iterable); // iterable is optional and means that you can pass an iterable object to the constructor.
    -here we cannot access the elements of the set by index.
    -Methods of Map :
        set(key , value) : it is a method that adds a key-value pair to the map.
        get(key) : it is a method that returns the value associated with the key.
        has(key) : it is a method that returns a boolean value that indicates whether the map contains the key.
        delete(key) : it is a method that removes the key-value pair from the map.
        clear() : it is a method that removes all key-value pairs from the map.
        size : it is a read-only property that returns the number of key-value pairs in the map.

        Difference Between Map and Object :
            Map => does not contain Keys by default 
            Object => contains Keys by default due to the prototype chain

            Map => key can be any data type
            Object => key must be a string or a symbol

            Map => order is preserved
            Object => order is not preserved

            Map => get items by size
            Object => get items by keys

WeakMap =. key can be only object

5.Array Methods :
    -from(iterable , mapFunction , thisArg) : it is a static method that returns a new array populated with the values from the iterable object.
    -copyWithin(target , start , end) : it is a method that copies a section of the array to another location in the array.
    -entries() : it is a method that returns an iterator object that contains the key/value pairs for each index in the array.
    -some() : it is a method that returns a boolean value that indicates whether at least one element in the array passes the test implemented by the provided function.
    -find() : it is a method that returns the value of the first element in the array that satisfies the provided testing function.
    -every() : it is a method that returns a boolean value that indicates whether all elements in the array pass the test implemented by the provided function.

6.Spread Operator : ... -> it is a operator that allows you to expand an iterable into a sequence of elements.

7.Rest Operator : ... -> it is a operator that allows you to collect a variable number of arguments into an array.
 */
//==============================================================================
// Destructing Arrays: 
console.log("%c Destructing Arrays", "font-size:20px;");
// let a = 1 ; 
// let b = 2 ;
// let c = 3 ;
// let d = 4 ;
// let e = 5;

let MyFriends = ["Ahmed" , "Mohamed" , "Ali" , "Belal"]
let [a , b , c , d , e]= MyFriends;
console.log(a);
console.log(b);
console.log(c);
console.log(d); 
console.log(e); // undefined due to the number of elements in the array is less than the number of variables

let [x , y,  , z] = MyFriends;
console.log(x);
console.log(y);
// here ali skipped because i did not assign it to any variable
console.log(z);
//================================================================================================================
// Example On Destructing Arrays
console.log("%c Exaomple On Destructing Arrays", "font-size:16px;");
let Persons = ["Ahmed" , "Sayed" , "Ail" , ["Shady", "Amr" , ["Mohamed" , "Hamed"]]];
console.log(Persons[3][2][0]);

let [ , , , [f , , [ , g]]] = Persons;
console.log(f);
console.log(g);
//============================================================================================================
// Swaping Variables Using Destructing
console.log("%c Swapping Variables Using Destructing", "font-size:16px;");
let book = "Video";
let video = "book";

// // Save Book value in Box
// let box = book;
// // swap them
// book = video;
// video = box;

// Using Destructing
[book , video] = [video , book];

console.log(book);
console.log(video);
//====================================================================================
// Destructing Objects
console.log("%c Destructing Objects", " font-size:20px;");
const user ={
    name : "Belal",
    age : 25,
    title : "Web Developer",
    country : "Egypt",
    //Nested Object
    skills :{
        html : "70%",
        css : "60%"
    }
}

// let name = user.name;
// let age = user.age;
// let title = user.title;
// let country = user.country;

// ({name , age , title , country} = user);

//or 

// let {name , age , title , country} = user;
// console.log(name);
// console.log(age);
// console.log(title);
// console.log(country);

// let {name , age ,country} = user;
// console.log(name);
// console.log(age);
// console.log(country);


// // Naming Keys
// let {name : n , age : ag , title :t , country : co , color: col = "Red" , skills : {html :h , css}} = user;
// console.log(n);
// console.log(ag);
// console.log(t);
// console.log(co);
// console.log(col);
// console.log(`My Html Skill is ${h} and My Css Skill is ${css}`);
// console.log("---------------------------");
// let {html : hh , css : cs}= user.skills;
// console.log(`My Html Skill is ${hh} and My Css Skill is ${cs}`);
//============================================================================================
// Destructuring Function parameters
console.log("%c Destructuring Function parameters", "font-size:20px;");
// function showDetails(obj){
//     console.log(`My Name is ${obj.name} and My Age is ${obj.age} and My Title is ${obj.title} and My Country is ${obj.country} and Your Css Skill is ${obj.skills.css}`);
// }

function showDetails({name , age , title , country , skills : {css}}){
    console.log(`My Name is ${name} and My Age is ${age} and My Title is ${title} and My Country is ${country} and Your Css Skill is ${css}`);
}
showDetails(user);
//================================================================================================
// Destructuring Mixed Content
console.log("%c Destructuring Mixed Content", "font-size:20px;");
const myObj = {
    name : "Belal",
    age : 25,
    title : "Web Developer",
    skills : ["Html" , "React" , "JavaScript"],
    //Nested Object
    addresses : {
        egypt : "Cairo",
        ksa : "Riyadh"
    }
}

const {name :n , age :ag , title : t , skills : [html , react , js]  , addresses : {egypt : eg}} = myObj;
console.log(n);
console.log(ag);
console.log(t);
console.log(html);
console.log(react);
console.log(js);
console.log(eg);
//=======================================================================================================
// Set
console.log("%c Set", "font-size:20px;");
let myArray = [1,1,1,2,3];
console.log(myArray);
// const mySet = new Set([1,1,1,2,3]); // here it will remove the duplicates
//or
// const mySet = new Set(myArray);
//or
// add() Method
const mySet = new Set().add(1).add(1).add(1).add(2).add(3);

// delete(number) Method
// mySet.delete(2);
// console.log(mySet.delete(2)); // true and delete the element
console.log(mySet.delete(20)); // false and do not delete the element
console.log(mySet);
console.log("Set Size:",mySet.size);
console.log("Array  Length: ",myArray.length);

// has() Method 
console.log(" %c has() Method","font-size:15px;");
console.log(mySet.has(1));

// clear() Method
console.log(" %c clear() Method","font-size:15px;");
// mySet.clear();
// console.log(mySet);
// console.log("Set Size: ",mySet.size);

//Keys() or Values() Method : it returns an iterator object that contains the keys for each index in the array.
console.log(" %c Keys() or Values() Method","font-size:15px;");
iterator = mySet.keys();
console.log(iterator);
console.log(mySet.values());
console.log(iterator.next());
console.log(iterator.next().value);
console.log(iterator.next().value);
console.log(iterator.next());

console.log(" %c ForEach() Method","font-size:15px;");
mySet.forEach((item) => console.log(item));

console.log("--------------------------------")
console.log(myArray[0]);
console.log(mySet[0]); // here it will return undefined because it is not an array and in Set we cannot access the elements by index
//===================================================================================================================================
// Weakset
console.log("%c Weakset", "font-size:20px;");
// const myWeakSet = new WeakSet([1,1,1,2,3]); // here it will return an error because it is not an object
const myWeakSet = new WeakSet([{A : 1} , {B : 2} , {C : 3} , {D : 4} , {E : 5}]);
console.log(myWeakSet); // here it will return the objects
console.log("Weak Set Size:",myWeakSet.size); // here it will return undefined because in Weakset There is no size method

console.log(" %c Keys() or Values() Method","font-size:15px;");
// iterator = myWeakSet.keys(); // here it will return error because in Weakset There is no keys method
// console.log(iterator);
// console.log(mySet.values());
// console.log(iterator.next());
// console.log(iterator.next().value);
// console.log(iterator.next().value);
// console.log(iterator.next());
//========================================================================================================
// Map
let myObject = {}
let myEmptyObject = Object.create(null);
console.log("%c Map", "font-size:20px;");
const myMap = new Map();
console.log(myObject);
console.log(myEmptyObject);
console.log(myMap);

let MyNewObject ={
    10 : "Number",
    "10" : "String"
}

console.log(MyNewObject[10]); // here it will return the string 
console.log("-----------------------------------")
let MyNewMap = new Map();
MyNewMap.set(10 , "Number");
MyNewMap.set("10" , "String");
MyNewMap.set(true , "Boolean");
MyNewMap.set({A : 1} , "Object");
MyNewMap.set([1,2,3] , "Array");
MyNewMap.set(function doSomething() {} , "Function");
console.log(MyNewMap.get(10)); // here it will return the number
console.log(MyNewMap.get("10")); // here it will return the string
console.log("-----------------------------------")
console.log(MyNewMap)
console.log(MyNewObject)
console.log("-----------------------------------")
// Methods of Map   
console.log(" %c Methods of Map"," font-size:17px;");
// add by iterable
let Map2 = new Map(
    [[10 , "Number"] , ["Name" , "String"]]
);
//or
// set(key, value): sets the value of the specified key in the Map.
// Map2.set(10 , "Number");
// Map2.set("Name" , "String");

// get(key): returns the value of the specified key in the Map.
console.log(Map2.get(10)); // here it will return the number
console.log(Map2.get("Name")); // here it will return the string

// size
console.log(Map2.size);

// has(key): returns a boolean indicating whether the Map contains the specified key.
console.log(Map2.has(10)); // here it will return true
console.log(Map2.has("Name")); // here it will return true

// delete(key): removes the specified key from the Map.
console.log(Map2.delete(10)); // here it will return true and delete the element
console.log(Map2.delete("Namee")); // here it will return false and do not delete the element

// clear(): removes all key-value pairs from the Map.
// Map2.clear();
// console.log(Map2);
//==========================================================================================================
// WeakMap
console.log("%c WeakMap", "font-size:20px;");
// const myWeakMap = new WeakMap([1,1,1,2,3]); // here it will return an error because it is not an object
let mapUser = {name : "Belal",}

const Map3 = new Map();
Map3.set(mapUser , "Object");
console.log(Map3); // here it will return the object

mapUser = null // override the reference of the object
console.log(Map3); // here it will return the object
console.log("-----------------------------------")

const myWeakMap2 = new WeakMap();
let weakmapUser = {name : "Belal",}
myWeakMap2.set(weakmapUser , "Object");
console.log(myWeakMap2); // here it will return the object

weakmapUser = null // override the reference of the object
console.log(myWeakMap2); // here it will return the object
//========================================================================================
// Array.from()
console.log("%c Array.from()", "font-size:20px;");
console.log(Array.from("Belal"));
console.log(Array.from({name:"Belal"}));
console.log(Array.from("12345" , function (item) {
    return +item + +item ;  
}));

let MyArray2 = [1,1,1,2,3,4];

// let MySet = new Set(MyArray2);
// console.log(MySet);
// console.log(Array.from(MySet)); // to convert the set to an array

// console.log([...new Set(MyArray2)]) // convert the set to an array on one line

function testArgs() {
    return arguments; // here argument : it is a word that is used to pass a variable number of arguments to a function
}

function arrayfrom(){
    return Array.from(arguments); // here it will return an array
}

console.log(testArgs("Belal" , 25 , "Web Developer"));

console.log(arrayfrom("Belal" , 25 , "Web Developer"));
//===============================================================================================
// Array.copyWithin(target , start , end) --> where start is inclusive and end is exclusive
console.log("%c Array.copyWithin()", "font-size:20px;");
let MyArray3 = [1,2,3,4,5,6,7,8,9,10];
console.log(MyArray3);
MyArray3.copyWithin(1,3,6);
console.log(MyArray3);
//===============================================================================================
// Array.some() : it is used to check if at least one element in the array passes a test.
console.log(" %c Array.some()", " font-size:20px;");
let MyArray4 = [1,2,3,4,5,6,7,8,9];
console.log(MyArray4.some((item) => item > 5)); // here it will return true
console.log(MyArray4.some(function(item)  {
    return item > 11
})); // here it will return false because there is no element greater than 11

// Example for some()
let range = {
    min : 10,
    max : 20,
}

console.log(" %c Example for some()", " font-size:20px;");
let checkNumberInRange = MyArray4.some(function(e){
    return e >= range.min && e <= range.max
}, range)
console.log(checkNumberInRange);

//===============================================================================================
// Array.every() : it is used to check if every element in the array passes a test.
console.log(" %c Array.every()", " font-size:20px;");
let MyArray5 = [1,2,3,4,5,6,7,8,9,10];
console.log(MyArray5.every((item) => item < 11)); // here it will return true
console.log(MyArray5.every(function(item)  {
    return item > 5
})); // here it will return false because not every element is greater than 5

const locations = {
    20 :"Place1",
    30 :"Place2",
    10 :"Place3",
    50 :"Place4",
}

let mainLocation = 15

locationArray = Object.keys(locations).map((item) => +item);
console.log(" %c Example for every()", " font-size:20px;");
let checkLocationInRange = locationArray.every(function(e){
    return e > mainLocation
})
console.log(checkLocationInRange);
//===============================================================================================
//spread operator
console.log("%c Spread Operator", "font-size:20px;");
console.log("Osama");
console.log(..."Osama");
let myArray6 = [1,2,3,4,5];
console.log(...myArray6);
let myArray7 = [6,7,8,9,10];
let ConcatArray = [...myArray6 , ...myArray7];
console.log(ConcatArray);

let myObject2 = {
    name : "Belal",
    age : 25
}
let myObject3 = {
    title : "Web Developer",
    country : "Egypt"
}
let ConcatObject = {...myObject2 , ...myObject3};
console.log(ConcatObject);
//===================================================================End OF PART 6=================================================================