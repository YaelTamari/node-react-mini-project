import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar'; // יבוא ה-Navbar החדש

const Home = () => {
    return (
        <div>
            {/* הניווט יופיע קבוע בכל העמודים הפנימיים */}
            <Navbar /> 
            
            {/* כאן יוצגו רכיבי הילד: UserInfo או Posts בהתאם ל-URL */}
            <main style={{ padding: '0 20px' }}>
                <Outlet />
            </main>
        </div>
    );
};

export default Home;