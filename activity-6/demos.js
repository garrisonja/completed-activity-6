
(function () {

  console.log("=== Activity 6: Function Demonstrations ===\n");


  console.log("--- 1. Function Declarations vs Function Expressions ---");

  function greet(name) {
    return "Hello, " + name + "!";
  }

  const greetExpr = function (name) {
    return "Hi there, " + name + "!";
  };

  console.log("Declaration:", greet("Alice"));
  console.log("Expression: ", greetExpr("Bob"));

  console.log("Hoisted call:", hoistedFn());
  function hoistedFn() {
    return "I was hoisted!";
  }

  const notHoisted = function () { return "I was not hoisted."; };
  console.log("Non-hoisted (called after):", notHoisted());
  console.log("");

  console.log("--- 2. Parameters, Arguments, and Return Values ---");

  function addNums(a, b) {
    return a + b;
  }

  console.log("addNums(3, 4)     →", addNums(3, 4));
  console.log("addNums(10, -2)   →", addNums(10, -2));

  function multiply(x, y = 2) {
    return x * y;
  }
  console.log("multiply(5)       →", multiply(5));
  console.log("multiply(5, 3)    →", multiply(5, 3));

  function noReturn() {
    var x = 10;
  }
  console.log("noReturn()        →", noReturn());

  function minMax(arr) {
    return { min: Math.min.apply(null, arr), max: Math.max.apply(null, arr) };
  }
  const mmResult = minMax([3, 1, 7, 2, 9]);
  console.log("minMax([3,1,7,2,9]) →", mmResult);
  console.log("");

  console.log("--- 3. Local vs Global Scope ---");

  var demoGlobal = "I am scoped to this demo";

  function scopeDemo() {
    var localVar = "I am LOCAL";
    console.log("Inside function — demoGlobal:", demoGlobal);
    console.log("Inside function — localVar:  ", localVar);
  }
  scopeDemo();
  console.log("Outside function — demoGlobal:", demoGlobal);

  if (true) {
    let blockScoped = "I only exist in this block";
    console.log("Inside block — blockScoped:", blockScoped);
  }

  function outer() {
    var outerVar = "outer";
    function inner() {
      var innerVar = "inner";
      console.log("inner sees outerVar:", outerVar);
      console.log("inner sees innerVar:", innerVar);
    }
    inner();
  }
  outer();
  console.log("");


  console.log("--- 4. Arrow Functions ---");

  const square = function (n) { return n * n; };
  const squareArrow = (n) => n * n;
  const squareShort = n => n * n;

  console.log("square(5)      →", square(5));
  console.log("squareArrow(5) →", squareArrow(5));
  console.log("squareShort(5) →", squareShort(5));

  const divide = (a, b) => {
    if (b === 0) return "Cannot divide by zero";
    return a / b;
  };
  console.log("divide(10, 2)  →", divide(10, 2));
  console.log("divide(5, 0)   →", divide(5, 0));

  const numbers = [1, 2, 3, 4, 5];
  const doubled = numbers.map(n => n * 2);
  const evens   = numbers.filter(n => n % 2 === 0);
  const total   = numbers.reduce((sum, n) => sum + n, 0);

  console.log("Original:  ", numbers);
  console.log("Doubled:   ", doubled);
  console.log("Evens:     ", evens);
  console.log("Total sum: ", total);
  console.log("");


  console.log("--- 5. Summary ---");
  console.log("✓ Function declarations are hoisted; expressions are not.");
  console.log("✓ Parameters are placeholders; arguments are the real values passed in.");
  console.log("✓ Functions return undefined unless an explicit return is used.");
  console.log("✓ Local variables are scoped to their function; global variables are shared.");
  console.log("✓ let/const are block-scoped; var is function-scoped.");
  console.log("✓ Arrow functions are concise and inherit 'this' from their surrounding context.");
  console.log("\n=== End of demos.js ===\n");

})();