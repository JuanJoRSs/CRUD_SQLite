const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Crea el archivo bdgestion.db en la carpeta backend
const dbPath = path.resolve(__dirname, '../bdgestion.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error('Error conectando a SQLite', err);
    else {
        console.log('Conectado a SQLite');
        crearTablas();
    }
});

function crearTablas() {
    db.serialize(() => {
        // Tabla Usuarios
        db.run(`CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT, login TEXT, password TEXT, rol TEXT
        )`);
        // Tabla Coleccion
        db.run(`CREATE TABLE IF NOT EXISTS coleccion (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT, marca TEXT, tipo TEXT, precio REAL
        )`);
        // Insertar Patricia si no existe
        db.get("SELECT * FROM usuarios WHERE login = 'patricia'", (err, row) => {
            if (!row) {
                db.run(`INSERT INTO usuarios (nombre, login, password, rol) VALUES ('Patricia', 'patricia', '123456789', 'admin')`);
                console.log("Usuario Patricia creado.");
            }
        });
    });
}

function query(sql, params = []) {
    return new Promise((resolve, reject) => {
        if (sql.trim().toUpperCase().startsWith('SELECT')) {
            db.all(sql, params, (err, rows) => {
                if (err) reject(err); else resolve(rows);
            });
        } else {
            db.run(sql, params, function (err) {
                if (err) reject(err); else resolve({ affectedRows: this.changes });
            });
        }
    });
}

module.exports = { query };