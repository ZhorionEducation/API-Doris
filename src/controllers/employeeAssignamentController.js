const services = require('../services/employeeAssignamentService');

// Helper centralizado para no duplicar manejo de errores en cada método
const handleControllerError = (res, error, defaultMessage) => {
    if (error.statusCode) {
        return res.status(error.statusCode).json({ error: error.message });
    }
    if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
            error: 'Este empleado ya se encuentra asignado a ese servicio'
        });
    }
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
            error: 'El servicio_codigo o empleado_documento especificado no existe'
        });
    }
    console.error(error);
    return res.status(500).json({ error: defaultMessage });
};

// 1. Obtener todas las asignaciones con paginación
const getAllAssignaments = async (req, res) => {
    try {
        const page = Number(req.query.page || 1);
        const limit = Number(req.query.limit || 50);

        if (!Number.isInteger(page) || page < 1) {
            return res.status(400).json({ error: 'El parametro page debe ser un entero mayor o igual a 1' });
        }
        if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
            return res.status(400).json({ error: 'El parametro limit debe ser un entero entre 1 y 100' });
        }

        const result = await services.getAllAssignaments(page, limit);
        return res.status(200).json(result);
    } catch (error) {
        return handleControllerError(res, error, 'Error al obtener las asignaciones');
    }
};

// 2. Obtener una asignación por su ID
const getAssignamentsById = async (req, res) => {
    try {
        const assignamentId = Number(req.params.id);
        if (!Number.isInteger(assignamentId) || assignamentId < 1) {
            return res.status(400).json({ error: 'El ID de la asignacion debe ser un entero valido' });
        }

        const assignament = await services.getAssignamentsById(assignamentId);
        return res.status(200).json(assignament);
    } catch (error) {
        return handleControllerError(res, error, 'Error al obtener la asignacion');
    }
};

// 3. Registrar una nueva asignación
const registerAssignament = async (req, res) => {
    try {
        const {
            servicio_codigo,
            empleado_documento,
            fecha_asignacion,
            observaciones,
            estado
        } = req.body;

        if (!servicio_codigo || !empleado_documento || !fecha_asignacion) {
            return res.status(400).json({
                error: 'Los campos servicio_codigo, empleado_documento y fecha_asignacion son obligatorios'
            });
        }

        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(fecha_asignacion))) {
            return res.status(400).json({
                error: 'La fecha_asignacion debe tener el formato YYYY-MM-DD'
            });
        }

        if (estado !== undefined && estado !== 'Activo' && estado !== 'Inactivo') {
            return res.status(400).json({
                error: 'El estado debe ser Activo o Inactivo'
            });
        }

        const assignamentData = {
            servicio_codigo: String(servicio_codigo).trim(),
            empleado_documento: String(empleado_documento).trim(),
            fecha_asignacion: String(fecha_asignacion).trim(),
            observaciones: observaciones ? String(observaciones).trim() : null,
            estado: estado || 'Activo'
        };

        const result = await services.registerAssignament(assignamentData);
        return res.status(201).json({
            message: 'Asignacion registrada con exito',
            id: result.insertId
        });
    } catch (error) {
        return handleControllerError(res, error, 'Error al registrar la asignacion');
    }
};

// 4. Actualizar una asignación existente
const updateAssignament = async (req, res) => {
    try {
        const assignamentId = Number(req.params.id);
        if (!Number.isInteger(assignamentId) || assignamentId < 1) {
            return res.status(400).json({ error: 'El ID de la asignacion debe ser un entero valido' });
        }

        const {
            servicio_codigo,
            empleado_documento,
            fecha_asignacion,
            observaciones,
            estado
        } = req.body;

        if (!servicio_codigo || !empleado_documento || !fecha_asignacion) {
            return res.status(400).json({
                error: 'Los campos servicio_codigo, empleado_documento y fecha_asignacion son obligatorios'
            });
        }

        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(fecha_asignacion))) {
            return res.status(400).json({
                error: 'La fecha_asignacion debe tener el formato YYYY-MM-DD'
            });
        }

        if (estado !== undefined && estado !== 'Activo' && estado !== 'Inactivo') {
            return res.status(400).json({
                error: 'El estado debe ser Activo o Inactivo'
            });
        }

        const assignamentData = {
            servicio_codigo: String(servicio_codigo).trim(),
            empleado_documento: String(empleado_documento).trim(),
            fecha_asignacion: String(fecha_asignacion).trim(),
            observaciones: observaciones ? String(observaciones).trim() : null,
            estado: estado || 'Activo'
        };

        await services.updateAssignament(assignamentId, assignamentData);
        return res.status(200).json({ message: 'Asignacion actualizada con exito' });
    } catch (error) {
        return handleControllerError(res, error, 'Error al actualizar la asignacion');
    }
};

// 5. Eliminar una asignación
const deleteAssignament = async (req, res) => {
    try {
        const assignamentId = Number(req.params.id);
        if (!Number.isInteger(assignamentId) || assignamentId < 1) {
            return res.status(400).json({ error: 'El ID de la asignacion debe ser un entero valido' });
        }

        await services.deleteAssignament(assignamentId);
        return res.status(200).json({ message: 'Asignacion eliminada con exito' });
    } catch (error) {
        return handleControllerError(res, error, 'Error al eliminar la asignacion');
    }
};

module.exports = {
    getAllAssignaments,
    getAssignamentsById,
    registerAssignament,
    updateAssignament,
    deleteAssignament
};