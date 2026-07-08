"use strict";

// "Hello world" with Babel, async functions, and Regenerator

// For older environments without modern features
// import "core-js/stable";
// import "regenerator-runtime/runtime";

// async function sayHello() {
//   console.log(await Promise.resolve('hello world'));
// }

// // At the top level, we have to use the promise format
// // rather than the async format
// sayHello().catch(err => console.log(err));

[1, 3].map(function (n) {
  return n + 1;
});
