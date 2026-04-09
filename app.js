const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

// Middleware para servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public')); 

// Rutas para las páginas:
//Ruta 1:Página de inicio
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

//Ruta 2: Página "Acerca de"
app.get('/acerca', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'acerca.html'));
});

//Ruta 3: Página "Contacto"
app.get('/contacto', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contacto.html'));
});

// Puerto de escucha del servidor:
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
