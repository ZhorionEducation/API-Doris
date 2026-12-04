const db = require('../config/db');

// 1. Obtener todos los productos paginados (con JOIN a categoría)
const getAllProducts = async (page = 1, limit = 10) => {
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const offset = (pageNum - 1) * limitNum;

    // Conteo total para la paginación
    const [countRows] = await db.query(
        'SELECT COUNT(*) AS total FROM tb_productos'
    );

    // Consulta con LEFT JOIN a tb_categorias_productos
    const [rows] = await db.query(
        `
        SELECT
            p.id,
            p.sku,
            p.nombre,
            p.categoria_id,
            c.nombre AS categoria_nombre,
            p.stock,
            p.costo_unitario,
            p.precio_venta,
            p.unidad_medida,
            p.estado
        FROM tb_productos p
        LEFT JOIN tb_categorias_productos c ON p.categoria_id = c.id
        ORDER BY p.id ASC
        LIMIT ? OFFSET ?
        `,
        [limitNum, offset]
    );

    const total = Number(countRows[0].total);

    return {
        data: rows,
        pagination: {
            page: pageNum,
            limit: limitNum,
            total,
            totalPages: Math.ceil(total / limitNum)
        }
    };
};

// 2. Obtener un producto por su ID
const getProductById = async (id) => {
    const [rows] = await db.query(
        `
        SELECT
            p.id,
            p.sku,
            p.nombre,
            p.categoria_id,
            c.nombre AS categoria_nombre,
            p.stock,
            p.costo_unitario,
            p.precio_venta,
            p.unidad_medida,
            p.estado
        FROM tb_productos p
        LEFT JOIN tb_categorias_productos c ON p.categoria_id = c.id
        WHERE p.id = ?
        `,
        [id]
    );

    return rows[0] || null;
};

// 3. Registrar un nuevo producto en MySQL
const registerProduct = async (productData) => {
    const {
        sku,
        nombre,
        categoria_id,
        stock = 0,
        costo_unitario,
        precio_venta,
        unidad_medida = 'Unidad',
        estado = 'Activo'
    } = productData;

    const [rows] = await db.query(
        `
        INSERT INTO tb_productos (
            sku,
            nombre,
            categoria_id,
            stock,
            costo_unitario,
            precio_venta,
            unidad_medida,
            estado
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
            sku,
            nombre,
            categoria_id,
            stock,
            costo_unitario,
            precio_venta,
            unidad_medida,
            estado
        ]
    );

    return rows;
};

// 4. Actualizar un producto existente
const updateProduct = async (id, productData) => {
    const {
        sku,
        nombre,
        categoria_id,
        stock,
        costo_unitario,
        precio_venta,
        unidad_medida,
        estado
    } = productData;

    const [rows] = await db.query(
        `
        UPDATE tb_productos
        SET
            sku = ?,
            nombre = ?,
            categoria_id = ?,
            stock = ?,
            costo_unitario = ?,
            precio_venta = ?,
            unidad_medida = ?,
            estado = ?
        WHERE id = ?
        `,
        [
            sku,
            nombre,
            categoria_id,
            stock,
            costo_unitario,
            precio_venta,
            unidad_medida,
            estado,
            id
        ]
    );

    return rows;
};

// 5. Eliminar un producto
const deleteProduct = async (id) => {
    const [rows] = await db.query(
        `
        DELETE FROM tb_productos
        WHERE id = ?
        `,
        [id]
    );

    return rows;
};

module.exports = {
    getAllProducts,
    getProductById,
    registerProduct,
    updateProduct,
    deleteProduct
};
