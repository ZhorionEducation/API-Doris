const express = require('express');
const router = express.Router();
const controller = require('../controllers/employeeAssignamentController');

// Rutas para Asignación de Empleados
router.get('/employee-assignaments', controller.getAllAssignaments);
router.get('/employee-assignaments/:id', controller.getAssignamentsById);
router.post('/employee-assignaments', controller.registerAssignament);
router.put('/employee-assignaments/:id', controller.updateAssignament);
router.delete('/employee-assignaments/:id', controller.deleteAssignament);

module.exports = router;