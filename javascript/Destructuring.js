//this is a short hand syntax to seperate the values inside iterables
//into differnt independent variables.

//imagine we have a person object
let person = {
  name: "Aidrin",
  age: 27,
};

//two get the two internal fields in two seperate variables we have to do the following
let personName = person.name;
let personAge = person.age;

//with destructuring we can do it like

const { name, age } = person; // we have to use the same field name to destructure objects.

//we can also destructure arrays

let fruits = ["apple", "orange", "pineapple"];

let [fruitOne, fruitTwo, fruitThree] = fruits;
