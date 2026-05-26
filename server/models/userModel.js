const db = require('./db');

const UserModel = {
    // שליפת כל המשתמשים (ללא הסיסמאות)
    getAll: async () => {
        const [rows] = await db.query('SELECT id, username, name, email, phone FROM users');
        return rows;
    },

    // שליפת משתמש ספציפי לפי ID
    getById: async (id) => {
        const [rows] = await db.query('SELECT id, username, name, email, phone FROM users WHERE id = ?', [id]);
        return rows[0];
    },

    // פונקציית ההתחברות הקריטית שבודקת משתמש וסיסמה ב-MySQL
    getByCredentials: async (username, password) => {
        const [rows] = await db.query(
            `SELECT u.*, p.password 
             FROM users u 
             JOIN passwords p ON u.id = p.user_id 
             WHERE u.username = ? AND p.password = ?`,
            [username, password]
        );
        return rows[0]; // מחזיר את המשתמש עם הסיסמה (הקונטרולר ימחק את הסיסמה לפני השליחה)
    },

    // יצירת משתמש חדש
    create: async (userData) => {
        const { username, name, email, phone, password } = userData;
        const [userResult] = await db.query(
            'INSERT INTO users (username, name, email, phone) VALUES (?, ?, ?, ?)',
            [username, name, email, phone]
        );
        const newUserId = userResult.insertId;
        await db.query(
            'INSERT INTO passwords (user_id, password) VALUES (?, ?)',
            [newUserId, password]
        );
        return newUserId;
    },

    // עדכון משתמש
    update: async (id, userData) => {
        const { username, name, email, phone } = userData;
        await db.query(
            'UPDATE users SET username = ?, name = ?, email = ?, phone = ? WHERE id = ?',
            [username, name, email, phone, id]
        );
        return true;
    },

    // מחיקת משתמש
    delete: async (id) => {
        await db.query('DELETE FROM passwords WHERE user_id = ?', [id]);
        await db.query('DELETE FROM users WHERE id = ?', [id]);
        return true;
    }
};

module.exports = UserModel;

