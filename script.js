// QUESTION NO : 01

var ch = prompt("Enter a character");

var code = ch.charCodeAt(0);

if(code >= 48 && code <= 57){
    alert("It is a number");
}else if(code >= 65 && code <= 90){
    alert("It is a Uppercase letter");
}else if( code >= 97 && code <= 122){
    alert("It is a Lowercase letter");
}else{
    alert("Other Character")
}


// QUESTION NO : 02

var num1 = +prompt("Enter first number");
var num2 = +prompt("Enter second number");

if(num1 > num2){
    alert("First Number is larger");
}else if (num2 > num1){
    alert("Second Number is larger");
}else{
    alert("Both numbers are equal");
}

// QUESTION NO : 03


var num = +prompt("Enter a number");

if(num > 0){
    alert("Positive number");
}else if(num < 0){
    alert("Negative number");
}else {
    alert("Zero")
}


// QUESTION NO : 04

var ch = prompt("Enter a character");
ch = ch.toLowerCase();


if(ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u"){
    alert("True (Vowel)");
}else {
    alert("False (Not a vowel)");
}

//  QUESTION NO : 05

var correctPassword = "12345";

var userPassword = prompt("Enter your password");

if(!userPassword){
    alert("Please enter your password");
}else if(userPassword === correctPassword){
    alert("Correct! The password you entered matches the original password");
}else {
    alert("Incorrect password")
}


// QUESTION NO : 06

var greeting;
var hour = 13;

if(hour < 18){
    greeting = "Good day";
}else {
    greeting = "Good evening"
}

alert(greeting);


// QUESTIOIN NO : 07


var time = +prompt("Enter time in 24-hour format (e.g. 1900)");

if(time >= 0 && time < 1200){
    alert("Good Morning");
} else if(time >= 1200 && time < 1700){
    alert("Good Afternoon");
} else if (time >= 1700 && time < 2100){
    alert("Good Evening");
} else if (time >= 2100 && time <= 2359){
    alert("Good Night");
} else {
    alert("Invalid time")
}
