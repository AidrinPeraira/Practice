//Debouncing

function debounceFunction(delay, cb) {
  let timerId = null;
  return function () {
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(cb, delay);
  };
}

const doSomeAction = debounceFunction(1000, () => {
  console.log("Doing action debounced by 1 second");
});

//lets try running the function

//call the debounced function 5 times in a second
let interval = setInterval(doSomeAction, 200);
//it will run only on the last call. everytime a call is made the delay resets.

//clear everything in 5 seconds
setTimeout(() => {
  clearInterval(interval);
}, 5000);
