const db = require('../config/db');

const getAllAssignaments = async (page, limit) => { 
    const offset = (page - 1) * limit;
    
    
    const [countRows] = await db.query(
        'SELECT COUNT(*) AS total FROM tb_asignaciones_empleados'

    );
    const total = Number(countRows[0].total)


        const [rows] = await db.query(
        `
        SELECT 
            a.id,
            a.servicio_codigo,
            s.nombre AS servicio_nombre,
            a.empleado_documento,
            CONCAT(u.nombres, ' ', u.apellidos) AS empleado_nombre,
            a.fecha_asignacion,
            a.observaciones,
            a.estado
        FROM tb_asignaciones_empleados a
        LEFT JOIN tb_servicios s ON a.servicio_codigo = s.codigo
        LEFT JOIN tb_usuarios u ON a.empleado_documento = u.numero_documento
        ORDER BY a.id ASC
        LIMIT ? OFFSET ?
        `,
        [limit, offset]
    );
    return {
        data: rows,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    };
};
// 2. Obtener una asignación por su ID
    const getAssignamentsById = async (id) => {
        const [rows] = await db.query(
            `
        SELECT 
            a.id,
            a.servicio_codigo,
            s.nombre AS servicio_nombre,
            a.empleado_documento,
            CONCAT(u.nombres, ' ', u.apellidos) AS empleado_nombre,
            a.fecha_asignacion,
            a.observaciones,
            a.estado
        FROM tb_asignaciones_empleados a
        LEFT JOIN tb_servicios s ON a.servicio_codigo = s.codigo
        LEFT JOIN tb_usuarios u ON a.empleado_documento = u.numero_documento
        WHERE a.id = ?
        `,
         [id]

        );
        return rows[0] || null;
   };
   // 3. Registrar una nueva asignación en MySQL
const registerAssignament = async (assignamentData) => {
    const {
        servicio_codigo,
        empleado_documento,
        fecha_asignacion,
        observaciones,
        estado = 'Activo'
    } = assignamentData;

    const [result] = await db.query(
        `
        INSERT INTO tb_asignaciones_empleados (
            servicio_codigo,
            empleado_documento,
            fecha_asignacion,
            observaciones,
            estado
        ) VALUES (?, ?, ?, ?, ?)
        `,
        [
            servicio_codigo,
            empleado_documento,
            fecha_asignacion,
            observaciones,
            estado
        ]
    );

    return result; // Contiene result.insertId con el ID generado
};

// 4. Actualizar una asignación existente
const updateAssignament = async (id, assignamentData) => {
    const {
        servicio_codigo,
        empleado_documento,
        fecha_asignacion,
        observaciones,
        estado
    } = assignamentData;

    const [result] = await db.query(
        `
        UPDATE tb_asignaciones_empleados
        SET
            servicio_codigo = ?,
            empleado_documento = ?,
            fecha_asignacion = ?,
            observaciones = ?,
            estado = ?
        WHERE id = ?
        `,
        [
            servicio_codigo,
            empleado_documento,
            fecha_asignacion,
            observaciones,
            estado,
            id 
        ]
    );
    return result; // result.affectedRows nos dirá si se actualizó
};
// 5. Eliminar una asignación
const deleteAssignament = async (id) => {
    const [result] = await db.query(
        `
        DELETE FROM tb_asignaciones_empleados
        WHERE id = ?
        `,
        [id]
    );

    return result;
};
//6 revisa que no hay un empleado ya asignado a esa cita en es afecha
const checkExistingAssignament = async (empleado_documento, fecha_asignacion, excludeId = null) => {
    let query = `
        SELECT id, servicio_codigo, empleado_documento, fecha_asignacion 
        FROM tb_asignaciones_empleados 
        WHERE empleado_documento = ? 
          AND fecha_asignacion = ? 
          AND estado = 'Activo'
    `;
    const params = [empleado_documento, fecha_asignacion];
    if (excludeId) {
        query += ' AND id != ?';
        params.push(excludeId);
    }
    const [rows] = await db.query(query, params);
    return rows;
};

module.exports = {
    getAllAssignaments,
    getAssignamentsById,
    registerAssignament,
    updateAssignament,
    deleteAssignament,
    checkExistingAssignament


};
    
