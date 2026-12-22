/*function getLabel(durationMs){
    if(durationMs > 1000){
        return "SLOW";
    }
    return "FAST";
}

for(let i = 1; i <= 3; i++){
    const duration = i * 600;
    console.log(`Test #${i}: ${duration} ms -> ${getLabel(duration)}`);
}*/


function getStatus(testNumber) {
    if (testNumber % 5 === 0) {
        return "SKIPPED"
    }
    if (testNumber % 4 === 0) {
        return "FAILED"
    }
    return "PASSED"
}
// console.log(getStatus(20)); // expected: SKIPPED
// console.log(getStatus(8));  // expected: FAILED
// console.log(getStatus(7));  // expected: PASSED

const formatResult = (testNumber, status) => `Test #${testNumber}: ${status}`;
// console.log(formatResult(3, "PASSED"));
// console.log(formatResult(20, getStatus(20)));
function getVerdict(passed, failed){
    if(passed === 0 && failed === 0){
        return "ERROR";
    }
    if(failed === 0){
        return "GREEN";
    }
    if(failed < 3){
        return "YELLOW";
    }
    return "RED";
}
let passed = 0;
let failed = 0;
let skipped = 0;
for (let i = 1; i <= 20; i++) {
    const status = getStatus(i);
    if(status === "PASSED"){
        passed += 1;
    } else if(status === "FAILED") {
        failed += 1;
    } else {
        skipped += 1;
    }
    console.log(formatResult(i, status));
}
console.log(`Summary: passed ${passed}, failed ${failed}, skipped ${skipped}`);
console.log(`Verdict: ${getVerdict(passed, failed)}`);

// console.log(getVerdict(0, 0)); // expected: ERROR
// console.log(getVerdict(6, 0)); // expected: GREEN
// console.log(getVerdict(6, 2)); // expected: YELLOW
// console.log(getVerdict(5, 3)); // expected: RED