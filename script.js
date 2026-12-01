
const myLibrary = [];

    
function Book(name,author,pages,read) {
    this.name= name;
    this.author=author;
    this.pages= pages;
    this.id=crypto.randomUUID();
    this.read= read;
    
}
Book.prototype.toggleRead = function() {
    this.read = !this.read;
};
function addBookToLibrary(name,author,pages,read){
    const book= new Book(name,author,pages,read);
    myLibrary.push(book)
}


const libraryContainer = document.querySelector(".Library-container");

function displayBook() {
    libraryContainer.replaceChildren();

    myLibrary.forEach((book) => {
        const card = document.createElement("div");
        card.classList.add("card")
        card.dataset.id= book.id;
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        const statusButton = document.createElement("button");
        statusButton.textContent = book.read ? "Mark as not read" : "Mark as read";
        statusButton.addEventListener("click", () => {
            book.toggleRead();
            displayBook();
        });
        removeButton.addEventListener("click",()=>{
            const bookId = card.dataset.id;

            const index = myLibrary.findIndex((book) => book.id === bookId);

            myLibrary.splice(index, 1);
            displayBook();
        })
const title = document.createElement("h3");
title.textContent = book.name;
const author = document.createElement("p");
author.textContent = `Author: ${book.author}`;
const pages = document.createElement("p");
pages.textContent = `${book.pages} pages`;
const status = document.createElement("p");
status.textContent = book.read ? "Read" : "Not read";
const actions = document.createElement("div");
actions.classList.add("card-actions");
statusButton.textContent = book.read ? "Mark as not read" : "Mark as read";
actions.append(statusButton, removeButton);
card.append(title, author, pages, status, actions);
        card.appendChild(statusButton);
        card.appendChild(removeButton);
        libraryContainer.appendChild(card);
    });
    
}


const form = document.querySelector("#book-form");
const dialog = document.querySelector("#my-dialog");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#book_name").value;
    const author = document.querySelector("#book_author").value;
    const pages = Number(document.querySelector("#book_pages").value);
    const read = document.querySelector("#book_read").checked;

    addBookToLibrary(name, author, pages, read);


    displayBook();
    form.reset();
    dialog.close();
});

console.log(myLibrary)