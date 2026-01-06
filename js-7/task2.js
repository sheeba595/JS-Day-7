function Book(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
}

let books = [
    new Book("Harry Potter", "J.K. Rowling", 1997),
    new Book("The Hobbit", "J.R.R. Tolkien", 1937),
    new Book("1984", "George Orwell", 1949)
];

function addBook() {
    let title = document.getElementById("bookTitle").value;
    let author = document.getElementById("bookAuthor").value;
    let year = Number(document.getElementById("bookYear").value);
    if (title !== "" && author !== "" && year > 0) {
        books.push(new Book(title, author, year));
        document.getElementById("bookTitle").value = "";
        document.getElementById("bookAuthor").value = "";
        document.getElementById("bookYear").value = "";
        showBooks(books);
    }
}

function showBooks(list) {
    let ul = document.getElementById("bookList");
    ul.innerHTML = "";
    for (let i = 0; i < list.length; i++) {
        let li = document.createElement("li");
        li.textContent = list[i].title + " by " + list[i].author + " (" + list[i].year + ")";
        ul.appendChild(li);
    }
}

function searchBook() {
    let title = document.getElementById("searchTitle").value.toLowerCase();
    let filtered = books.filter(book => book.title.toLowerCase().includes(title));
    showBooks(filtered);
}

showBooks(books);
