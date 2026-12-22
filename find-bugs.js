function getGreeting() {
    return "Hello, QA!";
  }
  
  const text = getGreeting();
  console.log(text === "Hello, QA!");

  function getStatusText(code) {
    if (code === 200) {
      return "OK";
    }
  }
  
  const result = getStatusText(200);
  console.log(`Result: ${result}`);


  // - 5в

  function formatTest(name, status){
    return `${name}: ${status}`;
  }
  console.log(formatTest("Login test", "PASSED"));

  // - 5г

  console.log("Start")

  const name = "Login name";
  console.log(`Test ${name}: PASSED`)


  // - 5д

  const isPassed = (status) => status === "PASSED"
  
  console.log(isPassed("PASSED"));

