const services = require('../services/productManagementService');

const UNIDADES_PERMITIDAS = ['Unidad', 'Caja', 'Paquete', 'Kilogramo', 'Litro'];

// 1. Obtener todos los productos con paginación
const getAllProducts = async (req, res) => {
    try {
        const page = Number(req.query.page || 1);
        const limit = Number(req.query.limit || 50);

        if (!Number.isInteger(page) || page < 1) {
            return res.status(400).json({ error: 'El parametro page debe ser un entero mayor o igual a 1' });
        }
        if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
            return res.status(400).json({ error: 'El parametro limit debe ser un entero entre 1 y 100' });
        }

        const result = await services.getAllProducts(page, limit);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
};

// 2. Obtener un producto por su ID
const getProductById = async (req, res) => {
    try {
        const productId = Number(req.params.id);
        if (!Number.isInteger(productId) || productId < 1) {
            return res.status(400).json({ error: 'El ID del producto debe ser un entero valido' });
        }

        const product = await services.getProductById(productId);
        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
};

// 3. Registrar un nuevo producto
const registerProduct = async (req, res) => {
    try {
        const {
            sku,
            nombre,
            categoria_id,
            stock,
            costo_unitario,
            precio_venta,
            unidad_medida,
            estado
        } = req.body;

        // Validaciones de campos obligatorios
        if (!sku || !nombre || !categoria_id) {
            return res.status(400).json({
                error: 'Los campos sku, nombre y categoria_id son obligatorios'
            });
        }

        // Validaciones de tipos numéricos
        if (precio_venta === undefined || isNaN(precio_venta) || Number(precio_venta) < 0) {
            return res.status(400).json({ error: 'El precio de venta es obligatorio y debe ser mayor o igual a 0' });
        }
        if (costo_unitario === undefined || isNaN(costo_unitario) || Number(costo_unitario) < 0) {
            return res.status(400).json({ error: 'El costo unitario es obligatorio y debe ser mayor o igual a 0' });
        }
        if (stock !== undefined && (!Number.isInteger(Number(stock)) || Number(stock) < 0)) {
            return res.status(400).json({ error: 'El stock debe ser un entero mayor o igual a 0' });
        }
        if (unidad_medida && !UNIDADES_PERMITIDAS.includes(unidad_medida)) {
            return res.status(400).json({ error: `La unidad_medida debe ser una de: ${UNIDADES_PERMITIDAS.join(', ')}` });
        }

        const productData = {
            sku: sku.trim(),
            nombre: nombre.trim(),
            categoria_id: Number(categoria_id),
            stock: stock !== undefined ? Number(stock) : 0,
            costo_unitario: Number(costo_unitario),
            precio_venta: Number(precio_venta),
            unidad_medida: unidad_medida || 'Unidad',
            estado: estado || 'Activo'
        };

        const result = await services.registerProduct(productData);
        res.status(201).json({
            message: 'Producto registrado con exito',
            id: result.insertId
        });
    } catch (error) {
        if (error.statusCode) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'Ya existe un producto con ese SKU' });
        }
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ error: 'La categoria especificada no existe' });
        }
        res.status(500).json({ error: 'Error al registrar el producto' });
    }
};

// 4. Actualizar un producto existente
const updateProduct = async (req, res) => {
    try {
        const productId = Number(req.params.id);
        if (!Number.isInteger(productId) || productId < 1) {
            return res.status(400).json({ error: 'El ID del producto debe ser un entero valido' });
        }

        const {
            sku,
            nombre,
            categoria_id,
            stock,
            costo_unitario,
            precio_venta,
            unidad_medida,
            estado
        } = req.body;

        if (!sku || !nombre || !categoria_id) {
            return res.status(400).json({
                error: 'Los campos sku, nombre y categoria_id son obligatorios'
            });
        }
        if (precio_venta === undefined || isNaN(precio_venta) || Number(precio_venta) < 0) {
            return res.status(400).json({ error: 'El precio de venta es obligatorio y debe ser mayor o igual a 0' });
        }
        if (costo_unitario === undefined || isNaN(costo_unitario) || Number(costo_unitario) < 0) {
            return res.status(400).json({ error: 'El costo unitario es obligatorio y debe ser mayor o igual a 0' });
        }
        if (stock !== undefined && (!Number.isInteger(Number(stock)) || Number(stock) < 0)) {
            return res.status(400).json({ error: 'El stock debe ser un entero mayor o igual a 0' });
        }
        if (unidad_medida && !UNIDADES_PERMITIDAS.includes(unidad_medida)) {
            return res.status(400).json({ error: `La unidad_medida debe ser una de: ${UNIDADES_PERMITIDAS.join(', ')}` });
        }

        const productData = {
            sku: sku.trim(),
            nombre: nombre.trim(),
            categoria_id: Number(categoria_id),
            stock: stock !== undefined ? Number(stock) : 0,
            costo_unitario: Number(costo_unitario),
            precio_venta: Number(precio_venta),
            unidad_medida: unidad_medida || 'Unidad',
            estado: estado || 'Activo'
        };

        const result = await services.updateProduct(productId, productData);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.status(200).json({ message: 'Producto actualizado con exito' });
    } catch (error) {
        if (error.statusCode) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'Ya existe otro producto con ese SKU' });
        }
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ error: 'La categoria especificada no existe' });
        }
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
};

// 5. Eliminar un producto
const deleteProduct = async (req, res) => {
    try {
        const productId = Number(req.params.id);
        if (!Number.isInteger(productId) || productId < 1) {
            return res.status(400).json({ error: 'El ID del producto debe ser un entero valido' });
        }

        const result = await services.deleteProduct(productId);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }

        res.status(200).json({ message: 'Producto eliminado con exito' });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                error: 'No se puede eliminar el producto porque tiene registros asociados en compras, pedidos o servicios'
            });
        }
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    registerProduct,
    updateProduct,
    deleteProduct
};