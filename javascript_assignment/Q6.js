// Q6. Check whether a student passed, if marks are greater than or equal to 35 using promise.

let marks = 45;

const result = new Promise((resolve, reject) => {
    if (marks >= 35) {
        resolve("Student Passed");
    } else {
        reject("Student Failed");
    }
});

result
    .then((message) => console.log(message))
    .catch((message) => console.log(message));