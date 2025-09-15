
// write a function to check that given string is anagram or not
function isAnagram(str1,str2)
{
  return  str1.split('').sort().join('') === str2.split('').sort().join('') ? "isAnagram" : "Not an Anagram"
}

console.log(isAnagram("evil","vile"))

// write a function which returns the longest word in sentence

function LongestWord(str)
{
 let longest =    str.split(' ')
        .reduce((accu,curr)=>{
            return accu.length > curr.length ? accu : curr
        })
    

    return longest;
}

console.log(LongestWord("Javascript is the fun languageyyyyyy"));


//Write a function to check given string is palendrome or not 


function isPalendrom(str)
{
    return str.split('').reverse().join('') === str ? "isPalendrom" : "Not a Plendrom";
}
console.log(isPalendrom('mom'));


// write a function to remove duplicate element from an array

function RemoveDuplicate(array)
{
    let newArray = [... new Set(array)]

    return newArray;
}


console.log(RemoveDuplicate([11,2,11,2,4,5,4]))



// write a function to return number of vowels from string

function CountVowel(str)
{
    let vowels = "aeiou"
    let count = 0
   for(let char of str)
   {
    vowels.includes(char.toLowerCase()) ? count++ : count;
   }

    return count;
}

console.log(CountVowel("eou"))


// write a function to find the largest number in an array

function FindMax(array)
{
    return array.reduce((acu,cur) => acu > cur ? acu : cur ,0);
}

console.log("Max num is:",FindMax([12333,23,232,43,543,3222]))

function isPrime(num)
{
    if(num <= 1) return false;
    if(num === 2 ) return true;
    if (num % 2 === 0) return false;
    for(let i = 3; i <= Math.sqrt(num); i +=2 )
    {
        if(num % i === 0) return false
    }

    return true;
}

console.log("Is Prime: ",isPrime(14))


// write a function to find the factorial of a number

function Factorial(num)
{
    let factorial = 1;
    for(let i=1; i <= num ; i++)
    {
        factorial *=  i
        
    }

    return factorial
}

console.log( "Factorial is",Factorial(0))


// write a functio to remove all white space form string

function RemoveSpaces(str)
{
     return str.replace(/\s+/g,"")
}

console.log("Removed all spaces", RemoveSpaces("the  is the way"))


let array = [1,2,4,5,7]

console.log(array.slice(-3))
console.log("find method",array.find(item => item > 8))



// write a function to swap to numbers without using third variable

let num1 = 10 ;
let num2 = 20;
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2

[num1,num2] = [num2,num1]

console.log("num1 :",num1,"num2:",num2)


function fuc1(a=0,b,c)
{

}

function fuc2(a,b,c=0){}

console.log(fuc1.length)
console.log(fuc2.length)


// write a function to find the common elements between two arrays

function findCommon(arr1,arr2)
{
    return arr1.filter((item)=> arr2.includes(item))

   

}

let arr1 = [1,3,2,4,];
let arr2 = [23,35,3,2]

console.log("Common element:",findCommon(arr1,arr2))



console.log(typeof (console.log('2'+'2')))//0
console.log(2 - '2')// 0
console.log('2' - 2)// 0


// write a function to add space between each word of a string

function addSpace(str)
{
  //  return  str.replace(/([a-z])([A-Z])/g,'$1 $2')

  return str.split('').map((ch,i)=> i > 0 && ch === ch.toUpperCase() ? " " + ch : ch).join('')
}

console.log(addSpace("ILoveJavaScript"))


let numbers = [12,122,4324,522,52,32,12,4]

let s = numbers.map((item)=> item > 100)
console.log(s)

console.log([]==[])

function Word(str)
{
  return  str.split(" ").map((word)=>{
        return word.charAt(0).toUpperCase() + word.slice(1) + "\n"
    }).join(' ')
}

console.log(Word("this is sachin parshetti"))


let user = {name:"sachin", age:27,city:{current:"Hyderabad",permanent:"Solapur"}}

 let user2 = structuredClone(user)

 user2.city.permanent = "hyderabad"

 console.log(user.city)
 console.log(user2.city)

 // wirte a function to count of each charector from string

 function CountChar(str)
 {
    let obj = {};
  str.replace(/\s/g,"").split("").forEach((char)=>{
        if(obj.hasOwnProperty(char) === true)
        {
            obj[char]++;
        }

        else{
            obj[char] = 1;
        }
    })
     
    
    Object.keys(obj).reduce((accu,curr)=>{
        return obj[accu] > obj[curr] ? accu : curr
    })
    return obj;
 }

 console.log(CountChar("hello my name is sachin"))


 let my = "hello my name is sachin"

 

 console.log(my.split(" ").reverse().join(" "))

let array2 = [[0,1],["sachin","parshetti"],[2,3]]

function flat(array)
{
    return array.reduce((accu,curr)=>{
        return accu.concat(curr)
    })
}

console.log(flat(array2))
console.log(array2.flat())

// arrow function

let reverse = (str) => {
    return str.split("").reverse().join('')
}

console.log(reverse("sachin"))


// write a function to find fibinacci series

function fibinacci(num)
{
    if (num <= 1) return 1;
    return fibinacci(num-1) + fibinacci(num - 2);
}

function print(num)
{
    for(let i = 1; i <= num;i++)
    {
        console.log(fibinacci(i))
    }
}

print(10);


for(let i = 1; i <= 10; i++ )
{
    console.log(i)
}

let i = 1;
while(i <= 5)
{
    console.log(i);
    i++;
}

let j = 1

do{
    console.log(j);
    j++
}while(j > 5)



async function getNames()
{
   try{
      let result = await fetch("https://fakestoreapi.com/products")

     let data = await result.json()

     data.forEach((item)=> console.log(item.title))
   }
   catch (error){
       console.log(error)
   }


}

// write a function to compare two arrays

function compare(arr1,arr2)
{
    if(arr1.length !== arr2.length) return false;
    return arr1.every((val,index)=> val === arr2[index]);
}

console.log(compare([1,2,3,4],[1,2,3,4,5]))

let arr = Array(100)
console.log(arr.length)

let id = Symbol("id");
let user3 = {
    [id]:101,
    name:"sachin",
    age:27,
    designation:"developer"
}

for(let info in user3)
{
    console.log( info,":",user3[info])
}

console.log(user3[id])

// write a function to marge to stirng alternatively

function marge(str1,str2)
{
    let marged = "";
    let maxlength = Math.max(str1.length,str2.length);

    for(let i = 0; i <= maxlength;i++)
    {
        if(i < str1.length) marged += str1[i]
        if(i < str2.length) marged += str2[i]
    }
    
    return marged;

}

console.log(marge("sachin","parshetti"))

let word = "heena";

function FirstRepeating(str)
{
    let seen = new Set()

    for(let char of str)
    {
        if(seen.has(char)) return char;
         seen.add(char)
    }

   

    return null
} 

console.log("first repeatin letter : ",FirstRepeating(word))

console.log()



// write a function to seperate char and number in array

function Seperate(array)
{
    let num = [];
    let chars= [];
   array.forEach((char)=>{
    if(typeof char === "number")
    {
        num.push(char)
    }
    else{
        chars.push(char)
    }
   })

   console.log(num)
   console.log(chars)

}

Seperate(["s",18,'b',20])


console.log(Math.round(Math.random() * 9000)+1000)


// write a function to find largest and smallest number in an array

function FindNum(array)
{
    let largest = array[0];
    let smallest = array[0];
    let secondlargest;
    for(let num of array)
    {
        if(num > largest) largest = num;
        if(num < smallest) smallest = num;
        if(num < largest && num > smallest) secondlargest = num;
    }

    return {largest,smallest,secondlargest}
}

console.log(FindNum([12,2,321,43,21,24,65]))


let name = "sachin";
name[1] = 'suraj'

console.log(name)

// titlecase 

function TitleCase(str)
{
    return str.split(' ').map((word)=> word.charAt(0).toUpperCase() + word.slice(1) + "\n").join(" ");
}

console.log(TitleCase("my name is sachin"))

let array4 = [1,2,4,5]


 let r = array4.slice(-2)
console.log(r)

let arra = Array(10).fill(0)

let array5 = [3,5,70,1,40,5]

console.log(array5.sort((a,b)=> a - b))