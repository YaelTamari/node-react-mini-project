const PostModel = require('../models/postModel');

const postController = {
    getAllPosts: async (req, res) => {
        try {
            const posts = await PostModel.getAll();
            res.json(posts);
        } catch (error) {
            res.status(500).json({ message: 'Server error fetching posts', error: error.message });
        }
    },

    getPostById: async (req, res) => {
        try {
            const post = await PostModel.getById(req.params.id);
            if (!post) return res.status(404).json({ message: 'Post not found' });
            res.json(post);
        } catch (error) {
            res.status(500).json({ message: 'Server error fetching post', error: error.message });
        }
    },

    createPost: async (req, res) => {
        try {
            const { user_id, title, body } = req.body;
            if (!user_id || !title || !body) {
                return res.status(400).json({ message: 'user_id, title and body are required' });
            }
            const newPostId = await PostModel.create(req.body);
            res.status(201).json({ id: newPostId, ...req.body, message: 'Post created successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Server error creating post', error: error.message });
        }
    },

    updatePost: async (req, res) => {
        try {
            await PostModel.update(req.params.id, req.body);
            res.json({ message: 'Post updated successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Server error updating post', error: error.message });
        }
    },

    deletePost: async (req, res) => {
        try {
            const postId = req.params.id;
            const { userId } = req.body; // ה-ID של המשתמש המחובר שמנסה למחוק

            if (!userId) {
                return res.status(400).json({ message: 'User ID is required to delete a post' });
            }

            const isDeleted = await PostModel.delete(postId, userId);
            if (!isDeleted) {
                return res.status(403).json({ message: 'You are not authorized to delete this post, or it does not exist.' });
            }

            res.json({ message: 'Post and its comments deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Server error deleting post', error: error.message });
        }
    }
};

module.exports = postController;