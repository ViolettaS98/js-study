function getVerdict(failed) {
    if (failed === 0) {
        return "GREEN";
    }
    if (failed < 3) {
        return "YELLOW";
    }
    return "RED";
}
for(let failed = 0; failed <= 4; failed++){
    console.log(`failed = ${failed}: ${getVerdict(failed)}`)
}

