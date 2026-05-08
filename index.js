// import fp from 'lodash/fp.js';
// const { compose, pipe, curry } = fp;

// function greet(fn) {
//   console.log(fn());
// }

// function sayHello() {
//   return function() {
//     return "Hello, world!";
//   }
// }

// Higher Order Function


// let numbers = [1, 2, 3, 4, 5];
// numbers.map(number => number * 2); // map is a higher order function

// setTimeout(() => {
//   console.log("Hello, world!");
// }, 1000); // setTimeout is a higher order function

// A higher-order function in JavaScript is a function that does at least one of the following: 
// Takes one or more functions as arguments (often called callbacks).
// Returns a function as its result. 











// //Function Composition

// let input = "      JavaScript    ";
// let output = "<div>" + input.trim() + "</div>";
// console.log(output);

// //Create this function using function composition 
// // use functional programming that is reusable small functions

// const trim = (str) => str.trim();
// const wrapInDiv = (str) => '<div>' + str + '</div>';
// const toLowerCase = (str) => str.toLowerCase();
// //trim and wrapInDiv are reusable small functions



// //Lodash library is a library of functional programming utilities

// const result = wrapInDiv(trim(input));
// console.log(wrapInDiv(toLowerCase(trim(input))));


// const transform = compose(wrapInDiv, toLowerCase, trim);
// const transform2 = pipe(trim, toLowerCase, wrapInDiv);
// console.log(transform(input));
// console.log(transform2(input));
// //HigherOrderFunction

// // problem with this approach is that we are not reusing the functions and paranthesis are not readable










// Currying


// let input = "      JavaScript    ";

// const trim = (str) => str.trim();
// const toLowerCase  = (str) => str.toLowerCase();
// // const wrap = (type,str) => `<${type}>${str}</${type}>`;

// // Through currying.js we can see that we can curry the wrap function


// const wrap  = type => str => `<${type}>${str}</${type}>`;
// // This is a curried function
// // Can also be written as:
// // const wrap = function(type){
// //   return function(str){
// //     return `<${type}>${str}</${type}>`;
// //   }
// // }


// // This will not work because wrap is not curried
// // const result = pipe(trim,toLowerCase,wrap('div'));
// const result2 = pipe(trim,toLowerCase,wrap('span'));



// console.log(result2(input));
// // output: <div>undefined</div>

// // To fix this, we can curry the wrap function










// // Pure Functions
// // A pure function is a function that does not depend on external state and always returns the same output for the same input.
// // A pure function is a function that does not have any side effects.
// // A pure function is a function that does not depend on external state.
// // A pure function is a function that does not have any side effects.

// function numbers (number) {
//     return number * Math.random();
// }

// //Not a pure function


// function numbers2 (number) {
//     return number * 2;
// }

// // Pure function
// // Important reducers in redux are pure functions









// // immutability

// let str = "Hello";
// let newStr = str.toUpperCase();
// // Does not mutate the original string , creates a copy of the string
// console.log(str);
// console.log(newStr);
// // output: Hello
// // output: HELLO
// // This is not immutable



// // But with object it is different

// let obj = { name: "John" };

// obj. time = "2026-02-14";

// // This is mutable
// // To make it immutable, we can use the following approach

// let obj2 = { name: "John" };
// let newObj2 = { ...obj2, time: "2026-02-14" };
// console.log(obj2);
// console.log(newObj2);
// // output: { name: "John" }
// // output: { name: "John", time: "2026-02-14" }
// // This is immutable

// // ... is a spread operator
// // creates a shallow copy of the object
// // shallow copy is a copy of the object that does not create a new object


// const person = { name: "John",
//     age: 20,
//     address: {
//         city: "New York",
//         state: "NY"
//     }
//  };

//  const newPerson = { ...person, age: 21 };

//  // This changes the address object in the original object
//  // Shallow copy does not create a new object for the address object, it uses the reference of the address object

//  console.log(person);
//  console.log(newPerson);

//  //output: { name: "John", age: 20, address: { city: "Los Angeles", state: "NY" } }
//  //output: { name: "John", age: 21, address: { city: "Los Angeles", state: "NY" } }


//  // To make it immutable, we can use the following approach

//  const newPerson2 = { ...person, address: { ...person.address, city: "Los Angeles" } };

//  console.log(person);
//  console.log(newPerson2);

//  //output: { name: "John", age: 20, address: { city: "Los Angeles", state: "NY" } }
//  //output: { name: "John", age: 20, address: { city: "Los Angeles", state: "NY" } }








// // Updating arrays

// let numbers = [1, 2, 3, 4, 5];
// let newNumbers = [...numbers, 6];
// console.log(numbers);
// console.log(newNumbers);
// // output: [1, 2, 3, 4, 5]
// // output: [1, 2, 3, 4, 5, 6]


// // remove an element from the array

// let newNumbers2 = numbers.filter(number => number !== 3);
// console.log(numbers);
// console.log(newNumbers2);
// // output: [1, 2, 3, 4, 5]
// // output: [1, 2, 4, 5]

// // update an element in the array

// let newNumbers3 = numbers.map(number => number === 3 ? 10 : number);
// console.log(numbers);
// console.log(newNumbers3);
// // output: [1, 2, 3, 4, 5]
// // output: [1, 2, 10, 4, 5]


// TODO Explore immutable.js for immutable data structures and immer for enforcing immutability





// import store from './src/store/store';
// import * as actionTypes from './src/actionTypes/actionTypes';


// const unsubscribe = store.subscribe(() => {
//     console.log('State changed', store.getState());
// });

// console.log(store.getState());
// // output: []

// store.dispatch({
//     type: actionTypes.BUG_ADDED,
//     payload: {
//         description: 'Bug 1',
//     },
// });
// console.log(store.getState());

// store.dispatch({
//     type: actionTypes.BUG_RESOLVED,
//     payload: {
//         id: 2,
//     },
// });
// console.log("After resolving bug 1",store.getState());

// unsubscribe();
// unsubscribe the store from listening to the state changes
// output: [{ id: 1, description: 'Bug 1', resolved: false }]

// store.dispatch({
//     type: actionTypes.BUG_REMOVED,
//     payload: {
//         id: 1,
//     },
// });
// console.log(store.getState());
// output: []


// const arr = [1,2,3,4,5]


// // Map for transformation 

// var res = arr.map((x) =>{
//     return x*2;
// })


// let filteredArr = arr.filter((x)=>{
//     return x%2;
// })

// console.log(arr);
// console.log(res);
// console.log(filteredArr);


// // Reduce 

// var result = arr.reduce((x,y)=>{
//     x = x+y;
//     return x;
// },0)

// console.log(result)



// const users = [{

// }]


// Nested objects spread operator

const user = {
    name: "Ansh",
    address: {
        city: "Nagpur",
        pin: 1243
    }
}


const updatedUser = {
    ...user
    ,name:"Mansi",
    address:{...user.address,city:"Hyderabad"}
}

// updatedUser.address.city = "Hyderabad"
// // Bad coz as spread creates a shallow copy it changes the original ref too



console.log(user)

console.log(updatedUser)