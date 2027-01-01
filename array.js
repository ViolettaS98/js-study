const statuses = ["PASSED", "FAILED", "SKIPPED"];

for(let i = 0; i < statuses.length; i++){
    console.log(`${i}: ${statuses[i]}`)
}
const durations = [600, 1200, 300, 1800, 1000]

//Step 4, 5
const slowTest = [];
for(let k = 0; k < durations.length; k++){
    if(durations[k] > 1000){
        console.log(`SLOW: ${durations[k]} ms`);
        slowTest.push(durations[k]);
    }
}
console.log(`Slow tests: ${slowTest.length}`);

// Step 6
const slowFiltered = durations.filter((duration) => duration > 1000)
console.log(slowFiltered);

//Step 7
const seconds = durations.map((ms) => ms / 1000);
console.log(seconds);


//Step 8

const firstSlow = durations.find((ms) => ms > 1000);
const verySlow = durations.find((ms) => ms > 5000);
console.log(firstSlow);
console.log(verySlow);