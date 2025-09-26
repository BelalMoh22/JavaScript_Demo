/*
1.Regular Expression : it is a sequence of characters that forms a search pattern.
- It is used to search for a pattern in a string and to match it. 
- It is also used to replace a pattern in a string with a new pattern.
- It is also used to test if a string matches a pattern.
- It is also used to split a string into an array of substrings.
    syntax : /pattern/modifiers
    or : new RegExp(pattern,modifiers)
2.Regular Expression Modifiers :
    - g : global
    - i : case insensitive
    - m : multiline
    - s : dot 
    - u : unicode
    - y : sticky

3. Regular Expression Methods :
    - exec() : it is used to search for a pattern in a string and to match it.
    - test() : it is used to test if a string matches a pattern.
    - match() : it is used to search for a pattern in a string and to match it.
    - search() : it is used to search for a pattern in a string and to match it.
    - replace() : it is used to replace a pattern in a string with a new pattern.
    - replaceAll() : it is used to replace all occurrences of a pattern in a string with a new pattern.
    - split() : it is used to split a string into an array of substrings.

4. Regular Expression Range :
    Note : - ^ : this symbol means not 
    -(X|Y) : it is used to match either X or Y
    - [0-9] : it is used to match any digit between 0 and 9
    - [a-z] : it is used to match any lowercase letter between a and z
    - [A-Z] : it is used to match any uppercase letter between A and Z
    - [a-zA-Z] : it is used to match any letter between a and z or A and Z
    - [a-zA-Z0-9] : it is used to match any letter between a and z or A and Z or any digit between 0 and 9
    -[^0-9] : it is used to match any character that is not a digit between 0 and 9
    -[^a-z] : it is used to match any character that is not a lowercase letter between a and z

5. Regular Expression Special Characters Class :
    - \ : escape character -> it is used to escape special characters
    - . : dot -> matches any character except new line or other line terminators
    - \d : digit -> matches any digit between 0 and 9
    - \D : not digit -> matches any character that is not a digit between 0 and 9
    - \w : word -> matches any letter, digit, or underscore
    - \W : not word -> matches any character that is not a letter, digit, or underscore
    - \s : white space -> matches any white space character
    - \S : not white space -> matches any character that is not a white space character
    - \b : word boundary -> matches the beginning or end of a word
    - \B : not word boundary -> matches that not at the beginning or end of a word

6. Regular Expression Quantifiers :
    - + : one or more
    - * : zero or more
    - ? : zero or one
    - {n} : exactly n
    - {n,} : n or more
    - {n,m} : between n and m
    - $ : end of string
    - ^ : start of string
    - ?= : followed by something
    - ?! : not followed by something
    

*/
// Regular Expression
console.log("%c Regular Expression:", "font-size : 20px;");
let myString = "Hello Elzero Web School I Love elzero";

let regex = /elzero/;

// expression.test(string) : it is used to test if a string matches a pattern and return true or false
console.log("%c expression.test(string)", " font-size : 16px;");
console.log()
console.log(regex.test(myString)); // true

// string.match(expression) : it is used to search for a pattern in a string and to match it and return an array of matches
console.log("%c string.match(expression)", " font-size : 16px;");
console.log(myString.match(regex)); // ["Elzero"]

// Regular Expression Modifiers
let regex2 = /elzero/i; // i : case insensitive 
console.log("%c Regular Expression Modifiers", " font-size : 20px;");
// i : case insensitive : it is used to ignore the case of the characters in the pattern and return the first match in the string
console.log("%c i : case insensitive", " font-size : 16px;");
console.log(myString.match(regex2)); 
// g : global : it is used to find all matches in the string and return an array of matches
console.log("%c g : global", " font-size : 16px;");
// let regex3 = /elzero/gi;
//or
let regex3 = new RegExp("elzero", "gi");
console.log(myString.match(regex3));
// -Match Function return null if there is no match
//============================================================================================================================================
//Range
console.log("%c Range", " font-size : 20px;");
let tld = "Com Net Org code Io Info";

let tldrRegxp = /(Net|Org|code|Io|Info|Com)/i; // here it will return the first match
// let tldrRegxp = /(Net|Org|code|Io|Info|Com)/gi; // here it will return all matches

console.log(tld.match(tldrRegxp)); 
console.log("%c Digits", " font-size : 16px;");
let nums = "12345678910";
let numsRegxp = /[0-9]/g; // here it will return all matches
let numsRegxp2 = /[^0-9]/g; // here it will return no matches if there are all digits 
console.log(nums.match(numsRegxp));
console.log(nums.match(numsRegxp2));

let specialNums = "12345678910!@#$%^&*()";
let specialNumsRegxp = /[^0-9]/g;
console.log(specialNums.match(specialNumsRegxp));

// Practice 
console.log("%c Practice", " font-size : 20px;");
let practice = "Os1 Os1Os Os2 Os8 Os8Os";
let practiceRegxp = /Os[5-9]Os/ig;
console.log(practice.match(practiceRegxp));
//=====================================================================
console.log("%c Letters", " font-size : 16px;");
let myString2= "ABCDEFGHIJKYZabecdfghijkrstuvwxy*&/()z039493";
let myString2Regxp = /[a-z]/g;
let myString2Regxp2 = /[^a-z]/g;
let myString2Regxp3 = /[A-Z]/g; 
console.log(myString2.match(myString2Regxp2));
console.log(myString2.match(myString2Regxp3));

let aAndcande = /[ace]/g;
console.log(myString2.match(aAndcande));
let notaAndcande = /[^ace]/g;
console.log(myString2.match(notaAndcande));

let lettersCapsandSmall = /[A-Za-z]/g;
console.log(myString2.match(lettersCapsandSmall));
let notlettersCapsandSmall = /[^A-Za-z]/g;
console.log("%c Letters and Digits", " font-size : 16px;");
console.log(myString2.match(notlettersCapsandSmall));
let lettersCapsandSmallAndDigits = /[A-Za-z0-9]/g;
console.log(myString2.match(lettersCapsandSmallAndDigits));
let notLettersCapsandSmallAndDigits = /[^A-Za-z0-9]/g;
console.log(myString2.match(notLettersCapsandSmallAndDigits));
//=================================================================================
// Special Characters
console.log("%c Special Characters Classes", " font-size : 20px;");
let email= "O@@@g...com O@g.com O@g.net A@Y.com O-g.com o@s.org 1@1.com"

// dot : used to match any character except new line or other line terminators
console.log("%c dot", " font-size : 16px;");
let dot = /./g;
console.log(email.match(dot));

// word : used to match any character except new line or other line terminators
console.log("%c word", " font-size : 16px;");
let word = /\w/g;
console.log(email.match(word));

// notword : used to match any character that is not a letter, digit, or underscore
console.log("%c notword", " font-size : 16px;");
let notword = /\W/g;
console.log(email.match(notword));

// space : used to match any white space character
console.log(" %c space", " font-size : 16px;");
let space = /\s/g;
console.log(email.match(space));

// notspace : used to match any character that is not a white space character
console.log("%c notspace", " font-size : 16px;");
let notspace = /\S/g;
console.log(email.match(notspace));

// digit : used to match any digit character
console.log("%c digit", " font-size : 16px;");
let digit = /\d/g;
console.log(email.match(digit));
// notdigit : used to match any character that is not a digit character
console.log("%c notdigit", " font-size : 16px;");
let notdigit = /\D/g;
console.log(email.match(notdigit));
console.log("-------------------------------------------")
console.log("%c valid email", " font-size : 16px;");
let valid = /\w@\w.(com|net)/g
console.log(email.match(valid));
let names = "Sayed 1Spam 2Spam 3Spam Spam4 Spam5 Osama Ahmed";

let  spam = /(\bSpam|Spam\b)/g;
console.log(names.match(spam));
//================================================================================================
//Quantifiers
console.log("%c Quantifiers", " font-size : 20px;");
console.log("%c + : one or more", " font-size : 16px;");
let mails = "o@nn.sa osama@gmail.com elzero@gmail.net osama@mail.ru" 

// let mailsRegxp = /\w+@\w+.(com|net)/g;
let mailsRegxp = /\w+@\w+.\w+/g;
console.log(mails.match(mailsRegxp));

 console.log("%c * : zero or more", " font-size : 16px;");
let numbers = " 0110 10 150 05120 0560 350 00"

let numbersRegxp = /0\d*0/g;
console.log(numbers.match(numbersRegxp));

console.log("%c ? : zero or one", " font-size : 16px;");
let urls = "https://google.com http://www.website.net web.com"
let urlsRegxp = /(https?:\/\/)?(www.)?\w+.\w+/g;
console.log(urls.match(urlsRegxp));

console.log("%c {n} : exactly n times", " font-size : 16px;");
let serials = "S100S S3000S S50000S S600000S S7000000S"
let serialsRegxp = /S\d{3}S/ig;
console.log(serials.match(serialsRegxp));

console.log("%c {n,m} : at least n and at most m times", " font-size : 16px;");
let serials2 = "S100S S3000S S50000S S600000S S7000000S"
let serials2Regxp = /S\d{4,5}S/ig;
console.log(serials2.match(serials2Regxp));

console.log("%c {n,} : n or more times", " font-size : 16px;");
let serials3 = "S100S S3000S S50000S S600000S S7000000S"
let serials3Regxp = /S\d{4,}S/ig;
console.log(serials3.match(serials3Regxp));

let myString3= "We Love Programming";
let names2 = "1OsamaZ 2AhmedZ 3Mohammed 4MoustafaZ 5GamalZ"

console.log("%c $ : end of string", " font-size : 16px;");
console.log(/ing$/ig.test(myString3));

console.log("%c ^ : start of string", " font-size : 16px;");
console.log(/^\w/ig.test(myString3));
console.log(/^\s/ig.test(myString3));

console.log("%c | : either or", " font-size : 16px;");
console.log(names2.match(/1OsamaZ|2AhmedZ|3Mohammeds|4MoustafaZs|5GamalZs/g));

console.log("%c () : grouping", " font-size : 16px;");
console.log(mails.match(/(\w+@\w+.\w+)/g));

console.log("%c . : match anything", " font-size : 16px;");
console.log(mails.match(/(\w+@\w+.\w+)/g));

console.log("%c ?= : followed by something", " font-size : 16px;");
console.log(names2.match(/\d\w{5}(?=Z)/ig));

console.log("%c ?! : not followed by something", " font-size : 16px;");
console.log(names2.match(/\d\w{8}(?!Z)/ig));

// replace 
console.log("%c replace", " font-size : 20px;");
let myString4= "I Love Programming and @ Because @ is Amazing";
console.log(myString4.replace("@", "JavaScript"));

//replaceAll 
console.log("%c replaceAll", " font-size : 20px;");
console.log(myString4.replaceAll("@", "JavaScript"));
// or
let regexp4=/@/ig;
console.log(myString4.replaceAll(regexp4, "JavaScript"));
//=========================================================================
// Form Validation
console.log("%c Form Validation", " font-size : 20px;");
var form = document.getElementById("register");
form.onsubmit = function(e) {
    let phoneinput = document.getElementById("phone").value;
    let phoneRegExp = /\(\d{4}\)\s\d{3}-\d{4}/ig
    let validationResult = phoneRegExp.test(phoneinput);
    if(!validationResult) {
        console.log(validationResult)
        e.preventDefault();
    }
}
//===================================================END OF PART 7======================================================================