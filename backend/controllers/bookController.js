// Importamos las funciones del Model
const { readBooks, saveBooks } = require('../models/bookModel');

// GET - Para obtener todos los libros
const getAllBooks = (req, res) => {
    // Llamar al modelo para que imprima la BD
    res.json(readBooks());
};

// GET - Para obtener un libro por su ID
const getBookById = (req, res) => {
    const books = readBooks();
    // Buscar con un etodo find
    const book = books.find(b => b.id === parseInt(req.params.id));

    // Si el libro no está, imprime un mensaje
    if (!book) {
        return res.status(404).json({ message: 'Libro no encontrado.' });
    }

    // Si esta todo OK y encuentra el libro, lo devuelve
    res.json(book);
};

// POST - Para agregar un libro nuevo
const createBook = (req, res) => {
    // Leer la BD
    const books = readBooks();

    // Creamos un objeto nuevo con la info del libro que viene en el req
    const newBook = {
        id: Date.now(),
        title: req.body.title,
        author: req.body.author,
        genre: req.body.genre
    };

    // Agregar el libro a la BD
    books.push(newBook);
    saveBooks(books);

    // Devolver mensaje con el libro nuevo
    res.status(201).json(newBook);
};

// PATCH - Para editar un libro existente por su ID
const updateBook = (req, res) => {
    // Leemos la BD
    const books = readBooks();
    // Buscamos por ID
    const index = books.findIndex(b => b.id === parseInt(req.params.id));

    // Si el libro no esta, responde con un mensaje
    if (index === -1) {
        return res.status(404).json({ message: 'Libro no encontrado' });
    }

    // Si existe, comparamos la info nueva con la anterior y las combinamos
    books[index] = { ...books[index], ...req.body };
    saveBooks(books); // Guardamos en la BD

    // Respondemos con la info nueva
    res.json(books[index]);
};

// DELETE - Para eliminar un libro por su ID
const deleteBook = (req, res) => {
    const books = readBooks();

    // Eliminamos con un filter
    const filteredBooks = books.filter(b => b.id !== parseInt(req.params.id));

    // Guardar la BD nueva
    saveBooks(filteredBooks);
    res.json({ message: 'Libro eliminado'});
};

// Exportar las funciones
module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};