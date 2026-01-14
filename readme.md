# 📚 Biblioteca de Libros – REST API & Frontend

Aplicación **fullstack** desarrollada con **Node.js y Express** que implementa una **API RESTful** para la gestión de una biblioteca de libros, junto con un **frontend web liviano** que consume dicha API.

El proyecto está enfocado en demostrar buenas prácticas de **arquitectura backend**, diseño de endpoints REST y consumo de servicios desde el frontend, utilizando **persistencia en archivo JSON**.

---

## 🔧 Stack Tecnológico

### Backend
- Node.js  
- Express  
- CORS  
- File System (`fs`) para persistencia de datos  

### Frontend
- HTML5  
- CSS3  
- JavaScript 
- Google Fonts  

---

## 🧱 Arquitectura

El backend sigue una arquitectura **MVC simplificada**, separando responsabilidades de forma clara:

- **Model**: acceso y persistencia de datos  
- **Controller**: lógica de negocio  
- **Routes**: definición de endpoints REST  
- **Data**: almacenamiento en JSON  

El frontend consume la API mediante `fetch`, manteniendo una separación clara entre cliente y servidor.

---

## ⚙️ Funcionalidades

- CRUD completo de libros  
- Edición parcial de recursos (`PATCH`)  
- Interfaz web para gestión de datos  
- Persistencia de información sin base de datos externa  
- Estructura escalable y fácil de mantener  

---

## 🔌 API Endpoints

| Método | Endpoint            | Descripción                  |
|------|---------------------|------------------------------|
| GET  | `/api/books`        | Obtener todos los libros     |
| GET  | `/api/books/:id`    | Obtener libro por ID         |
| POST | `/api/books`        | Crear un nuevo libro         |
| PATCH| `/api/books/:id`    | Actualizar un libro          |
| DELETE | `/api/books/:id`  | Eliminar un libro            |

---

## 📁 Estructura del Proyecto

```text
biblioteca-api/
│
├── backend/
│   ├── data/
│   │   └── books.json
│   ├── models/
│   │   └── bookModel.js
│   ├── controllers/
│   │   └── bookController.js
│   ├── routes/
│   │   └── bookRoutes.js
│   └── index.js
│
├── public/
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
├── package.json
└── README.md
```

- **backend/**: contiene la lógica del servidor y la API REST  
  - **data/**: archivo JSON utilizado como persistencia  
  - **models/**: manejo de datos  
  - **controllers/**: lógica de negocio  
  - **routes/**: definición de endpoints  
- **public/**: frontend estático que consume la API  


---

## ▶️ Ejecución local

```bash
npm install
npm start
```

Servidor disponible en:
```bash
http://localhost:3000
```

---
## 💾 Persistencia de Datos
La aplicación utiliza un archivo JSON como sistema de persistencia:
```bash
backend/data/books.json
```
Esta decisión permite simplificar el entorno y enfocarse en la lógica de la API y su consumo.

---
## 🎯 Objetivo del Proyecto

Este proyecto fue desarrollado como parte de un proceso de aprendizaje y portfolio profesional, con foco en:

- Diseño de APIs REST
- Organización de proyectos backend
- Comunicación cliente-servidor
- Código claro, mantenible y escalable

---
## 🔮 Próximas mejoras

- Validaciones de datos
- Manejo de errores global
- Base de datos (MongoDB / PostgreSQL)
- Autenticación y autorización
- Despliegue con variables de entorno