const express = require('express');
const cors = require('cors');

const clubesRoutes = require('./routes/clubesRoutes');
const eventosRoutes = require('./routes/eventosRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/clubes', clubesRoutes);
app.use('/api/eventos', eventosRoutes);

// Ruta de verificación rápida
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Gestión Deportes funcionando correctamente.' });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Recurso no encontrado.' });
});

module.exports = app;
