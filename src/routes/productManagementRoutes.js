const express = require('express');
const router = express.Router();
const controller = require('../controllers/productManagementController');

// Rutas para Gestión de Productos
router.get('/product-management', controller.getAllProducts);
router.get('/product-management/:id', controller.getProductById);
router.post('/product-management', controller.registerProduct);
router.put('/product-management/:id', controller.updateProduct);
router.delete('/product-management/:id', controller.deleteProduct);

module.exports = router;