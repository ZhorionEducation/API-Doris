const repository = require('../repositories/technicalSheetRepository');

const ESTADOS_PERMITIDOS = ['Activo', 'Inactivo'];

const getAllTechnicalSheets = async (page, limit) => {
    return await repository.getAllTechnicalSheets(page, limit);
};

const getTechnicalSheetById = async (id) => {
    return await repository.getTechnicalSheetById(id);
};

const registerTechnicalSheet = async (sheetData) => {
    if (sheetData.codigo.length > 20) {
        const error = new Error('El codigo de la ficha tecnica no puede exceder los 20 caracteres');
        error.statusCode = 400;
        throw error;
    }

    if (sheetData.nombre.length > 120) {
        const error = new Error('El nombre de la ficha tecnica no puede exceder los 120 caracteres');
        error.statusCode = 400;
        throw error;
    }

    if (!ESTADOS_PERMITIDOS.includes(sheetData.estado)) {
        const error = new Error('El estado debe ser Activo o Inactivo');
        error.statusCode = 400;
        throw error;
    }

    return await repository.registerTechnicalSheet(sheetData);
};

const updateTechnicalSheet = async (id, sheetData) => {
    if (sheetData.codigo.length > 20) {
        const error = new Error('El codigo de la ficha tecnica no puede exceder los 20 caracteres');
        error.statusCode = 400;
        throw error;
    }

    if (sheetData.nombre.length > 120) {
        const error = new Error('El nombre de la ficha tecnica no puede exceder los 120 caracteres');
        error.statusCode = 400;
        throw error;
    }

    if (!ESTADOS_PERMITIDOS.includes(sheetData.estado)) {
        const error = new Error('El estado debe ser Activo o Inactivo');
        error.statusCode = 400;
        throw error;
    }

    return await repository.updateTechnicalSheet(id, sheetData);
};

const deleteTechnicalSheet = async (id) => {
    return await repository.deleteTechnicalSheet(id);
};

const getAvailableServices = async () => {
    return await repository.getAvailableServices();
};

module.exports = {
    getAllTechnicalSheets,
    getTechnicalSheetById,
    registerTechnicalSheet,
    updateTechnicalSheet,
    deleteTechnicalSheet,
    getAvailableServices
};