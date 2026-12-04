const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization;
    if (!encabezado || !encabezado.startsWith('Bearer ') || !encabezado.slice(7).trim()) {
        return res.status(401).json({ mensaje: 'Falta el token de autenticacion' });
    }
    try {
        const token = encabezado.slice(7).trim();
        req.usuario = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    } catch (error) {
        return res.status(401).json({ mensaje: 'Token invalido o expirado' });
    }
    next();
};

module.exports = verificarToken;
