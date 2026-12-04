require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/productos', require('./routes/productoRoutes'));
app.use('/auth', require('./routes/authRoutes'));

async function iniciar() {
    try {
        if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
            throw new Error('Faltan variables de entorno');
        }
        await mongoose.connect(process.env.MONGODB_URI);
        await require('./models/Usuario').init();
        console.log('Conexion exitosa a MongoDB');
        app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
    } catch (error) {
        console.error('Error al iniciar:', error.message);
        process.exitCode = 1;
        await mongoose.disconnect();
    }
}

iniciar();
