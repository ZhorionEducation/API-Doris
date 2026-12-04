const express = require('express');
const router = express.Router();
const controller = require('../controllers/technicalSheetController');

router.get('/services', controller.getAvailableServices);
router.get('/', controller.getAllTechnicalSheets);
router.get('/:id', controller.getTechnicalSheetById);
router.post('/', controller.registerTechnicalSheet);
router.put('/:id', controller.updateTechnicalSheet);
router.delete('/:id', controller.deleteTechnicalSheet);

module.exports = router;