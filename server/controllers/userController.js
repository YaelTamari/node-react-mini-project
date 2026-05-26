const UserModel = require('../models/userModel');

const userController = {
    // GET /users
    getAllUsers: async (req, res) => {
        try {
            const users = await UserModel.getAll();
            res.json(users);
        } catch (error) {
            res.status(500).json({ message: 'Server error fetching users', error: error.message });
        }
    },

    // GET /users/:id
    getUserById: async (req, res) => {
        try {
            const user = await UserModel.getById(req.params.id);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.json(user);
        } catch (error) {
            res.status(500).json({ message: 'Server error fetching user', error: error.message });
        }
    },

    // POST /users
    createUser: async (req, res) => {
        try {
            const { username, password } = req.body;
            if (!username || !password) {
                return res.status(400).json({ message: 'Username and password are required' });
            }

            const newUserId = await UserModel.create(req.body);
            
            const { password: _, ...userToReturn } = req.body;
            res.status(201).json({ id: newUserId, ...userToReturn, message: 'User registered successfully' });
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ message: 'Username already exists' });
            }
            res.status(500).json({ message: 'Server error creating user', error: error.message });
        }
    },

    // ==============================================================
    // הפונקציה החדשה שמחברת את ה-React ל-MySQL לצורך התחברות
    // POST /users/login
    // ==============================================================
    loginUser: async (req, res) => {
        try {
            const { username, password } = req.body;

            // בדיקה ששני השדות נשלחו מה-React
            if (!username || !password) {
                return res.status(400).json({ message: 'חובה להזין שם משתמש וסיסמה' });
            }

            // קריאה לפונקציית בדיקה במודל (שניגשת ל-MySQL)
            const user = await UserModel.getByCredentials(username, password);

            // אם המשתמש או הסיסמה לא נמצאו תואמים במסד הנתונים
            if (!user) {
                return res.status(401).json({ message: 'שם משתמש או סיסמה שגויים' });
            }

            // מחיקת הסיסמה מהאובייקט לפני שמחזירים אותו ל-React מטעמי אבטחה (כפי שנדרש ב-PDF)
            delete user.password;

            // החזרת תשובת הצלחה עם פרטי המשתמש
            res.json({ user, message: 'התחברות הצליחה!' });

        } catch (error) {
            res.status(500).json({ message: 'שגיאת שרת בתהליך ההתחברות', error: error.message });
        }
    },

    // PUT /users/:id
    updateUser: async (req, res) => {
        try {
            const userExists = await UserModel.getById(req.params.id);
            if (!userExists) {
                return res.status(404).json({ message: 'User not found' });
            }

            await UserModel.update(req.params.id, req.body);
            res.json({ message: 'User updated successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Server error updating user', error: error.message });
        }
    },

    // DELETE /users/:id
    deleteUser: async (req, res) => {
        try {
            const userExists = await UserModel.getById(req.params.id);
            if (!userExists) {
                return res.status(404).json({ message: 'User not found' });
            }

            await UserModel.delete(req.params.id);
            res.json({ message: 'User deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Server error deleting user', error: error.message });
        }
    }
};

module.exports = userController;










// const UserModel = require('../models/userModel');

// const userController = {
//     getAllUsers: async (req, res) => {
//         try {
//             const users = await UserModel.getAll();
//             res.json(users);
//         } catch (error) {
//             res.status(500).json({ message: 'Server error fetching users', error: error.message });
//         }
//     },

//     getUserById: async (req, res) => {
//         try {
//             const user = await UserModel.getById(req.params.id);
//             if (!user) {
//                 return res.status(404).json({ message: 'User not found' });
//             }
//             res.json(user);
//         } catch (error) {
//             res.status(500).json({ message: 'Server error fetching user', error: error.message });
//         }
//     },

//     createUser: async (req, res) => {
//         try {
//             // בדיקה בסיסית שכל שדות החובה קיימים בבקשה
//             const { username, password } = req.body;
//             if (!username || !password) {
//                 return res.status(400).json({ message: 'Username and password are required' });
//             }

//             const newUserId = await UserModel.create(req.body);
            
//             // מחזירים את האובייקט שנוצר ללא הסיסמה (מטעמי אבטחה)
//             const { password: _, ...userToReturn } = req.body;
//             res.status(201).json({ id: newUserId, ...userToReturn, message: 'User registered successfully' });
//         } catch (error) {
//             // טיפול במצב שבו ה-username כבר תפוס (UNIQUE)
//             if (error.code === 'ER_DUP_ENTRY') {
//                 return res.status(400).json({ message: 'Username already exists' });
//             }
//             res.status(500).json({ message: 'Server error creating user', error: error.message });
//         }
//     },

//     // PUT /users/:id
//     updateUser: async (req, res) => {
//         try {
//             const userExists = await UserModel.getById(req.params.id);
//             if (!userExists) {
//                 return res.status(404).json({ message: 'User not found' });
//             }

//             await UserModel.update(req.params.id, req.body);
//             res.json({ message: 'User updated successfully' });
//         } catch (error) {
//             res.status(500).json({ message: 'Server error updating user', error: error.message });
//         }
//     },

//     // DELETE /users/:id
//     deleteUser: async (req, res) => {
//         try {
//             const userExists = await UserModel.getById(req.params.id);
//             if (!userExists) {
//                 return res.status(404).json({ message: 'User not found' });
//             }

//             await UserModel.delete(req.params.id);
//             res.json({ message: 'User deleted successfully' });
//         } catch (error) {
//             res.status(500).json({ message: 'Server error deleting user', error: error.message });
//         }
//     }
// };

// module.exports = userController;