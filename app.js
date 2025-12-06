
// TASK 1 (IF ELSE IF) 

var age = prompt("Enter your age:");
age = Number(age);

if (age > 60) {
    console.log("Senior Citizen");
} 
else if (age >= 41 && age <= 60) {
    console.log("Middle Aged");
} 
else if (age >= 21 && age <= 40) {
    console.log("Young Adult");
} 
else if (age >= 11 && age <= 20) {
    console.log("Teenager");
} 
else {
    console.log("Child");
}


// TASK 2 (SWITCH CASE) - NEW CONCEPT

var dayNum = prompt("Enter week day number (1-7):");
dayNum = Number(dayNum);

switch(dayNum){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day Number");
}



// TASK 3 (FOR LOOP)

for (var i = 1; i <= 20; i++) {
    console.log(i);
}


// TASK 4 (WHILE LOOP)

var num = prompt("Enter number for countdown:");
num = Number(num);

while (num >= 1) {
    if (num % 3 === 0) {
        console.log(num);
    }
    num--;
}


// TASK 5 (DO WHILE)

var userNum;
do {
    userNum = prompt("Enter number greater than 50:");
    userNum = Number(userNum);
} while (userNum <= 50);

console.log("Final number entered: " + userNum);


// TASK 6 (NESTED LOOPS)

for (var a = 1; a <= 10; a++) {

    if (a % 2 === 0) {

        for (var b = 1; b <= a; b++) {
            console.log("Inner loop number: " + b);
        }

    }
}


// TASK 7 (FIZZ BUZZ)

for (var x = 1; x <= 15; x++) {
    if (x % 3 === 0) {
        console.log("Fizz");
    } else if (x % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(x);
    }
}



// TASK 8 (VARIABLE UPDATE)

var score = prompt("Enter starting score:");
score = Number(score);

var oldScore = score;
score = score + 20;

console.log("Original Score: " + oldScore);
console.log("New Score: " + score);


// TASK 9 (STRING CONCAT)

var firstName = prompt("Enter your first name:");
var beforeName = firstName;

firstName += " " + "your last name or caste";

console.log("Original Name: " + beforeName);
console.log("Updated Name: " + firstName);



// TASK 10 (PRICE CALCULATION)

var price = prompt("Enter product price:");
price = Number(price);

var oldPrice = price;
price = price - (price * 0.10);

console.log("Original Price: " + oldPrice);
console.log("Price after discount: " + price);


// TASK 11 (ARRAY + LOOP)

var items = [];
for (var t = 1; t <= 5; t++) {
    var itemName = prompt("Enter item " + t);
    items.push(itemName);
}

for (var k = 0; k < items.length; k++) {
    console.log("Item: " + items[k]);
}


// TASK 12 (INDEX UPDATE)

var arr1 = [5, 10, 15, 20, 25];
arr1[1] = 50;  
arr1[3] = 100;

console.log(arr1);


// TASK 13 (MULTIPLY EACH ELEMENT)

var arr2 = [1, 2, 3, 4, 5];
for (var s = 0; s < arr2.length; s++) {
    arr2[s] = arr2[s] * 2;
}
console.log(arr2);



// TASK 14 (ARRAY MERGING)

var list1 = [1, 2, 3];
var list2 = [4, 5, 6];
var merged = [];

for (var u = 0; u < list1.length; u++) {
    merged.push(list1[u]);
}
for (var v = 0; v < list2.length; v++) {
    merged.push(list2[v]);
}

console.log(merged);



// TASK 15 (CONDITIONAL ARRAY UPDATE)

var arr3 = [10, 15, 20, 25, 30];
for (var z = 0; z < arr3.length; z++) {
    if (arr3[z] % 10 === 0) {
        arr3[z] = arr3[z] + 5;
    }
}
console.log(arr3);