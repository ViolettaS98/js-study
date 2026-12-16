const passed = 18;
const failed = 1;

if(failed === 0){
    console.log("🟢 All tests passed");
} else if(failed <= 3) {
    console.log("🟡 Some tests failed, check the report");
} else {
    console.log("🔴 Build is red");
}