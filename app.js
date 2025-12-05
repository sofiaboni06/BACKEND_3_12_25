const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();

const alquilerR = require('./routes/alquilerroutes');
const autosR = require('./routes/autosroutes');
const clientesR = require('./routes/clienteroutes');

const PORT = process.env.PORT || 6000;

// Middleware CORS
app.use(cors({
  origin: '*', // Permite localhost y cualquier frontend. Cambia por tu dominio en producción.
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware para preflight requests
app.options('*', cors());

// Middleware para JSON
app.use(express.json());

// Rutas
app.use('/api/alquiler', alquilerR);
app.use('/api/autos', autosR);
app.use('/api/clientes', clientesR);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
