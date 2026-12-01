//sometimes js automaticaly changes types and does actions
//this is called type coercion. it merges into a matching type.

console.log("1" + 1); //11. We get 11 event thought adding string and number is not valid. the number is typed as a string and concatenated

console.log(2 - "1"); // 1. String to number coercion
