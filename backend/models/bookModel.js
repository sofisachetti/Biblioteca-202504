// Importamos los modulos para trabajar con archivos y rutas
const fs = require('fs');
const path = require('path');

// Ruta a base de datos
const filePath = path.join(__dirname, '../data/books.json');

// Funcion para leer la base de datos
const readBooks = () => {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
};

// Funcion para guardar la base de datos
const saveBooks = (books) => {
    fs.writeFileSync(filePath, JSON.stringify(books, null, 2));
};

// Exportar las funciones para utilizar en el Controller
module.exports = {
    readBooks,
    saveBooks
};