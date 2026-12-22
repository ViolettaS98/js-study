function makeBar(done, total){
    let bar = "";
    for(let i = 1; i <= done; i++){
        bar += "#";
    }
    for(let k = 1; k <= total - done; k++){
        bar += "-";
    }
    return `[${bar}] ${done}/${total}`;
    
}
for(let done = 0; done <= 5; done++){
    console.log(makeBar(done, 5))
}
// console.log(makeBar(3, 10)); // expected: ###-------
// console.log(makeBar(0, 5));  // expected: -----
// console.log(makeBar(5, 5));  // expected: #####