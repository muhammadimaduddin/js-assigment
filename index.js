//Strings: Measuring Length and Extracting Part

var str = "Hello, World!"
console.log(str.length)   

console.log(str.slice(7, 12))

let sentence = "The cat is sleeping"
console.log(sentence.includes("cat"))

console.log(sentence.indexOf("sleep"))



//Strings: Finding a Character at a Location

let text1 = "JavaScript"
console.log(text1[3])   

let text2 = "Programming"
console.log(text2[text2.length-1])


 
//Rounding Numbers

let num1 = 7.8
console.log(Math.round(num1))

let num2 = 5.9
console.log(Math.floor(num2))

let num3 = 4.2
console.log(Math.ceil(num3))



//Generating Random Numbers

console.log(Math.random())

console.log(Math.floor(Math.random()*10)+1)

let strNum = "100"
console.log(parseInt(strNum))

let strFloat = "3.141"
console.log(parseFloat(strFloat))


//Converting Strings to Numbers and Numbers to Strings

let num4 = 250
console.log(num4 + "")   

let strNum2 = "45.67"
console.log(Number(strNum2))

let num5 = 5.6789
console.log(num5.toFixed(2))

let num6 = 3.1415926535
console.log(num6.toFixed(4))
