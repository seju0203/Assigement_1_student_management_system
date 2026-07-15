// Q9.9. Create a Student Management System.
//  Create a Student class.
//  Add 5 student objects.
//  Use destructuring to access student details.
//  Use an arrow function to print all student names.
//  Create a Promise to simulate loading student data after 3 seconds.
//  Use async/await to display the data after it is loaded.



class Student {
    constructor(id, name, age) {
        this.id = id;
        this.name = name;
        this.age = age;
    }
}

const s1 = new Student(1, "Rahul", 20);
const s2 = new Student(2, "Priya", 21);
const s3 = new Student(3, "Aman", 22);
const s4 = new Student(4, "Sejal", 23);
const s5 = new Student(5, "Riya", 20);

const students = [s1, s2, s3, s4, s5];

// Destructuring
const [firstStudent] = students;

console.log("First Student Details");
console.log(firstStudent);

// Arrow Function
const printNames = () => {
    students.forEach(student => {
        console.log(student.name);
    });
};

printNames();

// Promise
function loadStudents() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(students);
        }, 3000);
    });
}

// Async Await
async function displayStudents() {
    console.log("Loading Student Data...");

    const data = await loadStudents();

    console.log("Student Data Loaded");

    console.log(data);
}

displayStudents();