const express = require('express');
const cors = require('cors'); // <-- Importar CORS
const app = express();
require('dotenv').config();

const alquilerR = require('./routes/alquilerroutes');
const autosR = require('./routes/autosroutes');
const clientesR = require('./routes/clienteroutes');

// Definir el puerto con un valor predeterminado
const PORT = process.env.PORT || 6000;

// Middleware CORS para permitir Flutter Web y cualquier cliente
app.use(cors({
    origin: '*', // permite cualquier dominio, puedes reemplazar con el dominio de tu frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware para analizar JSON
app.use(express.json());

// Prefijos para cada conjunto de rutas
app.use('/api/alquiler', alquilerR);
app.use('/api/autos', autosR);
app.use('/api/clientes', clientesR);

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
