//                                   ASSIGNMENTS OF JAVASCRIPT   
// Chapter # 1   ALERT 
//    Question # 01
alert();
//    Question # 02
alert('Error! Please enter a valid Password.');
//    Question # 03
alert("Welcome to JS Land.. \nHappy Coding");
//    Question # 04
// I wrote this code in console .
alert('Hello! I can run JS through my web browsers console');

// Chapter # 2 VARiABLES FOR STRING
// Question # 01
var userName;
console.log(userName);
// Question # 02
var myName = "Ali dad";
// Question # 03
var message = "Hello world";
alert(message);
// Question # 04
var Name = "Ali dad";
var age = 18;
var Qualification = "Certififed Mobile Application Development";
alert( Name);
alert(age);
alert(Qualification);
// Question # 05
var pizza = "Pizza\nPizz\nPiz\nPi\nP";
console.log(pizza);
// Question # 06 
var email = "Alidaddev1@gmail.com";
alert( 'My email address is ' + email );
// Question # 07
var Book = "A smarter way to learn Javascript";
alert('I am trying to learn from the Book. ' + Book);
// Question # 08
document.write("Yah! I can write HTML content through Javascript <br>");
// Question # 09 
var decoration = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(decoration);


// Chapter # 3 VARIABLES FOR NUMBERS
// Question # 01
var age = 18;
alert(age);
// question # 02
var n = 4;
var visitedNumber = "You have visited this slide " + n + " times";
alert(visitedNumber);
// Question # 03
var BirthYear = 2007 ; 
var birthMessage = "My Birth year is " + BirthYear + " <br> Data type of my Declared variable is Number ";
document.write(birthMessage);
// Question # 04
var visitor = "<br> Ali dad";
var Ordered = "5 T-Shirt(s) on ";
var store = "XYZ Store ";
document.write(visitor + Ordered + store);

// Chapter # 4 VARIABLE NAMES : LEGAL & ILLEGAL

// Question # 01
var a ,b ,c ; 

// Question # 2
// Legal
var _Count ;
var $special;
var age1;
var totalCurrency;  
var userName;
// Illegal
// var 1name;
// var user-name;
// var @rate ;
// let var ;
// var first name;


// Question # 3 
// Rules for naming variables :
var h1 = '<h1> RULES FOR NAMING JS VARIABLES </h1><br>';
var a = "Variables name can only contain $, _, Letters, numebers <br> For example $my_1stVariable <br>";
var b = "Variables must begin with a $ , _ , Letter <br> FOR EXAMPLE $name , _name , name <br>";
var c = "Variables are Case Sensitive<br>";
var d = "Variables name should not be JS keyword";
document.write(h1 + a + b + c + d);