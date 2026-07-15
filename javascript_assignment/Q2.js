// 2. Create an Employee class with Properties name and salary and make method showSalary() with the output Riya earns 50000.

class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    showSalary() {
        console.log(`${this.name} earns ${this.salary}`);
    }
}

const emp1 = new Employee("Riya", 50000);
emp1.showSalary();