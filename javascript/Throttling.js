//throttling is limiting max executions per unit time.
function throttledFunction(limitPerDelay, delay, cb) {
  let maxCount = limitPerDelay;
  let currentCount = 0;

  //reset the counter every delay period
  let resetInterval = setInterval(() => {
    currentCount = 0;
  }, delay);

  return {
    //the throttled function
    run() {
      if (maxCount > currentCount) {
        currentCount++;
        cb();
      } else {
        console.log("Please wait");
      }
    },
    //stop the internal reset interval so the process can exit
    stop() {
      clearInterval(resetInterval);
    },
  };
}

//throttled to 10 runs in 5 seconds
const doSomething = throttledFunction(10, 5000, () => {
  console.log("Doing something");
});

//call the function 4 times a second
let interval = setInterval(doSomething.run, 250);

//clear everything after 10 seconds
setTimeout(() => {
  clearInterval(interval);
  doSomething.stop();
}, 10000);
