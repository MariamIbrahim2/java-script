<!-- 1. Difference between forEach and for...of, and when to use each:
forEach is an array method that runs a callback for each element, and you can't use break, continue, or await to stop/pause it properly. for...of works on any iterable (arrays, strings, sets, maps) and supports break, continue, and await.
Use forEach when running a simple operation on every element of an array without stopping early. Use for...of when you need break/continue, async/await, or are looping over non-array iterables.

2. Hoisting and Temporal Dead Zone (TDZ) with examples:
Hoisting is JavaScript moving declarations (var and function declarations) to the top of their scope before execution. var gets initialized as undefined, while let and const are hoisted without initialization.
TDZ is the time from entering a block until the let or const declaration is evaluated; accessing the variable there throws a ReferenceError.


3. Main differences between == and ===:
== compares values after type coercion (converting types), which can lead to surprising results. === compares both value and type with no type conversion.


4. How try-catch works and why it matters in async operations:
Code inside try runs normally, and if an error is thrown, control jumps to catch (err) so the program doesn't crash.
In async operations like API requests, network or server failures happen often. With async/await, try-catch handles rejected promises cleanly in one place, as long as you await the promise.


5. Type conversion vs. type coercion with examples:
Type conversion (explicit) is when you intentionally convert a type using functions like Number(), String(), or Boolean(). Type coercion (implicit) is when JavaScript converts types automatically during an operation. -->
