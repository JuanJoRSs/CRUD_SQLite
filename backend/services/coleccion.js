const db = require('./db');

// LEER (GET)
async function getData() {
    const rows = await db.query('SELECT * FROM coleccion');
    return { data: rows };
}

// INSERTAR (POST)
async function insertData(req) {
    // Asumimos que los datos vienen en el body (POST)
    const { nombre, marca, tipo, precio } = req.body;
    const result = await db.query(
        'INSERT INTO coleccion (nombre, marca, tipo, precio) VALUES (?, ?, ?, ?)',
        [nombre, marca, tipo, precio]
    );
    return { affectedRows: result.affectedRows };
}

// BORRAR (DELETE)
async function deleteData(req) {
    const { id } = req.query; 
    const result = await db.query('DELETE FROM coleccion WHERE id = ?', [id]);
    return { affectedRows: result.affectedRows };
}

module.exports = { getData, insertData, deleteData }