
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// ניתובים מבוססי REST API (תואם ל-jsonplaceholder)
router.get('/', userController.getAllUsers);          // שליפת כולם
router.get('/:id', userController.getUserById);      // שליפה לפי ID
router.post('/', userController.createUser);         // יצירת משתמש חדש
router.put('/:id', userController.updateUser);       // עדכון משתמש
router.delete('/:id', userController.deleteUser);    // מחיקת משתמש
// ניתוב ייעודי להתחברות (Login) - מקבל שם משתמש וסיסמה ובודק ב-MySQL
router.post('/login', userController.loginUser);
module.exports = router;