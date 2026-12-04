const repository = require('../repositories/employeeAssignamentRepository');
// 1. Obtener todas las asignaciones
const getAllAssignaments = async (page, limit) => {
    return await repository.getAllAssignaments(page, limit);
};
// 2. Obtener una asignación por ID
const getAssignamentsById = async (id) => {
    const assignament = await repository.getAssignamentsById(id);
    if (!assignament) {
        const error = new Error('Asignación no encontrada');
        error.statusCode = 404;
        throw error;
    }
    return assignament;
};
// 3. Registrar asignación con validación de negocio
const registerAssignament = async (assignamentData) => {
    const { empleado_documento, fecha_asignacion } = assignamentData;
    // Regla de negocio: Verificar si el empleado ya está asignado ese día
    const existing = await repository.checkExistingAssignament(empleado_documento, fecha_asignacion);
    if (existing.length > 0) {
        const error = new Error('El empleado ya cuenta con una asignación activa para esa fecha');
        error.statusCode = 409;
        throw error;
    }
    return await repository.registerAssignament(assignamentData);
};
// 4. Actualizar asignación aplicando validaciones
const updateAssignament = async (id, assignamentData) => {
    // 1. Verificar si existe la asignación que se quiere editar
    const current = await repository.getAssignamentsById(id);
    if (!current) {
        const error = new Error('Asignación no encontrada');
        error.statusCode = 404;
        throw error;
    }
    const { empleado_documento, fecha_asignacion } = assignamentData;
    // 2. Validar que no choque con otra asignación (usando excludeId = id)
    const existing = await repository.checkExistingAssignament(empleado_documento, fecha_asignacion, id);
    if (existing.length > 0) {
        const error = new Error('El empleado ya cuenta con otra asignación activa para esa fecha');
        error.statusCode = 409;
        throw error;
    }
    return await repository.updateAssignament(id, assignamentData);
};
// 5. Eliminar asignación
const deleteAssignament = async (id) => {
    const current = await repository.getAssignamentsById(id);
    if (!current) {
        const error = new Error('Asignación no encontrada');
        error.statusCode = 404;
        throw error;
    }
    return await repository.deleteAssignament(id);
};
module.exports = {
    getAllAssignaments,
    getAssignamentsById,
    registerAssignament,
    updateAssignament,
    deleteAssignament
};