const express = require('express');
const cors = require('cors');
const db = require('./models/db');
const app = express();
const PORT = 3000;
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');

app.use(cors()); // מאפשר ללקוח (React) לשלוח בקשות לשרת
app.use(express.json()); // מאפשר לשרת להבין מידע שנשלח אליו בפורמט JSON
app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/comments', commentRoutes);
// app.get('/test-db', async (req, res) => {
//     try {
//         const [rows] = await db.query('SELECT * FROM users');
//         res.json(rows); // השרת יחזיר לדפדפן את רשימת המשתמשים כ-JSON
//     } catch (err) {
//         console.error(err);
//         res.status(500).send('שגיאה בחיבור לדאטה-בייס');
//     }
// });

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

