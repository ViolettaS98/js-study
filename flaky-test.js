const maxRetries = 4;
const passOnAttepmt = 5;

for( let attempt = 1; attempt <= maxRetries; attempt++) {
    if(attempt === passOnAttepmt){
        console.log(`Attempt ${attempt}: PASS`);
        break;
    }else{
        console.log(`Attempt ${attempt}: FAIL`);
    }
    }
    if(passOnAttepmt > maxRetries) {
        console.log(`❌ Test failed after ${maxRetries} attempts`);
    }
    
       