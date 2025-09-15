let abc = 2

let a = !--abc
let b = !--abc

console.log(a,b)



function squere()
{
    console.log("this is squere function")
    return 4 * 4;
}

function add ()
{
    console.log("this is add function")
    return 2 + 2;
}

let ab = (squere(),add());

console.log(ab)



// write a function to marge to string alternatively

function marge(s1,s2)
{
    let marged = '';
    let maxlength = Math.max(s1.length,s2.length)
    for(let i = 0; i < maxlength; i++)
    {
        if(i < s1.length) marged +=  s1[i];
        if(i < s2.length) marged += s2[i];
    }

    return marged;
}

console.log(marge("sachin","sham"))



// wite a function to find the longest word in the sentence 

function longestWord(sent)
{
  return  sent.split(" ").reduce((acu,cur)=> acu.length > cur.length ? acu : cur,0)
    
}

console.log(longestWord("asdfasdfasdfafdasdfdasdfas i love javaScript jhkjhfklajdslfkjahslkdf"))


// write a function for infinate currying 

function currying(a)
{
    return function(b)
    {
        if(b !== undefined) return currying(a + b)

            return a 
    }
}

console.log(currying(2)(3)(4)(3)())


// write a function to reverse an intiger

function reverse(x)
{
    // if(x < 0)
    // return Number("-" + Math.abs(x).toString().split("").reverse().join(''))

    return Number(x.toString().split("").reverse().join(''))
}

console.log(reverse(-123),typeof reverse(-123))

// write function to chack numbers last digits are same or not

function SameLastDigits(x,y)
{
    return Math.abs(x) % 10 === Math.abs(y) % 10 ? "Last digit is same" : "Last digit is not same"
}

console.log(SameLastDigits(10,21))


if(BigInt)
{
    console.log("true")
}
else
{
    console.log("false")
}

// infinite currying function 

function currying(a)
{
    return function(b)
    {
        if(b !== undefined)
        {
            return currying(a + b)
        }

        return a
    }
    
}

console.log(currying(10)(20)(30)())


// array destructuring

let[x,y] = [1,2]
console.log(x,y)


// write a function to give space between each word for a string 
let str = "SachinParshettisInterview"
function space(str)
{
   return str.split("").map((ch,i)=> i > 0 && ch === ch.toUpperCase() ? " " + ch  : ch).join("")

}

console.log(space(str))

