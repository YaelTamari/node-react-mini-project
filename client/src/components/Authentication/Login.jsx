import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { loginUser } from '../../services/authService'; // חיבור לקובץ ה-Service שפונה לשרת שלך

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        try {
            // === החיבור לשרת ולמסד הנתונים שלך ===
            // כאן אנחנו קוראים לפונקציה מתוך ה-authService. 
            // היא שולחת בקשת POST ל-userController.js בשרת שלך, שמבצע שאילתה מול טבלת ה-users וה-passwords ב-MySQL.
            const data = await loginUser(username, password);

            // אם השרת החזיר תשובה חיובית (סטטוס 200), אנחנו מעדכנים את ה-Context וה-Local Storage
            login(data.user); 
            
            // דרישת הפרויקט: ניתוב ל-URL פנימי אינפורמטיבי הכולל את שם המשתמש
            navigate(`/users/${data.user.username}/info`);
        } catch (error) {
            // אם השרת מצא שהמשתמש לא קיים ב-MySQL או שהסיסמה שגויה, הוא יזרוק שגיאה שתוצג כאן
            setErrorMessage(error.message || 'שם משתמש או סיסמה שגויים');
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>דף כניסה</h2>
            {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
            
            {/* דרישת הפרויקט: טופס עם שדות username, password וכפתור login */}
            <form onSubmit={handleLogin}>
                <div>
                    <label>שם משתמש:</label>
                    <input 
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        required 
                    />
                </div>
                <br />
                <div>
                    <label>סיסמה:</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                    />
                </div>
                <br />
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;