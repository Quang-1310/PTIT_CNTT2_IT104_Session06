"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    stock;
    status;
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    id;
    name;
    contact;
    lendedBooks = [];
    status;
    constructor(id, name, contact, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
}
class LendedBook {
    memberId;
    bookId;
    dueDate;
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    books = [];
    members = [];
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        this.books.forEach((book) => {
            console.log(`ID: ${book.id} - Title : ${book.title} - Author : ${book.author} - Stock : ${book.stock} - Status : ${book.status ? `Available` : `Unavailable`}`);
        });
    }
}
const library = new Library();
library.addBook(new Book(1, "Harry Potter", "J.K. Rowling", 5, true));
library.addBook(new Book(2, "Nghĩ giàu làm giàu", "Napoleon Hill", 3, true));
library.addBook(new Book(3, "You Don't Know JS", "Kyle Simpson", 4, true));
library.showBooks();
