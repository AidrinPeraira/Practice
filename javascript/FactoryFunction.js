/**
 * Factory functions are functions that return a new object.
 * It is a way to wrap reusable logic when creating an object.
 */
export function carFactory(make, model, year) {
  return {
    make,
    model,
    year,
    drive() {
      console.log("driving");
    },
  };
}

//realworld use cases?

//react hooks
function useConstomHook() {
  //hook logic goes here

  let hookValue = null;
  function setHookValue(value) {
    hookValue = value;
  }
  return [hookValue, setHookValue];
}
