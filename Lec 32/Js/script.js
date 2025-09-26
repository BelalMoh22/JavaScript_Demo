/* 1.Array Methods :
    1. length : it returns the length of the array.
    2. push : it adds an element to the end of the array.
    3. pop : it removes the last element from the array.
    4. unshift : it adds an element to the beginning of the array.
    5. shift : it removes the first element from the array.
    6. indexOf : it returns the index of the first occurrence of the element in the array.
    7. lastIndexOf : it returns the index of the last occurrence of the element in the array.
    8. includes : it returns true if the element is present in the array.
    9. join : it returns a string with all the elements of the array separated by the specified separator.
    10. concat : it returns a new array with the elements of the two arrays.
    11. slice : it returns a new array with the elements of the array from the start index to the end index.
    12. splice : it adds/removes elements from the array.
    13. sort : it sorts the array in ascending order.
    14. reverse : it reverses the array.
    15. forEach : it executes a function for each element of the array.
    16. map : it returns a new array with the results of calling a function for each element of the array.
    17. filter : it returns a new array with the elements that pass the test implemented by the provided function.
    18. reduce : it executes a reducer function for each element of the array, resulting in a single output value.
    19. every : it returns true if the function returns true for every element in the array.
    20. some : it returns true if the function returns true for at least one element in the array.
    21. find : it returns the value of the first element in the array that satisfies the provided testing function.
    22. findIndex : it returns the index of the first element in the array that satisfies the provided testing function.
    23. fill : it fills the array with a static value from a start index to an end index.
    24. copyWithin : it copies the array elements within the array, to and from specified positions.
    25. flat : it creates a new array with all sub-array elements concatenated into it recursively up to the specified depth.
    26. flatMap: it creates a new array with the results of calling a provided function on every element in the calling array.
    27. reduceRight : it executes a reducer function for each element of the array, resulting in a single output value.
    28. toLocaleString : it returns a string representing the elements of the array.
    29. toString : it returns a string representing the elements of the array.
    30. valueOf : it returns the primitive value of the array.
    31. entries : it returns an iterator object that contains the key/value pairs for each index in the array.
    32. keys : it returns an iterator object that contains the keys for each index in the array.
    33. values : it returns an iterator object that contains the values for each index in the array.
    and so on...
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//2.Methods of Math Object :
    1. Math.abs : it returns the absolute value of a number.
    2. Math.ceil : it returns the smallest integer greater than or equal to a number.
    3. Math.floor : it returns the largest integer less than or equal to a number.
    4. Math.round : it returns the value of a number rounded to the nearest integer.
    5. Math.max : it returns the largest of zero or more numbers.
    6. Math.min : it returns the smallest of zero or more numbers.
    7. Math.pow : it returns the value of x to the power of y.
    8. Math.sqrt : it returns the square root of a number.
    9. Math.random : it returns a random number between 0 and 1.
    10. Math.sin : it returns the sine of a number.
    11. Math.cos : it returns the cosine of a number.
    12. Math.tan : it returns the tangent of a number.
    13. Math.asin : it returns the arcsine of a number.
    14. Math.acos : it returns the arccosine of a number.
    15. Math.atan : it returns the arctangent of a number.
    16. Math.atan2 : it returns the arctangent of the quotient of its arguments.
    17. Math.exp : it returns the value of Ex, where x is the argument, and E is Euler's number (2.718...), the base of the natural logarithms.
    18. Math.log : it returns the natural logarithm (base E) of a number.
    19. Math.log10 : it returns the base 10 logarithm of a number.
    20. Math.log2 : it returns the base 2 logarithm of a number.
    21. Math.sinh : it returns the hyperbolic sine of a number.
    22. Math.cosh : it returns the hyperbolic cosine of a number.
    23. Math.tanh : it returns the hyperbolic tangent of a number.
    24. Math.asinh : it returns the hyperbolic arcsine of a number.
    25. Math.acosh : it returns the hyperbolic arccosine of a number.
    26. Math.atanh : it returns the hyperbolic arctangent of a number.
    27. Math.sign : it returns the sign of a number, indicating whether the number is positive, negative or zero.
    28. Math.trunc : it returns the integer part of a number by removing any fractional digits.
    29. Math.cbrt : it returns the cube root of a number.
    30. Math.clz32 : it returns the number of leading zeroes of a 32-bit integer.
    and so on...
////////////////////////////////////////////////////////////////////////////////////////////////////////////
3.setTimeout() and setInterval() :
    1. setTimeout() : it calls a function or evaluates an expression after a specified number of milliseconds.
    2. setInterval() : it calls a function or evaluates an expression at specified intervals (in milliseconds).
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

*/
// Array Methods :
console.log("Array Methods :");
var arr =["apple","banana","cherry","date","elderberry"];
console.log(arr.length); // 5
arr.push("fig");
console.log(arr); // [ 'apple', 'banana', 'cherry', 'date', 'elderberry', 'fig' ]
arr.pop();
console.log(arr); // [ 'apple', 'banana', 'cherry', 'date', 'elderberry' ]
arr.unshift("orange");
console.log(arr); // [ 'orange', 'apple', 'banana', 'cherry', 'date', 'elderberry' ]
arr.shift();
console.log(arr); // [ 'apple', 'banana', 'cherry', 'date', 'elderberry' ]
console.log(arr.indexOf("cherry")); // 2
console.log(arr.lastIndexOf("cherry")); // 2
console.log(arr.includes("cherry")); // true
console.log(arr.join(" + ")); // apple + banana + cherry + date + elderberry
console.log(arr.concat(["grape","kiwi"])); // [ 'apple', 'banana', 'cherry', 'date', 'elderberry', 'grape', 'kiwi' ]
console.log(arr.slice(1,4)); // [ 'banana', 'cherry', 'date' ]
console.log(arr.splice(1,2,"fig" , "mango")); // [ 'banana', 'cherry' ]
console.log(arr); // [ 'apple', 'fig', 'mango' , 'date', 'elderberry' ]
console.log(arr.sort()); // [ 'apple', 'date', 'elderberry', 'fig' , 'mango' ]
console.log(arr.reverse()); // [ 'mango', 'fig', 'elderberry', 'date', 'apple' ]
arr.forEach(function(element){
    console.log(element);
    // mango
    // fig
    // elderberry
    // date
    // apple
});
console.log(arr.map(function(element){
    return element.toUpperCase();
    // MANGO
    // FIG
    // ELDERBERRY
    // DATE
    // APPLE
}))
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Math Functions :
console.log("Math Functions :");
console.log(Math.abs(-10)); // 10
console.log(Math.ceil(4.5)); // 5
console.log(Math.floor(4.5)); // 4
console.log(Math.round(4.5)); // 5
console.log(Math.max(20,10)) // 20
console.log(Math.min(20,10)) // 10
console.log(Math.pow(2,3)) // 8
console.log(Math.sqrt(9)) // 3
console.log(Math.sin(Math.PI/2)) // 1
console.log(Math.cos(Math.PI/2)) // 6.123233995736766e-17
console.log(Math.tan(Math.PI/4)) // 0.9999999999999999

var rand = Math.floor(Math.random()*100);
console.log("Random number: " +rand);
//////////////////////////////////////////////////////////////////////////////////////////////////
// setTimeout(): هنا حاجه هتشتغل مره واحده فقط ولا تتكرر

// var x = setTimeout(function(){
//     alert("Hello World!");
// }, 3000); // 3000 milliseconds = 3 seconds

// clearTimeout(x); // to stop the timeout
//////////////////////////////////////////////////////////////////////////////////////////////////
// setInterval(): هنا حاجه هتشتغل علطول

// var x = setInterval(function(){
//     alert("Hello World!");
// }, 3000);

// clearInterval(x); // to stop the interval
//////////////////////////////////////////////////////////////////////////////////////////////////