const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

// 1. יצירת תגובה חדשה
router.post('/', commentController.createComment);

// 2. מחיקת תגובה ספציפית 
router.delete('/:id', commentController.deleteComment); 

// התיקון: התאמה מדויקת ל-React - שליפת תגובות לפי מזהה פוסט
router.get('/:postId', commentController.getCommentsByPost);

module.exports = router;






// const express = require('express');
// const router = express.Router();
// const commentController = require('../controllers/commentController');

// // 1. יצירת תגובה חדשה
// router.post('/', commentController.createComment);

// // 2. מחיקת תגובה ספציפית 
// router.delete('/:id', commentController.deleteComment); 

// router.get('/posts/:postId', commentController.getCommentsByPost);

// module.exports = router;


