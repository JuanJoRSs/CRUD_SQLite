const db = require('./db');

async function getUserData(user, password) {
    const rows = await db.query(
        `SELECT nombre, rol FROM usuarios WHERE login = ? AND password = ?`, 
        [user, password]
    );
    return { data: rows || [] };
}

module.exports = { getUserData };