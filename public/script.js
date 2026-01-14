// URL base para las solicitudes de la API
const API_URL = '/api/books';
// Tabla donde se muestran los libros
const table = document.getElementById('bookTable');
// Formulario para agregar libros
const form = document.getElementById('bookForm');

const fetchBooks = async () => {
    // Realizo la solicitud al back
    const res = await fetch(API_URL);
    // Convierte la respuesta en un array de libros
    const books = await res.json();

    table.innerHTML = '';

    books.forEach(book => {
        table.innerHTML += `
        <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.genre}</td>
            <td class='actions'>
            <button onclick="editBook(${book.id}, '${book.title}', ${book.genre})">✏️</button>
            <button onclick="deleteBook(${book.id})">🗑️</button>
            </td>
        </tr>
        `;
    });
};


// Enviar el formulario para agregar libro
form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la pag se vuelva a cargar

    const id = document.getElementById('bookId').value;
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const genre = document.getElementById('genre').value;

    const bookData = {
        title: title,
        author:author,
        genre: genre
    };

    if (id) { // Si hay un ID, vamos a hacer un metodo PATCH
        await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(bookData)
        });
    } else { // Si no hay ID, inferimos que se quiere agregar un libro nuevo
        await fetch(API_URL, {
            method: 'POST', 
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(bookData)
        });
    }

    form.reset(); // Limpia el formulario
    fetchBooks(); // Actualiza la tabla de libros
});

// Eliminar un libro
const deleteBook = async (id) => {
    const confirmDelete = confirm('¿Segura que deseas eliminar este libro?');
    if(!confirmDelete) return;
    // Realizar la solicitud al back
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchBooks(); // Actualiza toda la tabla de libros
};

// Llamar a toda la lista de los libros
fetchBooks();