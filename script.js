const container = document.querySelector(".main-content");

const myLibrary = [];

function Book(title, author, pages, read) {
    // The constructor
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

function displayBooks() {
    container.innerHTML = "";

    myLibrary.forEach((book) => {
        
    });
}