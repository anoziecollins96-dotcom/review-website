// variables and data 
var name = 'chibyke'
let age = 21
var weight = 40.54
let userName = 'chibyke000'
const complexion = "fair"
let isAlive = true

console.log(name)
console.log(age)
console.log(isAlive);


// string operations
let word = 'hello world'
// operations
// getting elements
console.log(word)
console.log(word[0])

// lenght of a string
console.log(word.lenght);

// string casing
console.log(word.toUpperCase());
console.log(word.toLowerCase());

// checking if an element is in a string (getting element position)
console.log(word.indexOf('h'));

// concatination
let greet = 'hope you are all doing well'
console.log(word +  ' ' + greet);

// appending 
greet += " today"
console.log(greet);

// slicing or  filtering a string
console.log(word.slice(2, 7));

// replacing in a string
console.log(word.replace('world' , 'school'));
   

// arithemetric operation
let num1 = 40
let num2 = 2


console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 ** num2);
console.log(num1 / num2);
console.log(num1 % num2);

num1 = num1 + 10
num1 += 10

// conditions
let num3 = 100
let num4 = 50

if(num3 > num4){
    console.log('num3 is  greater than num4');


}
else{
    console.log('num3 is not greater than num4');

}
// logical 
if(num3 > num4 && num3 == 20){
    console.log('and logical operator executed');
 
}
else{
    console.log('and logical operator did not execute');
}

if(num3 > num4 || num3 == 20){
    console.log('or logical operator executed');
}
else{
    console.log('or logical operator did not execute');
}

// else if
if(num3 < num4){
    console.log('first condition');
}
else if(num3 == 5){
    console.log('second condition');

}
else if(num4 < num3){
    console.log('third condition');
}
else{
    console.log('default condition');



    console.log('good afternoon')
     console.log('good afternoon')
} console.log('good afternoon')
 console.log('good afternoon')
console.log('good afternoon')
 console.log('good afternoon')
 console.log('good afternoon')
 console.log('good afternoon')
 console.log('good afternoon')

for(let i=0; i < 10; i++){
    console.log('good afternoon', i);

}

console.log('\n');

for(let i = 10; i > 0; i--){
    console.log('good afternoon', i);
}

let x = 0
while(x < 10){
    console.log('good afternoon', x);
    x++

}
console.log('\n');

let i = 10
while(i > 0){
    console.log('good afternoon', i);
    i--
}

// arrays
let students = ['obi', 'ada', 'john', 'dan']
// operations
// getting array elements
console.log(students);
console.log(students[0]);

// length of array
console.log(students.length);

// adding elements to an array
students.push('david')
students.unshift('phil')
console.log(students);

// removing elements 
students.pop()
students.shift()
console.log(students);

// replace an element with another
students[0] = 'gerald'
console.log(students);

// functions
function addNum(){
    let num5 = 10  
    let num6 = 2
    let res = num5 + num6
    console.log(res);
}
addNum()
addNum()
addNum()

function addNumTwo(num5, num6){
    let res = num5 + num6
    console.log(res);
}
addNumTwo(100, 40)
addNumTwo(20, 40)
addNumTwo(90, 10)

function getDetails(){
    let fname = 'chucky'
    let lname = 'cheese'
    let fullName = fname + ' ' + lname
    return fullName
}
let myName = getDetails()
console.log(myName);