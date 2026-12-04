const db = require('../config/db');

// 1. Obtener todas las fichas técnicas paginadas (con JOIN a tb_servicios)
const getAllTechnicalSheets = async (page = 1, limit = 10) => {
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const offset = (pageNum - 1) * limitNum;

    const [countRows] = await db.query(
        'SELECT COUNT(*) AS total FROM tb_fichas_tecnicas'
    );

    const [rows] = await db.query(
        `
        SELECT
            ft.id,
            ft.servicio_codigo,
            s.nombre AS servicio_nombre,
            ft.nombre,
            ft.codigo,
            ft.descripcion,
            ft.observaciones,
            ft.estado
        FROM tb_fichas_tecnicas ft
        LEFT JOIN tb_servicios s ON ft.servicio_codigo = s.codigo
        ORDER BY ft.id ASC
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

// 2. Obtener una ficha técnica por ID
const getTechnicalSheetById = async (id) => {
    const [rows] = await db.query(
        `
        SELECT
            ft.id,
            ft.servicio_codigo,
            s.nombre AS servicio_nombre,
            ft.nombre,
            ft.codigo,
            ft.descripcion,
            ft.observaciones,
            ft.estado
        FROM tb_fichas_tecnicas ft
        LEFT JOIN tb_servicios s ON ft.servicio_codigo = s.codigo
        WHERE ft.id = ?
        `,
        [id]
    );

    return rows[0] || null;
};