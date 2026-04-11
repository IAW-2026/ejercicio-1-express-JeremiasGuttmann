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

//Middleware para procesar datos de formularios (URL-encoded):
app.use(express.urlencoded({ extended: true })); //Permite procesar los datos enviados desde un formulario HTML, como el de contacto, para acceder a ellos en el código.

//Ruta Post(Aca llega la información del formulario de contacto):
app.post('/contacto', (req, res) => {
  //Extraer los datos del formulario:
  const { nombre, email, mensaje } = req.body;
  //Respuesta de un HTLM que muestra los datos recibidos:
  res.send(`
    <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
      <h1> Gracias por contactarnos, ${nombre}!</h1>
      <p> Hemos recibido tu mensaje: "${mensaje}"</p>
      <br>
      <a href="/contacto">Volver al formulario de contacto</a>
    </div>
  `);
});