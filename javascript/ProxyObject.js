let person = {
  name: "Aidrin",
  age: 27,
};

let secertaryActions = {
  age: (v) => typeof v == "number",
};
let secertary = new Proxy(person, secertaryActions);
