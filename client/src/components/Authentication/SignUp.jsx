import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiRequest } from '../../services/api'; 

const SignUp = () => {
    const [username, setUsername] = useState('');
    const [fullName, setFullName] = useState(''); // שדה חדש: שם מלא
    const [phone, setPhone] = useState('');       // שדה חדש: טלפון
    const [email, setEmail] = useState(''); 
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        try {
            // שליחת כל הנתונים, כולל השדות החדשים, אל השרת שלך
            await apiRequest('/users', {
                method: 'POST',
                body: {
                    username,
                    name: fullName, 
                    phone,
                    email: email || `${username} @example.com`,
                    password
                }
            });

            setSuccessMessage('נרשמת בהצלחה! מעביר אותך לדף התחברות...');
            
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (error) {
            setErrorMessage(error.message || 'שגיאה בתהליך ההרשמה. ייתכן ושם המשתמש כבר תפוס.');
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', direction: 'rtl' }}>
            <h2>דף הרשמה למערכת</h2>
            {errorMessage && <p style={{ color: 'red' }}>⚠️ {errorMessage}</p>}
            {successMessage && <p style={{ color: 'green' }}>✅ {successMessage}</p>}
            
            <form onSubmit={handleSignUp}>
                <div>
                    <label>שם משתמש (לחיבור):</label>
                    <input 
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        required 
                    />
                </div>
                <br />
                {/* שדה חדש: שם מלא */}
                <div>
                    <label>שם מלא:</label>
                    <input 
                        type="text" 
                        value={fullName} 
                        onChange={(e) => setFullName(e.target.value)} 
                        required 
                    />
                </div>
                <br />
                {/* שדה חדש: טלפון */}
                <div>
                    <label>מספר טלפון:</label>
                    <input 
                        type="tel" 
                        value={phone} 
                        onChange={(e) => setPhone(e.target.value)} 
                        required 
                    />
                </div>
                <br />
                <div>
                    <label>אימייל:</label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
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
                <button type="submit" style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
                    להרשמה 🚀
                </button>
            </form>

            <p style={{ marginTop: '15px', fontSize: '0.9em' }}>
                כבר רשומה במערכת? <Link to="/login">לחצי כאן להתחברות</Link>
            </p>
        </div>
    );
};

export default SignUp;