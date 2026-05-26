import React, { createContext, useState, useEffect } from 'react';

// יצירת ה-Context של האבטחה והמשתמש
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // בעת טעינת האפליקציה, נבדוק אם יש כבר משתמש שמור ב-Local Storage
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    // פונקציה לעדכון המשתמש בעת התחברות מוצלחת
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('currentUser', JSON.stringify(userData)); // דרישת פרויקט: שמירה ב-LS 
    };

    // פונקציית התנתקות
    const logout = () => {
        setUser(null);
        localStorage.removeItem('currentUser'); // דרישת פרויקט: מחיקת ה-LS בעת התנתקות 
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};