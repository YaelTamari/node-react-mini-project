// 1. ייבוא הספריות שהתקנו
const express = require('express');
const cors = require('cors');

const db = require('./models/db');
// 2. הפעלת האפליקציה של השרת
const app = express();

const PORT = 3000;
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');


// 4. הגדרת אמצעי תווך (Middleware)
app.use(cors()); // מאפשר ללקוח (React) לשלוח בקשות לשרת
app.use(express.json()); // מאפשר לשרת להבין מידע שנשלח אליו בפורמט JSON
app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/comments', commentRoutes);
app.get('/test-db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM users');
        res.json(rows); // השרת יחזיר לדפדפן את רשימת המשתמשים כ-JSON
    } catch (err) {
        console.error(err);
        res.status(500).send('שגיאה בחיבור לדאטה-בייס');
    }
});


// 6. הפעלת השרת והאזנה לפורט
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

