const total = 10;
for (let done = 1; done <= total; done++) {
    let bar = "";
    for (let j = 1; j <= done; j++) {
        bar += "#";
    }
    for (let k = 1; k <= total - done; k++) {
        bar += "-";
    }
    console.log(`[${bar}] ${done}/${total}`);
}
