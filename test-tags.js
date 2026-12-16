const totalTests = 15;
for(let i = 1; i <= totalTests; i++){
    if(i % 3 === 0 && i % 5 === 0){
        console.log(`Test ${i}: full`);
    } else if(i % 5 ===0){
        console.log(`Test ${i}: regression`)
    } else if(i % 3 === 0){
        console.log(`Test ${i}: smoke`)
    }else{
    console.log(`Test ${i}: ${i}`);
    }
}