const repository = require('../repositories/productManagementRepository');

// 1. Obtener todos los productos 
const getAllProducts = async (page, limit) => {
    return await repository.getAllProducts(page, limit);
};

// 2. Obtener un producto por ID
const getProductById = async (id) => {
    return await repository.getProductById(id);
};

// 3. Registrar un producto aplicando reglas de negocio
const registerProduct = async (productData) => {
    const { costo_unitario, precio_venta } = productData;

    // Regla de Negocio: El precio de venta debe ser estrictamente mayor al costo unitario
    if (Number(precio_venta) <= Number(costo_unitario)) {
        const error = new Error('El precio de venta debe ser mayor al costo unitario para generar margen de ganancia');
        error.statusCode = 400;
        throw error;
    }

    // Si pasa las reglas, le decimos al repositorio que lo inserte en MySQL
    return await repository.registerProduct(productData);
};

// 4. Actualizar un producto existente
const updateProduct = async (id, productData) => {
    const { costo_unitario, precio_venta } = productData;

    // Misma regla de negocio al editar
    if (Number(precio_venta) <= Number(costo_unitario)) {
        const error = new Error('El precio de venta debe ser mayor al costo unitario para generar margen de ganancia');
        error.statusCode = 400;
        throw error;
    }

    return await repository.updateProduct(id, productData);
};

// 5. Eliminar un producto
const deleteProduct = async (id) => {
    return await repository.deleteProduct(id);
};

module.exports = {
    getAllProducts,
    getProductById,
    registerProduct,
    updateProduct,
    deleteProduct
};