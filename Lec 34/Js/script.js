/*
1. Difference between var, let, and const :
    var : variable declaration, can be reassigned, can be accessed from anywhere in the code.
    let : block-scoped variable declaration, can be reassigned, can be accessed only within the block it is defined in.
    const : block-scoped variable declaration, cannot be reassigned, can be accessed only within the block it is defined in.
    
    A. Difference in scope:
        var : function-scoped, can be accessed from anywhere within the function.
        let : block-scoped, can be accessed only within the block it is defined in.
        const : block-scoped, cannot be reassigned, can be accessed only within the block it is defined in.

- Difference between local and function scope:
    Local scope: variables declared inside a function are only accessible within that function.
    Function scope: variables declared outside a function are accessible from anywhere within the function.

- Difference between block and local scope:
    Block scope: variables declared within a block (if, for, while, etc.) are only accessible within that block.
    Local scope: variables declared within a function are only accessible within that function.
*/
//=====================================================================================================================
//Scope :
console.log("%c Scope of Variables" , "font-size : 20px;");
//var
var x = 10;

function code(){
    var x =50 ; // here it is function-scoped so it can be accessed from anywhere within the function not out of it.
}


console.log(window.x); // here x is accessible from global scope

//let
let y =20; 
console.log(window.y); // here y is not accessible from global scope so it is block scope

// const 
const z =100;
console.log(window.z); // here z is block-scoped and cannot be reassigned so it can be accessed only within the block it is defined in.

// Reassignment of variables:
console.log("%c Reassignment of Variables" , "font-size : 20px;");
// var
var a =80 ; 
console.log(a);
a =40 ; 
console.log(a);

// let 
let b =100;
console.log(b);
b =50;
console.log(b);

// const 
const c =200;
console.log(c);
//c =300; // this will give an error as const cannot be reassigned.
// console.log(c);
//==========================================================================================
//Redeclaration of variables:
console.log("%c Redeclaration of Variables" , "font-size : 20px;");
// var
var e =50;
console.log(x);
var e =70;
console.log(x);

// let 
let f =100;
console.log(f);
// let f =200; // here it will give an error as f is already declared in the same block.
// console.log(f);

// const 
const g =200;
console.log(g);
// const g =300; // here it will give an error as g is already declared in the same block.
// console.log(g);
//=====================================================================================================
//Hoisting: it is the process of moving all the variable declarations to the top of the scope before any code execution.
console.log("%c Hoisting" , "font-size : 20px;");
// var
// var h;
// console.log(h); 
/*here it will give an error as h is not defined yet but if i declare it before using it 
then it will give undefined and if it declared after this line so it will also give undefined and
if it declare and assign after this line then it will give undefined not the assigned value.*/
// var h;
var h =50;

//let
// let i;
//console.log(i);
/*here it will give an error as i is not defined yet and if i declare it before using it 
then it will give an error as the const */
// let i;

// const
// const j; // here it will give an error as j is const and const must be declared and assigned at the same time.
//======================================================================================================================
console.log("%c Example" , "font-size : 20px;");
var k =50;

function code1() {
    if(false){
        var k = 25 ; /* 
        here it is hoisted to the top of the function and it will give 25 as it is the first declaration of k and 
        and as it is false so it is hoisted only and this give you undefined*/
    }
    console.log(k);
}

code1(); 

let l=100;

function code2() {
    if(false){
        let l = 50;
    }
    console.log(l); // here it will give 100 as it is the first declaration of l and it is not hoisted.
}

code2();
//===========================================================================================
var m = 100;

function m(){
    console.log("Islam")
}

console.log(typeof m) // here it will give number because variable assignment >>>> function assignment.

var n ;

function n(){
    console.log("Belal")
}

console.log(typeof n) // here it will give function because because variable declaration <<<< function declaration.
//====================================================================================================================
var o ; // declaration without assignment

var o; // redeclaration without assignment

var o =50 // declaration and assignment

var o =100; // redeclaration and assignment
//====================================================================================================================
