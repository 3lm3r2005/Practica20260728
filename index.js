const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para procesar JSON en el cuerpo de las peticiones
app.use(express.json());

// Endpoint GET de prueba
app.get('/api/hola', (req, res) => {
  res.json({
    mensaje: '¡Hola! practica 2026-07-28.',
    status: 'ok'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});