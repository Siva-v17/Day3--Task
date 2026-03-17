// Take a string number from prompt and convert it to number, then add 10 and print the result.

let num = prompt("Enter the number: ");
num = Number(num);
let result=num+21;
console.log(result);

// Take two numbers using prompt, convert them using Number() and print their sum.

let n1 = prompt("Enter the n1: ");
let n2 = prompt("Enter the n2: ");
let result1 = n1+n2;
console.log(result);

// Take a user input value and print whether it becomes true or false using Boolean().

let val = prompt("Enter the value : ");
let result2 = Boolean(val);
console.log(result2);

// Convert "123" to number and multiply by 5.

let n3 = Number("123");
let result3 = n3*5;
console.log(result3);

// Convert "100" and "50" to numbers and find difference.

let n4 = 100;
let n5 = 50;
let result4 = n4-n5;
console.log(result4);

// Convert null, undefined, and "" into numbers and print the result.

let a = Number(null);
console.log(a);

let b = Number(undefined);
console.log(b);

let c = Number("");
console.log(c);

// Add "10" and 20 and explain why the result happens.

let result5 = "10" + 20;
console.log(result5);

// Convert "25" into number and check if it is greater than 20.

let n6 = Number("25");
let result6 = n6 > 20;
console.log(result6);

// Ask user age and check if they are eligible to vote.

let age = prompt("Enter your age : ");
if(age > 18){
    console.log("Eligible");
}else{
    console.log("Not Eligible");
}

// Take a number and check if it is positive or negative.

let n7 = prompt("Enter your n7 : ");
if(n7>0){
    console.log("Positive");
}else{
    console.log("Negative");
}

// Check if a number is even or odd.

let n8 = prompt("Enter your n8 : ");
if(n8/2==0){
    console.log("Even");
}else{
    console.log("Odd");
}

// Take 3 numbers and print the largest number.

// Ask user temperature
// above 35 → "Hot day"
// below 20 → "Cold day"
// otherwise → "Normal weather"

let temp = prompt("Enter the temperature : ");
if(temp>35){
    console.log("Hot Day");
}else if(temp<20){
    console.log("Cold Day");
}else{
    console.log("Normal Day");
}

// Check if a student passed or failed (pass mark = 35).

let n9 = prompt("Enter your n9 : ");
if(n9>=35){
    console.log("Pass");
}else{
    console.log("Fail");
}

// Ask username and password and validate login.

let username = prompt("Enter your username : ");
let password = prompt("Enter your Password : ");
if(username=="Siva" && password=="Nithya"){
    console.log("Validate login");
}else{
    console.log("Not Validate login");
}

// Check if a year is leap year.

let year = Number(prompt("Enter the Year : "));
if(year%4==0){
    console.log("Leap Year");
}else{
    console.log("Not Leap Year");
}

// Ask user time (24 hours) and show
// Morning / Afternoon / Evening / Night.

let time=Number(prompt("Enter the Time : "));
if(time<12){
    console.log("Morning");
}else if(12<16){
    console.log("Afternoon");
}else if(16<20){
    console.log("Evening");
}else if(20<24){
    console.log("Night");
}else{
    console.log("Time not found");
}

// Ask salary and calculate tax
// 50000 → 20% tax
// 30000 → 10% tax
// else → no tax.

let salary = Number(prompt("Enter the salary : "));
let tax1=0.20;
let tax2=0.10;
if(salary==50000){
    console.log(salary-(salary*tax1));
}else if(salary==30000){
    console.log(salary-(salary*tax2));
}else{
    console.log("No tax");
}

// Print numbers 1 to 10 using for.
let n10 = Number(prompt("Enter the n10 : "));
for(let i=n10 ; i<=10 ; i++ ){
    console.log(i);   
}

// Print 10 to 1 countdown.

let n11 = Number(prompt("Enter the n11 : "));
for(let i=n11 ; i>=1 ; i-- ){
    console.log(i); 
}

// Print even numbers from 1–50.

let n12 = Number(prompt("Enter the n12 : "));
for(let i=1 ; i<=n12 ; i++){
    if(i%2==0){
        console.log(i); 
    }
}

// Print odd numbers from 1–50.

let n13 = Number(prompt("Enter the n13 : "));
for(let i=1 ; i<=n13 ; i++){
    if(i%2!=0){
        console.log(i); 
    }
}

// Print multiplication table for a given number.

let n14 = Number(prompt("Enter a n14 :"));
for (let i = 1; i <= 10; i++) {
    console.log(n14 + " x " + i + " = " + (n14 * i));
}

// Find sum of numbers from 1–100.
let sum = 0 ;
for(let i=1 ; i<=100 ; i++){
    sum = sum+i;   
}
console.log(sum);

// Find factorial of a number.

let n15 = 8;
let factorial = 1;
for (let i = 1; i <= n15; i++) {
    factorial = factorial * i;
}
console.log(factorial);

// Count how many numbers between 1–100 are divisible by 5.

let n16 = 100;
let count = 0;
for (let i = 1; i <= n16; i++) {
    if(i%5==0){
        count ++;
    }
}
console.log(count);

// Print square of numbers from 1–10.

for (let i = 1; i <= 10; i++) {
    console.log(i * i);
}

// Reverse a number using loop.
// Example
// 1234 → 4321

let n17 = 1234;
let rev = 0;
while(n17>0){
    let digit = n17 % 10;
    rev = rev * 10 + digit;
    n17 = Math.floor(n17 / 10);
}
console.log(rev);

// Print all elements in array using for of.
// ["apple","banana","orange"]
// Count total elements in an array.

let arr=["apple","banana","orange"];
let count1 = 0;
for(let i=0 ; i<arr.length ; i++){
    count1 ++;
}
console.log(count1);

// Find largest number in array.

let arr1 = [10,20,30,40,50];
let n18 = arr1[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > n18) {
        n18 = arr[i];
    }
}
console.log(n18);

// Find sum of array numbers.

let arr2 = [10,20,30,40,50];
let sum1 = 0 ;
for(let i=0 ; i < arr2.length ; i++){
    sum1 = sum1+arr2[i];   
}
console.log(sum1);

// Print only even numbers from array.
// Example
// [2,5,8,11,20]
// Output
// 2
// 8
// 20

let arr3=[2,5,8,11,20];
for(let i=0 ; i < arr3.length ; i++){
    if(arr3[i]%2==0){
        console.log(arr3[i]);
    }
}

// Print all keys and values from object using for in.
// {
// name:"John",
// age:25,
// city:"Chennai"
// }

let obj={
name:"John",
age:25,
city:"Chennai"
};
for(let key in obj){
    console.log(key+" "+obj[key]);
}

// Count how many properties are inside an object.

let obj1={
name:"John",
age:25,
city:"Chennai"
};
let count2=0;
for(let a in obj1){
    count2 ++;
}
console.log(count2);

// Check if object contains salary property.
let obj3 = {
    name: "John",
    age: 25,
    city: "Chennai"
};
if ("salary" in obj3) {
    console.log("Salary property exists");
}else{
    console.log("Salary property does not exist");
}

// Print only values from object.

let obj4={
name:"John",
age:25,
city:"Chennai"
};
for(let a in obj4){
    console.log(obj4[a]);
}

// Create employee object and display employee details.
// Example
// name
// role
// salary
// department

let emp = {
    name:"Siva",
    role: "Developer",
    salary: 90000,
    department: "Technical"
};
console.log(emp.name);
console.log(emp.role);
console.log(emp.salary);
console.log(emp.department);
