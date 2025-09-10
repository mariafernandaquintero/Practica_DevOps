const express = require('express');
const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Endpoint de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API DevOps funcionando correctamente!' });
});

// Endpoint ejemplo para manejo de pipelines
app.get('/pipelines', (req, res) => {
  res.json([
    { id: 1, name: 'CI Pipeline', status: 'success' },
    { id: 2, name: 'CD Pipeline', status: 'failed' }
  ]);
});

// Endpoint para agregar un pipeline
app.post('/pipelines', (req, res) => {
  // Aquí guardarías el pipeline recibido en req.body
  res.status(201).json({ message: 'Pipeline creado', data: req.body });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`API DevOps escuchando en http://localhost:${port}`);
});