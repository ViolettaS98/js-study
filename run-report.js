const results = ["PASSED", "FAILED", "PASSED", "SKIPPED", "FAILED", "PASSED"]
const passed = results.filter((result) => result === "PASSED");
const failed = results.filter((result) => result === "FAILED")
console.log(`Total: ${results.length}`);
console.log(`Passed: ${passed.length}`);
console.log(`Failed: ${failed.length}`);