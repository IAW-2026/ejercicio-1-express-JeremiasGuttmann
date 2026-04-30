const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

//midelware para procesar datos de formularios:
app.use(express.urlencoded({ extended: true })); //Permite procesar los datos enviados desde un formulario HTML, como el de contacto, para acceder a ellos en el código.
app.use(express.json());

//Declaro el contador fuera de la ruta para que mantenga su valor entre solicitudes:
let contadorVisitas = 0;
let mensajes = [];
const productos = [
  { id: 1, nombre: 'Botella de Agua', precio: 1000, imagen: "/img/BotellaAgua.jpg" },
  { id: 2, nombre: 'Soda', precio: 2000, imagen: "/img/Soda.jpg" },
  { id: 3, nombre: 'Bidon de Agua', precio: 15000, imagen: "/img/BidonAgua.jpg" }
];

const frases = [
  "¡Bienvenido a nuestro sitio web!",
  "¡Gracias por visitarnos!",
  "¡Esperamos que encuentres lo que buscas!",
  "¡No olvides revisar nuestras ofertas especiales!",
  "¡Contáctanos si tienes alguna pregunta!"
];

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
    <title>Inicio</title> <!--establece el título de la página que se muestra en la pestaña del navegador.-->
</head>
<body>
    <nav class="navbar">
        <div class="nav-container">
            <a href="/" class="nav-link">Inicio</a> |
            <a href="/acerca" class="nav-link">Acerca de Nosotros</a> |
            <a href="/contacto" class="nav-link">Contacto</a> |
            <a href="/encuesta" class="nav-link">Encuesta</a> |
            <a href="/mensajes-enviados" class="nav-link">Muro de Mensajes</a> |
            <a href="/productos"class="nav-link">Productos</a> |
            <a href="/frases" class="nav-link">Frases Aleatorias</a> |
            <a href="/saludo" class="nav-link">Saludo</a>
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

//Ruta 5: Muro de mensajes
app.get('/mensajes-enviados', (req, res) => {
    const listaHtml = mensajes.map(m => `<li>${m}</li>`).join('');
    
    res.send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <link rel="stylesheet" href="style.css"> <title>Muro de Mensajes</title>
        </head>
        <body>
            <nav class="navbar">
                <div class="nav-container">
                    <a href="/" class="nav-link">Inicio</a> |
                    <a href="/acerca" class="nav-link">Acerca de Nosotros</a> |
                    <a href="/contacto" class="nav-link">Contacto</a> |
                    <a href="/encuesta" class="nav-link">Encuesta</a> |
                    <a href="/mensajes-enviados" class="nav-link">Muro de Mensajes</a> |
                    <a href="/productos"class="nav-link">Productos</a> |
                    <a href="/frases" class="nav-link">Frases Aleatorias</a> |
                    <a href="/saludo" class="nav-link">Saludo</a>
                </div>
            </nav>
            <div class="container">
              <header>
                <h1>Muro de Mensajes</h1>
              </header>
              <main class="content">
                <section class="card">
                <h2>Muro de Mensajes</h2>
                  <form action="/mensajes-enviados" method="POST">
                      <input type="text" name="mensaje" placeholder="Escribe algo..." required style="width: 70%; padding: 8px;">
                      <br><br>
                      <button type="submit" class="btn-enviar" style="background-color:#2c3350;color: white;padding: 10px 20px;border: none;border-radius: 4px;cursor: pointer;">
                        Publicar
                      </button>
                  </form>
                  <hr>
                  <h3>Mensajes anteriores:</h3>
                    <ul>
                        ${listaHtml || '<li>Aún no hay mensajes. ¡Sé el primero!</li>'}
                    </ul>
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

//Ruta 4: Página "Encuesta"
app.get('/encuesta', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'encuesta.html'));
});

//Ruta 6: Página "Productos"
app.get('/productos', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'productos.html'));
});

//Ruta 7: Página "Frases Aleatorias"
app.get('/frases', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'frases.html'));
});

//Ruta 8: API de frases aleatorias
app.get('/api/frases', (req, res) => {
  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
  res.json({ frase: fraseAleatoria });
});

//Ruta 9: Saludo - Servir formulario
app.get('/saludo', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'saludo.html'));
});

//Ruta 9b: Saludo - Recibir nombre por POST
app.post('/saludo', (req, res) => {
  const { nombre } = req.body; // Extraigo el nombre del cuerpo de la solicitud POST
  if(!nombre || nombre.trim() === ''){
    return res.status(400).json({ error: 'Por favor, ingresa un nombre' });
  }
  res.json({ mensaje: `¡Hola, ${nombre}! Bienvenido a nuestro sitio web.` });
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

//Ruta Post (Esta no recarga la página, sino que procesa los datos y muestra una respuesta personalizada):
app.post('/api/contacto', (req, res) => {
  const { nombre, email, mensaje } = req.body;
  if(!nombre || !mensaje) {
    return res.status(400).json({ success: false, error: 'Faltan datos.' });
  }
  res.json({
    success: true,
    mensajeServidor: `Gracias por contactarnos, ${nombre}! Hemos recibido tu mensaje: "${mensaje}"`
  })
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
            <a href="/acerca" class="nav-link">Acerca de Nosotros</a> |
            <a href="/contacto" class="nav-link">Contacto</a> |
            <a href="/encuesta" class="nav-link">Volver a votar</a> |
            <a href="/mensajes-enviados" class="nav-link">Muro de Mensajes</a> |
            <a href="/productos"class="nav-link">Productos</a> |
            <a href="/frases" class="nav-link">Frases Aleatorias</a> |
            <a href="/saludo" class="nav-link">Saludo</a>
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

app.post('/mensajes-enviados', (req, res) => {
    const nuevoMensaje = req.body.mensaje;
    if (nuevoMensaje) {
        mensajes.push(nuevoMensaje);
    }
    // Redirigimos al GET para mostrar la lista actualizada
    res.redirect('/mensajes-enviados'); 
});

//Ruta Api que devuelve JSON con la lista de productos:
app.get('/api/productos', (req, res) => {
  res.json(productos);
});

// Puerto de escucha del servidor:
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

