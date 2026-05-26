const db = require('./db');

const CommentModel = {
    // שליפת כל התגובות של פוסט ספציפי
    getByPostId: async (postId) => {
        const [rows] = await db.query('SELECT * FROM comments WHERE post_id = ?', [postId]);
        return rows;
    },

    create: async (commentData) => {
        const { post_id, user_id, body } = commentData;
        const [result] = await db.query(
            'INSERT INTO comments (post_id, user_id, body) VALUES (?, ?, ?)',
            [post_id, user_id, body]
        );
        return result.insertId;
    },
    // מחיקת תגובה ספציפית רק אם היא שייכת למשתמש
    delete: async (commentId, userId) => {
        const [result] = await db.query(
            'DELETE FROM comments WHERE id = ? AND user_id = ?',
            [commentId, userId]
        );
        return result.affectedRows > 0;
    }
};

module.exports = CommentModel;