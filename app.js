const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

//midelware para procesar datos de formularios:
app.use(express.urlencoded({ extended: true })); //Permite procesar los datos enviados desde un formulario HTML, como el de contacto, para acceder a ellos en el código.

//Declaro el contador fuera de la ruta para que mantenga su valor entre solicitudes:
let contadorVisitas = 0;

// Rutas para las páginas:

//Ruta 1:Página de inicio
//Modifico la ruta de inicio para incrementar el contador cada vez que se accede a la página de inicio:
app.get('/', (req, res) => {
  contadorVisitas++; // Incrementa el contador de visitas cada vez que se accede a la página de inicio
  //Muestro el mensaje
  console.log(`La página de inicio ha sido visitada ${contadorVisitas} veces.`);
  res.send(`
    <!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8"> <!--define la codificación de caracteres del documento como UTF-8, lo que permite mostrar caracteres especiales y acentos correctamente.-->
    <link rel="stylesheet" href="style.css"> <!--enlaza el archivo CSS externo llamado "style.css" para aplicar estilos a la página.-->
    <title>Ejercicio 4 - Guttmann Jeremias </title> <!--establece el título de la página que se muestra en la pestaña del navegador.-->
</head>
<body>
    <nav class="navbar">
        <div class="nav-container">
            <a href="/" class="nav-link">Inicio</a> |
            <a href="/acerca" class="nav-link">Acerca de</a> |
            <a href="/contacto" class="nav-link">Contacto</a> |
            <a href="/encuesta" class="nav-link">Encuesta</a>
        </div>
    </nav>
    <div class="container">
        <header>
            <h1>¡Bienvenido a la pagina Principal!</h1>
        </header>
        
        <main class="content">
            <section class="card">
                <h2>Sobre este Servidor</h2>
                <p>Este es el ejercicio 4 de Aplicaciones Web.</p>
                <p style="margin-top: 20px; font-weight: normal; color: black;">
                  Has visitado esta página <span style="color: #2980b9;">${contadorVisitas}</span> veces.
                </p>
            </section>
        </main>
        <footer>
            <p>&copy; 2026 - Jeremias Guttmann</p>
        </footer>
    </div>
</body>
</html>
    `);
});

// Middleware para servir archivos estáticos desde la carpeta 'public'
app.use(express.static('public')); 

//Ruta 2: Página "Acerca de"
app.get('/acerca', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'acerca.html'));
});

//Ruta 3: Página "Contacto"
app.get('/contacto', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contacto.html'));
});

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

//Ruta 4: Página "Encuesta"
app.get('/encuesta', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'encuesta.html'));
});

//Ruta Post(Aca llega la información del formulario de encuesta):
app.post('/encuesta', (req, res) => {
  //Extraer los datos del formulario:
  const lenguajeElegido = req.body.lenguaje;//El nombre del campo en el formulario es "lenguaje", por eso accedemos a req.body.lenguaje
  //Respuesta de un HTLM que muestra los datos recibidos:
  res.send(`
    <head>
      <meta charset="UTF-8">
      <link rel="stylesheet" href="style.css">
      <title>Ejercicio 4 - Guttmann Jeremias </title> 
    </head>
    <body>
      <nav class="navbar">
        <div class="nav-container">
            <a href="/" class="nav-link">Inicio</a> |
            <a href="/encuesta" class="nav-link">Volver a votar</a> 
        </div>
      </nav>
      <div class="container">
        <header>
          <h1>Gracias por tu respuesta!</h1>
        </header>
        <main class="content">
          <section class="card">
            <p> Tu lenguaje de programación favorito es: ${lenguajeElegido}</p>
          </section>
        </main>
        <footer>
          <p>&copy; 2026 - Jeremias Guttmann</p>
        </footer>
      <br>
    </div>
  `);
});

// Puerto de escucha del servidor:
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});



