// 1. Write a program that takes two user inputs for first and 
// last name using prompt and merge them in a new variable 
// titled fullName. Greet the user using his full name. 


var firstName = prompt("Enter your first name:");


var lastName = prompt("Enter your last name:");


firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();


var fullName = firstName + " " + lastName;


alert("Hello, " + fullName + "!");

// 2. Write a program to take a user input about his favorite 
// mobile phone model. Find and display the length of user 
// input in your browser 

var mobileModel = prompt("Enter your favorite mobile phone model:");


var modelLength = mobileModel.length;


alert("The length of your input is: " + modelLength);

// 3. Write a program to find the index of letter “n” in the word 
// “Pakistani” and display the result in your browser .

var word = "Pakistani";


var index = word.indexOf("n");


alert("The index of letter 'n' in '" + word + "' is: " + index);

// 4. Write a program to find the last index of letter “l” in the 
// word “Hello World” and display the result in your browser.

var word = "Hello World";


var lastIndex = word.lastIndexOf("l");


alert("The last index of letter 'l' in '" + word + "' is: " + lastIndex);

// 5. Write a program to find the character at 3rd index in the 
// word “Pakistani” and display the result in your browser.

var word = "Pakistani";


var charAtIndex3 = word.charAt(3);


alert("The character at index 3 in '" + word + "' is: " + charAtIndex3);

// 6. Repeat Q1 using string concat() method. 

var firstName = prompt("Enter your first name:");


var lastName = prompt("Enter your last name:");


var fullName = firstName.concat(" ", lastName);


alert("Hello, " + fullName + "!");

// 7. Write a program to replace the “Hyder” to “Islam” in the 
// word “Hyderabad” and display the result in your browser.

var city = "Hyderabad";


var newCity = city.replace("Hyder", "Islam");


alert("After replacement: " + newCity);

// 8. Write a program to replace all occurrences of “and” in the 
// string with “&” and display the result in your browser. 
// var message = “Ali and Sami are best friends. They play cricket and 
// football together.”;

var message = "Ali and Sami are best friends. They play cricket and football together.";


var newMessage = message.replace(/and/g, "&");


alert(newMessage);

// 9. Write a program that converts a string “472” to a number 
// 472. Display the values & types in your browser.

var str = "472";


var num = Number(str);


document.write("String value: " + str + "<br>");
document.write("Type of string: " + typeof str + "<br><br>");

document.write("Number value: " + num + "<br>");
document.write("Type of number: " + typeof num);

// 10. Write a program that takes user input. Convert and 
// show the input in capital letters.

var userInput = prompt("Enter any text:");


var capitalText = userInput.toUpperCase();


alert(capitalText);

// 11. 
// Write a program that takes user input. Convert and 
// show the input in title case.

var userInput = prompt("Enter any text:");


var words = userInput.toLowerCase().split(" ");
var titleCase = "";

for (var i = 0; i < words.length; i++) {
    titleCase += words[i].charAt(0).toUpperCase() + words[i].slice(1) + " ";
}


alert(titleCase);

// 12. Write a program that converts the variable num to 
// string. 
// Remove the dot to display “3536” display in your browser.

var num = 35.36;


var numStr = num.toString();


var result = numStr.replace(".", "");


document.write("Number: " + num + "<br>");
document.write("After conversion and removing dot: " + result);

// 13. Write a program to take user input and store username 
// in a variable. If the username contains any special symbol 
// among [@ . , !], prompt the user to enter a valid username. 
// For character codes of [@ . 
// Note: 
// ASCII code of ! is 33 
// ASCII code of , is 44 
// ASCII code of . is 46 
// ASCII code of @ is 64

var username = prompt("Enter username:");
var isValid = true;

for (var i = 0; i < username.length; i++) {
    var code = username.charCodeAt(i);

  
    if (code === 33 || code === 44 || code === 46 || code === 64) {
        isValid = false;
        break;
    }
}


if (isValid) {
    alert("Username is valid");
} else {
    alert("Please enter a valid username");
}

// 14. You have an array 
// A = [cake”, “apple pie”, “cookie”, “chips”, “patties”] 
// Write a program to enable “search by user input” in an 
// array. After searching, prompt the user whether the given 
// item is found in the list or not. 
// Note: Perform case insensitive search. Whether the user 
// enters cookie, Cookie, COOKIE or coOkIE, program 
// should inform about its availability. Example:

var A = ["cake", "apple pie", "cookie", "chips", "patties"];


var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");


var searchItem = userInput.toLowerCase();


var found = false;


for (var i = 0; i < A.length; i++) {
    if (A[i] === searchItem) {
        found = true;
        break;
    }
}


if (found) {
    alert(userInput + " is available in our bakery.");
} else {
    alert("Sorry, " + userInput + " is not available in our bakery.");
}

// 15. Write a program to take password as an input from 
// user. The password must qualify these requirements: 
// a. It should contain alphabets and numbers 
// b. It should not start with a number 
// c. It must at least 6 characters long 
// If the password does not meet above requirements, 
// prompt the user to enter a valid password. 
// For character codes of a-z, A-Z & 0-9, refer to ASCII 
// table at the end of this document.

var username = prompt("Enter your username:");


var isValid = true;


for (var i = 0; i < username.length; i++) {
    var charCode = username.charCodeAt(i);
    if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
        isValid = false;
        break;
    }
}


if (isValid) {
    alert("Username accepted: " + username);
} else {
    alert("Please enter a valid username without @ , . !");
}

// 16. Write a program to convert the following string to an 
// array using string split method. 
// var university = “University of Karachi”; 
// Display the elements of array in your browser.

var university = "University of Karachi";


var universityArray = university.split("");


for (var i = 0; i < universityArray.length; i++) {
    document.write(universityArray[i] + "<br>");
}

// 17. Write a program to display the last character of a user 
// input.

var userInput = prompt("Enter any text:");


var lastChar = userInput.charAt(userInput.length - 1);


alert("The last character of your input is: " + lastChar);

// 18. You have a string “The quick brown fox jumps over the 
// lazy dog”. Write a program to count number of 
// occurrences of word “the” in given string.

var text = "The quick brown fox jumps over the lazy dog";

var matches = text.match(/the/gi);


var count = matches ? matches.length : 0;


alert("The word 'the' occurs " + count + " times in the string.");