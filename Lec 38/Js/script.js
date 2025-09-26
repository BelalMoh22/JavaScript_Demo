/*
1.Highest Order Function: A function is said to be a higher-order function if it either takes a function as an argument or returns a function as a result.
    Types of higher-order functions:
        A.For each: A higher-order function that takes a function as an argument and applies it to each element of an array.
            syntax: array.forEach(function(element, index, array){});

        B.Filter: A higher-order function that takes a function as an argument and returns a new array containing only the elements that satisfy the condition specified by the function.
            syntax: array.filter(function(element, index, array){});

        C.Map: A higher-order function that takes a function as an argument and returns a new array containing the result of applying the function to each element of the original array.
            syntax: array.map(function(element, index, array){});

        D.Reduce: A higher-order function that takes a function as an argument and reduces the array to a single value by applying the function to each element of the array and accumulating the results.
            syntax: array.reduce(function(accumulator, currentValue, currentIndex, array){}, initialValue);

        E.Compose: A higher-order function that takes two or more functions as arguments and returns a new function that applies the functions in sequence.
        F.Curry: A higher-order function that takes a function as an argument and returns a new function that takes one or more arguments and returns the result of applying the original function to the arguments.
        G.Partial: A higher-order function that takes a function as an argument and returns a new function that takes some of the arguments of the original function and returns the result of applying the original function to the remaining arguments.
        H.Memoize: A higher-order function that takes a function as an argument and returns a new function that caches the results of applying the original function to the same arguments and returns the cached result instead of recomputing it.
        I.some: A higher-order function that takes a function as an argument and returns true if at least one element of the array satisfies the condition specified by the function.
            syntax: array.some(function(element, index, array){});

        J.every: A higher-order function that takes a function as an argument and returns true if every element of the array satisfies the condition specified by the function.
            syntax: array.every(function(element, index, array){});

        K.find: A higher-order function that takes a function as an argument and returns the first element of the array that satisfies the condition specified by the function.
            syntax: array.find(function(element, index, array){});
        L.findIndex: A higher-order function that takes a function as an argument and returns the index of the first element of the array that satisfies the condition specified by the function.
        M.sort: A higher-order function that takes a function as an argument and sorts the array in place using the specified comparison function.
            syntax: array.sort(function(a, b){}); where a and b are the two elements being compared.
        N.reverse: A higher-order function that reverses the order of the elements in the array.
            syntax: array.reverse();
        O.bind: A higher-order function that takes a function as an argument and returns a new function that binds the specified object as its this value.
            syntax: function.bind(object);
        and many more...


*/
//====================================================================================== 
// Example 1: forEach() => returns the statment after each iteration of the array and don't return an array.
console.log("%cExample 1: forEach()", "font-size:20px;");
var arr = [1, 2, 3, 4, 5];
arr.forEach(function(element, index, array){
    console.log(`${index} :  ${element} of array ${array}`);
});
//===========================================================================
// Example 2: map() => returns a new array containing the result of applying the function to each element of the original array.
console.log("%cExample 2: map()", "font-size:20px;");
var arr2 = [10 , 20 ,30 ,40 ,50];
const mapp =arr.map(function(element, index,array){
    return element * 2;
})
console.log(mapp);

var arr3 = ["Ahmed", "Ali", "Mohammed", "Sara", "Mahmoud" , "Aya" , "Saad" , "Belall"]
var MapArr = arr3.map(function(element, index, array){
    return element.length > 5;
});
console.log(MapArr); // here we are checking the length of each element in the array and returning true or false.
//=====================================================================================================================
// Example 3: filter() => returns a new array containing only the elements that satisfy the condition specified by the function.
console.log("%cExample 3: filter()", "font-size:20px;");
var arr4 = ["Ahmed", "Ali", "Mohammed", "Sara", "Mahmoud" , "Aya" , "Saad" , "Belall"]

var filteredArr = arr4.filter((element, index, array) => {return element.length > 5;});
console.log(filteredArr); // here we are checking the length of each element in the array and returning the elements that satisfy the condition.

var arr5 = [10 , 20 ,30 ,40 ,50]; 
const filtered =arr5.filter(function(element, index,array){
    return element * 2;
})
console.log(filtered); // here it will return the same array as the original array because there is no condition to filter.

// Note : filter() and map() doen't modify the original array, they create a new array.
var arr6 = ["zizo" , "bensharki" , "emam" , "ali", "shoukry","sayed" , "saad"];
function findwords(arr , letter){
    return arr.filter(function(element, index, array){
    return element.includes(letter);  //or element.indexOf(letter) !== -1;
})
}
console.log(findwords(arr6,"s")); // here we are checking the elements that contain the letter "z" and returning the filtered array.
//=====================================================================================================================================
// Example 4: reduce() => reduces the array to a single value by applying the function to each element of the array and accumulating the results.
console.log("%cExample 4: reduce()", "font-size:20px;");
var arr7 = [10 , 20 , 30 ,40 ,50 ,60, 70,80,90]; 
var sum = arr7.reduce(function(accumulator, currentValue, currentIndex, array){
    console.log(`Accumulator: ${accumulator} , Current Value: ${currentValue} , Current Index of Current Value: ${currentIndex}`);
    console.log("--------------------------------")
    return accumulator + currentValue;
},0) // initial value of accumulator to 0.
console.log(sum); // here we are adding all the elements of the array and returning the sum.
//=============================================================================================================================================
// some() => returns true if at least one element of the array satisfies the condition specified by the function.
console.log("%cExample 5: some()", "font-size:20px;");
var arr8 = [10 , 20 , 30 ,40 ,50 ,60, 70,80,90]; 
var isSome = arr8.some(function(element, index, array){
    return element > 50;
})
console.log(isSome); // here we are checking if at least one element of the array is greater than 50 and returning true or false.
//==============================================================================================================
// every() => returns true if every element of the array satisfies the condition specified by the function.
console.log(" %cExample 6: every()", " font-size:20px;");
var arr9 = [10 , 20 , 30 ,40 ,50 ,60, 70, 80 ,90]; 
var isEvery = arr9.every(function(element, index, array){
    return element > 50;
})

console.log(isEvery); // here we are checking if every element of the array is greater than 50 and returning true or false.
//====================================================================================================================================
// find() => returns the first element of the array that satisfies the condition specified by the function.
console.log("%cExample 7: find()", "font-size:20px;");
var arr10 = [10 , 20 , 30 ,40 ,50 ,60, 70, 80 ,90]; 
var findElement = arr10.find(function(element, index, array){
    return element > 50;
})

console.log(findElement); // here we are finding the first element of the array that is greater than 50 and returning it.
//===============================================================================================================
// findIndex() => returns the index of the first element of the array that satisfies the condition specified by the function.
console.log("%cExample 8: findIndex()", "font-size:20px;");
var arr11 = [10 , 20 , 30 ,40 ,50 ,60, 70, 80 ,90]; 
var findIndexElement = arr11.findIndex(function(element, index, array){
    return element > 50;
});

console.log(findIndexElement); // here we are finding the index of the first element of the array that is greater than 50 and returning it.
//===========================================================================================================================
// sort() => sorts the array in place using the specified comparison function.
console.log("%cExample 9: sort()", "font-size:20px;");
var arr12 = [45 , 5 , 120 , 90 , 70];
var sortedArr = arr12.sort(function(a, b){
    console.log(`a: ${a} , b: ${b}`);
    return a - b; // here we are sorting the array in ascending order.
});
console.log("---------------------------------------------")
var arr13 = [45 , 5 , 120 , 90 , 70];
var sortedAr2 = arr13.sort(function(a, b){
    console.log(`a: ${a} , b: ${b}`);
    return b - a; // here we are sorting the array in descending order.
});

console.log("Ascending Order: ",sortedArr); // here we are printing the sorted array.

console.log("Descending Order: ",sortedAr2); // here we are printing the sorted array in descending order.

//or 
console.log(arr12.sort()); // here we are sorting the array in ascending order and returning it.
//===============================================================================================================
// reverse() => reverses the order of the elements in the array.
console.log("%cExample 10: reverse()", "font-size:20px;");
var arr14 = [90,70,40,60,80,10,30,50,20];
var reversedArr = arr14.reverse();

console.log(reversedArr); // here we are reversing the order of the elements in the array and returning it.
//==========================================================================================================
