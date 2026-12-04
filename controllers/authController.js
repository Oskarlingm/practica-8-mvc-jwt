const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const textoValido = valor => typeof valor === 'string' && valor.trim().length > 0;
const datosPublicos = usuario => ({
    _id: usuario._id, nombre: usuario.nombre, email: usuario.email
});

const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body || {};
        if (![nombre, email, password].every(textoValido)) {
            return res.status(400).json({ mensaje: 'Nombre, email y password son obligatorios' });
        }
        const correo = email.trim().toLowerCase();
        if (await Usuario.findOne({ email: correo })) {
            return res.status(409).json({ mensaje: 'El email ya esta registrado' });
        }
        // Guardamos el hash, no la contraseña original.
        if (Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({ mensaje: 'Password demasiado largo' });
        }
        const hash = await bcrypt.hash(password, 10);
        const usuario = await Usuario.create({ nombre, email: correo, password: hash });
        return res.status(201).json({ mensaje: 'Usuario registrado', usuario: datosPublicos(usuario) });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'El email ya esta registrado' });
        }
        return res.status(error.name === 'ValidationError' ? 400 : 500)
            .json({ mensaje: 'No se pudo registrar el usuario' });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body || {};
        if (![email, password].every(textoValido)) {
            return res.status(400).json({ mensaje: 'Email y password son obligatorios' });
        }
        const usuario = await Usuario.findOne({ email: email.trim().toLowerCase() }).select('+password');
        if (!usuario || Buffer.byteLength(password, 'utf8') > 72 || !await bcrypt.compare(password, usuario.password)) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' });
        }
        // El token identifica al usuario durante una hora.
        const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, { expiresIn: '1h', algorithm: 'HS256' });
        return res.status(200).json({ mensaje: 'Login exitoso', token, usuario: datosPublicos(usuario) });
    } catch (error) {
        return res.status(500).json({ mensaje: 'No se pudo iniciar sesion' });
    }
};

module.exports = { registro, login };
