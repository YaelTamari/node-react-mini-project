// הכתובת של שרת ה-NodeJS המקומי שלך (לפי קובץ server.js)
const API_URL = 'http://localhost:3000/users'; 

/**
 * פונקציה לביצוע התחברות (Login) מול השרת ומסד הנתונים
 * @param {string} username - שם המשתמש שהוקלד בטופס
 * @param {string} password - הסיסמה שהוקלדה בטופס
 * @returns {Promise<Object>} אובייקט המכיל את נתוני המשתמש מהשרת
 */
export const loginUser = async (username, password) => {
    try {
        // שליחת בקשת POST ישירות לכתובת: http://localhost:3000/users/login
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json' // אומר לשרת שאנחנו מצפים לקבל מידע כ-JSON
            },
            body: JSON.stringify({ username, password }), // הפיכת הפרטים לטקסט בפורמט JSON
        });

        // קריאת התשובה מהשרת
        const data = await response.json();

        // אם השרת החזיר קוד שגיאה (למשל 400 או 401 כשהפרטים לא תואמים ב-MySQL)
        if (!response.ok) {
            throw new Error(data.message || 'שגיאה בהתחברות למערכת');
        }

        // אם הכל תקין, מחזירים את נתוני המשתמש שהשרת שלח
        return data; 
    } catch (error) {
        console.error("Auth Service Error:", error);
        throw error;
    }
};