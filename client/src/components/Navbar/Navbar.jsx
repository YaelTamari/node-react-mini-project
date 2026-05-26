import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login'); // החזרה לדף הכניסה לאחר התנתקות
    };

    if (!user) return null; // אם אין משתמש מחובר, אל תציג את הניווט

    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 20px',
            backgroundColor: '#282c34',
            color: 'white',
            direction: 'rtl',
            marginBottom: '20px'
        }}>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', color: '#61dafb' }}>שלום, {user.username} 👋</span>
                
                {/* קישורים דינמיים לפי הראוטים המוגדרים ב-App.jsx */}
                <Link to={`/users/${user.username}/info`} style={{ color: 'white', textDecoration: 'none' }}>מידע אישי</Link>
                <Link to={`/users/${user.username}/posts`} style={{ color: 'white', textDecoration: 'none' }}>פוסטים</Link>
                <span style={{ color: '#666', cursor: 'not-allowed' }}>מטלות (Todos)</span>
            </div>

            <button onClick={handleLogout} style={{
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '4px',
                cursor: 'pointer'
            }}>
                התנתק 🚪
            </button>
        </nav>
    );
};

export default Navbar;