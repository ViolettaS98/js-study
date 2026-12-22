function sayHello() {
    console.log("Hello, tester!")
}
//sayHello();
//sayHello();

function greet(name) {
    console.log(`Hello, ${name}!`)
}

greet("Violetta");
greet("QA Team");
greet("Best practice")

function logResult(testName, status) {
    console.log(`${testName}: ${status}`)
}

logResult("Login Test", "PASSED");
logResult("Checkout test", "FAILED")

function sum(a, b) {
    return a + b;
}
const total = sum(10, 20);
console.log(`Total: ${total}`);


function printSum(a, b) {
    return a + b
}

const result = printSum(2, 3);
console.log(`Result: ${result}`)


function getStatus(code) {
    if (code === 200) {
        return "PASSED";
    }
    return "FAILED";
}
console.log(getStatus(200));
console.log(getStatus(500));


function getVerdict(failed) {
    if (failed === 0) {
        return "GREEN";
    }
    if (failed < 3) {
        return "YELLOW";
    }
    return "RED";
}
console.log(getVerdict(0)); // expected: GREEN
console.log(getVerdict(2)); // expected: YELLOW
console.log(getVerdict(3)); // expected: RED


const multiplyArrow = (a, b) => {
    return a * b;
}
console.log(multiplyArrow(3, 4));


const sumShort = (a, b)  => a + b;
console.log(sumShort(2,3));


const isSlow = (durationMs) => durationMs > 3000;
console.log(isSlow(5000)); // expected: true
console.log(isSlow(3000)); // expected: false
console.log(isSlow(1200)); // expected: false

const reportTest = (testName, durationMs) => {
    if(isSlow(durationMs)){
        return `${testName}: SLOW (${durationMs} ms)`
    }
    return `${testName}: OK (${durationMs} ms)`
};
console.log(reportTest("Login test", 5000)); // expected: Login test: SLOW (5000 ms)
console.log(reportTest("Search test", 800)); // expected: Search test: OK (800 ms)