const CommentModel = require('../models/commentModel');

const commentController = {
    getCommentsByPost: async (req, res) => {
        try {
            const comments = await CommentModel.getByPostId(req.params.postId);
            res.json(comments);
        } catch (error) {
            res.status(500).json({ message: 'Server error fetching comments', error: error.message });
        }
    },

    createComment: async (req, res) => {
        try {
            const { post_id, user_id, name, email, body } = req.body;
            if (!post_id || !user_id || !body){
                return res.status(400).json({ message: 'All fields are required' });
            }
            const newCommentId = await CommentModel.create(req.body);
            res.status(201).json({ id: newCommentId, ...req.body, message: 'Comment added successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Server error creating comment', error: error.message });
        }
    },

    deleteComment: async (req, res) => {
        try {
            const commentId = req.params.id; // ה-ID של התגובה שרוצים למחוק
            const { userId } = req.body;    // ה-ID של המשתמש המחובר כרגע

            if (!userId) {
                return res.status(400).json({ message: 'User ID is required to delete a comment' });
            }

            const isDeleted = await CommentModel.delete(commentId, userId);
            if (!isDeleted) {
                return res.status(403).json({ message: 'You can only delete your own comments.' });
            }

            res.json({ message: 'Comment deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Server error deleting comment', error: error.message });
        }
    }
};

module.exports = commentController;