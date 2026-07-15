// Q8. Create a Student class with name and age. Create three student objects. Store them in an
// array and print each student&#39;s information using an arrow function.

class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

const s1 = new Student("Sejal", 20);
const s2 = new Student("Priya", 21);
const s3 = new Student("Aman", 22);

const students = [s1, s2, s3];

students.forEach(student => {
    console.log(`Name: ${student.name}, Age: ${student.age}`);
});