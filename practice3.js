let abc = 23

if( function a(){})
{
    abc = abc + typeof a
}
console.log(abc)


// infinate curring

function add(a)
{
    return function (b)
    {
        if(b !== undefined)
    {return add(a + b)}
      return a;
    }
    
}

console.log(add(1)(2)(3)(7)())

// function add(a) {
//   return function(b) {
//     if (b !== undefined) {
//       return add(a + b);  // keep chaining
//     }
//     return a; // stop if no argument
//   };
// }

// console.log(add(2)(3)(4)(5)());  14
