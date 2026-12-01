//This type of function is a predecessor for class
//it adds fields and values into the this context of the function
//it is called with the new key word

function userConstructor(name) {
  this.name = name;
}

const user = new userConstructor("Aidrin");

//Why? What is the differnece with factory function?
