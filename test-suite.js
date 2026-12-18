const totalTests = 12;
const failFast = true;
let passed = 0;
let failed = 0;
let skipped = 0;

for (let i = 1; i <= totalTests; i++) {
    if (i % 5 === 0) {
        console.log(`Test #${i}: SKIPPED`);
        skipped += 1;
    } else if (i % 4 === 0) {
        console.log(`Test #${i}: FAILED`);
        failed += 1;
        if (failFast) {
            console.log(`Fail-fast: stopping after test #${i}`)
            break;
        }
    } else {
        console.log(`Test #${i}: PASSED`);
        passed += 1;
    }
}

console.log(`Summary: passed ${passed}, failed ${failed}, skipped ${skipped}`);
if (passed === 0 && failed === 0) {
    console.log("ERROR: no tests were executed")
} else if (failed === 0) {
    console.log("GREEN: ready to release");
} else if (failed < 3) {
    console.log("YELLOW: needs review");
} else {
    console.log("RED: release blocked")
}
console.log("Done!");

// Test cases:
// totalTests = 0  -> failed 0, expected Error
// totalTests = 3  -> failed 0, expected Green
// totalTests = 8  -> failed 2, expected Yellow
// totalTests = 12 -> failed 3, expected Red