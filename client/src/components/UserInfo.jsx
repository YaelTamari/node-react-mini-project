import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';

const UserInfo = () => {
    const { user } = useContext(AuthContext);

    // הגנה במקרה שלפי שגיאה כלשהי המידע לא זמין
    if (!user) {
        return <p>טוען מידע משתמש...</p>;
    }

    return (
        <div style={{
            maxWidth: '500px',
            margin: '20px auto',
            padding: '20px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            backgroundColor: '#fff'
        }}>
            <h2 style={{ borderBottom: '2px solid #333', paddingBottom: '10px' }}>
                מידע אישי של המשתמש
            </h2>
            
            <div style={{ marginTop: '20px', lineHeight: '1.8', fontSize: '16px' }}>
                <p><strong>מזהה מערכת (ID):</strong> {user.id}</p>
                <p><strong>שם משתמש:</strong> {user.username}</p>
                <p><strong>שם מלא:</strong> {user.name || 'לא הוגדר'}</p>
                <p><strong>כתובת אימייל:</strong> {user.email || 'לא הוגדר'}</p>
                <p><strong>מספר טלפון:</strong> {user.phone || 'לא הוגדר'}</p>
            </div>
            
            <p style={{ color: 'gray', fontSize: '12px', marginTop: '30px', fontStyle: 'italic' }}>
                * מטעמי אבטחה, הסיסמה אינה נגישה לצד הלקוח.
            </p>
        </div>
    );
};

export default UserInfo;