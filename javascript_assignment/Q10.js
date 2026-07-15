// Q10 .10. Create a Library Management System where:
//  Use a Book class (title, author, price).
//  Create 5 books.
//  Use destructuring to print book details.
//  Use an arrow function to calculate the total price of all books.
//  Use a Promise to simulate fetching books from a database after 3 seconds.
//  Use async/await to display the books after they are loaded.



class Book {
    constructor(title, author, price) {
        this.title = title;
        this.author = author;
        this.price = price;
    }
}

const b1 = new Book("JavaScript", "John", 450);
const b2 = new Book("Python", "David", 550);
const b3 = new Book("Java", "James", 600);
const b4 = new Book("C++", "Bjarne", 500);
const b5 = new Book("NodeJS", "Ryan", 650);

const books = [b1, b2, b3, b4, b5];

// Destructuring
const [book1, book2, book3, book4, book5] = books;

console.log(book1);
console.log(book2);
console.log(book3);
console.log(book4);
console.log(book5);

// Arrow Function
const totalPrice = () => {
    let total = 0;

    books.forEach(book => {
        total += book.price;
    });

    return total;
};

console.log("Total Price =", totalPrice());

// Promise
function fetchBooks() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(books);
        }, 3000);
    });
}

// Async Await
async function displayBooks() {
    console.log("Fetching Books...");

    const data = await fetchBooks();

    console.log("Books Loaded");

    console.log(data);
}

displayBooks();