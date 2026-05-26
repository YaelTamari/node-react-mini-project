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




// const db = require('./db');

// const UserModel = {
//     // 1. שליפת כל המשתמשים (ללא הסיסמאות!)
//     getAll: async () => {
//         const [rows] = await db.query('SELECT * FROM users');
//         return rows;
//     },

//     // 2. שליפת משתמש ספציפי לפי ID
//     getById: async (id) => {
//         const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
//         return rows[0];
//     },

//     // 3. יצירת משתמש חדש (הרשמה - פיצול ל-2 טבלאות)
//     create: async (userData) => {
//         const { username, name, email, phone, password } = userData;

//         // שלב א': הכנסה לטבלת users
//         const [userResult] = await db.query(
//             'INSERT INTO users (username, name, email, phone) VALUES (?, ?, ?, ?)',
//             [username, name, email, phone]
//         );

//         const newUserId = userResult.insertId;

//         // שלב ב': הכנסת הסיסמה לטבלת passwords עם ה-user_id החדש
//         await db.query(
//             'INSERT INTO passwords (user_id, password) VALUES (?, ?)',
//             [newUserId, password]
//         );

//         return newUserId;
//     },

//     // =========================================================================
//     // הפונקציה החדשה שמבצעת את האימות מול MySQL באמצעות JOIN בין הטבלאות
//     // =========================================================================
//     getByCredentials: async (username, password) => {
//         const query = `
//             SELECT u.*, p.password 
//             FROM users u
//             JOIN passwords p ON u.id = p.user_id
//             WHERE u.username = ? AND p.password = ?
//         `;
        
//         const [rows] = await db.query(query, [username, password]);
        
//         // אם נמצאה שורה תואמת, מחזירים את אובייקט המשתמש. אם לא, מחזירים null
//         return rows.length > 0 ? rows[0] : null;
//     },

//     // 4. עדכון פרטי משתמש (לא כולל סיסמה)
//     update: async (id, userData) => {
//         const { username, name, email, phone } = userData;
//         await db.query(
//             'UPDATE users SET username = ?, name = ?, email = ?, phone = ? WHERE id = ?',
//             [username, name, email, phone, id]
//         );
//         return true;
//     },

//     // 5. מחיקת משתמש (מחיקה משתי הטבלאות)
//     delete: async (id) => {
//         // שלב א': מחיקת הסיסמה קודם כדי לא לשבור את ה-Foreign Key
//         await db.query('DELETE FROM passwords WHERE user_id = ?', [id]);
        
//         // שלב ב': מחיקת המשתמש עצמו
//         await db.query('DELETE FROM users WHERE id = ?', [id]);
//         return true;
//     }
// };

// module.exports = UserModel;








