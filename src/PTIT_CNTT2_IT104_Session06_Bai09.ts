class Book{
    id: number;
    title: string;
    author: string;
    stock: number;
    status: boolean;
    constructor(id: number, title: string, author: string, stock: number, status: boolean){
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}

class Member{
    id: number;
    name: string;
    contact: string;
    lendedBooks: Book[] = [];
    status: boolean;
    constructor(id: number, name: string, contact: string, lendedBooks: Book[], status: boolean){
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
}

class LendedBook{
    memberId: number;
    bookId: number;
    dueDate: Date;
    constructor(memberId:number, bookId:number, dueDate:Date){
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}

class Library{
    books: Book[] = [];
    members: Member[] = [];
    addBook(book: Book): void{
        this.books.push(book);
    }

    showBooks(): void{
        this.books.forEach((book) => {
            console.log(`ID: ${book.id} - Title : ${book.title} - Author : ${book.author} - Stock : ${book.stock} - Status : ${book.status ? `Available` : `Unavailable`}`);
        })
    }

    registerMember(member: Member): void{
        this.members.push(member);
    }

    blockMember(id: number): void{
        let findMember = this.members.find(member => member.id === id);
        if(findMember){
            findMember.status = false;
        }
    }

    showMembers(): void{
        this.members.forEach((member) => {
            console.log(`ID : ${member.id} - Name : ${member.name} - Contact : ${member.contact} - Status : ${member.status ? `Available` : `Block`}`);
            
        })
    }
}

const library = new Library();
console.log(`Books : `);
library.addBook(new Book(1, "Harry Potter", "J.K. Rowling", 5, true));
library.addBook(new Book(2, "Nghĩ giàu làm giàu", "Napoleon Hill", 3, true));
library.addBook(new Book(3, "You Don't Know JS", "Kyle Simpson", 4, true));
library.showBooks();

console.log(`Members : `);
library.registerMember(new Member(1,"Nguyen Van A","0123456789",[],true))
library.registerMember(new Member(2,"Nguyen Van B","NguyenVanB@gmail.com",[],true))
library.registerMember(new Member(3,"Nguyen Van C","0987654321",[],true))
library.blockMember(1);
library.showMembers()