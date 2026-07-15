// 3. Create a Rectangle class to find area with property length and width


class Rectangle {
    constructor(length, width) {
        this.length = length;
        this.width = width;
    }

    area() {
        return this.length * this.width;
    }
}

const rect = new Rectangle(10, 5);

console.log("Area =", rect.area());