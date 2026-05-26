const mysql = require('mysql2');
require('dotenv').config(); // טוען את המשתנים מקובץ ה-.env

// יצירת ה"בריכה" (Pool) של החיבורים - זה יעיל יותר מחיבור בודד
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ייצוא החיבור כדי שנוכל להשתמש בו בקבצים אחרים
module.exports = pool.promise();