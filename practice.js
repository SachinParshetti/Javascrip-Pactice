var a = 20;
function a(){}
console.log(a)

console.log("3" - 2)





let age = 20

console.log("second",age)

// marge the two strings

function mergeAlternative(s1,s2)
{
    let marge = '';
    let maxlength = Math.max(s1.length,s2.length)

    for (let i = 0; i < maxlength; i++) {
        
        if(i < s1.length) marge += s1[i]
        if(i < s2.length) marge += s2[i]

        
    }

    return marge;
}

console.log(mergeAlternative("abcd","1234655756"))


let array = [300,8,900,400,6]
console.log(array.sort())

// function for runnin loop number of time in ms provided

// function block(time)
// {
//    let start = Date.now();
//    while(Date.now() - start < time)
//    {
//     console.log(Date.now())
//    }
// }

// block(2000)
// console.log("ended")


// deepcopy

let obj = {
    name:"sachin",
    designation:"developer",
    address:{city:"Hyderabad",madal:"Musheerabad"}
}

function deepcopy(obj)
{
   let deepCopy = JSON.parse(JSON.stringify(obj))


   deepCopy.name="sham"
   deepCopy.address.city = "solapur"

   
   return deepCopy;
}

console.log("DeepCopy",deepcopy(obj))
console.log("Original",obj)


// shallow copy

 let obj2 = {...obj}

 obj2.name = "Ram";
 obj2.address.madal = "Bholakpur"
 console.log("Shallow Copy", obj2)



 // function reverse string

 function Reverse(string)
 {
    return string.split("").reverse().join("");
 }

console.log(Reverse("Sachin"))


// function reverse a string without built in function

function reverse(str)
{ 
    let reversed='';
    for(let i = str.length -1; i >= 0 ; i--)
    {
         
        reversed += str[i];
    }
    
    return reversed;
}

console.log("Reversed String: ",reverse("hello"))

// Reverse each word in a string

function ReverseEachWord(string)
{
   let ReversedString = string.split(" ").map((word)=>{
     return word.split('').reverse().join('')
        
    }).join(' ')

    return ReversedString;
    
}
console.log("Reversed each word :",ReverseEachWord("JavaScript is fun language"))



let array1 = [23,23,5,25,53,2]

array1.length = 0;

console.log(array1, Array.isArray(array1))


// write a function to check that given number is intiger or not

function ChenckIntiger(num)
{
  num % 1 === 0 ? console.log("Intiger"):console.log("Not an Intiger");
}

ChenckIntiger(1.2)


// duplicate 

let array2 = [1,2,3,4,5]

function Duplicate(array)
{
   return array.concat(array)
}
console.log(Duplicate(array2))

// reverse a given number 

function ReverseNumber(num)
{
  let reversed =  num.toString().split("").reverse().join('');
  return Number(reversed)
}

console.log("Reversed number is ",ReverseNumber(12345))


// Reverse a number without converting it into sting

function NumberReverse(num)
{
    let reverse = 0;
    

    while(num > 0)
    {
       let rem = num % 10;
        reverse = reverse * 10 + rem;
        num =  Math.floor(num / 10)
    }
      
    return reverse;
}

console.log("Number Reversed" ,NumberReverse(12345))



// write a function to check the passed sting is palendrom or not 

function isPalandrome(str)
{
    let reversed = str.split("").reverse().join('')

    return reversed === str ? "Palendrom" : "Not a Palendrom"
}

console.log(isPalandrome("pop"))


// write a function that returns sting into alphabetical order

function Sort(str)
{
   return str.split('').sort().join('')

}

console.log(Sort("bdcadzdfvs"))


// write a function to convert first latter of each word into uppercase

function titleCase(str)
{
  return  str.split(' ')
    .map((word)=>{
     return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    }).join(' ')


}

console.log(titleCase("wel come to java script"))


// write a function to count accorence of a letter in specified stirng


function CountAccurrence(word, str)
{
    let count = 0;
    str.split('').map((char)=>{
        if(char.toLowerCase() === word.toLowerCase())
        {
            count++;
        }
    })

    return count
}

console.log("The Count of occurence of word is :", CountAccurrence("i","javaScript"))



// create a function to count occurences or each words in give string

function ouccurrences(str)
{
    let ocu = {}
    str.split("").forEach(element => {
        

        if(ocu.hasOwnProperty(element) === false)
        {
            ocu[element] = 1
        }
        else
        {
            ocu[element]++;
        }
    });

    return ocu
}

console.log(ouccurrences("ap"))


// write a function to sum all members of an array

function sum(array)
{
    return array.reduce((acu,curr)=> acu + curr )
}

console.log("sum of all members of array is: ",sum([10, 20,30,40,50,]))

// create function to sum only numbers of array 


function addOnlyNumbers(array)
{
    let sum = 0;
    array.forEach((member)=>{
        if(typeof member === "number")
        {
            sum += member
        }
    })

    return sum
}

let mixed = [20,'weewew',30,"asdf", true , 50, "100",]
console.log("Sum of only numbers:",addOnlyNumbers(mixed))


let data = [
    {name:"sachin",gender:"male"},
    {name:"sachitra",gender:"female"},
    {name:"sam",gender:"male"},
    {name:"sham",gender:"notSpecified"},
    {name:"tara",gender:"trans"}
]

function FilterData(data)
{
  
  for(let i = data.length -1; i >= 0 ; i--)
  {
    if(data[i].gender !== "male")
    {
        data.splice(i,1);
    }
  }
  return data;
}

console.log( "Filterd data",FilterData(data))

console.log( "Original Data",data)

// clone an array 

function clone(array)
{
    return [...array]
}

console.log(clone(["sham","ram",2,5]))

// only print array element by given count

let array5 = [1,2,3,4,5,6,7,8]

function Print(elem,count)
{
  if(count < elem.length)
  {
      for(let i = 0; i < count; i++)
    {
        console.log(elem[i])
    }
  }
  else
  {
    console.log("print count is bigger than array length")
  }
}
Print(array5,1)


// write a function that returns most friquent element in an array

function MostFriquent(array)
{
    let obj = {}
    array.forEach((item)=>{
        if(obj.hasOwnProperty(item) === false)
        {
            obj[item] = 1
        }
         else
         {
            obj[item] ++
         }

    })

  let frequentElm =  Object.keys(obj).reduce((accu,curr)=>{
        return obj[accu] > obj[curr] ? accu : curr
    })


    return frequentElm;
}

console.log("Most frequent element is: ",MostFriquent([12,3,2,4,2,2,45,3,6,6,2,6,6]))

let A = 20; 
let B = 40;

[B,A] = [A,B]
console.log("value of a: ", A ," value of b: ",B )



// write a function to combine to array only with unique no


let arr1 = [1,2,3,4,5];
let arr2 = [2,3,4,5,6,6,8,8,10]

function Unique(arr1, arr2)
{
    let newArray = [... new Set(arr1.concat(arr2))]
    return newArray;
}

console.log(Unique(arr1,arr2))


let user = {
    name:"sachin",
    age:20
}

let user2 = "Ghansham";

for(let key in user2)
{
    console.log(key)
}