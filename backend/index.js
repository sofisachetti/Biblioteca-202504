// Importar Express, cors, path
const express = require('express');
const path = require('path');
const cors = require('cors');

// Importar el enrutador
const bookRoutes = require('./routes/bookRoutes');

// Instanciamos Express y declaramos el puerto
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // Para que el front se pueda comunicar con el servidor en el back
app.use(express.json()); // Para la lectura de datos en formato JSON

// Para servir archivos estaticos del front
app.use(express.static(path.join(__dirname, '../public')));

// Ruta general de la API
app.use('/api/books', bookRoutes);

// Ruta para manejar cualquier otra solicitud del front
app.use((req, res) => {
    res.sendFile(path.resolve(__dirname, '..', 'public', 'index.html'));
});

//Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});