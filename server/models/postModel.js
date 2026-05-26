const db = require('./db');

const PostModel = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM posts');
        return rows;
    },

    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM posts WHERE id = ?', [id]);
        return rows[0];
    },

    create: async (postData) => {
        const { user_id, title, body } = postData;
        const [result] = await db.query(
            'INSERT INTO posts (user_id, title, body) VALUES (?, ?, ?)',
            [user_id, title, body]
        );
        return result.insertId;
    },

    update: async (id, postData) => {
        const { title, body } = postData;
        await db.query(
            'UPDATE posts SET title = ?, body = ? WHERE id = ?',
            [title, body, id]
        );
        return true;
    },

    // מחיקת פוסט מאובטחת
    delete: async (postId, userId) => {
        // בדיקה שהפוסט שייך למשתמש
        const [posts] = await db.query('SELECT * FROM posts WHERE id = ? AND user_id = ?', [postId, userId]);
        if (posts.length === 0) return false; 

        // מחיקת כל התגובות הקשורות לפוסט זה
        await db.query('DELETE FROM comments WHERE post_id = ?', [postId]);
        
        // מחיקת הפוסט עצמו
        await db.query('DELETE FROM posts WHERE id = ?', [postId]);
        return true;
    }
};

module.exports = PostModel;