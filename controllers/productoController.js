const Producto = require('../models/Producto');
const mongoose = require('mongoose');

const idValido = id => mongoose.isValidObjectId(id);
const datosValidos = datos => datos &&
    typeof datos.nombre === 'string' && datos.nombre.trim() !== '' &&
    typeof datos.descripcion === 'string' && datos.descripcion.trim() !== '' &&
    typeof datos.precio === 'number' && Number.isFinite(datos.precio) && datos.precio >= 0;
const camposProducto = ({ nombre, descripcion, precio }) => ({ nombre, descripcion, precio });

const listarProductos = async (req, res) => {
    try {
        res.json(await Producto.find());
    } catch (error) {
        res.status(500).json({ mensaje: 'No se pudieron listar los productos' });
    }
};

const obtenerProducto = async (req, res) => {
    try {
        if (!idValido(req.params.id)) return res.status(400).json({ mensaje: 'Id no valido' });
        const producto = await Producto.findById(req.params.id);
        if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });
        res.json(producto);
    } catch (error) {
        res.status(500).json({ mensaje: 'No se pudo obtener el producto' });
    }
};

const crearProducto = async (req, res) => {
    try {
        if (!datosValidos(req.body)) return res.status(400).json({ mensaje: 'Datos del producto invalidos' });
        const producto = await Producto.create(camposProducto(req.body));
        res.status(201).json(producto);
    } catch (error) {
        res.status(error.name === 'ValidationError' ? 400 : 500).json({ mensaje: 'No se pudo crear el producto' });
    }
};

const actualizarProducto = async (req, res) => {
    try {
        if (!idValido(req.params.id)) return res.status(400).json({ mensaje: 'Id no valido' });
        if (!datosValidos(req.body)) return res.status(400).json({ mensaje: 'Datos del producto invalidos' });
        const producto = await Producto.findByIdAndUpdate(req.params.id, camposProducto(req.body), { new: true, runValidators: true });
        if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });
        res.json(producto);
    } catch (error) {
        res.status(error.name === 'ValidationError' ? 400 : 500).json({ mensaje: 'No se pudo actualizar el producto' });
    }
};

const eliminarProducto = async (req, res) => {
    try {
        if (!idValido(req.params.id)) return res.status(400).json({ mensaje: 'Id no valido' });
        const producto = await Producto.findByIdAndDelete(req.params.id);
        if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });
        res.status(200).json({ mensaje: 'Producto eliminado' });
    } catch (error) {
        res.status(500).json({ mensaje: 'No se pudo eliminar el producto' });
    }
};

module.exports = { listarProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto };
