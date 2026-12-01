# My Library 📚

## Description
My Library is a simple library management application built with HTML, CSS, and JavaScript. It allows users to add books, view their information, remove books, and update their reading status.

## Features
- **Add Books:** Add a book by entering its title, author, number of pages, and reading status.
- **Display Books:** Display each book in an individual card.
- **Remove Books:** Remove a selected book from the library.
- **Change Reading Status:** Toggle a book between "Read" and "Not read".
- **Unique IDs:** Each book receives a unique ID generated using `crypto.randomUUID()`.

## Technologies Used
- HTML5
- CSS3
- JavaScript (Vanilla JS)

## JavaScript Concepts Practiced
- Constructor functions and object instantiation using `new`.
- Objects and arrays.
- Prototype methods.
- The `this` keyword.
- DOM manipulation (`createElement`, `append`, `dataset`).
- Event listeners and event handling.
- Array methods (`push`, `forEach`, `findIndex`, `splice`).
- Conditional (ternary) operators.
- Form handling and input validation basics.

## How It Works
1. Users open the Add Book dialog.
2. They enter the book information and submit the form.
3. JavaScript creates a new `Book` object and stores it in the `myLibrary` array.
4. The `displayBook()` function generates a card for each book.
5. Users can change a book's reading status or remove it from the library.
6. The display refreshes to reflect changes in the library array.

## Project Structure
```text
Library/
├── index.html
├── style.css
└── script.js
```

## What I Learned
This project helped me understand how JavaScript objects, constructors, prototypes, and arrays work together with DOM manipulation to create an interactive web application.

## Future Improvements
- Save books using localStorage so they remain available after refreshing the page.
- Improve the user interface and responsive design.
- Add form validation to prevent empty or invalid book entries.

## Author
Kay Boneka