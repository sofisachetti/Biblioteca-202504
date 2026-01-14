// Importamos Express y Router
const express = require('express');
const router = express.Router();

// Importar todas las funciones que tenemos en el controlador
const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
} = require('../controllers/bookController');

// Metodos y sus endpoints
router.get('/', getAllBooks);
router.get('/:id', getBookById);
router.post('/', createBook);
router.patch('/:id', updateBook);
router.delete('/:id', deleteBook);

// Exportar el enrutador
module.exports = router;