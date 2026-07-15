// Q7. Create a Promise that returns “Payment Successful” after 4 seconds and display
//“Processing Payment…”before waiting for the Promise.


console.log("Processing Payment...");

const payment = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Payment Successful");
    }, 4000);
});

payment.then((message) => console.log(message));