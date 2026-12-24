# My Library

A personal library management web application built with HTML, CSS, and JavaScript. Users can add books to their collection, track their reading status, and add new books through a popup form.

## Live Demo
https://nassern11.github.io/library-app/

## Features

- **Add New Books:** Opens a modal form using HTML `<dialog>` element to input a book's title, author, page count, and read status.
- **Toggle Read Status:** Each book card includes a button to switch between read and unread states.
- **Remove Books:** Delete individual books cleanly from both the underlying data array and the DOM.
- **Unique Book Tracking:** Every book instance is assigned a unique identifier via `crypto.randomUUID()` and linked to its DOM card using `data-*` attributes.
- **Separation of Concerns:** Book data is stored and managed in a central array independently from the DOM rendering logic.
