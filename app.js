const express = require('express');
const app = express();
const port = 3000;

// Ruta raiz que pide la consigna:
app.get('/',(req,res) => {
    res.send('Hola Mundo.'); //Respuesta que vera el usuario.
});

// Puerto de escucha del servidor:
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
