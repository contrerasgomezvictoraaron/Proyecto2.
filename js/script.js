const bookForm = document.getElementById('book-form');
const bookList = document.getElementById('book-list');
const searchInput = document.getElementById('search-input');
const filterGenre = document.getElementById('filter-genre');

let books = JSON.parse(localStorage.getItem('books')) || [];
let editMode = false;

// --- Funciones Principales ---

function displayBooks(filterText = '', filterCategory = 'all') {
    bookList.innerHTML = '';

    const filtered = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(filterText.toLowerCase());
        const matchesGenre = filterCategory === 'all' || book.genre === filterCategory;
        return matchesSearch && matchesGenre;
    });

    filtered.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <h3>${book.title}</h3>
            <p><strong>Autor:</strong> ${book.author}</p>
            <p><strong>Año:</strong> ${book.year}</p>
            <p><strong>Género:</strong> ${book.genre}</p>
            <div class="actions">
                <button class="btn-edit" onclick="editBook('${book.id}')">Editar</button>
                <button class="btn-delete" onclick="deleteBook('${book.id}')">Eliminar</button>
            </div>
        `;
        bookList.appendChild(card);
    });
}

function saveToStorage() {
    localStorage.setItem('books', JSON.stringify(books));
}

// --- Eventos ---

bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById('book-id').value || Date.now().toString();
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const year = parseInt(document.getElementById('year').value);
    const genre = document.getElementById('genre').value;

    // Validación de año
    const currentYear = new Date().getFullYear();
    if (year < 1000 || year > currentYear) {
        alert("Por favor ingresa un año válido.");
        return;
    }

    const bookData = { id, title, author, year, genre };

    if (editMode) {
        books = books.map(b => b.id === id ? bookData : b);
        editMode = false;
        document.getElementById('submit-btn').textContent = "Agregar Libro";
    } else {
        books.push(bookData);
    }

    saveToStorage();
    displayBooks();
    bookForm.reset();
    document.getElementById('book-id').value = '';
});

function deleteBook(id) {
    if (confirm("¿Estás seguro de eliminar este libro?")) {
        books = books.filter(b => b.id !== id);
        saveToStorage();
        displayBooks();
    }
}

function editBook(id) {
    const book = books.find(b => b.id === id);
    document.getElementById('book-id').value = book.id;
    document.getElementById('title').value = book.title;
    document.getElementById('author').value = book.author;
    document.getElementById('year').value = book.year;
    document.getElementById('genre').value = book.genre;

    editMode = true;
    document.getElementById('submit-btn').textContent = "Actualizar Libro";
    window.scrollTo(0, 0);
}

// Búsqueda en tiempo real
searchInput.addEventListener('input', () => displayBooks(searchInput.value, filterGenre.value));
filterGenre.addEventListener('change', () => displayBooks(searchInput.value, filterGenre.value));

// Carga inicial
displayBooks();