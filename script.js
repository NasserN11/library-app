const container = document.querySelector(".main-content");
const dialog = document.querySelector(".my-dialog");
const form = document.querySelector(".dialog-body");
const closeBtn = document.querySelector(".close-btn");
const opentBtn = document.querySelector(".add-book-button");

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readnput = document.getElementById("read");

opentBtn.addEventListener('click', () => {
    dialog.showModal();
});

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
        const card = document.createElement("div");
        card.classList.add("book-card");
        if (!book.read) {
            card.classList.add("not-read");
        }
        else {
            card.classList.add("read");
        }
        card.dataset.id = book.id;

        const statusBar = document.createElement("div");
        statusBar.classList.add("status-bar");

        const info = document.createElement("div");
        info.classList.add("book-info");

        const title = document.createElement("h3");
        title.classList.add("title");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.classList.add("author");
        author.textContent = `By ${book.author}`;

        const pages = document.createElement("p");
        pages.classList.add("pages");
        pages.textContent = `${book.pages} pages`;

        const status = document.createElement("div");
        status.classList.add("status");

        const statusText = document.createElement("p");
        statusText.textContent = "Status: ";


        const readStatus = document.createElement("button");
        readStatus.classList.add("status-btn");
        if (!book.read) {
            readStatus.textContent = "Not Read";
        }
        else {
            readStatus.textContent = "Read";
        }
        readStatus.addEventListener('click', () => {
            book.toggleRead();
            displayBooks();
        });

        const removeBtn = document.createElement("button");
        removeBtn.classList.add("remove-btn");
        removeBtn.innerHTML = '<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path fill="currentColor" d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z"/></svg>';
        removeBtn.addEventListener('click', () => {
            bookIndex = myLibrary.findIndex((item) => item.id === card.dataset.id);
            if (bookIndex !== -1) {
                myLibrary.splice(bookIndex, 1);
            }

            displayBooks();
        });


        status.appendChild(statusText);
        status.appendChild(readStatus);
        info.appendChild(title);
        info.appendChild(author);
        info.appendChild(pages);
        info.appendChild(status);
        info.appendChild(removeBtn);
        card.appendChild(statusBar);
        card.appendChild(info);
        container.appendChild(card);
    });
}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
}


closeBtn.addEventListener('click', () => {
    form.reset();
    dialog.close();
});

form.addEventListener('submit', () => {
    const title = titleInput.value;
    const author = authorInput.value;
    const pages = pagesInput.value;
    const read = readnput.checked;

    addBookToLibrary(title, author, pages, read);
    displayBooks();

    form.reset();
});

addBookToLibrary("The Last Train", "Julian Ross", 315, false);
addBookToLibrary("Atomic Habits", "James Clear", 320, true);
addBookToLibrary("Dune", "Frank Herbert", 412, false);

displayBooks();