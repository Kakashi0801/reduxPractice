
function add( a,b){
    return a + b;
}

// Currying is a technique of converting a function that takes multiple arguments into a function that takes a single argument.

function addCurried(a){
    return function(b){
        return a + b;
    }
}

console.log(add(1,2))
console.log(addCurried(1)(2))


const addCurried2 = a => b => a + b; // This is a curried function important to understand this syntax
console.log(addCurried2(1)(2))
// output: 3
// output: 3






