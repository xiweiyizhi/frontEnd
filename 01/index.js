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

// input2.js
// import "a";
[1,3].map(n => n+1);
async function sayHello() {
  console.log(await Promise.resolve('hello world'));
}
sayHello().catch(err => console.log(err));

// class SkinnedMesh extends THREE.Mesh {
//   constructor(geometry, materials) {
//     super(geometry, materials);

//     this.idMatrix = SkinnedMesh.defaultMatrix();
//     this.bones = [];
//     this.boneMatrices = [];
//     //...
//   }
//   update(camera) {
//     //...
//     super.update();
//   }
//   static defaultMatrix() {
//     return new THREE.Matrix4();
//   }
// }

// new SkinnedMesh();  

// var obj = {
//     // Sets the prototype. "__proto__" or '__proto__' would also work.
//     __proto__: theProtoObj,
//     // Computed property name does not set prototype or trigger early error for
//     // duplicate __proto__ properties.
//     ['__proto__']: somethingElse,
//     // Shorthand for ‘handler: handler’
//     handler,
//     // Methods
//     toString() {
//      // Super calls
//      return "d " + super.toString();
//     },
//     // Computed (dynamic) property names
//     [ "prop_" + (() => 42)() ]: 42
// };


// // Basic literal string creation
// `This is a pretty little template string.`

// // Multiline strings
// `In ES5 this is
//  not legal.`

// // Interpolate variable bindings
// var name = "Bob", time = "today";
// `Hello ${name}, how are you ${time}?`

// // Unescaped template strings
// String.raw`In ES5 "\n" is a line-feed.`

// // Construct an HTTP request prefix is used to interpret the replacements and construction
// GET`http://foo.org/bar?a=${a}&b=${b}
//     Content-Type: application/json
//     X-Credentials: ${credentials}
//     { "foo": ${foo},
//       "bar": ${bar}}`(myOnReadyStateChangeHandler);


// Sets
var s = new Set();
s.add("hello").add("goodbye").add("hello");
s.size === 2;
s.has("hello") === true;
console.log(s);

// Maps
var m = new Map();
m.set("hello", 42);
m.set(s, 34);
m.get(s) == 34;
console.log(m,m.get(s) == 34);

// Weak Maps
var wm = new WeakMap();
wm.set(s, { extra: 42 });
wm.size === undefined
console.log(wm,wm.size === undefined);

// Weak Sets
var ws = new WeakSet();
ws.add({ data: 42 });
console.log(ws);

// Because the added object has no other references, it will not be held in the set


String.prototype.normalize.call("Café"); // "Café"